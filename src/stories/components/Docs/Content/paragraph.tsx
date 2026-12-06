import { OptReactCompProps } from '@/@types/components'
import { cn } from '@/utils/cn'
import { Slot } from '@radix-ui/react-slot'

const Paragraph = ({
  className,
  asChild,
  ...props
}: OptReactCompProps<HTMLParagraphElement>) => {
  const Comp = asChild ? Slot : 'p'

  return (
    <Comp
      className={cn(
        '!ml-2 !font-sans !text-body !font-normal !text-ink-soft',
        className
      )}
      {...props}
    />
  )
}

export { Paragraph }
