import Link from 'next/link'
import { OptClassName } from '@/@types/components'
import { cn } from '@/utils/cn'

import profile from '@/config/githubProfile.json'
import { Sketch } from '@/components/Sketch'

type BrandProps = OptClassName & {
  href: string
  label: string
}

// Name and avatar come from the GitHub profile (scripts/sync-github-profile.mjs).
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
    <span className="relative inline-flex items-baseline gap-3 pb-3 sm:gap-5">
      <span className="inline-block -rotate-2 font-hand text-title font-bold leading-none text-ink">
        rafer.dev
      </span>
      <span
        data-testid="github-name"
        className="hidden rotate-3 font-hand text-lead leading-none text-ink-subtle min-[480px]:inline-block"
      >
        {profile.name}
      </span>
      <Sketch
        name="graphite-swash"
        className="absolute -left-0.5 bottom-0 h-3 w-[7.5rem] sm:h-4 sm:w-[9.4rem]"
      />
    </span>
  </Link>
)

export { Brand }
