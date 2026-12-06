import { getContent } from '@/config/content'
import { Locale, paths } from '@/config/i18n'
import { withBlog } from '@/lib/blog'
import { Container } from '@/components/Container'

import { Brand } from './brand'
import { HeaderShell } from './headerShell'
import { LanguageToggle } from './languageToggle'
import { Listening } from './listening'
import { Navigation } from './navigation'
import { TableOfContents } from './tableOfContents'
import { ThemeToggle } from './themeToggle'

const SiteHeader = ({ locale }: { locale: Locale }) => {
  const { ui } = getContent(locale)

  return (
    <HeaderShell>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-ink focus:px-3 focus:py-2 focus:font-sans focus:text-meta focus:text-paper"
      >
        {ui.skipToContent}
      </a>
      <Container className="flex flex-wrap items-center gap-x-2 pt-2 min-[360px]:gap-x-3 sm:gap-x-6 xl:grid xl:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
        <div className="flex h-14 items-center gap-1 sm:gap-3 xl:h-16">
          <Brand href={paths[locale].home} label={ui.brand.label} />
          <Listening labels={ui.listening} policyHref={paths[locale].privacy} />
        </div>

        <Navigation
          items={withBlog(ui.nav)}
          label={ui.primaryNav}
          className="order-last -mx-5 w-[calc(100%+2.5rem)] px-5 pb-2 sm:-mx-8 sm:w-[calc(100%+4rem)] sm:px-8 xl:order-none xl:mx-0 xl:w-auto xl:flex-1 xl:px-0 xl:pb-0"
        />

        <div className="ml-auto flex h-14 items-center justify-end gap-2 min-[360px]:gap-3 sm:gap-4 xl:ml-0 xl:h-16">
          <TableOfContents label={ui.toc} className="hidden sm:block" />
          <LanguageToggle locale={locale} label={ui.language} />
          <ThemeToggle labels={ui.theme} />
        </div>

        <TableOfContents
          label={ui.toc}
          className="order-last w-full pb-3 sm:hidden [&>button]:w-full [&>div]:left-0 [&_ol]:w-full"
        />
      </Container>
    </HeaderShell>
  )
}

export { SiteHeader }
