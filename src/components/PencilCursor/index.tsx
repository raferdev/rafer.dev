'use client'

import { useEffect } from 'react'

const FADE = 900
const FINE = '(hover: hover) and (pointer: fine)'
const STILL = '(prefers-reduced-motion: reduce)'
const SOLID =
  'a, button, input, textarea, select, label, summary, img, video, [role="button"], [contenteditable="true"]'
const CLICKABLE = 'a[href], button, summary, label, select, [role="button"]'
const STATIC =
  '[data-ga-event="theme_change"], [data-ga-event="language_change"], :disabled, [aria-disabled="true"]'

type Point = { x: number; y: number; t: number; stroke: number }

const overText = (x: number, y: number) => {
  const doc = document as Document & {
    caretPositionFromPoint?: (
      x: number,
      y: number
    ) => { offsetNode: Node; offset: number } | null
  }
  const position = doc.caretPositionFromPoint?.(x, y)
  const range = position ? undefined : document.caretRangeFromPoint?.(x, y)
  const node = position?.offsetNode ?? range?.startContainer
  const offset = position?.offset ?? range?.startOffset ?? 0
  if (!node || node.nodeType !== Node.TEXT_NODE) return false

  const letter = document.createRange()
  const length = node.textContent?.length ?? 0
  for (const start of [offset - 1, offset]) {
    if (start < 0 || start >= length) continue
    letter.setStart(node, start)
    letter.setEnd(node, start + 1)
    const box = letter.getBoundingClientRect()
    if (x >= box.left && x <= box.right && y >= box.top && y <= box.bottom)
      return true
  }
  return false
}

const startTrail = () => {
  const root = document.documentElement
  const canvas = document.createElement('canvas')
  canvas.setAttribute('aria-hidden', 'true')
  canvas.className = 'pencil-trail'
  document.body.appendChild(canvas)

  const context = canvas.getContext('2d')!
  const points: Point[] = []
  let frame = 0
  let color = ''
  let stroke = 0
  let drawing = false

  const resize = () => {
    const ratio = window.devicePixelRatio || 1
    canvas.width = window.innerWidth * ratio
    canvas.height = window.innerHeight * ratio
    context.setTransform(ratio, 0, 0, ratio, 0, 0)
  }

  const readColor = () => {
    const pen = getComputedStyle(root).getPropertyValue('--pen').trim()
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
      if (previous.stroke !== point.stroke || point.stroke !== next.stroke)
        continue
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
    points.push({
      x: x + grain(),
      y: y + grain(),
      t: performance.now(),
      stroke,
    })
  }

  const onDown = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return
    if ((event.target as Element | null)?.closest(SOLID)) return
    if (overText(event.clientX, event.clientY)) return
    stroke += 1
    drawing = true
    root.classList.add('pencil-drawing')
    add(event.clientX, event.clientY)
  }

  const onMove = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse' || !drawing) return
    if (!(event.buttons & 1)) return onUp()
    const events = event.getCoalescedEvents?.() ?? [event]
    events.forEach((item) => add(item.clientX, item.clientY))
    if (!frame) frame = requestAnimationFrame(draw)
  }

  const onUp = () => {
    stroke += 1
    drawing = false
    root.classList.remove('pencil-drawing')
  }

  const theme = new MutationObserver(readColor)
  theme.observe(root, { attributes: true, attributeFilter: ['data-theme'] })

  readColor()
  resize()
  window.addEventListener('resize', resize)
  window.addEventListener('pointerdown', onDown)
  window.addEventListener('pointermove', onMove, { passive: true })
  window.addEventListener('pointerup', onUp)
  window.addEventListener('pointercancel', onUp)
  window.addEventListener('dragstart', onUp)

  return () => {
    cancelAnimationFrame(frame)
    theme.disconnect()
    window.removeEventListener('resize', resize)
    window.removeEventListener('pointerdown', onDown)
    window.removeEventListener('pointermove', onMove)
    window.removeEventListener('pointerup', onUp)
    window.removeEventListener('pointercancel', onUp)
    window.removeEventListener('dragstart', onUp)
    root.classList.remove('pencil-drawing')
    canvas.remove()
  }
}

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
    place(event.clientX, event.clientY)
    root.classList.toggle('pencil-writing', !!target && !target.matches(STATIC))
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
    const fine = window.matchMedia(FINE)
    const still = window.matchMedia(STILL)
    let stops: Array<() => void> = []

    const sync = () => {
      stops.forEach((stop) => stop())
      stops = []
      if (!fine.matches) {
        root.removeAttribute('data-cursor')
        return
      }
      root.setAttribute('data-cursor', '')
      if (!still.matches) stops = [startTrail(), startWriting()]
    }

    sync()
    fine.addEventListener('change', sync)
    still.addEventListener('change', sync)

    return () => {
      stops.forEach((stop) => stop())
      fine.removeEventListener('change', sync)
      still.removeEventListener('change', sync)
      root.removeAttribute('data-cursor')
    }
  }, [])

  return null
}

export { PencilCursor }
