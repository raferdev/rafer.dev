import { getContent } from '@/config/content'
import { Locale } from '@/config/i18n'
import { trackable } from '@/lib/analytics'
import { Container } from '@/components/Container'

// A short table of contents for Work, so visitors who came for the open source
// or the projects can skip the résumé timeline.
const WorkIndex = ({ locale }: { locale: Locale }) => {
  const { work } = getContent(locale)
  const items = [
    { id: 'work', label: work.experience.label },
    { id: 'open-source', label: work.openSource.label },
    { id: 'projects', label: work.projects.label },
    { id: 'toolbox', label: work.toolbox.label },
  ]

  return (
    <Container>
      <nav aria-label={work.index} className="pt-8">
        <ul className="flex flex-wrap items-center gap-x-1 gap-y-2 font-sans text-meta text-ink-soft">
          {items.map(({ id, label }, position) => (
            <li key={id} className="flex items-center gap-x-1">
              {position > 0 && (
                <span aria-hidden="true" className="text-ink-subtle">
                  ·
                </span>
              )}
              <a
                href={`#${id}`}
                {...trackable('nav_click', { section: id })}
                className="rounded px-1 underline decoration-line underline-offset-4 hover:text-pen hover:decoration-pen focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pen"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </Container>
  )
}

export { WorkIndex }
