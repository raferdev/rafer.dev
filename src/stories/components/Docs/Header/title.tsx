import { OptReactCompProps } from '@/@types/components'
import { cn } from '@/utils/cn'
import { Slot } from '@radix-ui/react-slot'

const Title = ({
  className,
  asChild,
  ...props
}: OptReactCompProps<HTMLHeadingElement>) => {
  const Comp = asChild ? Slot : 'h1'

  return (
    <Comp
      className={cn(
        '!m-0 !w-fit !-rotate-1 !border-0 !font-hand !text-display !font-bold !text-ink',
        className
      )}
      {...props}
    />
  )
}

export { Title }
