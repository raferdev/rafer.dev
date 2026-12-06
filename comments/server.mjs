// rafer.dev comments service.
//
// Blog comments live on the GitHub pull request that added the post
// (content/blog/<slug>/). Visitors sign in through a GitHub App, so the token
// they grant can only act on repositories where the App is installed, and
// comments are posted on the pull request's conversation as the visitor.
//
// No dependencies and no database: the session is an AES-256-GCM encrypted
// cookie holding the visitor's GitHub user token.
import {
  createCipheriv,
  createDecipheriv,
  createHash,
  createSign,
  randomBytes,
} from 'node:crypto'
import { createServer } from 'node:http'

const cfg = {
  port: Number(process.env.PORT || 8080),
  publicUrl: (process.env.PUBLIC_URL || 'https://rafer.dev').replace(/\/$/, ''),
  repo: process.env.GITHUB_REPO || 'raferdev/rafer.dev',
  postsDir: process.env.POSTS_DIR || 'content/blog',
  appId: process.env.GITHUB_APP_ID,
  clientId: process.env.GITHUB_CLIENT_ID,
  clientSecret: process.env.GITHUB_CLIENT_SECRET,
  privateKey: (process.env.GITHUB_APP_PRIVATE_KEY || '').replace(/\\n/g, '\n'),
  sessionSecret: process.env.SESSION_SECRET,
  github: process.env.GITHUB_API_URL || 'https://api.github.com',
  githubWeb: process.env.GITHUB_WEB_URL || 'https://github.com',
}

const MAX_BODY = 8000
const SESSION_TTL = 8 * 60 * 60 // GitHub App user tokens expire after 8h
const CACHE_TTL = 60 * 1000
const PR_CACHE_TTL = 10 * 60 * 1000
const SLUG = /^[a-z0-9][a-z0-9-]{0,99}$/
const secure = cfg.publicUrl.startsWith('https://')

// --- small helpers -----------------------------------------------------------

const log = (level, msg, extra = {}) =>
  console.log(
    JSON.stringify({ t: new Date().toISOString(), level, msg, ...extra })
  )

class HttpError extends Error {
  constructor(status, code) {
    super(code)
    this.status = status
  }
}

const key = () =>
  createHash('sha256').update(String(cfg.sessionSecret)).digest()
const b64url = (buf) => Buffer.from(buf).toString('base64url')

const seal = (data) => {
  const iv = randomBytes(12)
  const cipher = createCipheriv('aes-256-gcm', key(), iv)
  const body = Buffer.concat([
    cipher.update(JSON.stringify(data)),
    cipher.final(),
  ])
  return b64url(Buffer.concat([iv, cipher.getAuthTag(), body]))
}

const unseal = (value) => {
  try {
    const raw = Buffer.from(value, 'base64url')
    const decipher = createDecipheriv('aes-256-gcm', key(), raw.subarray(0, 12))
    decipher.setAuthTag(raw.subarray(12, 28))
    const data = JSON.parse(
      Buffer.concat([
        decipher.update(raw.subarray(28)),
        decipher.final(),
      ]).toString()
    )
    return data.exp > Date.now() / 1000 ? data : null
  } catch {
    return null
  }
}

const cookies = (req) =>
  Object.fromEntries(
    (req.headers.cookie || '')
      .split(';')
      .map((c) => c.trim().split('='))
      .filter(([k, v]) => k && v)
  )

const cookie = (name, value, maxAge) =>
  [
    `${name}=${value}`,
    'Path=/api',
    'HttpOnly',
    'SameSite=Lax',
    secure && 'Secure',
    `Max-Age=${maxAge}`,
  ]
    .filter(Boolean)
    .join('; ')

const send = (res, status, body, headers = {}) => {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    ...headers,
  })
  res.end(body === undefined ? '' : JSON.stringify(body))
}

const redirect = (res, location, headers = {}) => {
  res.writeHead(302, {
    Location: location,
    'Cache-Control': 'no-store',
    ...headers,
  })
  res.end()
}

