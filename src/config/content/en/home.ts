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
    proof: {
      steps: ['problem → model', 'model → solution'],
      draft: 'for (let i = 0; i <',
      conclusion: 'code is just a consequence.',
    },
    name: legal.owner,
    cta: 'Explore my work',
    portrait:
      'Charcoal drawing of a head in profile, with the brain showing through: the rafer.dev logo',
  },
  now: {
    label: 'now',
    at: 'at',
  },
  pages: {
    label: 'contents',
    title: 'Where to go next.',
    items: [
      {
        id: 'work',
        text: 'Experience, open source, projects and the tools I use.',
      },
      {
        id: 'about',
        text: 'How I think about engineering, how I got here and what I do outside the code.',
      },
      {
        id: 'blog',
        text: 'Notes on product engineering, backend systems and production.',
      },
    ],
  },
  latest: {
    title: 'Latest posts',
  },
}

export { home }
