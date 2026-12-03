import { Locale } from '@/config/i18n'

import { HeroSection } from './heroSection'

const HomePage = ({ locale }: { locale: Locale }) => (
  <main id="main">
    <HeroSection locale={locale} />
  </main>
)

export { HomePage }
