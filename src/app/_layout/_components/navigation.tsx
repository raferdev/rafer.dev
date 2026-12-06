'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { OptClassName } from '@/@types/components'
import { cn } from '@/utils/cn'

import type { LinkItem } from '@/config/content'
import { paths } from '@/config/i18n'
import { trackable } from '@/lib/analytics'

type NavigationProps = OptClassName & {
  items: LinkItem[]
  label: string
}

const homes: string[] = Object.values(paths).map(({ home }) => home)

const normalize = (path: string) => path.replace(/\/$/, '') || '/'

// Home only matches itself, every other tab also covers the pages under it.
const isActive = (pathname: string, href: string) => {
  const path = normalize(pathname)
  if (homes.includes(href)) return path === href
  return path === href || path.startsWith(`${href}/`)
}

/**
 * Binder tabs. The open tab is cut from the same sheet as the page and runs
 * straight into it; the others sit a little lower, one shade darker, tucked
 * behind the sheet's top edge.
 */
const Navigation = ({ items, label, className }: NavigationProps) => {
  const pathname = usePathname() ?? ''

  return (
    <nav
      aria-label={label}
      className={cn(
        'overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
        className
      )}
    >
      <ul className="flex items-end gap-0.5 whitespace-nowrap pt-1 font-sans text-body min-[360px]:gap-1 min-[400px]:gap-1.5 sm:gap-2">
        {items.map(({ id, label, href }) => {
          const active = isActive(pathname, href)

          return (
            <li key={id} className={cn('relative', active && 'z-[2]')}>
              <Link
                href={href}
                data-label={label}
                aria-current={active ? 'page' : undefined}
                {...trackable('nav_click', { section: id })}
                className={cn(
                  'paper flex flex-col rounded-t-[0.75rem] border border-b-0 border-line px-2 pb-2 pt-1.5 outline-none min-[360px]:px-3 min-[400px]:px-4 sm:px-6',
                  'after:invisible after:h-0 after:overflow-hidden after:font-bold after:content-[attr(data-label)]',
                  'focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-pen',
                  active
                    ? 'font-bold text-ink'
                    : 'paper-tab translate-y-1 text-ink-soft shadow-[inset_0_-0.5rem_0.5rem_-0.5rem_hsl(0_0%_0%/0.12)] transition-[transform,color] duration-200 hover:translate-y-0.5 hover:text-ink motion-reduce:transition-none'
                )}
              >
                {label}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

export { Navigation }
