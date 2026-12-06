import { expect, test } from '@playwright/test'

const WORK = '/work'

test.describe('Work - On this page', () => {
  test('Expected - The index to jump to each section', async ({ page }) => {
    await page.goto(WORK)
    const index = page.getByRole('navigation', { name: 'On this page' })

    for (const [name, id] of [
      ['experience', 'work'],
      ['open source', 'open-source'],
      ['projects', 'projects'],
      ['tools', 'toolbox'],
    ]) {
      await index.getByRole('link', { name, exact: true }).click()
      await expect(page).toHaveURL(new RegExp(`#${id}$`))
      await expect(page.locator(`#${id}`)).toBeInViewport()
    }
  })
})

test.describe('Section - Experience', () => {
  const TITLE = 'Real products. Real problems.'
  const ROLES = [
    'Senior Systems Engineering Consultant',
    'Software Developer',
    'Full-stack developer',
    'IT & automation',
  ]
  const COMPANIES = ['NTT DATA', 'PagaLeve', 'Independent', 'Claro partner']

  test.beforeEach(async ({ page }) => {
    await page.goto(WORK)
  })

  test('Expected - Section title to be visible', async ({ page }) => {
    const section = page.locator('#work')

    await expect(section.getByRole('heading', { name: TITLE })).toBeVisible()
  })

  test('Expected - Roles to be listed, most recent first', async ({ page }) => {
    await expect(page.locator('#work ol > li h3')).toHaveText(ROLES)
  })

  test('Expected - Each role to name its company and stack', async ({
    page,
  }) => {
    const rows = page.locator('#work ol > li')

    await expect(rows).toHaveCount(COMPANIES.length)

    for (let index = 0; index < COMPANIES.length; index++) {
      const row = rows.nth(index)

      await expect(
        row.getByText(COMPANIES[index], { exact: true })
      ).toBeVisible()
      await expect(
        row.getByRole('heading', { name: 'Stack', exact: true })
      ).toBeVisible()
    }
  })

  test('Expected - Independent years to link to the project archive', async ({
    page,
  }) => {
    const row = page.locator('#work ol > li').nth(2)

    await expect(
      row.getByRole('link', { name: /Project archive/ })
    ).toHaveAttribute('href', /type=archived/)
  })
})
