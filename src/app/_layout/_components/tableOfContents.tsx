'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { cn } from '@/utils/cn'
import { ChevronDown, ListTree } from 'lucide-react'

type Topic = { id: string; title: string; depth: number }

const byPosition = (a: Topic, b: Topic) => {
  const first = document.getElementById(a.id)
  const second = document.getElementById(b.id)
  if (!first || !second) return 0
  return first.compareDocumentPosition(second) &
    Node.DOCUMENT_POSITION_FOLLOWING
    ? -1
    : 1
}

const readTopics = (): Topic[] => {
  const sections = Array.from(
    document.querySelectorAll<HTMLElement>('main section[aria-labelledby]')
  )
    .filter((section) => !section.parentElement?.closest('section'))
    .map((section) => {
      const id = section.getAttribute('aria-labelledby') ?? ''
      const title = document.getElementById(id)?.textContent?.trim() ?? ''
      return { id, title, depth: 0 }
    })

  const headings = Array.from(
    document.querySelectorAll<HTMLElement>(
      'main [data-toc] :is(h1, h2, h3)[id]'
    )
  ).map((heading) => ({
    id: heading.id,
    title: heading.textContent?.trim() ?? '',
    depth: heading.tagName === 'H3' ? 1 : 0,
  }))

  return [...sections, ...headings]
    .filter(({ id, title }) => /^[\w-]+$/.test(id) && title)
    .sort(byPosition)
}

const currentTopic = (topics: Topic[]) => {
  const line = window.innerHeight * 0.35
  let active = topics[0]?.id ?? ''
  for (const { id } of topics) {
    const heading = document.getElementById(id)
    if (heading && heading.getBoundingClientRect().top <= line) active = id
  }
  const bottom =
    window.innerHeight + window.scrollY >=
    document.documentElement.scrollHeight - 2
  return bottom ? topics.at(-1)?.id ?? active : active
}

type TableOfContentsProps = { label: string; className?: string }

const TableOfContents = ({ label, className }: TableOfContentsProps) => {
  const pathname = usePathname()
  const [topics, setTopics] = useState<Topic[]>([])
  const [active, setActive] = useState('')
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const found = readTopics()
    setTopics(found)
    setOpen(false)

    let frame = 0
    const update = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => setActive(currentTopic(found)))
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [pathname])

  if (topics.length < 2) return null

  const current = topics.find(({ id }) => id === active) ?? topics[0]

  return (
    <nav
      aria-label={label}
      className={cn('group relative font-sans', className)}
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse') setOpen(true)
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === 'mouse') setOpen(false)
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
      }}
    >
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className="flex w-[14rem] items-center gap-1.5 rounded-md border border-line bg-transparent px-2 py-1 text-meta text-ink-soft outline-none transition-colors hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-pen"
      >
        <ListTree aria-hidden className="size-4 shrink-0" />
        <span className="sr-only">{label}: </span>
        <span className="flex-1 truncate text-left font-bold text-ink">
          {current.title}
        </span>
        <ChevronDown
          aria-hidden
          className={cn(
            'size-3.5 shrink-0 transition-transform motion-reduce:transition-none',
            open && 'rotate-180'
          )}
        />
      </button>

      <div
        className={cn(
          'absolute right-0 top-full z-20 pt-2',
          open ? 'block' : 'hidden'
        )}
      >
        <ol className="paper max-h-[70vh] w-64 overflow-y-auto rounded-[0.75rem] border border-line p-2 text-meta shadow-[0_0.75rem_1.5rem_-0.75rem_hsl(0_0%_0%/0.25)]">
          <li className="px-2 pb-1.5 pt-1 text-ink-subtle">{label}</li>
          {topics.map(({ id, title, depth }) => {
            const isCurrent = id === current.id
            return (
              <li key={id}>
                <a
                  href={`#${encodeURIComponent(id)}`}
                  aria-current={isCurrent ? 'location' : undefined}
                  onClick={() => setOpen(false)}
                  className={cn(
                    'flex items-center gap-2 rounded px-2 py-1.5 outline-none hover:bg-ink/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-pen',
                    depth > 0 && 'pl-5',
                    isCurrent ? 'font-bold text-ink' : 'text-ink-soft'
                  )}
                >
                  <span
                    aria-hidden
                    className={cn(
                      'h-3.5 w-0.5 shrink-0 rounded-full',
                      isCurrent ? 'bg-pen' : 'bg-transparent'
                    )}
                  />
                  <span className="truncate">{title}</span>
                </a>
              </li>
            )
          })}
        </ol>
      </div>
    </nav>
  )
}

export { TableOfContents }
