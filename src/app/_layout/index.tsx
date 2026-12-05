import './global.css'

import { cn } from '@/utils/cn'

import { getContent } from '@/config/content'
import { htmlLang, languageRedirect, Locale, paths } from '@/config/i18n'
import { themeInit } from '@/config/theme'
import { fontHand, fontMono, fontSans } from '@/lib/fonts'
import { DevTools } from '@/components/DevTools'

import { ConsentBanner } from './_components/consentBanner'
import { SiteFooter } from './_components/siteFooter'
import { SiteHeader } from './_components/siteHeader'
import { Analytics } from './analytics'

type RootLayoutProps = {
  locale: Locale
  children: React.ReactNode
}

const RootLayout = ({ locale, children }: RootLayoutProps) => {
  const { ui } = getContent(locale)

  return (
    <html lang={htmlLang[locale]} suppressHydrationWarning>
      <head>
        {locale === 'en' && (
          <script dangerouslySetInnerHTML={{ __html: languageRedirect }} />
        )}
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body
        className={cn(
          'min-h-screen font-sans text-ink antialiased',
          fontSans.variable,
          fontMono.variable,
          fontHand.variable
        )}
      >
        <svg
          aria-hidden="true"
          width="0"
          height="0"
          className="absolute"
          focusable="false"
        >
          <filter id="graphite" x="-3%" y="-3%" width="106%" height="110%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.9"
              numOctaves={2}
              seed={4}
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale={1.6}
              xChannelSelector="R"
              yChannelSelector="G"
              result="rough"
            />
            <feColorMatrix
              in="noise"
              type="matrix"
              values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.5 1.5"
              result="holes"
            />
            <feComposite in="rough" in2="holes" operator="in" />
          </filter>
        </svg>

        <SiteHeader locale={locale} />
        {children}
        <SiteFooter locale={locale} />

        <ConsentBanner
          region={ui.privacyChoices}
          policyHref={paths[locale].privacy}
          {...ui.consent}
        />
        <Analytics />
        <DevTools />
      </body>
    </html>
  )
}

export { buildMetadata, pageMetadata, viewport } from './metadata'

export { RootLayout }
