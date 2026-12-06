// Runs the service against a fake GitHub on localhost: `node --test` in comments/.
import assert from 'node:assert/strict'
import { generateKeyPairSync } from 'node:crypto'
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs'
import { createServer } from 'node:http'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { after, before, test } from 'node:test'

const { privateKey } = generateKeyPairSync('rsa', { modulusLength: 2048 })
const calls = []
let comments = [
  {
    id: 1,
    issue_url: 'https://api.github.com/repos/raferdev/rafer.dev/issues/80',
    html_url: 'https://github.com/raferdev/rafer.dev/pull/80#issuecomment-1',
    body_html: '<p>first</p>',
    created_at: '2026-12-05T00:00:00Z',
    updated_at: '2026-12-05T00:00:00Z',
    user: {
      login: 'ana',
      avatar_url: 'https://a/ana',
      html_url: 'https://github.com/ana',
      type: 'User',
    },
  },
  { id: 2, body_html: '<p>bot</p>', user: { login: 'ci[bot]', type: 'Bot' } },
  {
    id: 9,
    issue_url: 'https://api.github.com/repos/raferdev/rafer.dev/issues/12',
    body_html: '<p>elsewhere</p>',
    user: { login: 'bia', type: 'User' },
  },
]

const fake = createServer(async (req, res) => {
  let body = ''
  for await (const c of req) body += c
  calls.push({
    method: req.method,
    url: req.url,
    auth: req.headers.authorization,
    body,
  })
  const json = (status, data) => {
    res.writeHead(status, { 'Content-Type': 'application/json' })
    res.end(JSON.stringify(data))
  }
  const u = new URL(req.url, 'http://x')
  if (u.pathname === '/repos/raferdev/rafer.dev/installation')
    return json(200, { id: 7 })
  if (u.pathname === '/app/installations/7/access_tokens')
    return json(201, {
      token: 'inst',
      expires_at: new Date(Date.now() + 3600e3).toISOString(),
    })
  if (u.pathname === '/repos/raferdev/rafer.dev/commits') {
    const path = u.searchParams.get('path')
    return json(
      200,
      path === 'content/blog/hello' ? [{ sha: 'new' }, { sha: 'old' }] : []
    )
  }
  if (u.pathname === '/repos/raferdev/rafer.dev/commits/old/pulls')
    return json(200, [
      {
        number: 80,
        html_url: 'https://github.com/raferdev/rafer.dev/pull/80',
        merged_at: 'x',
        locked: false,
      },
    ])
  if (u.pathname === '/repos/raferdev/rafer.dev/issues/80/comments') {
    if (req.method === 'POST') {
      if (req.headers.authorization !== 'Bearer user-token')
        return json(401, {})
      const c = {
        id: 3,
        issue_url: 'https://api.github.com/repos/raferdev/rafer.dev/issues/80',
        body: JSON.parse(body).body,
        body_html: `<p>${JSON.parse(body).body}</p>`,
        user: { login: 'bia', type: 'User' },
      }
      comments = comments.concat(c)
      return json(201, c)
    }
    return json(
      200,
      comments.filter((c) => !c.issue_url?.endsWith('/issues/12'))
    )
  }
  const one = u.pathname.match(
    /^\/repos\/raferdev\/rafer\.dev\/issues\/comments\/(\d+)$/
  )
  if (one) {
    const id = Number(one[1])
    const found = comments.find((c) => c.id === id)
    if (!found) return json(404, {})
    if (req.method === 'GET') return json(200, found)
    if (req.headers.authorization !== 'Bearer user-token') return json(401, {})
    if (req.method === 'PATCH') {
      const text = JSON.parse(body).body
      Object.assign(found, {
        body: text,
        body_html: `<p>${text}</p>`,
        updated_at: 'now',
      })
      return json(200, found)
    }
    if (req.method === 'DELETE') {
      comments = comments.filter((c) => c.id !== id)
      res.writeHead(204)
      return res.end()
    }
  }
  if (u.pathname === '/login/oauth/access_token')
    return json(200, { access_token: 'user-token', expires_in: 28800 })
  if (u.pathname === '/user')
    return json(200, {
      login: 'bia',
      name: 'Bia',
      avatar_url: 'https://a/bia',
      html_url: 'https://github.com/bia',
    })
  json(404, {})
})

let base
let mod
const site = mkdtempSync(join(tmpdir(), 'site-'))
mkdirSync(join(site, 'blog'))
mkdirSync(join(site, 'pt', 'blog'), { recursive: true })
for (const slug of ['hello', 'missing']) {
  writeFileSync(join(site, 'blog', `${slug}.html`), '')
}
writeFileSync(join(site, 'pt', 'blog', 'so-pt.html'), '')

