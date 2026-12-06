'use client'

import { useEffect, useId, useRef, useState } from 'react'
import { cn } from '@/utils/cn'
import { X } from 'lucide-react'

import type { SiteContent } from '@/config/content'
import { spotifyEmbed } from '@/config/spotify'
import { trackable } from '@/lib/analytics'

type ListeningProps = {
  labels: SiteContent['ui']['listening']
  policyHref: string
  className?: string
}

const Bars = ({ playing }: { playing: boolean }) => (
  <span
    aria-hidden
    data-playing={playing || undefined}
    className="listening-bars flex h-4 items-end gap-[3px]"
  >
    <span className="h-2" />
    <span className="h-4" />
    <span className="h-3" />
  </span>
)

const Listening = ({ labels, policyHref, className }: ListeningProps) => {
  const id = useId()
  const root = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)
  const [src, setSrc] = useState<string>()
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if (!open) return

    const outside = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false)
    }
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }

    document.addEventListener('pointerdown', outside)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('keydown', escape)
    }
  }, [open])

  const toggle = () => {
    if (!src) {
      const dark = document.documentElement.dataset.theme === 'dark'
      setSrc(spotifyEmbed(dark))
    }
    setOpen((value) => !value)
  }

  return (
    <div ref={root} className={cn('relative sm:static xl:relative', className)}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={toggle}
        {...trackable('player_open', { provider: 'spotify' })}
        className={cn(
          'group relative flex -rotate-3 items-center gap-1.5 rounded-full px-1.5 py-1 font-hand text-lead leading-none transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pen',
          open ? 'text-ink' : 'text-ink-soft hover:text-ink'
        )}
      >
        <Bars playing={ready} />
        <span className="max-sm:sr-only">{labels.button}</span>
      </button>

      <div
        id={id}
        role="dialog"
        aria-label={labels.player}
        className={cn(
          'absolute left-0 top-full z-40 pt-3 transition-[opacity,transform] duration-200 motion-reduce:transition-none max-sm:fixed max-sm:inset-x-4 max-sm:top-[4.25rem] max-sm:pt-0',
          open
            ? 'visible translate-y-0 opacity-100'
            : 'pointer-events-none invisible -translate-y-1 opacity-0'
        )}
      >
        <div className="paper relative w-full rotate-[-0.6deg] rounded-md border border-line p-3 pt-4 shadow-[0_0.75rem_1.75rem_-0.75rem_hsl(0_0%_0%/0.35)] sm:w-[22rem]">
          <span
            aria-hidden
            className="border-ink/15 absolute -top-2.5 left-1/2 h-5 w-20 -translate-x-1/2 rotate-[-4deg] border-x border-dashed bg-ink/10 backdrop-blur-[1px]"
          />
          <div className="mb-2 flex items-center justify-between gap-3">
            <p className="font-hand text-lead leading-none text-ink">
              {labels.title}
            </p>
            <button
              type="button"
              onClick={() => setOpen(false)}
              title={labels.close}
              className="size-6 grid place-items-center rounded-full text-ink-subtle transition-colors hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-pen"
            >
              <X aria-hidden className="size-3.5" />
              <span className="sr-only">{labels.close}</span>
            </button>
          </div>

          <div className="relative h-[152px] overflow-hidden rounded-[12px]">
            {!ready && (
              <span
                aria-hidden
                className="absolute inset-0 animate-pulse rounded-[12px] border border-dashed border-ink/25 motion-reduce:animate-none"
              />
            )}
            {src && (
              <iframe
                title={labels.player}
                src={src}
                width="100%"
                height="152"
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
                onLoad={() => setReady(true)}
                className={cn(
                  'relative block border-0 transition-opacity duration-300',
                  ready ? 'opacity-100' : 'opacity-0'
                )}
              />
            )}
          </div>

          <p className="mt-2 font-sans text-meta leading-5 text-ink-subtle">
            {labels.note}{' '}
            <a
              href={`${policyHref}#policy-spotify`}
              className="text-ink-soft underline underline-offset-2 hover:text-ink"
            >
              {labels.policy}
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}

export { Listening }
