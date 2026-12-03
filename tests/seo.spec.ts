import { expect, Page, test } from '@playwright/test'

const SITE = 'https://rafer.dev'

const PAGES = [
  { en: '/', pt: '/pt' },
  { en: '/work', pt: '/pt/trabalho' },
  { en: '/about', pt: '/pt/sobre' },
  { en: '/privacy', pt: '/pt/privacidade' },
]

const absolute = (path: string) => (path === '/' ? SITE : `${SITE}${path}`)

const head = (page: Page) =>
  page.evaluate(() => {
    const attr = (selector: string, name: string) =>
      document.head.querySelector(selector)?.getAttribute(name) ?? null

    return {
      title: document.title,
      description: attr('meta[name="description"]', 'content'),
      canonical: attr('link[rel="canonical"]', 'href'),
      ogUrl: attr('meta[property="og:url"]', 'content'),
      ogImage: attr('meta[property="og:image"]', 'content'),
      alternates: Object.fromEntries(
        Array.from(
          document.head.querySelectorAll('link[rel="alternate"][hreflang]')
        ).map((link) => [
          link.getAttribute('hreflang'),
          link.getAttribute('href'),
        ])
      ),
    }
  })

const jsonLd = (page: Page) =>
  page.evaluate(() =>
    Array.from(
      document.querySelectorAll('script[type="application/ld+json"]')
    ).map((script) => JSON.parse(script.textContent ?? '{}'))
  )

test.describe('SEO - Page metadata', () => {
  for (const pair of PAGES) {
    for (const locale of ['en', 'pt'] as const) {
      const path = pair[locale]

      test(`Expected - ${path} to describe itself`, async ({ page }) => {
        await page.goto(path)

        const meta = await head(page)

        expect(meta.canonical).toBe(absolute(path))
        expect(meta.ogUrl).toBe(absolute(path))
        expect(meta.ogImage).toBe(`${SITE}/opengraph-image.png`)
        expect(meta.description?.length).toBeGreaterThan(50)
        expect(meta.alternates).toEqual({
          en: absolute(pair.en),
          'pt-BR': absolute(pair.pt),
          'x-default': absolute(pair.en),
        })
      })
    }
  }

  test('Expected - Every page to have its own title and description in its language', async ({
    page,
  }) => {
    const titles = { en: new Set<string>(), pt: new Set<string>() }
    const descriptions = new Set<string>()

    for (const pair of PAGES) {
      for (const locale of ['en', 'pt'] as const) {
        await page.goto(pair[locale])
        const meta = await head(page)
        titles[locale].add(meta.title)
        descriptions.add(meta.description ?? '')
      }
    }

    expect(titles.en.size).toBe(PAGES.length)
    expect(titles.pt.size).toBe(PAGES.length)
    expect(descriptions.size).toBe(PAGES.length * 2)
  })
})

test.describe('SEO - Structured data', () => {
  test('Expected - Home to describe the person and the website', async ({
    page,
  }) => {
    await page.goto('/')

    const data = await jsonLd(page)
    const person = data.find((item) => item['@type'] === 'Person')

    expect(data.map((item) => item['@type'])).toEqual(['Person', 'WebSite'])
    expect(person).toMatchObject({
      name: 'Rafael Fernandes',
      url: SITE,
      jobTitle: 'Senior Systems Engineering Consultant',
      worksFor: { name: 'NTT DATA' },
    })
    expect(person.sameAs).toContain('https://github.com/raferdev')
  })

  test('Expected - About in Portuguese to describe the person in Portuguese', async ({
    page,
  }) => {
    await page.goto('/pt/sobre')

    const [person] = await jsonLd(page)

    expect(person['@type']).toBe('Person')
    expect(person.jobTitle).toBe('Consultor em Engenharia de Sistemas Sênior')
  })

  test('Expected - Work to carry no person data', async ({ page }) => {
    await page.goto('/work')

    expect(await jsonLd(page)).toEqual([])
  })
})

test.describe('SEO - Sitemap', () => {
  test('Expected - Sitemap to list every page with its alternates', async ({
    request,
  }) => {
    const response = await request.get('/sitemap.xml')
    const xml = await response.text()

    expect(response.ok()).toBe(true)

    for (const { en, pt } of PAGES) {
      expect(xml).toContain(`<loc>${absolute(en)}</loc>`)
      expect(xml).toContain(`<loc>${absolute(pt)}</loc>`)
      expect(xml).toContain(`hreflang="pt-BR" href="${absolute(pt)}"`)
    }
    expect(xml).not.toContain('<lastmod>')
  })
})
