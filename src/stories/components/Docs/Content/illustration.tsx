import { OptReactCompProps } from '@/@types/components'
import { cn } from '@/utils/cn'
import { Slot } from '@radix-ui/react-slot'

const IllustrationContent = ({
  className,
  asChild,
  ...props
}: OptReactCompProps<HTMLSpanElement>) => {
  const Comp = asChild ? Slot : 'span'

  return (
    <Comp
      className={cn('!font-hand !text-lead !font-bold !text-ink', className)}
      {...props}
    />
  )
}

export { IllustrationContent }
