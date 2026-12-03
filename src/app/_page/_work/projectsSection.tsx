import { ArrowUpRight } from 'lucide-react'

import { getContent } from '@/config/content'
import { Locale } from '@/config/i18n'
import { trackable } from '@/lib/analytics'
import { Container } from '@/components/Container'
import { Sketch } from '@/components/Sketch'

import { SectionHeader } from '../_shared/sectionHeader'
import { ProjectRow } from './projectRow'

const ProjectsSection = ({ locale }: { locale: Locale }) => {
  const { work, ui } = getContent(locale)
  const { projects } = work

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      data-ga-section="projects"
    >
      <Container>
        <SectionHeader
          id="projects-title"
          index="03"
          label={projects.label}
          title={projects.title}
          intro={projects.intro}
        />

        <ol className="mt-4">
          {projects.items.map((project) => (
            <ProjectRow key={project.id} project={project} ui={ui} />
          ))}
        </ol>

        <div className="relative max-w-2xl pb-6 pl-4">
          <p className="rotate-[1.5deg] font-hand text-[1.625rem] leading-snug text-ink-subtle">
            {projects.archive.text}{' '}
            <a
              href={projects.archive.href}
              target="_blank"
              rel="noreferrer"
              {...trackable('select_content', {
                content_type: 'profile',
                content_id: 'archive',
              })}
              className="inline-flex items-center gap-1 font-bold text-pen underline decoration-ink-subtle decoration-1 underline-offset-[6px] hover:text-ink"
            >
              {projects.archive.label}
              <ArrowUpRight aria-hidden="true" size={18} strokeWidth={1.75} />
              <span className="sr-only"> {ui.newTab}</span>
            </a>
          </p>
          <Sketch
            name="rubbing-signoff"
            className="absolute -bottom-1 right-8 hidden sm:block"
          />
        </div>
      </Container>
    </section>
  )
}

export { ProjectsSection }
