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
import { Container } from '@/components/Container'

import { SectionTitle } from '../_shared/sectionHeader'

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

const ToolboxSection = ({ locale }: { locale: Locale }) => {
  const { toolbox } = getContent(locale).work

  return (
    <section
      id="toolbox"
      aria-labelledby="toolbox-title"
      data-ga-section="toolbox"
      className="overflow-x-clip"
    >
      <Container className="pb-8 pt-16">
        <SectionTitle
          id="toolbox-title"
          index="04"
          label={toolbox.label}
          title={toolbox.title}
        />

        <ul className="mt-6 grid grid-cols-1 gap-x-8 min-[320px]:grid-cols-2 sm:grid-cols-4">
          {toolbox.groups.map(({ id, label, items }) => {
            const Icon = icons[id]

            return (
              <li key={id} className="py-4">
                <h3 className="flex items-center gap-2 font-hand text-[1.75rem] font-bold leading-tight text-ink-soft">
                  <Icon
                    aria-hidden="true"
                    size={18}
                    strokeWidth={1.5}
                    className="shrink-0 text-ink-subtle"
                  />
                  {label}
                </h3>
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

export { ToolboxSection }