before(async () => {
  await new Promise((r) => fake.listen(0, r))
  const gh = `http://127.0.0.1:${fake.address().port}`
  Object.assign(process.env, {
    NODE_ENV: 'test',
    PUBLIC_URL: 'https://rafer.dev',
    GITHUB_API_URL: gh,
    GITHUB_WEB_URL: gh,
    GITHUB_APP_ID: '1',
    GITHUB_CLIENT_ID: 'cid',
    GITHUB_CLIENT_SECRET: 'secret',
    GITHUB_APP_PRIVATE_KEY: privateKey.export({ type: 'pkcs8', format: 'pem' }),
    SESSION_SECRET: 'test-secret',
    SITE_DIR: site,
  })
  mod = await import('./server.mjs')
  await new Promise((r) => mod.server.listen(0, r))
  base = `http://127.0.0.1:${mod.server.address().port}`
})

after(() => {
  mod.server.close()
  fake.close()
})

const sessionCookie = () =>
  `rd_session=${mod.seal({
    token: 'user-token',
    login: 'bia',
    exp: Date.now() / 1000 + 60,
  })}`

test('lists the comments of the pull request that added the post', async () => {
  const res = await fetch(`${base}/api/comments?slug=hello`)
  assert.equal(res.status, 200)
  const data = await res.json()
  assert.equal(data.pr.number, 80)
  assert.deepEqual(
    data.comments.map((c) => c.author.login),
    ['ana']
  )
  assert.ok(
    calls.some((c) =>
      c.url.startsWith('/repos/raferdev/rafer.dev/commits/old/pulls')
    )
  )
})

test('a post with no pull request has no comments', async () => {
  const data = await (await fetch(`${base}/api/comments?slug=missing`)).json()
  assert.deepEqual(data, { pr: null, comments: [] })
})

test('rejects slugs that are not folder names', async () => {
  const res = await fetch(`${base}/api/comments?slug=..%2F..%2Fetc`)
  assert.equal(res.status, 400)
})

test('slugs of posts the site never published never reach GitHub', async () => {
  const before = calls.length
  const res = await fetch(`${base}/api/comments?slug=made-up-post`)
  assert.equal(res.status, 404)
  assert.deepEqual(await res.json(), { error: 'post_not_found' })
  assert.equal(calls.length, before)

  const pt = await fetch(`${base}/api/comments?slug=so-pt`)
  assert.equal(pt.status, 200)
})

test('simultaneous reads of an uncached post share one GitHub lookup', async () => {
  writeFileSync(join(site, 'blog', 'fresh.html'), '')
  const lookups = () =>
    calls.filter((c) => c.url.includes('path=content%2Fblog%2Ffresh')).length
  await Promise.all(
    Array.from({ length: 5 }, () => fetch(`${base}/api/comments?slug=fresh`))
  )
  assert.equal(lookups(), 1)
})

test('posting needs a session and the site origin', async () => {
  const post = (headers) =>
    fetch(`${base}/api/comments`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...headers },
      body: JSON.stringify({ slug: 'hello', body: 'oi' }),
    })
  assert.equal((await post({ Origin: 'https://rafer.dev' })).status, 401)
  assert.equal(
    (await post({ Origin: 'https://evil.test', Cookie: sessionCookie() }))
      .status,
    403
  )

  const ok = await post({
    Origin: 'https://rafer.dev',
    Cookie: sessionCookie(),
  })
  assert.equal(ok.status, 201)
  assert.equal((await ok.json()).comment.author.login, 'bia')

  const sent = calls.find(
    (c) => c.method === 'POST' && c.url.endsWith('/issues/80/comments')
  )
  assert.equal(sent.auth, 'Bearer user-token')
  assert.deepEqual(JSON.parse(sent.body), { body: 'oi' })

  const list = await (await fetch(`${base}/api/comments?slug=hello`)).json()
  assert.deepEqual(
    list.comments.map((c) => c.author.login),
    ['ana', 'bia']
  )
})

