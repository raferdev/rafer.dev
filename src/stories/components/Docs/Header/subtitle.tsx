import { OptReactCompProps } from '@/@types/components'
import { cn } from '@/utils/cn'
import { Slot } from '@radix-ui/react-slot'

const SubTitle = ({
  className,
  asChild,
  ...props
}: OptReactCompProps<HTMLHeadingElement>) => {
  const Comp = asChild ? Slot : 'h2'

  return (
    <Comp
      className={cn(
        '!m-0 !border-0 !font-sans !text-lead !font-normal !text-ink-soft',
        className
      )}
      {...props}
    />
  )
}

export { SubTitle }
