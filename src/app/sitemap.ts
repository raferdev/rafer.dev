import { MetadataRoute } from 'next'

import { locales, Page, pages, paths } from '@/config/i18n'
import { __site } from '@/config/site'

const { url } = __site.metadata

const dynamic = 'force-static'

const priority: Record<Page, number> = {
  home: 1,
  work: 0.8,
  about: 0.7,
  privacy: 0.3,
}

const sitemap = (): MetadataRoute.Sitemap =>
  locales.flatMap((locale) =>
    pages.map((page) => ({
      url: `${url}${paths[locale][page] === '/' ? '' : paths[locale][page]}`,
      lastModified: new Date(),
      changeFrequency: 'yearly' as const,
      priority: priority[page],
    }))
  )

export { dynamic }

export default sitemap
