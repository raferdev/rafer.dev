import type { Metadata } from 'next'

import { getContent } from '@/config/content'
import { social } from '@/config/content/shared'
import { htmlLang, Locale, locales, ogLocale } from '@/config/i18n'
import { __site } from '@/config/site'

const { metadata: meta, links } = __site

type LocalePaths = Record<Locale, string>

type SeoInput = {
  locale: Locale
  paths: LocalePaths
  title?: string
  description: string
  article?: {
    publishedTime: string
    modifiedTime?: string
    tags?: string[]
  }
  noindex?: boolean
}

const absoluteUrl = (path: string) =>
  path === '/' ? meta.url : `${meta.url}${path}`

const languageAlternates = (paths: LocalePaths) => ({
  ...Object.fromEntries(
    locales.map((locale) => [htmlLang[locale], absoluteUrl(paths[locale])])
  ),
  'x-default': absoluteUrl(paths.en),
})

const seoMetadata = ({
  locale,
  paths,
  title,
  description,
  article,
  noindex,
}: SeoInput): Metadata => {
  const url = absoluteUrl(paths[locale])
  const fullTitle = title ? `${title} | ${meta.name}` : meta.name
  const images = [meta.ogImage]
  const shared = {
    url,
    title: fullTitle,
    description,
    siteName: meta.name,
    locale: ogLocale[locale],
    alternateLocale: locales
      .filter((other) => other !== locale)
      .map((other) => ogLocale[other]),
    images,
  }

  return {
    ...(title && { title }),
    description,
    alternates: {
      canonical: url,
      languages: languageAlternates(paths),
    },
    openGraph: article
      ? {
          ...shared,
          type: 'article',
          publishedTime: article.publishedTime,
          modifiedTime: article.modifiedTime,
          tags: article.tags,
          authors: [meta.url],
        }
      : { ...shared, type: 'website' },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images,
      creator: '@raferdev',
    },
    ...(noindex && { robots: { index: false, follow: true } }),
  }
}

const personId = `${meta.url}/#person`
const websiteId = `${meta.url}/#website`

const personLd = (locale: Locale) => {
  const { home, work } = getContent(locale)
  const [current] = work.experience.items

  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': personId,
    name: home.hero.name,
    alternateName: 'raferdev',
    url: meta.url,
    image: `${meta.url}/brand/charcoal-profile.webp`,
    jobTitle: current.role,
    worksFor: { '@type': 'Organization', name: current.company },
    email: 'mailto:contact@rafer.dev',
    sameAs: social.map(({ href }) => href),
    knowsAbout: work.toolbox.groups.flatMap(({ items }) => items),
  }
}

const websiteLd = (locale: Locale) => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': websiteId,
  url: meta.url,
  name: meta.name,
  description: getContent(locale).home.meta.description,
  inLanguage: htmlLang[locale],
  publisher: { '@id': personId },
  author: { '@id': personId },
  sameAs: [links.self.repository],
})

export {
  absoluteUrl,
  languageAlternates,
  personId,
  personLd,
  seoMetadata,
  websiteLd,
}
export type { LocalePaths, SeoInput }
