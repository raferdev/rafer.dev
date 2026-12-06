import { paths } from '@/config/i18n'

import type { Ui } from '../types'

const ui: Ui = {
  skipToContent: 'Skip to content',
  brand: {
    label: 'rafer.dev, Rafael Fernandes’s portfolio',
  },
  listening: {
    button: 'listening',
    title: 'on repeat while I code',
    player: 'Spotify player',
    note: 'Played by Spotify, which may set its own cookies.',
    policy: 'Privacy',
    close: 'Close player',
  },
  primaryNav: 'Primary',
  toc: 'On this page',
  nav: [
    { id: 'home', label: 'Home', href: paths.en.home },
    { id: 'work', label: 'Work', href: paths.en.work },
    { id: 'about', label: 'About', href: paths.en.about },
    { id: 'blog', label: 'Blog', href: paths.en.blog },
  ],
  language: 'Language',
  theme: { label: 'Theme', system: 'System', light: 'Light', dark: 'Dark' },
  newTab: '(opens in a new tab)',
  stack: 'Stack',
  merged: 'merged',
  prClosed: 'PR closed',
  columns: { contact: 'Contact', social: 'Elsewhere', site: 'Site' },
  privacyChoices: 'Privacy choices',
  consent: {
    text: 'I use Google Analytics to see which projects people read. No ads, nothing is sold, and you can turn it off any time.',
    policy: 'Privacy policy',
    accept: 'OK',
    decline: 'No thanks',
    note: ['your call :)'],
  },
}

export { ui }
