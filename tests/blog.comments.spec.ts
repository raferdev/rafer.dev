import { expect, Page, test } from '@playwright/test'

const POST = '/blog/notebook-sample'
const PR = { number: 80, url: 'https://github.com/raferdev/rafer.dev/pull/80' }
const AVATAR = '/brand/github-avatar.jpg'
const author = (login: string) => ({
  login,
  avatar: AVATAR,
  url: `https://github.com/${login}`,
})
const COMMENT = {
  id: 1,
  url: `${PR.url}#issuecomment-1`,
  html: '<p>Nice <code>notes</code>.</p>',
  createdAt: '2026-12-04T12:00:00Z',
  author: author('ana'),
}

const mockApi = async (
  page: Page,
  {
    user = null as null | ReturnType<typeof author>,
    pr = PR as typeof PR | null,
  } = {}
) => {
  await page.route('**/api/me', (route) => route.fulfill({ json: { user } }))
  await page.route('**/api/comments?*', (route) =>
    route.fulfill({ json: { pr, comments: pr ? [COMMENT] : [] } })
  )
}

test.describe('Blog - Comments', { tag: '@drafts' }, () => {
  test('Expected - Comments from the post pull request to be listed', async ({
    page,
  }) => {
    await mockApi(page)
    await page.goto(POST)

    const section = page.getByRole('region', { name: 'Comments' })
    await expect(section.getByRole('listitem')).toHaveCount(1)
    await expect(section.getByRole('listitem')).toContainText('ana')
    await expect(section.getByRole('listitem')).toContainText('Nice notes.')
    await expect(
      section.getByRole('link', { name: /Open the pull request on GitHub/ })
    ).toHaveAttribute('href', PR.url)
  })

  test('Expected - Signed-out visitors to get a GitHub sign-in link back to the post', async ({
    page,
  }) => {
    await mockApi(page)
    await page.goto(POST)

    await expect(
      page.getByRole('link', { name: 'Sign in with GitHub to comment' })
    ).toHaveAttribute(
      'href',
      `/api/auth/login?return=${encodeURIComponent(POST)}`
    )
    await expect(page.getByRole('textbox')).toHaveCount(0)
  })

  test('Expected - Signed-in visitors to post a comment', async ({ page }) => {
    await mockApi(page, { user: author('bia') })
    let sent: unknown = null
    await page.route('**/api/comments', async (route) => {
      sent = route.request().postDataJSON()
      await route.fulfill({
        status: 201,
        json: {
          comment: {
            ...COMMENT,
            id: 2,
            html: '<p>Oi!</p>',
            author: author('bia'),
          },
        },
      })
    })
    await page.goto(POST)

    const section = page.getByRole('region', { name: 'Comments' })
    await expect(section).toContainText('Commenting as bia')
    await section.getByRole('textbox').fill('Oi!')
    await section.getByRole('button', { name: 'Comment' }).click()

    await expect(section.getByRole('listitem')).toHaveCount(2)
    await expect(section.getByRole('listitem').last()).toContainText('Oi!')
    await expect(section.getByRole('textbox')).toHaveValue('')
    expect(sent).toEqual({ slug: 'notebook-sample', body: 'Oi!' })
  })

  test('Expected - A post without a pull request to say comments open later', async ({
    page,
  }) => {
    await mockApi(page, { pr: null })
    await page.goto('/pt/blog/notebook-sample')

    await expect(
      page.getByRole('region', { name: 'Comentários' })
    ).toContainText('Os comentários abrem quando este post for publicado.')
  })

  test('Expected - The post to stay readable when the service is down', async ({
    page,
  }) => {
    await page.route('**/api/**', (route) => route.fulfill({ status: 502 }))
    await page.goto(POST)

    await expect(page.getByRole('region', { name: 'Comments' })).toContainText(
      'Comments are unavailable right now.'
    )
  })
})