// Only same-site paths, so the login flow can't be used as an open redirect.
const safeReturn = (value) =>
  typeof value === 'string' && /^\/(?!\/)[\w\-./?=&#%]*$/.test(value)
    ? value
    : '/'

const readJson = async (req) => {
  let size = 0
  const chunks = []
  for await (const chunk of req) {
    size += chunk.length
    if (size > 64 * 1024) throw new HttpError(413, 'body_too_large')
    chunks.push(chunk)
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString() || '{}')
  } catch {
    throw new HttpError(400, 'invalid_json')
  }
}

// --- GitHub ------------------------------------------------------------------

const gh = async (path, { token, method = 'GET', body, accept } = {}) => {
  const res = await fetch(`${cfg.github}${path}`, {
    method,
    headers: {
      Accept: accept || 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      'User-Agent': 'rafer.dev-comments',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...(body && { 'Content-Type': 'application/json' }),
    },
    body: body && JSON.stringify(body),
  })
  if (!res.ok) {
    log('warn', 'github request failed', { path, method, status: res.status })
    throw new HttpError(res.status === 401 ? 401 : 502, `github_${res.status}`)
  }
  return res.status === 204 ? null : res.json()
}

const appJwt = () => {
  const now = Math.floor(Date.now() / 1000)
  const header = b64url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }))
  const payload = b64url(
    JSON.stringify({ iat: now - 60, exp: now + 540, iss: cfg.appId })
  )
  const signature = createSign('RSA-SHA256')
    .update(`${header}.${payload}`)
    .sign(cfg.privateKey, 'base64url')
  return `${header}.${payload}.${signature}`
}

// Reads use the App's installation token (5000 requests/hour) instead of
// anonymous calls (60/hour per IP).
let installation = { token: null, exp: 0 }
const installationToken = async () => {
  if (installation.exp - 5 * 60 * 1000 > Date.now()) return installation.token
  const jwt = appJwt()
  const { id } = await gh(`/repos/${cfg.repo}/installation`, { token: jwt })
  const { token, expires_at } = await gh(
    `/app/installations/${id}/access_tokens`,
    {
      token: jwt,
      method: 'POST',
    }
  )
  installation = { token, exp: Date.parse(expires_at) }
  return token
}

// The pull request that added content/blog/<slug>/: the oldest commit that
// touched the folder, and the merged pull request that contains it.
const prCache = new Map()
const findPullRequest = async (slug) => {
  const hit = prCache.get(slug)
  if (hit && hit.exp > Date.now()) return hit.pr

  const token = await installationToken()
  const path = encodeURIComponent(`${cfg.postsDir}/${slug}`)
  let page = 1
  let oldest = null
  for (;;) {
    const commits = await gh(
      `/repos/${cfg.repo}/commits?path=${path}&per_page=100&page=${page}`,
      { token }
    )
    if (commits.length) oldest = commits[commits.length - 1]
    if (commits.length < 100 || page >= 10) break
    page += 1
  }

  let pr = null
  if (oldest) {
    const pulls = await gh(`/repos/${cfg.repo}/commits/${oldest.sha}/pulls`, {
      token,
    })
    const chosen = pulls.find((p) => p.merged_at) || pulls[0]
    if (chosen)
      pr = {
        number: chosen.number,
        url: chosen.html_url,
        locked: chosen.locked,
      }
  }
  prCache.set(slug, { pr, exp: Date.now() + PR_CACHE_TTL })
  return pr
}

const toComment = (c) => ({
  id: c.id,
  url: c.html_url,
  html: c.body_html,
  body: c.body,
  createdAt: c.created_at,
  updatedAt: c.updated_at,
  author: {
    login: c.user?.login,
    avatar: c.user?.avatar_url,
    url: c.user?.html_url,
  },
})

const commentCache = new Map()
const listComments = async (slug) => {
  const hit = commentCache.get(slug)
  if (hit && hit.exp > Date.now()) return hit.data

  const pr = await findPullRequest(slug)
  let comments = []
  if (pr) {
    const token = await installationToken()
    for (let page = 1; page <= 10; page += 1) {
      const batch = await gh(
        `/repos/${cfg.repo}/issues/${pr.number}/comments?per_page=100&page=${page}`,
        { token, accept: 'application/vnd.github.full+json' }
      )
      comments = comments.concat(batch.filter((c) => c.user?.type !== 'Bot'))
      if (batch.length < 100) break
    }
  }
  const data = { pr, comments: comments.map(toComment) }
  commentCache.set(slug, { data, exp: Date.now() + CACHE_TTL })
  return data
}

