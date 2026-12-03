import { allPosts, type Post } from 'content-collections'

import { htmlLang, Locale, locales } from '@/config/i18n'

const EMPTY_SLUG = '_'

const showDrafts =
  process.env.NODE_ENV !== 'production' || process.env.BLOG_DRAFTS === '1'

const assertPairs = (posts: Post[]) => {
  const slugs = new Set(posts.map(({ slug }) => slug))

  slugs.forEach((slug) => {
    const versions = posts.filter((post) => post.slug === slug)
    const missing = locales.filter(
      (locale) => !versions.some((post) => post.locale === locale)
    )

    if (missing.length) {
      throw new Error(
        `content/blog/${slug} is missing ${missing
          .map((locale) => `${locale}.mdx`)
          .join(' and ')}: every post needs both languages`
      )
    }

    const drafts = new Set(versions.map(({ draft }) => draft))
    if (drafts.size > 1) {
      throw new Error(
        `content/blog/${slug}: en.mdx and pt.mdx disagree on draft`
      )
    }
  })

  return posts
}

const visible = assertPairs(allPosts)
  .filter((post) => showDrafts || !post.draft)
  .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug))

const getPosts = (locale: Locale) =>
  visible.filter((post) => post.locale === locale)

const getPost = (locale: Locale, slug: string) =>
  getPosts(locale).find((post) => post.slug === slug)

const hasPosts = () => visible.length > 0

const withBlog = <T extends { id: string }>(items: T[]) =>
  hasPosts() ? items : items.filter(({ id }) => id !== 'blog')

const postParams = () => {
  const slugs = Array.from(new Set(visible.map(({ slug }) => slug)))
  return (slugs.length ? slugs : [EMPTY_SLUG]).map((slug) => ({ slug }))
}

const lastModified = (post: Post) => post.updated ?? post.date

const formatDate = (locale: Locale, date: string) =>
  new Intl.DateTimeFormat(htmlLang[locale], {
    dateStyle: 'long',
    timeZone: 'UTC',
  }).format(new Date(`${date}T00:00:00Z`))

export {
  formatDate,
  getPost,
  getPosts,
  hasPosts,
  lastModified,
  postParams,
  withBlog,
}
export type { Post }
