'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { OptClassName } from '@/@types/components'
import { cn } from '@/utils/cn'

import type { LinkItem } from '@/config/content'
import { trackable } from '@/lib/analytics'

type NavigationProps = OptClassName & {
  items: LinkItem[]
  label: string
  home: string
}

const useActiveSection = (ids: string, home: string) => {
  const pathname = usePathname()
  const [active, setActive] = useState<string | null>(
    pathname === home ? 'work' : null
  )

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' }
    )

    ids.split(',').forEach((id) => {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    })

    const onScroll = () => {
      const { scrollY, innerHeight } = window
      if (scrollY + innerHeight >= document.body.scrollHeight - 4) {
        setActive('contact')
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [ids])

  return active
}

const Navigation = ({ items, label, home, className }: NavigationProps) => {
  const active = useActiveSection(items.map(({ id }) => id).join(','), home)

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
          const isActive = id === active

          return (
            <li key={id}>
              <a
                href={href}
                data-label={label}
                aria-current={isActive ? 'location' : undefined}
                {...trackable('nav_click', { section: id })}
                className={cn(
                  'inline-flex flex-col rounded-sm py-1 leading-[1.625rem] text-pen transition-colors hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pen',
                  'after:invisible after:h-0 after:overflow-hidden after:font-bold after:content-[attr(data-label)]',
                  isActive && 'font-bold text-ink'
                )}
              >
                {label}
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

export { Navigation }
