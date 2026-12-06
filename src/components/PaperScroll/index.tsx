'use client'

import { useEffect } from 'react'

const KEY = 'rafer.scroll'
const MODES = ['0', '1', '2', '3', '4'] as const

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

const PaperScroll = () => {
  useEffect(() => {
    const root = document.documentElement
    const mode = readMode()

    if (mode === '0') root.removeAttribute('data-scroll')
    else root.setAttribute('data-scroll', mode)

    return () => root.removeAttribute('data-scroll')
  }, [])

  return null
}

export { PaperScroll }
