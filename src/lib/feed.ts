import { getContent } from '@/config/content'
import { feedPath, htmlLang, Locale, paths, postPath } from '@/config/i18n'
import { __site } from '@/config/site'
import { getPosts, lastModified } from '@/lib/blog'
import { absoluteUrl } from '@/lib/seo'

const escapeXml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')

const rssDate = (date: string) => new Date(`${date}T00:00:00Z`).toUTCString()

const feedXml = (locale: Locale) => {
  const { blog } = getContent(locale)
  const posts = getPosts(locale)
  const latest = posts.map(lastModified).sort().at(-1)

  const items = posts.map((post) => {
    const url = absoluteUrl(postPath(locale, post.slug))
    const categories = post.tags.map(
      (tag) => `      <category>${escapeXml(tag)}</category>`
    )

    return [
      '    <item>',
      `      <title>${escapeXml(post.title)}</title>`,
      `      <link>${url}</link>`,
      `      <guid isPermaLink="true">${url}</guid>`,
      `      <pubDate>${rssDate(post.date)}</pubDate>`,
      `      <description>${escapeXml(post.description)}</description>`,
      ...categories,
      '    </item>',
    ].join('\n')
  })

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    '  <channel>',
    `    <title>${escapeXml(
      `${blog.meta.title} | ${__site.metadata.name}`
    )}</title>`,
    `    <link>${absoluteUrl(paths[locale].blog)}</link>`,
    `    <description>${escapeXml(blog.meta.description)}</description>`,
    `    <language>${htmlLang[locale]}</language>`,
    `    <atom:link href="${absoluteUrl(
      feedPath(locale)
    )}" rel="self" type="application/rss+xml"/>`,
    ...(latest
      ? [`    <lastBuildDate>${rssDate(latest)}</lastBuildDate>`]
      : []),
    ...items,
    '  </channel>',
    '</rss>',
    '',
  ].join('\n')
}

const feedResponse = (locale: Locale) =>
  new Response(feedXml(locale), {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  })

export { feedResponse, feedXml }
