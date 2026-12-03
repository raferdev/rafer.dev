import { cn } from '@/utils/cn'

import { getContent } from '@/config/content'
import { Locale } from '@/config/i18n'
import { trackable } from '@/lib/analytics'
import { Container } from '@/components/Container'
import { Sketch } from '@/components/Sketch'

import { SectionTitle } from '../_shared/sectionHeader'

const JourneySection = ({ locale }: { locale: Locale }) => {
  const { about, ui } = getContent(locale)
  const { journey } = about

  return (
    <section
      id="journey"
      aria-labelledby="journey-title"
      data-ga-section="journey"
    >
      <Container className="grid gap-12 pt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16">
        <div>
          <SectionTitle
            id="journey-title"
            index="02"
            label={journey.label}
            title={journey.title}
          />
          <p className="mt-4 max-w-[33rem] font-sans text-lg leading-[1.6] text-ink-soft sm:text-[1.3125rem]">
            {journey.story}
          </p>

          <ul className="mt-10 flex flex-wrap items-start gap-x-16 gap-y-8">
            {journey.facts.map((fact, index) => (
              <li
                key={fact.id}
                className={cn('max-w-[12rem]', index > 0 && 'pt-5')}
              >
                <a
                  href={fact.href}
                  target="_blank"
                  rel="noreferrer"
                  {...trackable('select_content', {
                    content_type: 'profile',
                    content_id: fact.id,
                  })}
                  className="group block"
                >
                  <span className="relative inline-block px-2 font-hand text-[2.9375rem] font-bold leading-[3.375rem] text-ink">
                    {fact.value}
                    {index === 0 && (
                      <Sketch
                        name="hours-circle"
                        className="absolute -left-4 -top-4 h-[5.4rem] w-[9.5rem] -rotate-[4deg]"
                      />
                    )}
                  </span>{' '}
                  <span className="mt-1 block font-sans text-base leading-6 text-ink-subtle transition-colors group-hover:text-ink">
                    {fact.label}
                  </span>
                  <span className="sr-only"> {ui.newTab}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <ol className="pl-12 lg:pt-12">
          {journey.steps.map((step, index) => {
            const current = index === journey.steps.length - 1

            return (
              <li
                key={step.id}
                className="relative grid grid-cols-[6.75rem_minmax(0,1fr)] gap-3 py-3 sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-4"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-12 -top-1 h-[5.5rem] w-[35px] overflow-hidden"
                >
                  <Sketch name="timeline" className="h-[211px] w-[35px]" />
                </span>
                <p
                  className={cn(
                    'whitespace-nowrap pt-1.5 font-sans text-[0.95rem] font-bold leading-6 sm:text-base',
                    current ? 'text-ink' : 'text-ink-subtle'
                  )}
                >
                  {step.period}
                </p>
                <div>
                  <h3 className="font-hand text-[1.75rem] font-bold leading-tight text-ink-soft">
                    {step.title}
                  </h3>
                  <p className="mt-0.5 font-sans text-base leading-6 text-ink-subtle">
                    {step.text}
                  </p>
                </div>
              </li>
            )
          })}
        </ol>
      </Container>
    </section>
  )
}

export { JourneySection }
