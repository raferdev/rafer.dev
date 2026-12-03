import Link from 'next/link'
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

        <div className="space-y-5 lg:pt-12">
          {journey.chapters.map(({ period, text }) => (
            <p
              key={period}
              className="grid grid-cols-[4.5rem_minmax(0,1fr)] items-baseline gap-4 sm:grid-cols-[5.5rem_minmax(0,1fr)]"
            >
              <span className="inline-block w-fit -rotate-3 font-hand text-[1.75rem] font-bold leading-none text-ink-subtle sm:text-[2rem]">
                {period}
              </span>
              <span className="font-sans text-lg leading-[1.6] text-ink-soft sm:text-[1.3125rem]">
                {text}
              </span>
            </p>
          ))}
          <p className="pl-[5.5rem] sm:pl-[6.5rem]">
            <Link
              href={journey.timeline.href}
              className="relative inline-block pb-2 font-sans text-lg font-bold text-pen hover:text-ink"
            >
              {journey.timeline.label} <span aria-hidden="true">→</span>
              <Sketch
                name="pencil-dash"
                className="absolute bottom-0 left-0 h-[0.8rem] w-full"
              />
            </Link>
          </p>
        </div>
      </Container>
    </section>
  )
}

export { JourneySection }