test('login round trip sets a session and returns to the post', async () => {
  const login = await fetch(`${base}/api/auth/login?return=/blog/hello`, {
    redirect: 'manual',
  })
  assert.equal(login.status, 302)
  const auth = new URL(login.headers.get('location'))
  assert.equal(auth.searchParams.get('code_challenge_method'), 'S256')
  assert.equal(
    auth.searchParams.get('redirect_uri'),
    'https://rafer.dev/api/auth/callback'
  )
  const flow = login.headers.get('set-cookie').split(';')[0]

  const cb = await fetch(
    `${base}/api/auth/callback?code=abc&state=${auth.searchParams.get(
      'state'
    )}`,
    { headers: { Cookie: flow }, redirect: 'manual' }
  )
  assert.equal(
    cb.headers.get('location'),
    'https://rafer.dev/blog/hello#comments'
  )
  const session = cb.headers
    .getSetCookie()
    .find((c) => c.startsWith('rd_session='))
  assert.match(session, /HttpOnly/)
  assert.match(session, /Secure/)

  const me = await (
    await fetch(`${base}/api/me`, {
      headers: { Cookie: session.split(';')[0] },
    })
  ).json()
  assert.equal(me.user.login, 'bia')
  assert.equal(me.user.token, undefined)
})

test('a callback with the wrong state does not log in', async () => {
  const login = await fetch(`${base}/api/auth/login`, { redirect: 'manual' })
  const flow = login.headers.get('set-cookie').split(';')[0]
  const cb = await fetch(`${base}/api/auth/callback?code=abc&state=nope`, {
    headers: { Cookie: flow },
    redirect: 'manual',
  })
  assert.ok(
    !cb.headers
      .getSetCookie()
      .some((c) => c.startsWith('rd_session=') && !c.includes('Max-Age=0'))
  )
})

test('return paths stay on the site', () => {
  assert.equal(mod.safeReturn('/pt/blog/x'), '/pt/blog/x')
  assert.equal(mod.safeReturn('//evil.test'), '/')
  assert.equal(mod.safeReturn('https://evil.test'), '/')
  assert.equal(mod.safeReturn(undefined), '/')
})

test('tampered sessions are ignored', () => {
  const sealed = mod.seal({ login: 'x', exp: Date.now() / 1000 + 60 })
  assert.equal(mod.unseal(`${sealed.slice(0, -2)}AA`), null)
  assert.equal(mod.unseal(mod.seal({ login: 'x', exp: 1 })), null)
})

const edit = (id, method, payload, headers = {}) =>
  fetch(`${base}/api/comments/${id}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      Origin: 'https://rafer.dev',
      Cookie: sessionCookie(),
      ...headers,
    },
    body: JSON.stringify(payload),
  })

test('authors can edit their own comment', async () => {
  const res = await edit(3, 'PATCH', { slug: 'hello', body: 'oi, editado' })
  assert.equal(res.status, 200)
  const { comment } = await res.json()
  assert.equal(comment.html, '<p>oi, editado</p>')
  assert.equal(comment.body, 'oi, editado')

  const list = await (await fetch(`${base}/api/comments?slug=hello`)).json()
  assert.equal(list.comments.find((c) => c.id === 3).html, '<p>oi, editado</p>')
})

test("nobody edits or deletes someone else's comment", async () => {
  assert.equal(
    (await edit(1, 'PATCH', { slug: 'hello', body: 'x' })).status,
    403
  )
  assert.equal((await edit(1, 'DELETE', { slug: 'hello' })).status, 403)
})

test('comments on other pull requests are out of reach', async () => {
  assert.equal((await edit(9, 'DELETE', { slug: 'hello' })).status, 404)
  assert.equal((await edit(404, 'DELETE', { slug: 'hello' })).status, 404)
})

test('edits need the site origin and a session', async () => {
  const cross = await edit(
    3,
    'PATCH',
    { slug: 'hello', body: 'x' },
    { Origin: 'https://evil.test' }
  )
  assert.equal(cross.status, 403)
  const anon = await edit(3, 'DELETE', { slug: 'hello' }, { Cookie: '' })
  assert.equal(anon.status, 401)
  const empty = await edit(3, 'PATCH', { slug: 'hello', body: '  ' })
  assert.equal(empty.status, 400)
})

test('authors can delete their own comment', async () => {
  const res = await edit(3, 'DELETE', { slug: 'hello' })
  assert.equal(res.status, 204)
  const list = await (await fetch(`${base}/api/comments?slug=hello`)).json()
  assert.deepEqual(
    list.comments.map((c) => c.id),
    [1]
  )
})

test('a visitor can post a few comments, then has to wait', async () => {
  const post = () =>
    fetch(`${base}/api/comments`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Origin: 'https://rafer.dev',
        Cookie: sessionCookie(),
      },
      body: JSON.stringify({ slug: 'hello', body: 'de novo' }),
    })
  const statuses = []
  for (let i = 0; i < 5; i += 1) statuses.push((await post()).status)
  assert.deepEqual(statuses, [201, 201, 201, 201, 429])
  const limited = await post()
  assert.equal(limited.status, 429)
  assert.deepEqual(await limited.json(), { error: 'rate_limited' })
  assert.ok(Number(limited.headers.get('retry-after')) > 0)
})
