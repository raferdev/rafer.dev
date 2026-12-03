const locales = ['en', 'pt'] as const

type Locale = (typeof locales)[number]

const htmlLang: Record<Locale, string> = { en: 'en', pt: 'pt-BR' }
const ogLocale: Record<Locale, string> = { en: 'en_US', pt: 'pt_BR' }

const paths = {
  en: {
    home: '/',
    work: '/work',
    about: '/about',
    blog: '/blog',
    privacy: '/privacy',
  },
  pt: {
    home: '/pt',
    work: '/pt/trabalho',
    about: '/pt/sobre',
    blog: '/pt/blog',
    privacy: '/pt/privacidade',
  },
} satisfies Record<Locale, Record<string, string>>

type Page = keyof (typeof paths)['en']

const pages = Object.keys(paths.en) as Page[]

const pageAnchor = (locale: Locale, page: Page, id: string) =>
  `${paths[locale][page]}#${id}`

const pageOf = (pathname: string) => {
  const path = pathname.replace(/\/$/, '') || '/'

  for (const locale of locales) {
    const page = pages.find((key) => paths[locale][key] === path)
    if (page) return { locale, page }
  }

  return null
}

const postPath = (locale: Locale, slug: string) =>
  `${paths[locale].blog}/${slug}`

const feedPath = (locale: Locale) => `${paths[locale].blog}/feed.xml`

const postOf = (pathname: string) => {
  const path = pathname.replace(/\/$/, '')

  for (const locale of locales) {
    const prefix = `${paths[locale].blog}/`
    const slug = path.startsWith(prefix) ? path.slice(prefix.length) : ''
    if (slug && !slug.includes('/')) return { locale, slug }
  }

  return null
}

const counterpart = (pathname: string, target: Locale) => {
  const page = pageOf(pathname)
  if (page) return paths[target][page.page]

  const post = postOf(pathname)
  if (post) return postPath(target, post.slug)

  return paths[target].home
}

const LANGUAGE_KEY = 'rafer.lang'

const languageRedirect = `(function () {
  try {
    if (location.pathname !== '/') return;
    var saved = localStorage.getItem('${LANGUAGE_KEY}');
    if (saved === 'en') return;
    if (saved === 'pt') return location.replace('/pt' + location.hash);
    var langs = navigator.languages && navigator.languages.length
      ? navigator.languages
      : [navigator.language || ''];
    for (var i = 0; i < langs.length; i++) {
      var lang = String(langs[i]).toLowerCase();
      if (lang.indexOf('pt') === 0) return location.replace('/pt' + location.hash);
      if (lang.indexOf('en') === 0) return;
    }
  } catch (e) {}
})();`

export {
  counterpart,
  feedPath,
  htmlLang,
  LANGUAGE_KEY,
  languageRedirect,
  locales,
  ogLocale,
  pageAnchor,
  pageOf,
  pages,
  paths,
  postOf,
  postPath,
}
export type { Locale, Page }
