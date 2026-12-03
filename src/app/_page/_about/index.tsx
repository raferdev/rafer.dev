import { getContent } from '@/config/content'
import { Locale } from '@/config/i18n'

import { ContactCta } from './contactCta'
import { EngineeringSection } from './engineeringSection'
import { InterestsSection } from './interestsSection'
import { JourneySection } from './journeySection'

const AboutPage = ({ locale }: { locale: Locale }) => (
  <main id="main">
    <h1 className="sr-only">{getContent(locale).about.meta.title}</h1>
    <EngineeringSection locale={locale} />
    <JourneySection locale={locale} />
    <InterestsSection locale={locale} />
    <ContactCta locale={locale} />
  </main>
)

export { AboutPage }
