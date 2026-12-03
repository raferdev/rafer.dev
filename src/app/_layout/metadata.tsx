import { Metadata, Viewport } from 'next'

import { getContent } from '@/config/content'
import { feedPath, Locale, paths } from '@/config/i18n'
import { __site } from '@/config/site'
import { themeColor } from '@/config/theme'
import { hasPosts } from '@/lib/blog'
import { seoMetadata } from '@/lib/seo'

const { metadata: meta } = __site

const buildMetadata = (locale: Locale): Metadata => ({
  metadataBase: new URL(meta.url),
  title: {
    default: meta.name,
    template: `%s | ${meta.name}`,
  },
  description: getContent(locale).home.meta.description,
  referrer: 'origin-when-cross-origin',
  keywords: [
    'Rafael Fernandes',
    'Raferdev',
    'Product Engineer',
    'Software Engineer',
    'Backend',
    'System Design',
    'Full Stack',
    'Node.js',
    'TypeScript',
    'NestJS',
    'Java',
    'React',
    'Next.js',
    'Open Source',
  ],
  authors: [
    {
      name: 'raferdev',
      url: meta.url,
    },
  ],
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  creator: '@raferdev',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '32x32' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-touch-icon.png',
  },
  robots: {
    index: true,
    follow: true,
  },
  manifest: '/manifest.webmanifest',
})

type ContentPage = 'home' | 'work' | 'about' | 'blog'

const pageMetadata = (locale: Locale, page: ContentPage): Metadata => {
  const content = getContent(locale)[page]

  return seoMetadata({
    locale,
    paths: { en: paths.en[page], pt: paths.pt[page] },
    title: 'title' in content.meta ? content.meta.title : undefined,
    description: content.meta.description,
    ...(page === 'blog' && { feed: feedPath(locale), noindex: !hasPosts() }),
  })
}

const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: themeColor.light },
    { media: '(prefers-color-scheme: dark)', color: themeColor.dark },
  ],
}

export { buildMetadata, pageMetadata, viewport }
