import { MetadataRoute } from 'next'

import { locales, Page, pages, paths } from '@/config/i18n'
import { absoluteUrl, languageAlternates } from '@/lib/seo'

const dynamic = 'force-static'

const priority: Record<Page, number> = {
  home: 1,
  work: 0.8,
  about: 0.7,
  privacy: 0.3,
}

const sitemap = (): MetadataRoute.Sitemap =>
  pages.flatMap((page) => {
    const pagePaths = { en: paths.en[page], pt: paths.pt[page] }

    return locales.map((locale) => ({
      url: absoluteUrl(pagePaths[locale]),
      changeFrequency: 'monthly' as const,
      priority: priority[page],
      alternates: { languages: languageAlternates(pagePaths) },
    }))
  })

export { dynamic }

export default sitemap
