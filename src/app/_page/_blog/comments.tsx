'use client'

import { FormEvent, useCallback, useEffect, useState } from 'react'

import type { CommentsCopy } from '@/config/content/types'
import { Locale } from '@/config/i18n'
import { PencilUnderline } from '@/components/PencilUnderline'

// Talks to the comments service (comments/server.mjs) on the same origin.
// Comments are the conversation of the pull request that added the post.

type Author = { login: string; avatar: string; url: string }
type Comment = {
  id: number
  url: string
  html: string
  body?: string
  createdAt: string
  updatedAt?: string
  author: Author
}
type Thread = {
  pr: { number: number; url: string; locked?: boolean } | null
  comments: Comment[]
}
type User = { login: string; name?: string; avatar: string; url: string }

type State =
  | { status: 'loading' }
  | { status: 'unavailable' }
  | { status: 'ready'; thread: Thread }

const API = '/api'
const MAX_LENGTH = 8000

const Avatar = ({ src, size = 32 }: { src: string; size?: number }) => (
  <img
    src={`${src}${src.includes('?') ? '&' : '?'}s=${size * 2}`}
    alt=""
    width={size}
    height={size}
    loading="lazy"
    className="shrink-0 rounded-full border border-line"
  />
)

type ErrorCode = keyof CommentsCopy['errors']

