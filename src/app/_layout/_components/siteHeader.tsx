import { getContent } from '@/config/content'
import { Locale, paths } from '@/config/i18n'
import { withBlog } from '@/lib/blog'
import { Container } from '@/components/Container'

import { Brand } from './brand'
import { LanguageToggle } from './languageToggle'
import { Navigation } from './navigation'
import { ThemeToggle } from './themeToggle'

const SiteHeader = ({ locale }: { locale: Locale }) => {
  const { ui } = getContent(locale)

  return (
    <header className="sticky -top-[5.5rem] z-40 bg-paper">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-ink focus:px-3 focus:py-2 focus:font-sans focus:text-sm focus:text-paper"
      >
        {ui.skipToContent}
      </a>
      <Container className="flex h-[5.5rem] items-center justify-between gap-6">
        <Brand
          href={paths[locale].home}
          label={ui.brand.label}
          note={ui.brand.note}
        />
        <div className="flex items-center gap-4">
          <LanguageToggle locale={locale} label={ui.language} />
          <ThemeToggle labels={ui.theme} />
        </div>
      </Container>

      <div className="supports-[backdrop-filter]:bg-paper-card/85 border-b border-line bg-paper-card/95 backdrop-blur">
        <Container className="flex h-12 items-center gap-5">
          <Navigation
            items={withBlog(ui.nav)}
            label={ui.primaryNav}
            className="min-w-0 flex-1"
          />
        </Container>
      </div>
    </header>
  )
}

export { SiteHeader }
