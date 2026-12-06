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
  body: 'Nice `notes`.',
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

  test('Expected - Only your own comments to offer Edit and Delete', async ({
    page,
  }) => {
    await mockApi(page, { user: author('bia') })
    await page.goto(POST)

    const item = page
      .getByRole('region', { name: 'Comments' })
      .getByRole('listitem')
    await expect(item).toContainText('ana')
    await expect(item.getByRole('button', { name: 'Edit' })).toHaveCount(0)
    await expect(item.getByRole('button', { name: 'Delete' })).toHaveCount(0)
  })

  test('Expected - Authors to edit their comment in place', async ({
    page,
  }) => {
    await mockApi(page, { user: author('ana') })
    let sent: { method: string; body: unknown } | null = null
    await page.route('**/api/comments/1', async (route) => {
      sent = {
        method: route.request().method(),
        body: route.request().postDataJSON(),
      }
      await route.fulfill({
        json: {
          comment: {
            ...COMMENT,
            html: '<p>Better notes.</p>',
            body: 'Better notes.',
            updatedAt: '2026-12-05T12:00:00Z',
          },
        },
      })
    })
    await page.goto(POST)

    const item = page
      .getByRole('region', { name: 'Comments' })
      .getByRole('listitem')
    await item.getByRole('button', { name: 'Edit' }).click()
    const box = item.getByRole('textbox')
    await expect(box).toHaveValue('Nice `notes`.')
    await box.fill('Better notes.')
    await item.getByRole('button', { name: 'Save' }).click()

    await expect(item).toContainText('Better notes.')
    await expect(item).toContainText('(edited)')
    await expect(item.getByRole('textbox')).toHaveCount(0)
    expect(sent).toEqual({
      method: 'PATCH',
      body: { slug: 'notebook-sample', body: 'Better notes.' },
    })
  })

  test('Expected - Authors to delete their comment after confirming', async ({
    page,
  }) => {
    await mockApi(page, { user: author('ana') })
    let method = ''
    await page.route('**/api/comments/1', async (route) => {
      method = route.request().method()
      await route.fulfill({ status: 204 })
    })
    await page.goto(POST)

    const section = page.getByRole('region', { name: 'Comments' })
    await section.getByRole('button', { name: 'Delete' }).click()
    const confirm = section.getByRole('group', {
      name: /Delete this comment\?/,
    })
    await expect(confirm).toBeVisible()
    await confirm.getByRole('button', { name: 'Delete' }).click()

    await expect(section.getByRole('listitem')).toHaveCount(0)
    await expect(section).toContainText('No comments yet.')
    expect(method).toBe('DELETE')
  })

  test('Expected - A failed edit to keep the draft and explain why', async ({
    page,
  }) => {
    await mockApi(page, { user: author('ana') })
    await page.route('**/api/comments/1', (route) =>
      route.fulfill({ status: 403, json: { error: 'not_your_comment' } })
    )
    await page.goto(POST)

    const item = page
      .getByRole('region', { name: 'Comments' })
      .getByRole('listitem')
    await item.getByRole('button', { name: 'Edit' }).click()
    await item.getByRole('textbox').fill('nope')
    await item.getByRole('button', { name: 'Save' }).click()

    await expect(item.getByRole('alert')).toHaveText(
      'You can only change your own comments.'
    )
    await expect(item.getByRole('textbox')).toHaveValue('nope')
  })
})
