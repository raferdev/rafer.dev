import { legal } from '../shared'
import type { HomeContent } from '../types'

const home: HomeContent = {
  meta: {
    description:
      'Rafael Fernandes (raferdev), product engineer building software end to end with Node.js, TypeScript, NestJS, Java and React.',
  },
  hero: {
    label: 'product engineer',
    lines: ['I solve problems.', 'I build'],
    highlight: 'products.',
    summary:
      'End-to-end product engineering, with a strong foundation in backend systems, architecture and production.',
    focus: ['Backend', 'System design', 'Product'],
    aside: ['code is just a', 'consequence.'],
    name: legal.owner,
    cta: 'Explore my work',
    portrait:
      'Charcoal drawing of a head in profile, with the brain showing through: the rafer.dev logo',
  },
}

export { home }
