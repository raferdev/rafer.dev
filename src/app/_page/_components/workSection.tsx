import { getContent } from '@/config/content'
import { Locale } from '@/config/i18n'
import { Container } from '@/components/Container'

import { ExperienceRow } from './experienceRow'
import { SectionHeader } from './sectionHeader'

const WorkSection = ({ locale }: { locale: Locale }) => {
  const { experience, work, ui } = getContent(locale)

  return (
    <section id="work" aria-labelledby="work-title" data-ga-section="work">
      <Container>
        <SectionHeader
          id="work-title"
          index="02"
          label={work.label}
          title={work.title}
          intro={work.intro}
        />

        <div className="mt-6 pl-12 sm:pl-14">
          <ol>
            {experience.map((item) => (
              <ExperienceRow key={item.id} item={item} stackLabel={ui.stack} />
            ))}
          </ol>
        </div>
      </Container>
    </section>
  )
}

export { WorkSection }
