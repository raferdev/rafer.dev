import { Caveat, JetBrains_Mono, Kalam } from 'next/font/google'

const fontSans = Kalam({
  subsets: ['latin'],
  display: 'swap',
  fallback: ['Comic Neue', 'ui-rounded', 'system-ui', 'sans-serif'],
  preload: true,
  variable: '--font-sans',
  weight: ['300', '400', '700'],
})

const fontMono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  fallback: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
  preload: false,
  variable: '--font-mono',
  weight: ['400', '500', '700'],
})

const fontHand = Caveat({
  subsets: ['latin'],
  display: 'swap',
  fallback: ['cursive'],
  preload: true,
  variable: '--font-hand',
  weight: ['400', '600', '700'],
})

export { fontHand, fontMono, fontSans }
