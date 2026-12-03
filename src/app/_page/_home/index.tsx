import { Locale } from '@/config/i18n'
import { personLd, websiteLd } from '@/lib/seo'
import { JsonLd } from '@/components/JsonLd'

import { HeroSection } from './heroSection'

const HomePage = ({ locale }: { locale: Locale }) => (
  <main id="main">
    <JsonLd data={personLd(locale)} />
    <JsonLd data={websiteLd(locale)} />
    <HeroSection locale={locale} />
  </main>
)

export { HomePage }
