'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

import { DARK_QUERY, THEME_EVENT } from '@/config/theme'
import {
  applyAnalyticsFlags,
  send,
  startAnalytics,
  stopAnalytics,
  updateUserProperties,
} from '@/lib/analytics'
import { hasConsent, onConsentChange } from '@/lib/consent'

const useConsentedTags = () => {
  useEffect(() => {
    applyAnalyticsFlags()
    if (hasConsent()) startAnalytics()

    return onConsentChange((value) => {
      if (value === 'granted') startAnalytics()
      else stopAnalytics()
    })
  }, [])
}

const readParams = (element: HTMLElement) => {
  try {
    return JSON.parse(element.dataset.gaParams ?? '{}')
  } catch {
    return {}
  }
}

const useClickTracking = () => {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.type === 'auxclick' && event.button !== 1) return

      const element = (event.target as Element | null)?.closest<HTMLElement>(
        '[data-ga-event]'
      )
      const name = element?.dataset.gaEvent

      if (element && name) send(name, readParams(element))
    }

    document.addEventListener('click', onClick, { capture: true })
    document.addEventListener('auxclick', onClick, { capture: true })

    return () => {
      document.removeEventListener('click', onClick, { capture: true })
      document.removeEventListener('auxclick', onClick, { capture: true })
    }
  }, [])
}

const useSectionViews = (pathname: string | null) => {
  useEffect(() => {
    const seen = new Set<string>()

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const section = (entry.target as HTMLElement).dataset.gaSection

          if (!entry.isIntersecting || !section || seen.has(section)) return
          if (!hasConsent()) return

          seen.add(section)
          send('section_view', { section })
        })
      },
      { rootMargin: '0px 0px -50% 0px' }
    )

    document
      .querySelectorAll<HTMLElement>('[data-ga-section]')
      .forEach((section) => observer.observe(section))

    return () => observer.disconnect()
  }, [pathname])
}

const useThemeProperty = () => {
  useEffect(() => {
    const media = window.matchMedia(DARK_QUERY)

    window.addEventListener(THEME_EVENT, updateUserProperties)
    media.addEventListener('change', updateUserProperties)

    return () => {
      window.removeEventListener(THEME_EVENT, updateUserProperties)
      media.removeEventListener('change', updateUserProperties)
    }
  }, [])
}

const Analytics = () => {
  const pathname = usePathname()

  useConsentedTags()
  useThemeProperty()
  useClickTracking()
  useSectionViews(pathname)

  return null
}

export { Analytics }
