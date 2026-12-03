import { getContent } from '@/config/content'
import { Locale } from '@/config/i18n'
import { Annotation } from '@/components/Annotation'
import { Container } from '@/components/Container'
import { Notebook } from '@/components/Notebook'
import { Sketch } from '@/components/Sketch'

import { SectionTitle } from '../_shared/sectionHeader'

const EngineeringSection = ({ locale }: { locale: Locale }) => {
  const { engineering } = getContent(locale).about

  return (
    <section
      id="engineering"
      aria-labelledby="engineering-title"
      data-ga-section="engineering"
      className="overflow-x-clip"
    >
      <Container className="pt-16">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
          <div>
            <SectionTitle
              id="engineering-title"
              index="01"
              label={engineering.label}
              title={engineering.title}
            />
            <div className="mt-4 max-w-[33rem] space-y-3">
              {engineering.summary.map((paragraph) => (
                <p
                  key={paragraph}
                  className="font-sans text-lg leading-[1.6] text-ink-soft sm:text-[1.3125rem]"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <figure className="flex flex-col items-center lg:items-end lg:pr-6">
            <Notebook className="-rotate-[7deg]" />
            <figcaption className="relative -mt-2 flex flex-col items-center">
              <Sketch name="notebook-scratch" className="h-auto w-48" />
              <Annotation
                lines={engineering.principle}
                className="mt-4 -rotate-3 text-center text-[1.45rem] sm:text-[1.625rem]"
              />
            </figcaption>
          </figure>
        </div>
      </Container>
    </section>
  )
}

export { EngineeringSection }
