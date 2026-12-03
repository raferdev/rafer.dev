import { getContent } from '@/config/content'
import { Locale } from '@/config/i18n'
import { Container } from '@/components/Container'

import { SectionHeader } from '../_shared/sectionHeader'
import { ExperienceRow } from './experienceRow'

const WorkSection = ({ locale }: { locale: Locale }) => {
  const { work, ui } = getContent(locale)
  const { experience } = work

  return (
    <section id="work" aria-labelledby="work-title" data-ga-section="work">
      <Container>
        <SectionHeader
          id="work-title"
          index="01"
          label={experience.label}
          title={experience.title}
          intro={experience.intro}
        />

        <div className="mt-6 pl-12 sm:pl-14">
          <ol>
            {experience.items.map((item) => (
              <ExperienceRow
                key={item.id}
                item={item}
                stackLabel={ui.stack}
                newTab={ui.newTab}
              />
            ))}
          </ol>
        </div>
      </Container>
    </section>
  )
}

export { WorkSection }
