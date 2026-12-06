import { getContent } from '@/config/content'
import { Locale } from '@/config/i18n'

import { OpenSourceSection } from './openSourceSection'
import { ProjectsSection } from './projectsSection'
import { ToolboxSection } from './toolboxSection'
import { WorkIndex } from './workIndex'
import { WorkSection } from './workSection'

const WorkPage = ({ locale }: { locale: Locale }) => (
  <main id="main">
    <h1 className="sr-only">{getContent(locale).work.meta.title}</h1>
    <WorkIndex locale={locale} />
    <WorkSection locale={locale} />
    <OpenSourceSection locale={locale} />
    <ProjectsSection locale={locale} />
    <ToolboxSection locale={locale} />
  </main>
)

export { WorkPage }
