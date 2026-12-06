import type { Meta, StoryObj } from '@storybook/react'

import { getContent } from '@/config/content'
import { Comments } from '@/app/_page/_blog/comments'

// The component talks to the comments service on /api. Each story answers those
// calls with a canned response instead.
type Mock = {
  thread?: unknown
  user?: unknown
  loading?: boolean
  unavailable?: boolean
}

const json = (body: unknown, status = 200) =>
  Promise.resolve(
    new Response(JSON.stringify(body), {
      status,
      headers: { 'Content-Type': 'application/json' },
    })
  )

const mockApi = ({ thread, user = null, loading, unavailable }: Mock) => {
  const realFetch = window.fetch
  window.fetch = ((input: RequestInfo | URL, init?: RequestInit) => {
    const url = String(input instanceof Request ? input.url : input)
    if (!url.startsWith('/api')) return realFetch(input, init)
    if (url.startsWith('/api/me')) return json({ user })
    if (loading) return new Promise<Response>(() => {})
    if (unavailable) return json({ error: 'unavailable' }, 503)
    if (init?.method === 'DELETE') {
      return Promise.resolve(new Response(null, { status: 204 }))
    }
    if (init?.method === 'PATCH') {
      const { body } = JSON.parse(String(init.body))
      const id = Number(url.split('/').pop())
      return json({
        comment: {
          id,
          url: `https://github.com/raferdev/rafer.dev/pull/1#issuecomment-${id}`,
          html: `<p>${body}</p>`,
          body,
          createdAt: '2026-12-01T14:20:00Z',
          updatedAt: new Date().toISOString(),
          author: user,
        },
      })
    }
    if (init?.method === 'POST') {
      const { body } = JSON.parse(String(init.body))
      return json({
        comment: {
          id: Date.now(),
          url: 'https://github.com/raferdev/rafer.dev/pull/1',
          html: `<p>${body}</p>`,
          createdAt: new Date().toISOString(),
          author: user,
        },
      })
    }
    return json(thread)
  }) as typeof window.fetch
  return () => {
    window.fetch = realFetch
  }
}

const avatar = '/brand/github-avatar.jpg'
const pr = { number: 42, url: 'https://github.com/raferdev/rafer.dev/pull/42' }
const reader = {
  login: 'a-reader',
  avatar,
  url: 'https://github.com/raferdev',
}

const conversation = {
  pr,
  comments: [
    {
      id: 1,
      url: `${pr.url}#issuecomment-1`,
      html: '<p>Great write-up. The part about <code>stitchTiles</code> saved me an afternoon.</p>',
      body: 'Great write-up. The part about `stitchTiles` saved me an afternoon.',
      createdAt: '2026-12-01T14:20:00Z',
      author: reader,
    },
    {
      id: 2,
      url: `${pr.url}#issuecomment-2`,
      html: '<p>Thanks! I also tried a canvas version first:</p><pre><code>ctx.filter = "url(#grain)"</code></pre><ul><li>slower</li><li>blurry on retina</li></ul>',
      createdAt: '2026-12-02T09:05:00Z',
      author: {
        login: 'raferdev',
        avatar,
        url: 'https://github.com/raferdev',
      },
    },
  ],
}

const meta = {
  title: 'Design System/Components/Comments',
  component: Comments,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
  args: {
    slug: 'sample-post',
    locale: 'en',
    copy: getContent('en').blog.comments,
  },
} satisfies Meta<typeof Comments>

export default meta
type Story = StoryObj<typeof meta>

/** A post with a conversation, seen by someone who is not signed in. */
export const WithComments: Story = {
  beforeEach: () => mockApi({ thread: conversation }),
}

/** Signed in with GitHub: the form posts to the pull request, and the
 * reader's own comments get Edit and Delete. */
export const SignedIn: Story = {
  beforeEach: () => mockApi({ thread: conversation, user: reader }),
}

/** An edited comment is marked as such. */
export const Edited: Story = {
  beforeEach: () =>
    mockApi({
      thread: {
        pr,
        comments: [
          { ...conversation.comments[0], updatedAt: '2026-12-01T15:00:00Z' },
        ],
      },
      user: reader,
    }),
}

export const Empty: Story = {
  beforeEach: () => mockApi({ thread: { pr, comments: [] } }),
}

/** Drafts have no pull request yet. */
export const NotPublished: Story = {
  beforeEach: () => mockApi({ thread: { pr: null, comments: [] } }),
}

export const Loading: Story = {
  beforeEach: () => mockApi({ loading: true }),
}

export const Unavailable: Story = {
  beforeEach: () => mockApi({ unavailable: true }),
}

export const Portuguese: Story = {
  args: { locale: 'pt', copy: getContent('pt').blog.comments },
  beforeEach: () => mockApi({ thread: conversation }),
}
