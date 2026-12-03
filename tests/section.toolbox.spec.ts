import { expect, test } from '@playwright/test'

const WORK = '/work'

test.describe('Section - Toolbox', () => {
  const GROUPS = [
    'Backend',
    'Frontend',
    'Data',
    'Architecture',
    'Cloud',
    'Delivery',
    'Quality',
    'AI & next',
  ]

  test.beforeEach(async ({ page }) => {
    await page.goto(WORK)
  })

  test('Expected - Section title to be visible', async ({ page }) => {
    await expect(
      page.locator('#toolbox').getByRole('heading', { name: 'Toolbox' })
    ).toBeVisible()
  })

  test('Expected - Toolbox categories to be visible', async ({ page }) => {
    const categories = page
      .locator('#toolbox')
      .getByRole('heading', { level: 3 })

    await expect(categories).toHaveText(GROUPS)
  })
})
