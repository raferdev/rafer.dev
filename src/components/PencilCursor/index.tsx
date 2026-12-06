'use client'

import { useEffect } from 'react'

const KEY = 'rafer.cursor'
const MODES = ['0', '1', '2', '3'] as const
const FADE = 500
const FINE = '(hover: hover) and (pointer: fine)'
const STILL = '(prefers-reduced-motion: reduce)'

type Mode = (typeof MODES)[number]
type Point = { x: number; y: number; t: number }

const readMode = (): Mode => {
  const param = new URLSearchParams(window.location.search).get('cursor')
  try {
    if (MODES.includes(param as Mode)) sessionStorage.setItem(KEY, param!)
    const saved = sessionStorage.getItem(KEY)
    if (MODES.includes(saved as Mode)) return saved as Mode
  } catch {}
  return MODES.includes(param as Mode) ? (param as Mode) : '3'
}

const startTrail = () => {
  const canvas = document.createElement('canvas')
  canvas.setAttribute('aria-hidden', 'true')
  canvas.className = 'pencil-trail'
  document.body.appendChild(canvas)

  const context = canvas.getContext('2d')!
  const points: Point[] = []
  let frame = 0
  let color = ''

  const resize = () => {
    const ratio = window.devicePixelRatio || 1
    canvas.width = window.innerWidth * ratio
    canvas.height = window.innerHeight * ratio
    context.setTransform(ratio, 0, 0, ratio, 0, 0)
  }

  const readColor = () => {
    const pen = getComputedStyle(document.documentElement)
      .getPropertyValue('--pen')
      .trim()
    color = pen ? `hsl(${pen}` : 'hsl(0 0% 15%'
  }

  const draw = () => {
    const now = performance.now()
    while (points.length && now - points[0].t > FADE) points.shift()

    context.clearRect(0, 0, window.innerWidth, window.innerHeight)
    context.lineCap = 'round'
    context.lineJoin = 'round'

    for (let i = 1; i < points.length - 1; i++) {
      const previous = points[i - 1]
      const point = points[i]
      const next = points[i + 1]
      const life = 1 - (now - point.t) / FADE

      context.beginPath()
      context.moveTo((previous.x + point.x) / 2, (previous.y + point.y) / 2)
      context.quadraticCurveTo(
        point.x,
        point.y,
        (point.x + next.x) / 2,
        (point.y + next.y) / 2
      )
      context.strokeStyle = `${color} / ${(life * 0.7).toFixed(3)})`
      context.lineWidth = 0.5 + life * 1.1
      context.stroke()
    }

    frame = points.length ? requestAnimationFrame(draw) : 0
  }

  const add = (x: number, y: number) => {
    const grain = () => (Math.random() - 0.5) * 0.6
    points.push({ x: x + grain(), y: y + grain(), t: performance.now() })
  }

  const onMove = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse') return
    const events = event.getCoalescedEvents?.() ?? [event]
    events.forEach((item) => add(item.clientX, item.clientY))
    if (!frame) frame = requestAnimationFrame(draw)
  }

  const onLeave = () => {
    points.length = 0
  }

  const theme = new MutationObserver(readColor)
  theme.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme'],
  })

  readColor()
  resize()
  window.addEventListener('resize', resize)
  window.addEventListener('pointermove', onMove, { passive: true })
  document.documentElement.addEventListener('pointerleave', onLeave)

  return () => {
    cancelAnimationFrame(frame)
    theme.disconnect()
    window.removeEventListener('resize', resize)
    window.removeEventListener('pointermove', onMove)
    document.documentElement.removeEventListener('pointerleave', onLeave)
    canvas.remove()
  }
}

const PencilCursor = () => {
  useEffect(() => {
    const root = document.documentElement
    const mode = readMode()
    const fine = window.matchMedia(FINE)
    const still = window.matchMedia(STILL)
    let stop: (() => void) | undefined

    const sync = () => {
      stop?.()
      stop = undefined
      if (mode === '0' || !fine.matches) {
        root.removeAttribute('data-cursor')
        return
      }
      root.setAttribute('data-cursor', mode)
      if (mode === '3' && !still.matches) stop = startTrail()
    }

    sync()
    fine.addEventListener('change', sync)
    still.addEventListener('change', sync)

    return () => {
      stop?.()
      fine.removeEventListener('change', sync)
      still.removeEventListener('change', sync)
      root.removeAttribute('data-cursor')
    }
  }, [])

  return null
}

export { PencilCursor }
