import { getContent } from '@/config/content'
import { Locale } from '@/config/i18n'
import { personLd } from '@/lib/seo'
import { JsonLd } from '@/components/JsonLd'

import { ContactCta } from './contactCta'
import { EngineeringSection } from './engineeringSection'
import { InterestsSection } from './interestsSection'
import { JourneySection } from './journeySection'

const AboutPage = ({ locale }: { locale: Locale }) => (
  <main id="main">
    <JsonLd data={personLd(locale)} />
    <h1 className="sr-only">{getContent(locale).about.meta.title}</h1>
    <EngineeringSection locale={locale} />
    <JourneySection locale={locale} />
    <InterestsSection locale={locale} />
    <ContactCta locale={locale} />
  </main>
)

export { AboutPage }
