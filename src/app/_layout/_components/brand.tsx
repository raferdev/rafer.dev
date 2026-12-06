import Link from 'next/link'
import { OptClassName } from '@/@types/components'
import { cn } from '@/utils/cn'

import profile from '@/config/githubProfile.json'
import { Sketch } from '@/components/Sketch'

type BrandProps = OptClassName & {
  href: string
  label: string
}

const Brand = ({ href, label, className }: BrandProps) => (
  <Link
    href={href}
    aria-label={label}
    className={cn(
      'relative inline-flex shrink-0 items-center gap-2 rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pen sm:gap-5',
      className
    )}
  >
    <img
      src={profile.avatar}
      alt=""
      width={160}
      height={160}
      data-testid="github-avatar"
      className="hidden h-9 w-9 shrink-0 -rotate-3 rounded-full border-2 border-ink/80 object-cover shadow-sm min-[360px]:block sm:h-12 sm:w-12"
    />
    <span className="relative inline-flex pb-3">
      <span
        data-testid="github-name"
        className="inline-block -rotate-2 whitespace-nowrap font-hand text-body font-bold leading-none text-ink sm:text-lead"
      >
        {profile.name}
      </span>
      <Sketch
        name="graphite-swash"
        className="absolute -left-0.5 bottom-0 h-2.5 w-[85%] sm:h-3"
      />
    </span>
  </Link>
)

export { Brand }
