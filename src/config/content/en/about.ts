import { links } from '../shared'
import type { AboutContent } from '../types'

const about: AboutContent = {
  meta: { title: 'About' },
  engineering: {
    label: 'engineering',
    title: 'End-to-end product engineering.',
    summary: [
      'I build software end to end, with a strong foundation in backend and system design: REST APIs, microservices and event-driven systems on Node.js, TypeScript, NestJS and Java, all the way to the frontend with React and Next.js.',
      'I care about the product and the people around it, not only the delivery.',
    ],
    principle: [
      'The specific tools change.',
      'The engineering principles don’t.',
    ],
  },
  journey: {
    label: 'journey',
    title: 'How I got here.',
    story:
      'I started with physics. It taught me to understand a system before trying to change it — a habit I carried into software.',
    steps: [
      {
        id: 'automation',
        period: '2019 — 2020',
        title: 'IT & automation',
        text: 'VBA, Python and spreadsheets at a business telecom reseller (Claro partner). Built the company website, trained the team, and found programming.',
      },
      {
        id: 'physics',
        period: '2020 — 2021',
        title: 'Physics + programming',
        text: 'Studied physics while teaching myself to program.',
      },
      {
        id: 'full-stack',
        period: '2022 — 2024',
        title: 'Full-stack',
        text: 'A full-stack immersion in Node.js and React, then independent projects with Next.js, SQL and NoSQL, AWS and serverless.',
      },
      {
        id: 'production',
        period: '2024 — 2026',
        title: 'Production',
        text: 'APIs and microservices in financial systems at PagaLeve.',
      },
      {
        id: 'senior',
        period: 'Oct 2026 →',
        title: 'Senior systems engineering',
        text: 'Senior consultant at NTT DATA, on Java and React.',
      },
    ],
    facts: [
      {
        id: 'wakatime',
        value: '3,700+',
        label: 'hours of recorded coding since January 2022',
        href: links.profile.wakatime,
      },
      {
        id: 'archive',
        value: '35',
        label: 'full-stack projects built, documented and archived',
        href: links.profile.archive,
      },
    ],
  },
  outside: {
    label: 'outside the code',
    title: 'A few things I enjoy',
    items: [
      {
        id: 'chess',
        title: 'Chess',
        description:
          'Since 2022. Strategy, patience, iteration — and open to daily games.',
        href: links.chess.invite,
      },
      {
        id: 'running',
        title: 'Running',
        description:
          'Training for a marathon. Long-term consistency over short-term intensity.',
      },
      {
        id: 'guitar',
        title: 'Guitar',
        description: 'A different kind of problem solving.',
      },
      {
        id: 'physics',
        title: 'Physics',
        description:
          'Understanding how things work — systems, networks, computation.',
      },
    ],
  },
  contact: { title: 'Want to work together?', cta: 'Get in touch' },
}

export { about }
