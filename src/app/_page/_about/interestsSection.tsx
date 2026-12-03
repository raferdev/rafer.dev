import { Atom, Crown, Footprints, LucideIcon, Music } from 'lucide-react'

import { getContent } from '@/config/content'
import { Locale } from '@/config/i18n'
import { trackable } from '@/lib/analytics'
import { Container } from '@/components/Container'

import { SectionTitle } from '../_shared/sectionHeader'

const icons: Record<string, LucideIcon> = {
  chess: Crown,
  running: Footprints,
  guitar: Music,
  physics: Atom,
}

const InterestsSection = ({ locale }: { locale: Locale }) => {
  const { about, ui } = getContent(locale)
  const { outside } = about

  return (
    <section aria-labelledby="interests-title" data-ga-section="interests">
      <Container className="pb-8 pt-16">
        <SectionTitle
          id="interests-title"
          index="03"
          label={outside.label}
          title={outside.title}
        />

        <ul className="mt-8 grid gap-8 sm:grid-cols-2 xl:grid-cols-4 xl:gap-10">
          {outside.items.map(({ id, title, description, href }) => {
            const Icon = icons[id]

            return (
              <li key={id} className="flex gap-4">
                <Icon
                  aria-hidden="true"
                  size={26}
                  strokeWidth={1.25}
                  className="mt-1 shrink-0 text-ink-subtle"
                />
                <div>
                  <h3 className="font-hand text-[1.75rem] font-bold leading-tight text-ink-soft">
                    {href ? (
                      <a
                        href={href}
                        target="_blank"
                        rel="noreferrer"
                        className="underline decoration-ink-subtle decoration-1 underline-offset-[6px] transition-colors hover:text-ink"
                        {...trackable('select_content', {
                          content_type: 'interest',
                          content_id: id,
                        })}
                      >
                        {title}
                        <span className="sr-only"> {ui.newTab}</span>
                      </a>
                    ) : (
                      title
                    )}
                  </h3>
                  <p className="mt-1 font-sans text-base leading-6 text-ink-subtle">
                    {description}
                  </p>
                </div>
              </li>
            )
          })}
        </ul>
      </Container>
    </section>
  )
}

export { InterestsSection }
