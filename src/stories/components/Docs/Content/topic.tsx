import { OptReactCompProps } from '@/@types/components'
import { cn } from '@/utils/cn'
import { Slot } from '@radix-ui/react-slot'

const Topic = ({
  className,
  asChild,
  ...props
}: OptReactCompProps<HTMLHeadingElement>) => {
  const Comp = asChild ? Slot : 'h3'

  return (
    <Comp
      className={cn(
        '!m-0 !w-fit !-rotate-[0.5deg] !border-0 !font-hand !text-title !font-bold !text-ink',
        className
      )}
      {...props}
    />
  )
}

export { Topic }
