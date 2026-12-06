import { OptReactCompProps } from '@/@types/components'
import { cn } from '@/utils/cn'
import { Slot } from '@radix-ui/react-slot'

const SubTopic = ({
  className,
  asChild,
  ...props
}: OptReactCompProps<HTMLHeadingElement>) => {
  const Comp = asChild ? Slot : 'h4'

  return (
    <Comp
      className={cn(
        '!m-0 !ml-2 !border-0 !font-sans !text-lead !font-bold !text-ink',
        className
      )}
      {...props}
    />
  )
}

export { SubTopic }
