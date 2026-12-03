import { expect, test } from '@playwright/test'

test.describe('Section - Pages', () => {
  test('Expected - Section title to be visible', async ({ page }) => {
    await page.goto('/')

    await expect(
      page.locator('#pages').getByRole('heading', {
        level: 2,
        name: 'Where to go next.',
      })
    ).toBeVisible()
  })

  test('Expected - Cards to lead to Work and About', async ({ page }) => {
    await page.goto('/')

    const pages = page.locator('#pages')
    await expect(pages.getByRole('heading', { level: 3 })).toHaveText([
      /^Work/,
      /^About/,
    ])

    await pages.getByRole('link', { name: /^Work/ }).click()
    await expect(page).toHaveURL(/\/work$/)
  })

  test('Expected - Portuguese cards to stay in Portuguese', async ({
    page,
  }) => {
    await page.goto('/pt')

    const pages = page.locator('#pages')
    await expect(
      pages.getByRole('heading', { level: 2, name: 'Por onde seguir.' })
    ).toBeVisible()
    await expect(pages.getByRole('link', { name: /^Sobre/ })).toHaveAttribute(
      'href',
      '/pt/sobre'
    )
    await expect(page.locator('#top')).toContainText(
      'Consultor em Engenharia de Sistemas Sênior na NTT DATA'
    )
  })
})
