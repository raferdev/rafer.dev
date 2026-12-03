import { expect, test } from '@playwright/test'

test.describe('Blog - Before the first post', () => {
  test('Expected - Blog to stay out of the menu and the footer', async ({
    page,
  }) => {
    for (const [path, nav] of [
      ['/', 'Primary'],
      ['/pt', 'Principal'],
    ]) {
      await page.goto(path)

      await expect(
        page
          .getByRole('navigation', { name: nav })
          .getByRole('link', { name: 'Blog' })
      ).toHaveCount(0)
      await expect(
        page.getByRole('contentinfo').getByRole('link', { name: 'Blog' })
      ).toHaveCount(0)
    }
  })

  test('Expected - Home to have no Blog card and no latest posts', async ({
    page,
  }) => {
    await page.goto('/')

    await expect(
      page.locator('#pages').getByRole('link', { name: /^Blog/ })
    ).toHaveCount(0)
    await expect(page.locator('#latest-posts')).toHaveCount(0)
  })

  test('Expected - The index to say there are no posts and stay unindexed', async ({
    page,
  }) => {
    await page.goto('/blog')

    await expect(page.getByText('No posts yet.')).toBeVisible()
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      'content',
      /noindex/
    )
  })

  test('Expected - Drafts not to be published', async ({ request }) => {
    for (const path of ['/blog/notebook-sample', '/pt/blog/notebook-sample']) {
      expect((await request.get(path)).status()).toBe(404)
    }
  })

  for (const feed of ['/blog/feed.xml', '/pt/blog/feed.xml']) {
    test(`Expected - ${feed} to be a valid feed with no items`, async ({
      request,
    }) => {
      const response = await request.get(feed)

      expect(response.status()).toBe(200)
      expect(response.headers()['content-type']).toMatch(
        /^application\/rss\+xml/
      )

      const xml = await response.text()
      expect(xml).toContain('<rss version="2.0"')
      expect(xml).toContain('<channel>')
      expect(xml).not.toContain('<item>')
    })
  }

  test('Expected - The sitemap to leave the blog out', async ({ request }) => {
    const xml = await (await request.get('/sitemap.xml')).text()

    expect(xml).not.toContain('/blog')
  })
})
