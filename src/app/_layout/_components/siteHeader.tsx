import { getContent } from '@/config/content'
import { Locale, paths } from '@/config/i18n'
import { withBlog } from '@/lib/blog'
import { Container } from '@/components/Container'

import { Brand } from './brand'
import { LanguageToggle } from './languageToggle'
import { Navigation } from './navigation'
import { ThemeToggle } from './themeToggle'

// The page is a sheet in a binder: the header is the desk behind it, and the
// navigation is the row of tabs sticking up from the sheet's top edge.
const SiteHeader = ({ locale }: { locale: Locale }) => {
  const { ui } = getContent(locale)

  return (
    <header className="paper paper-desk relative z-10">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-ink focus:px-3 focus:py-2 focus:font-sans focus:text-meta focus:text-paper"
      >
        {ui.skipToContent}
      </a>
      <Container className="flex h-[4.5rem] items-center justify-between gap-3 sm:h-20 sm:gap-6">
        <Brand href={paths[locale].home} label={ui.brand.label} />
        <div className="flex items-center gap-3 sm:gap-4">
          <LanguageToggle locale={locale} label={ui.language} />
          <ThemeToggle labels={ui.theme} />
        </div>
      </Container>

      <Container className="relative">
        {/* On the smallest phones the tabs may run to the screen edge */}
        <Navigation
          items={withBlog(ui.nav)}
          label={ui.primaryNav}
          className="-mr-5 sm:mr-0"
        />
      </Container>
      {/* Top edge of the sheet: it runs in front of the tabs behind and stops at the open one */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-px bg-line"
      />
    </header>
  )
}

export { SiteHeader }
