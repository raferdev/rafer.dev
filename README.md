<p align="center">
  <a href="https://rafer.dev/">
    <img width="160" height="160" src="./public/android-chrome-512x512.png" alt="R/ — rafer.dev monogram"/>
  </a>
</p>

<h3 align="center">rafer.dev</h3>

<p align="center">
  Portfolio of Rafael Fernandes, product engineer.<br/>
  <em>I solve problems. I build products. Code is just a consequence.</em>
</p>

<div align="center">

[![Build and Deploy](https://github.com/raferdev/rafer.dev/actions/workflows/deploy.yml/badge.svg?branch=main)](https://github.com/raferdev/rafer.dev/actions/workflows/deploy.yml)
[![Checks](https://github.com/raferdev/rafer.dev/actions/workflows/tests.yml/badge.svg)](https://github.com/raferdev/rafer.dev/actions/workflows/tests.yml)

[rafer.dev](https://rafer.dev) · [rafer.dev/pt](https://rafer.dev/pt) · [storybook.rafer.dev](https://storybook.rafer.dev)

</div>

---

- [About](#about)
- [What's inside](#whats-inside)
- [Analytics](#analytics)
- [Architecture](#architecture)
- [Running locally](#running-locally)
- [Quality gates](#quality-gates)
- [Project layout](#project-layout)
- [Contributing](#contributing)
- [License](#license)

## About

A personal site built the way I build products: small, owned end to end and running in production. It is an editorial, notebook-style page covering experience, open source work, projects, how I work, and the path from physics to production systems.

The site is also a working example of the rest of the delivery chain: a static build, component docs, end-to-end and visual tests, a gated CI/CD pipeline, and a hardened nginx server on hardware I run myself.

## What's inside

- **A few pages, not one.** A short Home (the headline, what I do now, a card per page and the latest posts), Work (experience, open source, projects and toolbox), About (engineering, journey and interests) and the Blog, with the contact details in the footer of every page. The menu links pages and marks the current one.
- **Bilingual, statically.** English at `/` and Brazilian Portuguese at `/pt`, each with its own root layout and correct `<html lang>`. First-time visitors are sent to their browser's language by a tiny inline script. After that, the language toggle's choice wins.
- **A blog in MDX.** Posts live in the repo as `content/blog/<slug>/en.mdx` and `pt.mdx`, with frontmatter validated by zod through [content-collections](https://www.content-collections.dev). Everything renders at build time: code is highlighted by Shiki in light and dark, and no JavaScript ships to render a post. Each language has an RSS feed at `/blog/feed.xml` and `/pt/blog/feed.xml`. The blog stays out of the menu and the footer until a post is published.
- **Content as data.** All copy lives in typed modules under `src/config/content`, one folder per locale with a file per page, behind a single `SiteContent` type. A missing translation is a type error.
- **Findable.** Every page sets its own title, description, canonical URL, Open Graph and Twitter tags and `hreflang` alternates. The sitemap lists every page with its language alternates, Home and About carry `Person` and `WebSite` structured data, and posts carry `BlogPosting`.
- **Privacy minded.** Google Analytics runs by default with ads features off, behind a notice where visitors can opt out at any time. Opting out stops tracking at once and deletes its cookies, and Global Privacy Control or Do Not Track signals keep it off. Click tracking is declarative through `data-*` attributes. Bilingual privacy policy (LGPD) at `/privacy` and `/pt/privacidade`.
- **Accessible.** axe-core runs on every page, in both languages, on desktop and mobile.
- **Documented components.** Storybook for the UI building blocks, published at [storybook.rafer.dev](https://storybook.rafer.dev).

## Analytics

Unless a visitor opts out or their browser sends a privacy signal, Google Analytics 4 receives page views, `section_view`, `select_content`, `contact_click`, `social_click`, `nav_click`, `language_change` and `theme_change`, plus the user properties `site_language` and `color_scheme`.

Two switches for the site owner, set by visiting a URL once and stripped from the address bar right away:

| URL            | Effect                                                                                                                                    |
| -------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `/?internal=1` | Tags this browser as internal traffic (`traffic_type=internal`) so GA's Internal Traffic filter can exclude it. `/?internal=0` undoes it. |
| `/?ga_debug=1` | Sends this tab's visit to GA DebugView (`debug_mode`). It ends with the tab; `/?ga_debug=0` turns it off earlier.                         |

## Architecture

```mermaid
flowchart LR
  dev[git push] --> pr{Pull request}
  pr --> checks[Checks<br/>lint · types · storybook · playwright]
  checks -->|required to merge| main[main]
  main --> deploy[Build and Deploy]
  deploy --> c2[Checks again]
  c2 --> build[Build<br/>next export · storybook · gzip -9]
  build --> stage["/srv/stage.rafer.dev"<br/>drafts shown]
  stage --> approve{Approval}
  approve -->|rsync --delete| www["/srv/rafer.dev"]
  stage --> nginx
  www --> nginx[nginx in Docker<br/>gzip_static · security headers]
  nginx --> site[rafer.dev<br/>stage.rafer.dev<br/>storybook.rafer.dev]
```

- **Build.** Next.js 15 with `output: 'export'` produces plain HTML/CSS/JS. Storybook is built alongside it, and both are pre-compressed so nginx serves `.gz` files directly.
- **Deploy.** A self-hosted GitHub Actions runner on the server pulls the build artifacts and rsyncs only what changed. It rebuilds the nginx image only when `nginx/` changes, then health-checks the live host before finishing. A missing or empty build is refused rather than deployed.
- **Stage first.** Every push to `main` goes to [stage.rafer.dev](https://stage.rafer.dev) first: the same commit, built with draft posts shown and without analytics, with its own comments service, and kept out of search engines. Production waits for an approval on the `production` environment. Running **Build and Deploy** by hand from any branch puts that branch on stage only. nginx is shared, so changes to `nginx/` take effect only when production deploys.
- **Serve.** nginx in a memory-capped container: Content Security Policy, HSTS, and long-lived caching for hashed assets. TLS terminates in front of it.

## Running locally

Requires Node 24 and pnpm 8.14.1.

```bash
pnpm install
```

Analytics env vars are validated at build time. Create `.env.local` with `NEXT_PUBLIC_GA_SRC` and `NEXT_PUBLIC_GA_TAG_ID` (any placeholder works locally).

```bash
pnpm dev
```

The site runs at http://localhost:3000; Portuguese is at `/pt`.

```bash
pnpm dev.storybook
```

Storybook runs at http://localhost:6006.

To test the real static export behind the same nginx config used in production, build it and run Playwright. The config starts the nginx test container on port 3000 via Docker Compose.

```bash
pnpm build
```

```bash
pnpm test.playwright
```

## Writing a post

Create `content/blog/<slug>/en.mdx` and `pt.mdx`. The slug is the folder name and is the same in both languages. The build fails if a language is missing, if the frontmatter is invalid, or if the two files disagree on `draft`.

```mdx
---
title: The post title
description: One or two sentences for the index, the feed and search results.
date: 2026-12-03
updated: 2026-12-10
tags: [backend, production]
draft: true
---
```

`updated` is optional. Drafts show up in `pnpm dev` and in builds made with `BLOG_DRAFTS=1`, marked as drafts and kept out of search engines. A production build leaves them out entirely. The blog specs run against a drafts build:

```bash
BLOG_DRAFTS=1 pnpm build
```

```bash
pnpm test.reset
```

```bash
pnpm test.playwright.drafts
```

`blog.empty.spec.ts` checks the site before the first post, so it changes when the first post is published.

## Quality gates

Every pull request to `main` runs the **Checks** workflow, and the same workflow runs again before every deploy.

| Job       | What it runs                                                                                                                                                                                            |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Lint      | ESLint (flat config) and `tsc --noEmit`                                                                                                                                                                 |
| Storybook | A full Storybook build                                                                                                                                                                                  |
| Test      | Playwright on desktop and mobile Chrome: sections, i18n, links, analytics consent, privacy pages, SEO, axe accessibility and full-page screenshots. A second build with blog drafts runs the blog specs |

Lint, Storybook and Test are required status checks on `main`, alongside CodeQL. Screenshot baselines are generated on CI so the rendering environment always matches. After an intentional visual change, run the Checks workflow manually with `update_snapshots` and commit the uploaded baselines.

Locally, Husky runs ESLint and Prettier on staged files, and Commitizen guides conventional commit messages.

## Project layout

```
src/
  app/
    (en)/ (pt)/        root layouts and pages per locale
    _layout/           shell: header, footer, consent banner, analytics, metadata
    _page/             page sections, one folder per page (_home, _work, _about, _blog) plus _shared
  components/          shared UI (annotations, scribbles, mockups, policy)
  config/
    content/           typed copy, one folder per locale, one file per page
    i18n.ts            locales, routes and the language redirect
    site.ts            links and site metadata
  lib/                 analytics, consent, fonts, blog, feed, seo
  stories/             Storybook stories
content/blog/          blog posts, one folder per slug with en.mdx and pt.mdx
content-collections.ts post schema, reading time and MDX compilation
tests/                 Playwright specs and screenshot baselines
nginx/                 production and test nginx images
scripts/deploy.sh      the deploy step run on the server
```

## Contributing

Spotted a bug, a typo, or a security issue? Open an issue. For code, fork from `development` and open a pull request to `main`.

## License

[CC0 1.0](./LICENSE). The code is free to reuse. The written content and personal details describe me, so please don't present them as yours.
