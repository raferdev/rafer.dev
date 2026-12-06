'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { OptClassName } from '@/@types/components'
import { cn } from '@/utils/cn'

import type { LinkItem } from '@/config/content'
import { paths } from '@/config/i18n'
import { trackable } from '@/lib/analytics'
import { Sketch } from '@/components/Sketch'

type NavigationProps = OptClassName & {
  items: LinkItem[]
  label: string
}

const homes: string[] = Object.values(paths).map(({ home }) => home)

const normalize = (path: string) => path.replace(/\/$/, '') || '/'

const isActive = (pathname: string, href: string) => {
  const path = normalize(pathname)
  if (homes.includes(href)) return path === href
  return path === href || path.startsWith(`${href}/`)
}

const Navigation = ({ items, label, className }: NavigationProps) => {
  const pathname = usePathname() ?? ''

  return (
    <nav
      aria-label={label}
      className={cn(
        'flex overflow-x-auto [scrollbar-width:none] xl:overflow-visible [&::-webkit-scrollbar]:hidden',
        className
      )}
    >
      <ul className="-ml-1.5 flex items-center gap-0.5 whitespace-nowrap py-1 pr-2 font-sans text-body min-[360px]:-ml-2.5 min-[360px]:gap-1 sm:-ml-3.5 sm:gap-2 xl:mx-auto xl:p-0">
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
                  "relative block rounded-full p-1.5 outline-none transition-colors duration-200 before:absolute before:-inset-y-1.5 before:inset-x-0 before:content-[''] motion-reduce:transition-none min-[360px]:px-2.5 sm:px-3.5",
                  'after:invisible after:block after:h-0 after:overflow-hidden after:font-bold after:content-[attr(data-label)]',
                  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pen',
                  active ? 'font-bold text-ink' : 'text-ink-soft hover:text-ink'
                )}
              >
                {active && (
                  <Sketch
                    name="circled-note"
                    className="ink-redraw absolute -inset-x-1.5 -inset-y-0.5 h-[calc(100%+0.25rem)] w-[calc(100%+0.75rem)]"
                  />
                )}
                <span className="relative">{label}</span>
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

export { Navigation }
