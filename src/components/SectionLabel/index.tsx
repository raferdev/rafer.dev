import { OptChildClassNameProps } from '@/@types/components'
import { cn } from '@/utils/cn'

type SectionLabelProps = OptChildClassNameProps & {
  index?: string
}

const SectionLabel = ({ index, children, className }: SectionLabelProps) => (
  <p
    className={cn(
      'font-sans text-[1.0625rem] font-bold leading-6 text-ink-subtle',
      className
    )}
  >
    {index && <span aria-hidden="true">{index} / </span>}
    {children}
  </p>
)

export { SectionLabel }
