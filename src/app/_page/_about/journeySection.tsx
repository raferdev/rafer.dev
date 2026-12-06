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
      <Container className="grid gap-12 pt-12 md:pt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16">
        <div>
          <SectionTitle
            id="journey-title"
            index="02"
            label={journey.label}
            title={journey.title}
          />
          <p className="mt-4 max-w-[33rem] font-sans text-body text-ink-soft">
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
                  <span className="relative inline-block px-2 font-hand text-title font-bold text-ink">
                    {fact.value}
                    {index === 0 && (
                      <Sketch
                        name="hours-circle"
                        className="absolute -left-2 -top-3 h-[4.75rem] w-[8.75rem] -rotate-[4deg] sm:-left-4 sm:-top-4 sm:h-[5.4rem] sm:w-[9.5rem]"
                      />
                    )}
                  </span>{' '}
                  <span
                    className={cn(
                      'mt-1 block font-sans text-meta leading-6 text-ink-subtle transition-colors group-hover:text-ink',
                      index === 0 && 'mt-5 sm:mt-1'
                    )}
                  >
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
              <span className="inline-block w-fit -rotate-3 font-hand text-lead font-bold leading-none text-ink-soft">
                {period}
              </span>
              <span className="font-sans text-body text-ink-soft">{text}</span>
            </p>
          ))}
          <p className="pl-[5.5rem] sm:pl-[6.5rem]">
            <Link
              href={journey.timeline.href}
              className="relative inline-block pb-2 font-sans text-body font-bold text-pen hover:text-ink"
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
