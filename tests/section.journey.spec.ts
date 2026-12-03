import { expect, test } from '@playwright/test'

const ABOUT = '/about'

test.describe('Section - Journey', () => {
  const YEARS = ['2019', '2020', '2022', '2024']

  test.beforeEach(async ({ page }) => {
    await page.goto(ABOUT)
  })

  test('Expected - Story to be told in order, without a list', async ({
    page,
  }) => {
    const section = page.locator('#journey')

    for (const year of YEARS) {
      await expect(section.getByText(year, { exact: true })).toBeVisible()
    }
    await expect(section.locator('ol')).toHaveCount(0)
  })

  test('Expected - Full timeline to open the experience on Work', async ({
    page,
  }) => {
    await page
      .locator('#journey')
      .getByRole('link', { name: /Full timeline/ })
      .click()

    await expect(page).toHaveURL(/\/work#work$/)
    await expect(page.locator('#work')).toBeInViewport()
  })

  test('Expected - Physics story to be visible', async ({ page }) => {
    await expect(
      page.locator('#journey').getByText(/I started with physics/)
    ).toBeVisible()
  })

  test('Expected - Facts to link to their source', async ({ page }) => {
    const section = page.locator('#journey')

    await expect(
      section.getByRole('link', { name: /3,700\+/ })
    ).toHaveAttribute('href', 'https://wakatime.com/@raferdev')
    await expect(section.getByRole('link', { name: /^35 / })).toHaveAttribute(
      'href',
      /type=archived/
    )
  })
})
