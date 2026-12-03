import type { Locale } from '@/config/i18n'

import { en } from './en'
import { pt } from './pt'
import type { SiteContent } from './types'

const content: Record<Locale, SiteContent> = { en, pt }

const getContent = (locale: Locale) => content[locale]

export { getContent }
export type {
  AboutContent,
  Contribution,
  Experience,
  Footer,
  FooterLink,
  Hero,
  HomeContent,
  Interest,
  JourneyStep,
  LinkItem,
  Mockup,
  OpenSource,
  PageMeta,
  Project,
  SiteContent,
  Stat,
  Tool,
  Ui,
  WorkContent,
} from './types'
