import { expect, test } from '@playwright/test'

const HOME = '/'

test.describe('Section - Header', () => {
  const NAV_LINKS = ['Home', 'Work', 'About']

  test('Expected - Brand to link back home', async ({ page }) => {
    await page.goto('/work')

    const brand = page
      .getByRole('banner')
      .getByRole('link', { name: /rafer\.dev/ })

    await expect(brand).toBeVisible()
    await expect(brand).toHaveAttribute('href', '/')
  })

  test('Expected - GitHub name and avatar to be in the header', async ({
    page,
  }) => {
    await page.goto(HOME)

    const banner = page.getByRole('banner')
    const avatar = banner.getByTestId('github-avatar')

    // Very narrow phones (under 360px) drop the avatar so the header fits.
    if ((page.viewportSize()?.width ?? 0) >= 360) {
      await expect(avatar).toBeVisible()
    }
    await expect(avatar).toHaveAttribute('src', /^\/brand\/github-avatar\./)
    expect(
      await avatar.evaluate((img: HTMLImageElement) => img.naturalWidth)
    ).toBeGreaterThan(0)
    await expect(banner.getByTestId('github-name')).not.toBeEmpty()
  })

  test('Expected - Primary navigation links to be visible', async ({
    page,
  }) => {
    await page.goto(HOME)

    const nav = page.getByRole('navigation', { name: 'Primary' })

    await expect(nav.getByRole('link')).toHaveText(NAV_LINKS)
    await expect(nav.locator('[aria-current]')).toHaveCount(1)
    await expect(nav.getByRole('link', { name: 'Home' })).toHaveAttribute(
      'aria-current',
      'page'
    )
  })

  for (const { name, path } of [
    { name: 'Work', path: '/work' },
    { name: 'About', path: '/about' },
  ]) {
    test(`Expected - ${name} link to open its page and mark it current`, async ({
      page,
    }) => {
      await page.goto(HOME)

      const nav = page.getByRole('navigation', { name: 'Primary' })

      await nav.getByRole('link', { name }).click()

      await expect(page).toHaveURL(new RegExp(`${path}$`))
      await expect(nav.getByRole('link', { name })).toHaveAttribute(
        'aria-current',
        'page'
      )
      await expect(nav.locator('[aria-current="page"]')).toHaveCount(1)
    })
  }

  test('Expected - Header to scroll away with the page', async ({ page }) => {
    await page.goto('/about')
    await page.mouse.wheel(0, 1200)

    await expect(page.getByRole('banner')).not.toBeInViewport()
  })

  test('Expected - Open tab to merge into the sheet and the others to sit behind', async ({
    page,
  }) => {
    await page.goto('/work')

    const nav = page.getByRole('navigation', { name: 'Primary' })
    const tab = async (name: string) => {
      const link = nav.getByRole('link', { name })
      const box = (await link.boundingBox())!
      const color = await link.evaluate(
        (el) => getComputedStyle(el).backgroundColor
      )
      return { bottom: Math.round(box.y + box.height), color }
    }
    const main = await page
      .locator('body')
      .evaluate((el) => getComputedStyle(el).backgroundColor)

    const open = await tab('Work')
    const behind = await tab('About')

    expect(open.color).toBe(main)
    expect(behind.color).not.toBe(main)
    expect(behind.bottom).toBeGreaterThan(open.bottom)
  })

  test('Expected - Home tab to stay closed on other pages', async ({
    page,
  }) => {
    await page.goto('/pt/sobre')

    await expect(
      page
        .getByRole('navigation', { name: 'Principal' })
        .getByRole('link', { name: 'Início' })
    ).not.toHaveAttribute('aria-current', 'page')
  })

  test('Expected - Current page to be marked on a direct visit', async ({
    page,
  }) => {
    await page.goto('/pt/sobre')

    await expect(
      page
        .getByRole('navigation', { name: 'Principal' })
        .getByRole('link', { name: 'Sobre' })
    ).toHaveAttribute('aria-current', 'page')
  })
})