// --- routes ------------------------------------------------------------------

const session = (req) => {
  const value = cookies(req).rd_session
  return value ? unseal(value) : null
}

const requireSameOrigin = (req) => {
  if (req.headers.origin !== cfg.publicUrl)
    throw new HttpError(403, 'bad_origin')
}

const readSlug = (slug) => {
  if (typeof slug !== 'string' || !SLUG.test(slug)) {
    throw new HttpError(400, 'invalid_slug')
  }
  return slug
}

const readBody = (body) => {
  const text = typeof body === 'string' ? body.trim() : ''
  if (!text) throw new HttpError(400, 'empty_comment')
  if (text.length > MAX_BODY) throw new HttpError(400, 'comment_too_long')
  return text
}

// Edits and deletes are limited to the visitor's own comments on the post's
// pull request, even when their token could do more (the repo owner's can).
const ownComment = async (req, id) => {
  requireSameOrigin(req)
  const s = session(req)
  if (!s) throw new HttpError(401, 'login_required')

  const { slug, body } = await readJson(req)
  readSlug(slug)
  const pr = await findPullRequest(slug)
  if (!pr) throw new HttpError(404, 'post_has_no_pull_request')
  if (pr.locked) throw new HttpError(403, 'comments_locked')

  const comment = await gh(`/repos/${cfg.repo}/issues/comments/${id}`, {
    token: await installationToken(),
  }).catch((err) => {
    throw err.message === 'github_404'
      ? new HttpError(404, 'comment_not_found')
      : err
  })
  if (!comment.issue_url?.endsWith(`/issues/${pr.number}`)) {
    throw new HttpError(404, 'comment_not_found')
  }
  if (comment.user?.login !== s.login) {
    throw new HttpError(403, 'not_your_comment')
  }
  return { s, slug, body, pr }
}

const commentRoutes = {
  PATCH: async (req, res, id) => {
    const { s, slug, body, pr } = await ownComment(req, id)
    const updated = await gh(`/repos/${cfg.repo}/issues/comments/${id}`, {
      token: s.token,
      method: 'PATCH',
      body: { body: readBody(body) },
      accept: 'application/vnd.github.full+json',
    })
    commentCache.delete(slug)
    log('info', 'comment edited', { slug, pr: pr.number })
    send(res, 200, { comment: toComment(updated) })
  },

  DELETE: async (req, res, id) => {
    const { s, slug, pr } = await ownComment(req, id)
    await gh(`/repos/${cfg.repo}/issues/comments/${id}`, {
      token: s.token,
      method: 'DELETE',
    })
    commentCache.delete(slug)
    log('info', 'comment deleted', { slug, pr: pr.number })
    send(res, 204)
  },
}

