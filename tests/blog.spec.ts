import AxeBuilder from '@axe-core/playwright'
import { expect, Page, test } from '@playwright/test'

const SITE = 'https://rafer.dev'
const SLUG = 'notebook-sample'
const POST = { en: `/blog/${SLUG}`, pt: `/pt/blog/${SLUG}` }
const TITLE = {
  en: 'A sample page from the notebook',
  pt: 'Uma página de exemplo do caderno',
}

const jsonLd = (page: Page) =>
  page.evaluate(() =>
    Array.from(
      document.querySelectorAll('script[type="application/ld+json"]')
    ).map((script) => JSON.parse(script.textContent ?? '{}'))
  )

test.describe('Blog - Index', { tag: '@drafts' }, () => {
  test('Expected - The index to list the post with its date and reading time', async ({
    page,
  }) => {
    await page.goto('/blog')

    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Blog')

    const item = page.getByRole('article').filter({ hasText: TITLE.en })
    await expect(item.getByRole('link', { name: TITLE.en })).toHaveAttribute(
      'href',
      POST.en
    )
    await expect(item.locator('time')).toHaveAttribute('datetime', '2026-12-03')
    await expect(item.locator('time')).toHaveText('December 3, 2026')
    await expect(item).toContainText(/\d+ min read/)
    await expect(item).toContainText('Draft')
    await expect(item).toContainText('#meta')
  })

  test('Expected - Dates to follow the language', async ({ page }) => {
    await page.goto('/pt/blog')

    const item = page.getByRole('article').filter({ hasText: TITLE.pt })
    await expect(item.locator('time')).toHaveText('3 de dezembro de 2026')
    await expect(item).toContainText(/\d+ min de leitura/)
    await expect(item).toContainText('Rascunho')
  })

  test('Expected - Blog to show in the menu and the footer', async ({
    page,
  }) => {
    await page.goto('/')

    await expect(
      page.getByRole('navigation', { name: 'Primary' }).getByRole('link')
    ).toHaveText(['Home', 'Work', 'About', 'Blog'])
    await expect(
      page.getByRole('contentinfo').getByRole('link', { name: 'Blog' })
    ).toHaveAttribute('href', '/blog')
  })

  test('Expected - Home to link the blog and list the latest posts', async ({
    page,
  }) => {
    await page.goto('/')

    await expect(
      page.locator('#pages').getByRole('link', { name: /^Blog/ })
    ).toHaveAttribute('href', '/blog')

    const latest = page.locator('#latest-posts')
    await expect(
      latest.getByRole('heading', { level: 2, name: 'Latest posts' })
    ).toBeVisible()
    await expect(
      latest.getByRole('heading', { level: 3, name: TITLE.en })
    ).toBeVisible()
    await expect(
      latest.getByRole('link', { name: 'All posts' })
    ).toHaveAttribute('href', '/blog')
  })

  test('Expected - The index to advertise its feed', async ({ page }) => {
    await page.goto('/blog')

    await expect(
      page.locator('link[rel="alternate"][type="application/rss+xml"]')
    ).toHaveAttribute('href', `${SITE}/blog/feed.xml`)
    await expect(page.getByRole('link', { name: 'RSS feed' })).toHaveAttribute(
      'href',
      '/blog/feed.xml'
    )
  })
})

