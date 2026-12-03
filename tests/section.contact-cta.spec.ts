import { expect, test } from '@playwright/test'

const ABOUT = '/about'

test.describe('Section - Contact call to action', () => {
  test('Expected - About to end with a link to the contact details', async ({
    page,
  }) => {
    await page.goto(ABOUT)

    await expect(
      page.getByRole('heading', { name: 'Want to work together?' })
    ).toBeVisible()

    await page.getByRole('link', { name: /Get in touch/ }).click()

    await expect(page).toHaveURL(/\/about#contact$/)
    await expect(page.locator('#footer-contact')).toBeInViewport()
  })
})
