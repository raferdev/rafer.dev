'use client'

import { useEffect } from 'react'

const KEY = 'rafer.cursor'
const MODES = ['0', '1', '2', '3', '4'] as const
const FADE = 500
const HELD_FADE = 900
const SOLID =
  'a, button, input, textarea, select, label, summary, img, video, [role="button"], [contenteditable="true"]'
const FINE = '(hover: hover) and (pointer: fine)'
const STILL = '(prefers-reduced-motion: reduce)'

type Mode = (typeof MODES)[number]
type Point = { x: number; y: number; t: number; stroke: number }

const readMode = (): Mode => {
  const param = new URLSearchParams(window.location.search).get('cursor')
  try {
    if (MODES.includes(param as Mode)) sessionStorage.setItem(KEY, param!)
    const saved = sessionStorage.getItem(KEY)
    if (MODES.includes(saved as Mode)) return saved as Mode
  } catch {}
  return MODES.includes(param as Mode) ? (param as Mode) : '3'
}

const overText = (x: number, y: number) => {
  const doc = document as Document & {
    caretPositionFromPoint?: (
      x: number,
      y: number
    ) => { offsetNode: Node; offset: number } | null
  }
  const position = doc.caretPositionFromPoint?.(x, y)
  const node = position
    ? position.offsetNode
    : document.caretRangeFromPoint?.(x, y)?.startContainer
  const offset = position
    ? position.offset
    : document.caretRangeFromPoint?.(x, y)?.startOffset ?? 0
  if (!node || node.nodeType !== Node.TEXT_NODE) return false

  const range = document.createRange()
  const length = node.textContent?.length ?? 0
  for (const start of [offset - 1, offset]) {
    if (start < 0 || start >= length) continue
    range.setStart(node, start)
    range.setEnd(node, start + 1)
    const box = range.getBoundingClientRect()
    if (x >= box.left && x <= box.right && y >= box.top && y <= box.bottom)
      return true
  }
  return false
}

const startTrail = (held: boolean) => {
  const fade = held ? HELD_FADE : FADE
  const canvas = document.createElement('canvas')
  canvas.setAttribute('aria-hidden', 'true')
  canvas.className = 'pencil-trail'
  document.body.appendChild(canvas)

  const context = canvas.getContext('2d')!
  const points: Point[] = []
  let frame = 0
  let color = ''
  let stroke = 0
  let drawing = !held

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
    while (points.length && now - points[0].t > fade) points.shift()

    context.clearRect(0, 0, window.innerWidth, window.innerHeight)
    context.lineCap = 'round'
    context.lineJoin = 'round'

    for (let i = 1; i < points.length - 1; i++) {
      const previous = points[i - 1]
      const point = points[i]
      const next = points[i + 1]
      if (previous.stroke !== point.stroke || point.stroke !== next.stroke)
        continue
      const life = 1 - (now - point.t) / fade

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
    points.push({
      x: x + grain(),
      y: y + grain(),
      t: performance.now(),
      stroke,
    })
  }

  const onMove = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse' || !drawing) return
    if (held && !(event.buttons & 1)) {
      drawing = false
      return
    }
    const events = event.getCoalescedEvents?.() ?? [event]
    events.forEach((item) => add(item.clientX, item.clientY))
    if (!frame) frame = requestAnimationFrame(draw)
  }

  const onLeave = () => {
    if (!held) points.length = 0
  }

  const onDown = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return
    if ((event.target as Element | null)?.closest(SOLID)) return
    if (overText(event.clientX, event.clientY)) return
    stroke += 1
    drawing = true
    document.documentElement.classList.add('pencil-drawing')
    add(event.clientX, event.clientY)
  }

  const onUp = () => {
    stroke += 1
    drawing = false
    document.documentElement.classList.remove('pencil-drawing')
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
  if (held) {
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', onUp)
    window.addEventListener('pointercancel', onUp)
    window.addEventListener('dragstart', onUp)
  }

  return () => {
    cancelAnimationFrame(frame)
    theme.disconnect()
    window.removeEventListener('resize', resize)
    window.removeEventListener('pointermove', onMove)
    document.documentElement.removeEventListener('pointerleave', onLeave)
    window.removeEventListener('pointerdown', onDown)
    window.removeEventListener('pointerup', onUp)
    window.removeEventListener('pointercancel', onUp)
    window.removeEventListener('dragstart', onUp)
    document.documentElement.classList.remove('pencil-drawing')
    canvas.remove()
  }
}

const CLICKABLE = 'a[href], button, summary, label, select, [role="button"]'
const ERASABLE =
  '[data-ga-event="theme_change"], [data-ga-event="language_change"]'

const startWriting = () => {
  const root = document.documentElement
  const pencil = document.createElement('div')
  pencil.setAttribute('aria-hidden', 'true')
  pencil.className = 'pencil-writer'
  pencil.appendChild(document.createElement('span'))
  document.body.appendChild(pencil)

  const place = (x: number, y: number) => {
    pencil.style.transform = `translate(${x - 3}px, ${y - 29}px)`
  }

  const onMove = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse') return
    place(event.clientX, event.clientY)
  }

  const onOver = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse') return
    const target = (event.target as Element | null)?.closest(CLICKABLE)
    const writing = !!target && !target.matches(ERASABLE)
    place(event.clientX, event.clientY)
    root.classList.toggle('pencil-writing', writing)
  }

  const onLeave = () => root.classList.remove('pencil-writing')

  window.addEventListener('pointermove', onMove, { passive: true })
  window.addEventListener('pointerover', onOver, { passive: true })
  root.addEventListener('pointerleave', onLeave)

  return () => {
    window.removeEventListener('pointermove', onMove)
    window.removeEventListener('pointerover', onOver)
    root.removeEventListener('pointerleave', onLeave)
    root.classList.remove('pencil-writing')
    pencil.remove()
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
      if ((mode === '3' || mode === '4') && !still.matches)
        stop = startTrail(mode === '4')
      if (mode === '4' && !still.matches) {
        const trail = stop
        const writing = startWriting()
        stop = () => {
          trail?.()
          writing()
        }
      }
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
