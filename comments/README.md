# Comments service

Blog comments for rafer.dev. Each post's comments are the conversation of the
pull request that added `content/blog/<slug>/`. Visitors sign in with GitHub
and their comment is posted on that pull request under their own account.

- `server.mjs`: Node 24, no dependencies, no database. The session is an
  encrypted, HttpOnly cookie (`rd_session`, 8 hours) that holds the visitor's
  GitHub user token.
- nginx sends `rafer.dev/api/*` here (see `nginx/nginx.conf`).
- The site calls it from `src/app/_page/_blog/comments.tsx`.

## Endpoints

| Method | Path                 | What it does                                                                                       |
| ------ | -------------------- | -------------------------------------------------------------------------------------------------- |
| GET    | `/api/comments?slug` | Pull request of the post and its comments (server caches GitHub lookups, responses are `no-store`) |
| POST   | `/api/comments`      | `{ slug, body }`, posts as the signed-in visitor                                                   |
| PATCH  | `/api/comments/:id`  | `{ slug, body }`, edits the visitor's own comment                                                  |
| DELETE | `/api/comments/:id`  | `{ slug }`, deletes the visitor's own comment                                                      |
| GET    | `/api/me`            | The signed-in visitor, or `null`                                                                   |
| GET    | `/api/auth/login`    | Starts the GitHub sign-in (PKCE), `?return=/path`                                                  |
| GET    | `/api/auth/callback` | GitHub redirects here                                                                              |
| POST   | `/api/auth/logout`   | Clears the session                                                                                 |
| GET    | `/api/health`        | Liveness                                                                                           |

## Limits

- Only slugs with a published page (`SITE_DIR/blog/<slug>.html` or
  `SITE_DIR/pt/blog/<slug>.html`) reach GitHub; others answer 404
  `post_not_found`. docker-compose mounts each site's `out/` there.
- Each visitor can post 5 comments and make 20 edits or deletes every 10
  minutes (429 `rate_limited` with `Retry-After`).
- GitHub calls give up after 8 seconds; caches hold at most 200 posts.
- nginx limits `/api` per visitor IP (read from Cloudflare's
  `CF-Connecting-IP`): 5 requests/s (burst 20), 6 writes/min (burst 5), 10
  sign-ins/min (burst 5), 10 open connections.

## One-time setup

1. Create a GitHub App at <https://github.com/settings/apps/new>:
   - Homepage URL: `https://rafer.dev`
   - Callback URL: `https://rafer.dev/api/auth/callback`. Add
     `https://stage.rafer.dev/api/auth/callback` for stage and
     `http://localhost:3000/api/auth/callback` for local previews.
   - Check "Expire user authorization tokens". Leave "Request user
     authorization (OAuth) during installation" and webhooks off.
   - Repository permissions: Pull requests: Read and write, Contents:
     Read-only, Metadata: Read-only. A visitor's token can never do more than
     the visitor could already do on the repository.
   - Where can it be installed: Only on this account.
2. Generate a client secret and a private key, then install the App on
   `raferdev/rafer.dev` only.
3. Add these repository secrets (Settings, Secrets and variables, Actions):
   - `COMMENTS_APP_ID`: the App ID
   - `COMMENTS_CLIENT_ID`: the Client ID
   - `COMMENTS_CLIENT_SECRET`: the client secret
   - `COMMENTS_PRIVATE_KEY`: the whole `.pem` file
   - `COMMENTS_SESSION_SECRET`: any long random string (`openssl rand -hex 32`)

The deploy writes them to `/srv/rafer.dev/comments.env` (mode 600) and starts
the `comments` container next to nginx. Stage gets its own copy in
`/srv/stage.rafer.dev/comments.env`, with `PUBLIC_URL=https://stage.rafer.dev`,
and its own `comments-stage` container. Comments posted on stage are real: they
land on the same pull request as the ones posted on rafer.dev. Without the secrets the deploy skips
the service and posts show "Comments are unavailable".

4. In front of the server, the CDN must pass `/api/*` straight through: no
   caching, and the full query string, cookies and `Host` forwarded. On
   CloudFront that is a `/api/*` cache behavior with the managed
   `CachingDisabled` cache policy, the `AllViewer` origin request policy and all
   HTTP methods allowed, on both the rafer.dev and stage.rafer.dev
   distributions. With the default cache policy CloudFront drops `?slug=`
   from the cache key and every post gets the comments of whichever post was
   asked for first.

## Run locally

```sh
cd comments
GITHUB_APP_ID=... GITHUB_CLIENT_ID=... GITHUB_CLIENT_SECRET=... \
GITHUB_APP_PRIVATE_KEY="$(cat app.pem)" SESSION_SECRET=dev \
PUBLIC_URL=http://localhost:3000 node server.mjs
```

Then `pnpm dev` at the repo root: in development Next.js forwards `/api` to
`http://localhost:8080` (override with `COMMENTS_DEV_URL`).

Tests run against a fake GitHub: `cd comments && node --test`.
