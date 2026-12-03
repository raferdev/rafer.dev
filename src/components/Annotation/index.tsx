import { OptClassName } from '@/@types/components'
import { cn } from '@/utils/cn'

import { Sketch } from '@/components/Sketch'

type AnnotationProps = OptClassName & {
  lines: string[]
  underline?: boolean
}

const Annotation = ({
  lines,
  underline = false,
  className,
}: AnnotationProps) => (
  <p
    className={cn(
      'relative inline-block font-hand text-[1.625rem] leading-none text-ink-subtle',
      underline && 'pb-4',
      className
    )}
  >
    {lines.map((line) => (
      <span key={line} className="block whitespace-nowrap">
        {line}
      </span>
    ))}
    {underline && (
      <Sketch
        name="graphite-swash"
        className="absolute bottom-0 left-0 h-3 w-full"
      />
    )}
  </p>
)

export { Annotation }
