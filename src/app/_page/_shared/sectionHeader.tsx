import { cn } from '@/utils/cn'

import { Annotation } from '@/components/Annotation'
import { SectionLabel } from '@/components/SectionLabel'
import { Sketch } from '@/components/Sketch'

type SectionTitleProps = {
  id: string
  index: string
  label: string
  title: string
  className?: string
}

const SectionTitle = ({
  id,
  index,
  label,
  title,
  className,
}: SectionTitleProps) => (
  <div className={className}>
    <SectionLabel index={index}>{label}</SectionLabel>
    <h2
      id={id}
      className="graphite mt-2 w-fit -rotate-1 font-hand text-title font-bold text-ink"
    >
      {title}
    </h2>
  </div>
)

type SectionHeaderProps = SectionTitleProps & {
  intro: string[]
}

const SectionHeader = ({ intro, className, ...title }: SectionHeaderProps) => (
  <div
    className={cn(
      'flex flex-col gap-6 pt-12 md:flex-row md:items-end md:justify-between md:pt-16',
      className
    )}
  >
    <SectionTitle {...title} />
    <div className="relative self-end pr-2 md:mb-2 md:pl-20">
      <Sketch
        name="note-arrow"
        className="absolute -bottom-8 left-0 hidden md:block"
      />
      <Annotation lines={intro} className="rotate-[4deg]" />
    </div>
  </div>
)

export { SectionHeader, SectionTitle }