const routes = {
  'GET /api/health': (req, res) => send(res, 200, { ok: true }),

  'GET /api/auth/login': (req, res, url) => {
    const state = b64url(randomBytes(16))
    const verifier = b64url(randomBytes(32))
    const challenge = b64url(createHash('sha256').update(verifier).digest())
    const flow = seal({
      state,
      verifier,
      returnTo: safeReturn(url.searchParams.get('return')),
      exp: Date.now() / 1000 + 600,
    })
    const auth = new URL(`${cfg.githubWeb}/login/oauth/authorize`)
    auth.search = new URLSearchParams({
      client_id: cfg.clientId,
      redirect_uri: `${cfg.publicUrl}/api/auth/callback`,
      state,
      code_challenge: challenge,
      code_challenge_method: 'S256',
    })
    redirect(res, auth.toString(), {
      'Set-Cookie': cookie('rd_oauth', flow, 600),
    })
  },

  'GET /api/auth/callback': async (req, res, url) => {
    const flow = unseal(cookies(req).rd_oauth || '')
    const clear = cookie('rd_oauth', '', 0)
    const code = url.searchParams.get('code')
    if (!flow || !code || url.searchParams.get('state') !== flow.state) {
      return redirect(res, `${cfg.publicUrl}/?login=failed`, {
        'Set-Cookie': clear,
      })
    }

    const tokenRes = await fetch(`${cfg.githubWeb}/login/oauth/access_token`, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        client_id: cfg.clientId,
        client_secret: cfg.clientSecret,
        code,
        code_verifier: flow.verifier,
        redirect_uri: `${cfg.publicUrl}/api/auth/callback`,
      }),
    })
    const grant = await tokenRes.json().catch(() => ({}))
    if (!grant.access_token) {
      log('warn', 'token exchange failed', { error: grant.error })
      return redirect(res, `${cfg.publicUrl}${flow.returnTo}`, {
        'Set-Cookie': clear,
      })
    }

    const user = await gh('/user', { token: grant.access_token })
    const ttl = Math.min(Number(grant.expires_in) || SESSION_TTL, SESSION_TTL)
    const sessionValue = seal({
      token: grant.access_token,
      login: user.login,
      name: user.name,
      avatar: user.avatar_url,
      url: user.html_url,
      exp: Date.now() / 1000 + ttl,
    })
    log('info', 'login')
    res.setHeader('Set-Cookie', [
      clear,
      cookie('rd_session', sessionValue, ttl),
    ])
    redirect(res, `${cfg.publicUrl}${flow.returnTo}#comments`)
  },

  'POST /api/auth/logout': (req, res) => {
    requireSameOrigin(req)
    send(res, 204, undefined, { 'Set-Cookie': cookie('rd_session', '', 0) })
  },

  'GET /api/me': (req, res) => {
    const s = session(req)
    if (!s) return send(res, 200, { user: null })
    send(res, 200, {
      user: { login: s.login, name: s.name, avatar: s.avatar, url: s.url },
    })
  },

  'GET /api/comments': async (req, res, url) => {
    const slug = url.searchParams.get('slug') || ''
    if (!SLUG.test(slug)) throw new HttpError(400, 'invalid_slug')
    send(res, 200, await listComments(slug), {
      'Cache-Control': 'public, max-age=30',
    })
  },

  'POST /api/comments': async (req, res) => {
    requireSameOrigin(req)
    const s = session(req)
    if (!s) throw new HttpError(401, 'login_required')

    const { slug, body } = await readJson(req)
    readSlug(slug)
    const text = readBody(body)

    const pr = await findPullRequest(slug)
    if (!pr) throw new HttpError(404, 'post_has_no_pull_request')
    if (pr.locked) throw new HttpError(403, 'comments_locked')

    const created = await gh(
      `/repos/${cfg.repo}/issues/${pr.number}/comments`,
      {
        token: s.token,
        method: 'POST',
        body: { body: text },
        accept: 'application/vnd.github.full+json',
      }
    )
    commentCache.delete(slug)
    log('info', 'comment', { slug, pr: pr.number })
    send(res, 201, { comment: toComment(created) })
  },
}

const handle = async (req, res) => {
  const url = new URL(req.url, cfg.publicUrl)
  const one = url.pathname.match(/^\/api\/comments\/(\d{1,20})$/)
  const route = one
    ? commentRoutes[req.method] &&
      ((rq, rs) => commentRoutes[req.method](rq, rs, one[1]))
    : routes[`${req.method} ${url.pathname}`]
  if (!route) return send(res, 404, { error: 'not_found' })
  try {
    await route(req, res, url)
  } catch (err) {
    const status = err instanceof HttpError ? err.status : 500
    if (status === 500)
      log('error', 'unhandled', { path: url.pathname, err: String(err) })
    // A GitHub 401 on the visitor's token means it expired or was revoked.
    const headers =
      err.message === 'github_401' && req.method !== 'GET'
        ? { 'Set-Cookie': cookie('rd_session', '', 0) }
        : {}
    if (!res.headersSent)
      send(res, status, { error: err.message || 'error' }, headers)
  }
}

const missing = [
  'appId',
  'clientId',
  'clientSecret',
  'privateKey',
  'sessionSecret',
].filter((k) => !cfg[k])
if (missing.length && process.env.NODE_ENV !== 'test') {
  log('error', 'missing configuration', { missing })
  process.exit(1)
}

const server = createServer(handle)
if (process.env.NODE_ENV !== 'test') {
  server.listen(cfg.port, () => log('info', 'listening', { port: cfg.port }))
}

export { cfg, handle, safeReturn, seal, server, unseal }