test.describe('Blog - Post', { tag: '@drafts' }, () => {
  test('Expected - The post to render as an article', async ({ page }) => {
    await page.goto(POST.en)

    const article = page.getByRole('article')
    await expect(article.getByRole('heading', { level: 1 })).toHaveText(
      TITLE.en
    )
    await expect(article.locator('time').first()).toHaveAttribute(
      'datetime',
      '2026-12-03'
    )
    await expect(article).toContainText(/\d+ min read/)
    await expect(
      article.getByRole('heading', { level: 2, name: 'Why a sample' })
    ).toBeVisible()
    await expect(
      page.getByRole('navigation', { name: 'Primary' }).getByRole('link', {
        name: 'Blog',
      })
    ).toHaveAttribute('aria-current', 'page')
  })

  test('Expected - Code to be highlighted at build time', async ({ page }) => {
    await page.goto(POST.en)

    const code = page.locator('pre.shiki').first()
    await expect(code).toBeVisible()
    await expect(code).toHaveAttribute('tabindex', '0')
    expect(
      await code
        .locator('span[style*="--shiki-light"]')
        .first()
        .getAttribute('style')
    ).toContain('--shiki-dark')
  })

  test('Expected - External links to open in a new tab', async ({ page }) => {
    await page.goto(POST.en)

    const link = page
      .getByRole('article')
      .getByRole('link', { name: /links to other sites/ })
    await expect(link).toHaveAttribute('href', 'https://nextjs.org/docs')
    await expect(link).toHaveAttribute('target', '_blank')
    await expect(link).toHaveAttribute('rel', 'noreferrer')
  })

  test('Expected - The page summary to list the post headings and follow the scroll', async ({
    page,
  }) => {
    await page.goto(POST.pt)

    const summary = page
      .getByRole('navigation', { name: 'Nesta página' })
      .locator('visible=true')
    const toggle = summary.getByRole('button')
    await expect(toggle).toContainText(TITLE.pt)

    await toggle.press('Enter')
    await expect(summary.getByRole('link')).toHaveText([
      TITLE.pt,
      'Por que um exemplo',
      'Uma lista',
      'Passos',
      'Um pouco de código',
      'Comentários',
    ])
    await expect(
      summary.getByRole('link', { name: 'Um pouco de código' })
    ).toHaveAttribute('href', '#um-pouco-de-codigo')

    await summary.getByRole('link', { name: 'Passos' }).click()
    await expect(page).toHaveURL(/#passos$/)
    await expect(toggle).toContainText('Passos')
  })

  test('Expected - The post to open with its own contents', async ({
    page,
  }) => {
    await page.goto(POST.pt)

    const contents = page
      .getByRole('article')
      .getByRole('navigation', { name: 'Sumário' })
    await expect(contents.getByRole('link')).toHaveText([
      'Por que um exemplo',
      'Uma lista',
      'Passos',
      'Um pouco de código',
    ])

    await contents.getByRole('link', { name: 'Um pouco de código' }).click()
    await expect(page).toHaveURL(/#um-pouco-de-codigo$/)
    await expect(
      page.getByRole('heading', { level: 2, name: 'Um pouco de código' })
    ).toBeInViewport()
  })

  test('Expected - All posts to lead back to the index', async ({ page }) => {
    await page.goto(POST.en)

    await page.getByRole('link', { name: 'All posts' }).click()

    await expect(page).toHaveURL(/\/blog$/)
  })

  test('Expected - The language toggle to switch to the same post', async ({
    page,
  }) => {
    await page.goto(POST.en)

    const toggle = page.getByRole('navigation', { name: 'Language' })
    await expect(toggle.getByRole('link', { name: /^PT/ })).toHaveAttribute(
      'href',
      POST.pt
    )

    await toggle.getByRole('link', { name: /^PT/ }).click()

    await expect(page).toHaveURL(new RegExp(`${POST.pt}$`))
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(TITLE.pt)
  })

  test('Expected - The post to describe itself to search engines', async ({
    page,
  }) => {
    await page.goto(POST.pt)

    await expect(page).toHaveTitle(`${TITLE.pt} | Product Engineer | Raferdev`)
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      `${SITE}${POST.pt}`
    )
    await expect(
      page.locator('link[rel="alternate"][hreflang="en"]')
    ).toHaveAttribute('href', `${SITE}${POST.en}`)
    await expect(
      page.locator('link[rel="alternate"][hreflang="pt-BR"]')
    ).toHaveAttribute('href', `${SITE}${POST.pt}`)
    await expect(page.locator('meta[property="og:type"]')).toHaveAttribute(
      'content',
      'article'
    )
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      'content',
      /noindex/
    )

    const posting = (await jsonLd(page)).find(
      (data) => data['@type'] === 'BlogPosting'
    )
    expect(posting).toMatchObject({
      headline: TITLE.pt,
      datePublished: '2026-12-03',
      inLanguage: 'pt-BR',
      url: `${SITE}${POST.pt}`,
      author: { '@type': 'Person', name: 'Rafael Fernandes' },
    })
  })
})

test.describe('Blog - Feed', { tag: '@drafts' }, () => {
  for (const locale of ['en', 'pt'] as const) {
    const feed = locale === 'en' ? '/blog/feed.xml' : '/pt/blog/feed.xml'

    test(`Expected - ${feed} to be RSS with the post`, async ({ request }) => {
      const response = await request.get(feed)

      expect(response.status()).toBe(200)
      expect(response.headers()['content-type']).toMatch(
        /^application\/rss\+xml/
      )

      const xml = await response.text()
      expect(xml).toMatch(/^<\?xml version="1.0" encoding="UTF-8"\?>/)
      expect(xml).toContain('<rss version="2.0"')
      expect(xml).toContain(`<title>${TITLE[locale]}</title>`)
      expect(xml).toContain(`<link>${SITE}${POST[locale]}</link>`)
      expect(xml).toContain(
        `<guid isPermaLink="true">${SITE}${POST[locale]}</guid>`
      )
      expect(xml).toContain('<pubDate>Thu, 03 Dec 2026 00:00:00 GMT</pubDate>')
      expect(xml.match(/<item>/g)).toHaveLength(1)
    })
  }
})

test.describe('Blog - Accessibility', { tag: '@drafts' }, () => {
  const PAGES = ['/blog', POST.en, '/pt/blog', POST.pt]

  for (const scheme of ['light', 'dark'] as const) {
    for (const path of PAGES) {
      test(`Should not have any automatically detectable accessibility issues on ${path} (${scheme})`, async ({
        page,
      }) => {
        await page.emulateMedia({ colorScheme: scheme })
        await page.goto(path)
        await expect(page.locator('html')).toHaveAttribute('data-theme', scheme)

        const results = await new AxeBuilder({ page }).analyze()

        expect(results.violations).toEqual([])
      })
    }
  }
})
