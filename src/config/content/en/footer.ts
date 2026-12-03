import { pageAnchor, paths } from '@/config/i18n'

import { legal, links, social } from '../shared'
import type { Footer } from '../types'

const footer: Footer = {
  title: 'Let’s talk.',
  tagline:
    'Product engineer building software end to end, from API to production.',
  location: 'Remote · Brazil (UTC−3)',
  ...legal,
  farewell: ['Thanks for stopping by!'],
  contact: [
    {
      id: 'email',
      label: 'contact@rafer.dev',
      href: links.profile.email.raferdev,
    },
    {
      id: 'whatsapp',
      label: '+55 48 99654-6409',
      href: links.profile.whatsapp,
      external: true,
    },
    { id: 'cv', label: 'CV on request', href: links.profile.email.cv },
  ],
  social,
  site: [
    { id: 'work', label: 'Work', href: paths.en.work },
    {
      id: 'open-source',
      label: 'Open source',
      href: pageAnchor('en', 'work', 'open-source'),
    },
    {
      id: 'projects',
      label: 'Projects',
      href: pageAnchor('en', 'work', 'projects'),
    },
    { id: 'about', label: 'About', href: paths.en.about },
    { id: 'blog', label: 'Blog', href: paths.en.blog },
    { id: 'docs', label: 'Docs', href: links.storybook, external: true },
    {
      id: 'source',
      label: 'Source code',
      href: links.self.repository,
      external: true,
    },
    { id: 'privacy', label: 'Privacy policy', href: paths.en.privacy },
  ],
}

export { footer }
