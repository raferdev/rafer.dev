import fs from 'node:fs'
import { expect, Page, test } from '@playwright/test'

import { feature, FeatureKey } from './features'

const SITE = process.env.SITE_ENV as 'stage' | 'production' | undefined

const PAGES: { key: FeatureKey; paths: [string, string][] }[] = [
  {
    key: 'home',
    paths: [
      ['/', 'en'],
      ['/pt', 'pt-BR'],
    ],
  },
  {
    key: 'work',
    paths: [
      ['/work', 'en'],
      ['/pt/trabalho', 'pt-BR'],
    ],
  },
  {
    key: 'about',
    paths: [
      ['/about', 'en'],
      ['/pt/sobre', 'pt-BR'],
    ],
  },
  {
    key: 'blog',
    paths: [
      ['/blog', 'en'],
      ['/pt/blog', 'pt-BR'],
    ],
  },
  {
    key: 'privacy',
    paths: [
      ['/privacy', 'en'],
      ['/pt/privacidade', 'pt-BR'],
    ],
  },
]

const open = async (page: Page, path: string) => {
  const failed: string[] = []
  const errors: string[] = []
  const origin = new URL(test.info().project.use.baseURL!).origin

  page.on('pageerror', (error) => errors.push(`JS: ${error.message}`))
  page.on('response', (response) => {
    const url = new URL(response.url())
    const api = url.pathname.startsWith('/api/')
    if (url.origin === origin && response.status() >= 400 && (SITE || !api))
      failed.push(`${response.status()} ${url.href}`)
  })

  const response = await page.goto(path)
  expect(response?.status(), `${path} status`).toBe(200)
  await page.waitForLoadState('networkidle')

  const analytics = SITE
    ? []
    : await page.evaluate(() =>
        Array.from(document.querySelectorAll<HTMLScriptElement>('script[src]'))
          .map(({ src }) => src)
          .filter((src) => !new URL(src).pathname.startsWith('/_next/'))
      )

  return [
    ...errors,
    ...failed
      .filter((entry) => !analytics.some((src) => entry.endsWith(` ${src}`)))
      .map((entry) => entry.replace(origin, '')),
  ]
}

test.describe('Smoke', { tag: '@smoke' }, () => {
  for (const { key, paths } of PAGES) {
    for (const [path, lang] of paths) {
      test(`${path} loads without errors`, feature(key), async ({ page }) => {
        const problems = await open(page, path)

        await expect(page.locator('html')).toHaveAttribute('lang', lang)
        await expect(page.getByRole('heading', { level: 1 })).not.toBeEmpty()
        await expect(page.getByRole('banner')).toBeVisible()
        await expect(page.getByRole('main')).toBeVisible()
        expect(problems).toEqual([])
      })
    }
  }

  test('the first post opens', feature('blog'), async ({ page }) => {
    await open(page, '/blog')

    const post = page.getByRole('main').getByRole('article').getByRole('link')
    test.skip((await post.count()) === 0, 'no posts on this build')

    const href = await post.first().getAttribute('href')
    const problems = await open(page, href!)

    await expect(page.getByRole('heading', { level: 1 })).not.toBeEmpty()
    expect(problems).toEqual([])
  })

  test('menu reaches Work and About', feature('header'), async ({ page }) => {
    await open(page, '/')
    const nav = page.getByRole('navigation', { name: 'Primary' })

    await nav.getByRole('link', { name: 'Work' }).click()
    await expect(page).toHaveURL(/\/work$/)
    await nav.getByRole('link', { name: 'About' }).click()
    await expect(page).toHaveURL(/\/about$/)
  })

  test('a saved dark theme is applied', feature('theme'), async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('rafer.theme', 'dark'))
    await open(page, '/')

    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  })

  test(
    'pages point to the other language',
    feature('i18n'),
    async ({ page }) => {
      await open(page, '/')
      await expect(
        page.locator('link[rel="alternate"][hreflang="pt-BR"]')
      ).toHaveAttribute('href', /\/pt$/)
    }
  )

  test('footer shows the email', feature('footer'), async ({ page }) => {
    await open(page, '/')

    await expect(
      page.getByRole('contentinfo').locator('a[href^="mailto:"]').first()
    ).toBeVisible()
  })

  test('the 404 page answers 404', feature('server'), async ({ page }) => {
    const response = await page.goto('/this-page-does-not-exist')

    expect(response?.status()).toBe(404)
  })

  test.describe('deployed server', () => {
    test.skip(!SITE, 'only against stage.rafer.dev or rafer.dev')

    test('comments service is up', feature('comments'), async ({ request }) => {
      const response = await request.get('/api/health')

      expect(response.status()).toBe(200)
      expect(await response.json()).toEqual({ ok: true })
    })

    test(
      'comments for a post the site never published stay off GitHub',
      feature('comments'),
      async ({ request }) => {
        const response = await request.get(
          '/api/comments?slug=no-such-post-smoke'
        )

        expect(response.status()).toBe(404)
        expect(await response.json()).toEqual({ error: 'post_not_found' })
      }
    )

    test(
      'each post gets its own comments, not a cached copy of another',
      feature('comments'),
      async ({ request }) => {
        const response = await request.get(
          `/api/comments?slug=no-such-post-${Date.now()}`
        )

        expect(response.status()).toBe(404)
        expect(response.headers()['cache-control']).toContain('no-store')
      }
    )

    test(
      'security headers are sent',
      feature('server'),
      async ({ request }) => {
        const headers = (await request.get('/')).headers()

        expect(headers['content-security-policy']).toContain(
          "object-src 'none'"
        )
        expect(headers['x-frame-options']).toBe('SAMEORIGIN')
      }
    )

    test(
      'search engines see the right thing',
      feature('seo'),
      async ({ request }) => {
        const robots = (await request.get('/')).headers()['x-robots-tag']

        if (SITE === 'stage') expect(robots).toContain('noindex')
        else expect(robots).toBeUndefined()
      }
    )

    test(
      'static files are compressed and cached',
      feature('server'),
      async ({ page }) => {
        const scripts: Record<string, string>[] = []
        page.on('response', (response) => {
          if (/\/_next\/static\/.+\.js$/.test(response.url()))
            scripts.push(response.headers())
        })
        await open(page, '/')

        expect(scripts.length).toBeGreaterThan(0)
        for (const headers of scripts) {
          expect(headers['content-encoding']).toBe('gzip')
          expect(headers['cache-control']).toContain('immutable')
        }
      }
    )
  })
})
