import { expect, test } from '@playwright/test'

const ABOUT = '/about'

test.describe('Section - Engineering', () => {
  const TITLE = 'End-to-end product engineering.'

  test.beforeEach(async ({ page }) => {
    await page.goto(ABOUT)
  })

  test('Expected - Section title to be visible', async ({ page }) => {
    const section = page.locator('#engineering')

    await expect(section.getByRole('heading', { name: TITLE })).toBeVisible()
  })

  test('Expected - Principle note to be visible', async ({ page }) => {
    await expect(
      page.locator('#engineering').getByText('The specific tools change.')
    ).toBeVisible()
  })
})
