import {
  AppWindow,
  CheckCircle2,
  Cloud,
  Database,
  Layers,
  LucideIcon,
  Rocket,
  Server,
  Sparkles,
} from 'lucide-react'

import { getContent } from '@/config/content'
import { Locale } from '@/config/i18n'
import { Annotation } from '@/components/Annotation'
import { Container } from '@/components/Container'
import { Notebook } from '@/components/Notebook'
import { Sketch } from '@/components/Sketch'

import { SectionTitle } from './sectionHeader'

const icons: Record<string, LucideIcon> = {
  backend: Server,
  frontend: AppWindow,
  data: Database,
  architecture: Layers,
  cloud: Cloud,
  delivery: Rocket,
  quality: CheckCircle2,
  ai: Sparkles,
}

const EngineeringSection = ({ locale }: { locale: Locale }) => {
  const { engineering, toolbox, ui } = getContent(locale)

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      data-ga-section="about"
      className="overflow-x-clip"
    >
      <Container className="pt-16">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
          <div>
            <SectionTitle
              id="about-title"
              index="05"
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

        <h3 className="mt-14 font-sans text-[1.0625rem] font-bold text-ink-subtle">
          {ui.toolbox}
        </h3>
        <ul className="mt-2 grid grid-cols-1 gap-x-8 min-[320px]:grid-cols-2 sm:grid-cols-4">
          {toolbox.map(({ id, label, items }) => {
            const Icon = icons[id]

            return (
              <li key={id} className="py-4">
                <h4 className="flex items-center gap-2 font-hand text-[1.75rem] font-bold leading-tight text-ink-soft">
                  <Icon
                    aria-hidden="true"
                    size={18}
                    strokeWidth={1.5}
                    className="shrink-0 text-ink-subtle"
                  />
                  {label}
                </h4>
                <p className="mt-1 flex flex-wrap gap-x-3 font-sans text-base leading-6 text-ink-subtle">
                  {items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </p>
              </li>
            )
          })}
        </ul>
      </Container>
    </section>
  )
}

export { EngineeringSection }
