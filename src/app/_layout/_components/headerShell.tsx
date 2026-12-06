'use client'

import { ReactNode, useEffect, useState } from 'react'
import { cn } from '@/utils/cn'

const HeaderShell = ({ children }: { children: ReactNode }) => {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 8)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  return (
    <header
      data-scrolled={scrolled || undefined}
      className={cn(
        'sticky top-0 z-30 border-b transition-[background-color,border-color,backdrop-filter] duration-300 motion-reduce:transition-none',
        scrolled
          ? 'border-line/70 bg-paper/75 backdrop-blur-md'
          : 'border-transparent bg-transparent'
      )}
    >
      {children}
    </header>
  )
}

export { HeaderShell }
