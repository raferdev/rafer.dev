'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

const KEY = 'rafer.scroll'
const MODES = ['0', '1', '2', '3'] as const
const FINE = '(hover: hover) and (pointer: fine)'
const SVG = 'http://www.w3.org/2000/svg'

type Mode = (typeof MODES)[number]

const readMode = (): Mode => {
  const param = new URLSearchParams(window.location.search).get('scroll')
  try {
    if (MODES.includes(param as Mode)) sessionStorage.setItem(KEY, param!)
    const saved = sessionStorage.getItem(KEY)
    if (MODES.includes(saved as Mode)) return saved as Mode
  } catch {}
  return MODES.includes(param as Mode) ? (param as Mode) : '1'
}

const wobble = (height: number) => {
  let d = 'M4 0'
  for (let y = 12; y <= height; y += 12) {
    const x = 4 + Math.sin(y / 37) * 1.2 + Math.sin(y / 11) * 0.4
    d += ` L${x.toFixed(2)} ${y}`
  }
  return d
}

const startReading = () => {
  const article = document.querySelector<HTMLElement>('article[data-toc]')
  if (!article) return

  const svg = document.createElementNS(SVG, 'svg')
  svg.setAttribute('aria-hidden', 'true')
  svg.classList.add('reading-trace')
  const ghost = document.createElementNS(SVG, 'path')
  ghost.classList.add('reading-trace-ghost')
  const line = document.createElementNS(SVG, 'path')
  line.classList.add('reading-trace-line')
  line.setAttribute('pathLength', '1')
  svg.append(ghost, line)
  document.body.appendChild(svg)

  let frame = 0

  const layout = () => {
    const height = Math.max(window.innerHeight - 160, 100)
    const left = article.getBoundingClientRect().left - 36
    svg.setAttribute('width', '8')
    svg.setAttribute('height', String(height))
    svg.setAttribute('viewBox', `0 0 8 ${height}`)
    svg.style.left = `${left}px`
    svg.style.display = left < 8 ? 'none' : ''
    const d = wobble(height)
    ghost.setAttribute('d', d)
    line.setAttribute('d', d)
    update()
  }

  const update = () => {
    frame = 0
    const box = article.getBoundingClientRect()
    const view = window.innerHeight
    const progress = (view * 0.35 - box.top) / (box.height - view * 0.5)
    const clamped = Math.min(Math.max(progress, 0), 1)
    line.style.strokeDashoffset = String(1 - clamped)
  }

  const onScroll = () => {
    if (!frame) frame = requestAnimationFrame(update)
  }

  layout()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', layout)

  return () => {
    cancelAnimationFrame(frame)
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('resize', layout)
    svg.remove()
  }
}

const startRuler = () => {
  const rail = document.createElement('div')
  rail.setAttribute('aria-hidden', 'true')
  rail.className = 'scroll-ruler'
  document.body.appendChild(rail)

  const draw = () => {
    const total = document.documentElement.scrollHeight
    const view = window.innerHeight
    const article = document.querySelector('article[data-toc]')
    const marks = article
      ? article.querySelectorAll<HTMLElement>('h2[id]')
      : document.querySelectorAll<HTMLElement>('main section, footer')

    rail.replaceChildren()

    for (let step = 1; step < 20; step++) {
      const tick = document.createElement('i')
      tick.className = step % 5 ? 'minor' : 'mid'
      tick.style.top = `${(step / 20) * 100}%`
      rail.appendChild(tick)
    }

    marks.forEach((element) => {
      const top = element.getBoundingClientRect().top + window.scrollY
      if (top < 40) return
      const tick = document.createElement('i')
      tick.className = 'major'
      tick.style.top = `${(top / total) * 100}%`
      rail.appendChild(tick)
    })

    rail.style.display = total <= view + 1 ? 'none' : ''
  }

  const observer = new ResizeObserver(draw)
  observer.observe(document.body)
  window.addEventListener('resize', draw)
  draw()

  return () => {
    observer.disconnect()
    window.removeEventListener('resize', draw)
    rail.remove()
  }
}

const PaperScroll = () => {
  const pathname = usePathname()

  useEffect(() => {
    const root = document.documentElement
    const mode = readMode()
    const fine = window.matchMedia(FINE)
    let stop: (() => void) | undefined

    const sync = () => {
      stop?.()
      stop = undefined
      if (mode === '0' || !fine.matches) {
        root.removeAttribute('data-scroll')
        return
      }
      root.setAttribute('data-scroll', mode)
      if (mode === '2') stop = startReading()
      if (mode === '3') stop = startRuler()
    }

    sync()
    fine.addEventListener('change', sync)

    return () => {
      stop?.()
      fine.removeEventListener('change', sync)
      root.removeAttribute('data-scroll')
    }
  }, [pathname])

  return null
}

export { PaperScroll }
