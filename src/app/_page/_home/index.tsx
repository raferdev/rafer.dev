import { Locale } from '@/config/i18n'
import { personLd, websiteLd } from '@/lib/seo'
import { JsonLd } from '@/components/JsonLd'

import { HeroSection } from './heroSection'
import { LatestPosts } from './latestPosts'
import { PagesSection } from './pagesSection'

const HomePage = ({ locale }: { locale: Locale }) => (
  <main id="main">
    <JsonLd data={personLd(locale)} />
    <JsonLd data={websiteLd(locale)} />
    <HeroSection locale={locale} />
    <PagesSection locale={locale} />
    <LatestPosts locale={locale} />
  </main>
)

export { HomePage }
