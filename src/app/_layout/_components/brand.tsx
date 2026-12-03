import Link from 'next/link'
import { OptClassName } from '@/@types/components'
import { cn } from '@/utils/cn'

import { Sketch } from '@/components/Sketch'

type BrandProps = OptClassName & {
  href: string
  label: string
  note: string
}

const Brand = ({ href, label, note, className }: BrandProps) => (
  <Link
    href={href}
    aria-label={label}
    className={cn(
      'relative inline-flex shrink-0 items-baseline gap-3 rounded-sm pb-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pen sm:gap-5',
      className
    )}
  >
    <span className="inline-block -rotate-2 font-hand text-[2.25rem] font-bold leading-none text-ink sm:text-[2.75rem]">
      rafer.dev
    </span>
    <span className="hidden rotate-3 font-hand text-[1.375rem] leading-none text-ink-subtle min-[400px]:inline-block sm:text-[1.625rem]">
      {note}
    </span>
    <Sketch
      name="graphite-swash"
      className="absolute -left-0.5 bottom-0 h-3 w-[7.5rem] sm:h-4 sm:w-[9.4rem]"
    />
  </Link>
)

export { Brand }