// One call to the comments service. Errors come back as a copy key, so the
// caller only has to show them.
const request = async <T,>(
  method: 'POST' | 'PATCH' | 'DELETE',
  path: string,
  payload: unknown
): Promise<{ data?: T; error?: ErrorCode; status: number }> => {
  try {
    const res = await fetch(`${API}${path}`, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
    if (res.status === 204) return { status: 204 }
    const data = await res.json().catch(() => ({}))
    if (res.ok) return { data, status: res.status }
    return { error: data.error, status: res.status }
  } catch {
    return { error: 'generic', status: 0 }
  }
}

const buttonLink =
  'underline underline-offset-4 hover:text-ink disabled:opacity-50'

type ItemProps = {
  comment: Comment
  slug: string
  mine: boolean
  copy: CommentsCopy
  date: (iso: string) => string
  onChange: (next: Comment | null) => void
  onSignedOut: () => void
}

const CommentItem = ({
  comment,
  slug,
  mine,
  copy,
  date,
  onChange,
  onSignedOut,
}: ItemProps) => {
  const [mode, setMode] = useState<'view' | 'edit' | 'confirm'>('view')
  const [draft, setDraft] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fail = (status: number, code?: ErrorCode) => {
    if (status === 401) onSignedOut()
    setError((code && copy.errors[code]) || copy.errors.generic)
  }

  const save = async (event: FormEvent) => {
    event.preventDefault()
    const text = draft.trim()
    if (!text || busy) return
    setBusy(true)
    setError(null)
    const {
      data,
      error: code,
      status,
    } = await request<{ comment: Comment }>(
      'PATCH',
      `/comments/${comment.id}`,
      { slug, body: text }
    )
    setBusy(false)
    if (!data) return fail(status, code)
    setMode('view')
    onChange(data.comment)
  }

  const remove = async () => {
    setBusy(true)
    setError(null)
    const { error: code, status } = await request(
      'DELETE',
      `/comments/${comment.id}`,
      { slug }
    )
    setBusy(false)
    if (status !== 204) return fail(status, code)
    onChange(null)
  }

  const edited = comment.updatedAt && comment.updatedAt !== comment.createdAt

  return (
    <li className="rounded-md border border-line bg-paper-card/70 p-4">
      <header className="flex flex-wrap items-center gap-x-3 gap-y-1 font-sans text-meta text-ink-subtle">
        <Avatar src={comment.author.avatar} />
        <a
          href={comment.author.url}
          className="pencil-trigger font-bold text-ink"
        >
          <PencilUnderline text={comment.author.login} />
        </a>
        <a href={comment.url} className="pencil-trigger">
          <time dateTime={comment.createdAt}>
            <PencilUnderline text={date(comment.createdAt)} />
          </time>
        </a>
        {edited && <span>{copy.edited}</span>}
        {mine && mode === 'view' && (
          <span className="ml-auto flex gap-3">
            <button
              type="button"
              className={buttonLink}
              onClick={() => {
                setDraft(comment.body ?? '')
                setError(null)
                setMode('edit')
              }}
            >
              {copy.edit}
            </button>
            <button
              type="button"
              className={buttonLink}
              onClick={() => {
                setError(null)
                setMode('confirm')
              }}
            >
              {copy.delete}
            </button>
          </span>
        )}
      </header>

      {mode === 'edit' ? (
        <form onSubmit={save} className="mt-3 space-y-3">
          <label htmlFor={`comment-edit-${comment.id}`} className="sr-only">
            {copy.edit}
          </label>
          <textarea
            id={`comment-edit-${comment.id}`}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            maxLength={MAX_LENGTH}
            rows={4}
            required
            autoFocus
            className="w-full rounded-md border border-line bg-paper-card p-3 font-sans text-body text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-pen"
          />
          <div className="flex items-center justify-end gap-4 font-sans text-meta">
            <button
              type="button"
              className={`${buttonLink} text-ink-subtle`}
              onClick={() => setMode('view')}
              disabled={busy}
            >
              {copy.cancel}
            </button>
            <button
              type="submit"
              disabled={busy || !draft.trim()}
              className="rounded-md bg-ink px-4 py-2 font-bold text-paper transition-opacity disabled:opacity-50"
            >
              {busy ? copy.saving : copy.save}
            </button>
          </div>
        </form>
      ) : (
        /* GitHub returns this HTML already sanitized. */
        <div
          className="comment-body mt-3 font-sans text-body text-ink"
          dangerouslySetInnerHTML={{ __html: comment.html }}
        />
      )}

      {mode === 'confirm' && (
        <div
          role="group"
          aria-label={copy.confirmDelete}
          className="mt-4 flex flex-wrap items-center gap-4 rounded-md border border-dashed border-pen p-3 font-sans text-meta"
        >
          <span className="text-ink">{copy.confirmDelete}</span>
          <span className="ml-auto flex gap-4">
            <button
              type="button"
              className={`${buttonLink} text-ink-subtle`}
              onClick={() => setMode('view')}
              disabled={busy}
            >
              {copy.cancel}
            </button>
            <button
              type="button"
              onClick={remove}
              disabled={busy}
              className="rounded-md bg-pen px-3 py-1.5 font-bold text-paper disabled:opacity-50"
            >
              {busy ? copy.deleting : copy.delete}
            </button>
          </span>
        </div>
      )}

      {error && (
        <p role="alert" className="mt-3 font-sans text-meta text-pen">
          {error}
        </p>
      )}
    </li>
  )
}

const Comments = ({
  slug,
  locale,
  copy,
}: {
  slug: string
  locale: Locale
  copy: CommentsCopy
}) => {
  const [state, setState] = useState<State>({ status: 'loading' })
  const [user, setUser] = useState<User | null>(null)
  const [body, setBody] = useState('')
  const [sending, setSending] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [returnTo, setReturnTo] = useState('')

  const load = useCallback(async () => {
    try {
      const res = await fetch(
        `${API}/comments?slug=${encodeURIComponent(slug)}`,
        { cache: 'no-store' }
      )
      if (!res.ok) throw new Error(String(res.status))
      setState({ status: 'ready', thread: await res.json() })
    } catch {
      setState({ status: 'unavailable' })
    }
  }, [slug])

  useEffect(() => {
    setReturnTo(window.location.pathname)
    load()
    fetch(`${API}/me`, { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : { user: null }))
      .then((data: { user: User | null }) => setUser(data.user))
      .catch(() => setUser(null))
  }, [load])

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    const text = body.trim()
    if (!text || sending) return
    setSending(true)
    setError(null)
    const {
      data,
      error: code,
      status,
    } = await request<{ comment: Comment }>('POST', '/comments', {
      slug,
      body: text,
    })
    setSending(false)
    if (!data) {
      if (status === 401) setUser(null)
      setError((code && copy.errors[code]) || copy.errors.generic)
      return
    }
    setBody('')
    updateComments((comments) => [...comments, data.comment])
  }

  const updateComments = (change: (comments: Comment[]) => Comment[]) =>
    setState((prev) =>
      prev.status === 'ready'
        ? {
            status: 'ready',
            thread: { ...prev.thread, comments: change(prev.thread.comments) },
          }
        : prev
    )

  const logout = async () => {
    await fetch(`${API}/auth/logout`, { method: 'POST' }).catch(() => null)
    setUser(null)
  }

  const date = (iso: string) =>
    new Intl.DateTimeFormat(locale === 'pt' ? 'pt-BR' : 'en', {
      dateStyle: 'medium',
    }).format(new Date(iso))

  const pr = state.status === 'ready' ? state.thread.pr : null

  return (
    <section
      id="comments"
      aria-labelledby="comments-title"
      data-ga-section="comments"
      className="mt-12 max-w-[70ch] border-t border-line pt-8 md:mt-16 md:pt-10"
    >
      <h2
        id="comments-title"
        className="font-hand text-title font-bold text-ink"
      >
        {copy.title}
      </h2>
      <p className="mt-3 font-sans text-body text-ink-soft">
        {copy.intro}{' '}
        {pr && (
          <a
            href={pr.url}
            className="text-pen underline underline-offset-4 hover:text-ink"
          >
            {copy.viewOnGitHub} (#{pr.number})
          </a>
        )}
      </p>

      <div aria-live="polite" className="mt-8">
        {state.status === 'loading' && (
          <p className="font-sans text-meta text-ink-subtle">{copy.loading}</p>
        )}
        {state.status === 'unavailable' && (
          <p className="font-sans text-meta text-ink-subtle">
            {copy.unavailable}
          </p>
        )}
        {state.status === 'ready' && !pr && (
          <p className="font-sans text-meta text-ink-subtle">
            {copy.noPullRequest}
          </p>
        )}
        {state.status === 'ready' && pr && (
          <>
            {state.thread.comments.length === 0 ? (
              <p className="font-sans text-meta text-ink-subtle">
                {copy.empty}
              </p>
            ) : (
              <ol className="space-y-6">
                {state.thread.comments.map((comment) => (
                  <CommentItem
                    key={comment.id}
                    comment={comment}
                    slug={slug}
                    mine={!!user && user.login === comment.author.login}
                    copy={copy}
                    date={date}
                    onSignedOut={() => setUser(null)}
                    onChange={(next) =>
                      updateComments((comments) =>
                        next
                          ? comments.map((c) => (c.id === next.id ? next : c))
                          : comments.filter((c) => c.id !== comment.id)
                      )
                    }
                  />
                ))}
              </ol>
            )}

            <div className="mt-10">
              {user ? (
                <form onSubmit={submit} className="space-y-3">
                  <div className="flex items-center gap-3 font-sans text-meta text-ink-subtle">
                    <Avatar src={user.avatar} size={24} />
                    <span>
                      {copy.signedInAs}{' '}
                      <strong className="text-ink">{user.login}</strong>
                    </span>
                    <button
                      type="button"
                      onClick={logout}
                      className="ml-auto underline underline-offset-4 hover:text-ink"
                    >
                      {copy.logout}
                    </button>
                  </div>
                  <label htmlFor="comment-body" className="sr-only">
                    {copy.placeholder}
                  </label>
                  <textarea
                    id="comment-body"
                    value={body}
                    onChange={(event) => setBody(event.target.value)}
                    placeholder={copy.placeholder}
                    maxLength={MAX_LENGTH}
                    rows={5}
                    required
                    className="w-full rounded-md border border-line bg-paper-card p-3 font-sans text-body text-ink placeholder:text-ink-subtle focus-visible:outline focus-visible:outline-2 focus-visible:outline-pen"
                  />
                  {error && (
                    <p role="alert" className="font-sans text-meta text-pen">
                      {error}
                    </p>
                  )}
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-sans text-meta text-ink-subtle">
                      {copy.markdownHint}
                    </span>
                    <button
                      type="submit"
                      disabled={sending || !body.trim()}
                      className="rounded-md bg-ink px-4 py-2 font-sans text-meta font-bold text-paper transition-opacity disabled:opacity-50"
                    >
                      {sending ? copy.sending : copy.submit}
                    </button>
                  </div>
                </form>
              ) : (
                !pr.locked && (
                  <a
                    href={`${API}/auth/login?return=${encodeURIComponent(
                      returnTo
                    )}`}
                    className="inline-flex items-center gap-2 rounded-md bg-ink px-4 py-2 font-sans text-meta font-bold text-paper hover:opacity-90"
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 16 16"
                      className="h-4 w-4 fill-current"
                    >
                      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
                    </svg>
                    {copy.login}
                  </a>
                )
              )}
            </div>
          </>
        )}
      </div>
    </section>
  )
}

export { Comments }
