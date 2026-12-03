import { MetadataRoute } from 'next'

import { locales, Page, pages, paths, postPath } from '@/config/i18n'
import { getPosts, hasPosts, lastModified } from '@/lib/blog'
import { absoluteUrl, languageAlternates } from '@/lib/seo'

const dynamic = 'force-static'

const priority: Record<Page, number> = {
  home: 1,
  work: 0.8,
  about: 0.7,
  blog: 0.6,
  privacy: 0.3,
}

const pageEntries = (): MetadataRoute.Sitemap =>
  pages
    .filter((page) => page !== 'blog' || hasPosts())
    .flatMap((page) => {
      const pagePaths = { en: paths.en[page], pt: paths.pt[page] }

      return locales.map((locale) => ({
        url: absoluteUrl(pagePaths[locale]),
        changeFrequency: 'monthly' as const,
        priority: priority[page],
        alternates: { languages: languageAlternates(pagePaths) },
      }))
    })

const postEntries = (): MetadataRoute.Sitemap =>
  locales.flatMap((locale) =>
    getPosts(locale)
      .filter((post) => !post.draft)
      .map((post) => {
        const postPaths = {
          en: postPath('en', post.slug),
          pt: postPath('pt', post.slug),
        }

        return {
          url: absoluteUrl(postPaths[locale]),
          lastModified: lastModified(post),
          changeFrequency: 'yearly' as const,
          priority: 0.6,
          alternates: { languages: languageAlternates(postPaths) },
        }
      })
  )

const sitemap = (): MetadataRoute.Sitemap => [
  ...pageEntries(),
  ...postEntries(),
]

export { dynamic }

export default sitemap
