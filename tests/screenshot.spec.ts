import { expect, test } from '@playwright/test'

const PAGES = [
  { name: 'Full page', path: '/' },
  { name: 'Work page', path: '/work' },
  { name: 'About page', path: '/about' },
]
const SCHEMES = ['light', 'dark'] as const

test.describe('Screenshot', () => {
  for (const { name, path } of PAGES) {
    for (const scheme of SCHEMES) {
      test(`${name} (${scheme})`, async ({ page }) => {
        await page.addInitScript(() =>
          localStorage.setItem('rafer.consent', 'denied')
        )
        await page.emulateMedia({ colorScheme: scheme })
        await page.goto(path)
        await page.evaluate(() => document.fonts.ready)

        await expect(page).toHaveScreenshot({ fullPage: true, timeout: 10000 })
      })
    }
  }
})

test.describe('Screenshot - Blog post', { tag: '@drafts' }, () => {
  for (const scheme of SCHEMES) {
    test(`Post page (${scheme})`, async ({ page }) => {
      await page.addInitScript(() =>
        localStorage.setItem('rafer.consent', 'denied')
      )
      // The comments service isn't part of the static test server.
      await page.route('**/api/comments?*', (route) =>
        route.fulfill({ json: { pr: null, comments: [] } })
      )
      await page.route('**/api/me', (route) =>
        route.fulfill({ json: { user: null } })
      )
      await page.emulateMedia({ colorScheme: scheme })
      await page.goto('/blog/notebook-sample')
      await page.evaluate(() => document.fonts.ready)
      await expect(page.locator('#comments')).not.toContainText('…')

      await expect(page).toHaveScreenshot({ fullPage: true, timeout: 10000 })
    })
  }
})
