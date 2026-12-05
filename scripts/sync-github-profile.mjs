#!/usr/bin/env node
// Refreshes the GitHub name and avatar shown in the site header.
// Writes src/config/githubProfile.json and public/brand/github-avatar.<ext>.
// Run with `pnpm sync.github`; GITHUB_TOKEN is optional (raises rate limits).
// On any network failure it keeps the committed snapshot and exits 0, so a
// GitHub outage never breaks a build.
import { readdir, rm, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const LOGIN = process.env.GITHUB_PROFILE_LOGIN || 'raferdev'
const ROOT = fileURLToPath(new URL('..', import.meta.url))
const JSON_PATH = join(ROOT, 'src/config/githubProfile.json')
const BRAND_DIR = join(ROOT, 'public/brand')
const SIZE = 160

const headers = {
  Accept: 'application/vnd.github+json',
  'User-Agent': 'rafer.dev-build',
}
if (process.env.GITHUB_TOKEN) {
  headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`
}

const EXT = {
  'image/png': 'png',
  'image/jpeg': 'jpg',
  'image/webp': 'webp',
  'image/gif': 'gif',
}

async function main() {
  const res = await fetch(`https://api.github.com/users/${LOGIN}`, { headers })
  if (!res.ok) throw new Error(`profile: HTTP ${res.status}`)
  const user = await res.json()

  const sep = user.avatar_url.includes('?') ? '&' : '?'
  const img = await fetch(`${user.avatar_url}${sep}s=${SIZE}`)
  if (!img.ok) throw new Error(`avatar: HTTP ${img.status}`)
  const type = (img.headers.get('content-type') || '').split(';')[0]
  const file = `github-avatar.${EXT[type] || 'png'}`

  for (const old of await readdir(BRAND_DIR)) {
    if (old.startsWith('github-avatar.') && old !== file) {
      await rm(join(BRAND_DIR, old))
    }
  }
  await writeFile(join(BRAND_DIR, file), Buffer.from(await img.arrayBuffer()))

  const profile = {
    login: user.login,
    name: user.name || user.login,
    url: user.html_url,
    avatar: `/brand/${file}`,
  }
  await writeFile(JSON_PATH, `${JSON.stringify(profile, null, 2)}\n`)
  console.log(`github profile synced: ${profile.name} (@${profile.login})`)
}

main().catch((err) => {
  console.warn(`github profile sync skipped, keeping snapshot: ${err.message}`)
})
