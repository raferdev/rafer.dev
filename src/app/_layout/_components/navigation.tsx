'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { OptClassName } from '@/@types/components'
import { cn } from '@/utils/cn'

import type { LinkItem } from '@/config/content'
import { trackable } from '@/lib/analytics'

type NavigationProps = OptClassName & {
  items: LinkItem[]
  label: string
}

const normalize = (path: string) => path.replace(/\/$/, '') || '/'

const isActive = (pathname: string, href: string) => {
  const path = normalize(pathname)
  return path === href || path.startsWith(`${href}/`)
}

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
      <ul className="flex items-center gap-x-3 whitespace-nowrap font-sans text-sm min-[400px]:gap-x-5 min-[400px]:text-base sm:gap-x-[1.875rem] sm:text-lg">
        {items.map(({ id, label, href }) => {
          const active = isActive(pathname, href)

          return (
            <li key={id}>
              <Link
                href={href}
                data-label={label}
                aria-current={active ? 'page' : undefined}
                {...trackable('nav_click', { section: id })}
                className={cn(
                  'inline-flex flex-col rounded-sm py-1 leading-[1.625rem] text-pen transition-colors hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pen',
                  'after:invisible after:h-0 after:overflow-hidden after:font-bold after:content-[attr(data-label)]',
                  active && 'font-bold text-ink'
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
