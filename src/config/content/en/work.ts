import { links } from '../shared'
import type { WorkContent } from '../types'

const work: WorkContent = {
  meta: {
    title: 'Work',
    description:
      'Rafael Fernandes’s experience, open source contributions, projects and toolbox, from IT automation to production systems.',
  },
  index: 'On this page',
  experience: {
    label: 'experience',
    title: 'Real products. Real problems.',
    intro: ['Production changes', 'how you think about software.'],
    items: [
      {
        id: 'ntt-data',
        period: 'Oct 2026 —',
        role: 'Senior Systems Engineering Consultant',
        company: 'NTT DATA',
        context: 'Multinational IT services · Top Employer certified',
        summary: [
          'Senior consultant on enterprise systems built with Java and React.',
        ],
        stack: ['Java', 'React'],
      },
      {
        id: 'pagaleve',
        period: '2024 — 2026',
        role: 'Software Developer',
        company: 'PagaLeve',
        context: 'Fintech · production systems',
        summary: [
          'Built APIs and microservices from the repository to deploy, in critical systems handling real money.',
          'Took internal projects from zero to production, and owned pipelines, scripts and mass deploys.',
          'Led a team in an internal hackathon.',
        ],
        stack: [
          'Node.js',
          'TypeScript',
          'NestJS',
          'PostgreSQL',
          'AWS',
          'CI/CD',
        ],
        note: ['reliability', 'isn’t optional.'],
      },
      {
        id: 'independent',
        period: '2022 — 2024',
        role: 'Full-stack developer',
        company: 'Independent',
        context: 'Self-directed study and projects',
        summary: [
          'A full-stack immersion in Node.js and React.',
          'Then independent projects with Next.js, SQL and NoSQL, AWS and serverless.',
        ],
        stack: [
          'Node.js',
          'React',
          'Next.js',
          'SQL',
          'NoSQL',
          'AWS',
          'Serverless',
        ],
        links: [
          {
            id: 'archive',
            label: 'Project archive',
            href: links.profile.archive,
          },
        ],
      },
      {
        id: 'automation',
        period: '2019 — 2020',
        role: 'IT & automation',
        company: 'Claro partner',
        context: 'Business telecom reseller',
        summary: [
          'Automation with VBA, Python and spreadsheets.',
          'Built the company website, trained the team, and found programming.',
        ],
        stack: ['VBA', 'Python'],
      },
    ],
  },
  openSource: {
    label: 'open source',
    title: 'In the open.',
    intro: ['Working inside other people’s systems', 'is part of the job.'],
    contributions: [
      {
        id: 'nextjs',
        project: 'Next.js',
        org: 'Vercel',
        summary:
          'Updated the OpenTelemetry guide to the non-deprecated service-name attribute.',
        status: 'merged',
        links: [
          {
            id: 'nextjs-pr',
            label: 'PR #63444',
            href: 'https://github.com/vercel/next.js/pull/63444',
          },
          {
            id: 'nextjs-issue',
            label: 'Issue #63443',
            href: 'https://github.com/vercel/next.js/issues/63443',
          },
        ],
      },
      {
        id: 'octokit-oauth-app',
        project: 'oauth-app.js',
        org: 'Octokit · GitHub',
        summary:
          'Made the refresh token optional in the types for GitHub App authentication.',
        status: 'merged',
        links: [
          {
            id: 'oauth-app-pr',
            label: 'PR #494',
            href: 'https://github.com/octokit/oauth-app.js/pull/494',
          },
          {
            id: 'oauth-app-issue',
            label: 'Issue #492',
            href: 'https://github.com/octokit/oauth-app.js/issues/492',
          },
        ],
      },
    ],
    answers: {
      label: 'Stack Overflow',
      summary: 'Four answers, all accepted by the people who asked.',
      profile: links.profile.stackoverflow,
      items: [
        {
          id: 'so-jest-chained-calls',
          label: 'Jest: mocking chained calls',
          href: 'https://stackoverflow.com/questions/79449932/jest-mock-chained-calls/79450174#79450174',
        },
        {
          id: 'so-csp-unsafe-eval',
          label: 'Using CSP with a library that relies on unsafe-eval',
          href: 'https://stackoverflow.com/questions/77680331/using-csp-with-a-library-using-unsafe-eval/77680448#77680448',
        },
        {
          id: 'so-github-actions-two-repos',
          label:
            'Combining two repositories for deployment with GitHub Actions',
          href: 'https://stackoverflow.com/questions/77667914/combining-two-repos-for-deployment-with-github-actions/77668288#77668288',
        },
        {
          id: 'so-next-nested-routes',
          label:
            'Next.js App Router: redirecting all routes to nested dynamic routes',
          href: 'https://stackoverflow.com/questions/77663750/nextjs-app-router-redirect-all-routes-to-two-nested-dynamic-routes-as-root/77664429#77664429',
        },
      ],
    },
  },
  projects: {
    label: 'projects',
    title: 'Built on my own time.',
    intro: ['Personal work,', 'kept in the open.'],
    archive: {
      text: 'Plus 35 smaller full-stack projects — studied, documented and archived before the AI boom.',
      label: 'Browse them on GitHub',
      href: links.profile.archive,
    },
    items: [
      {
        id: 'myworldx',
        index: '01',
        title: 'MyWorldx',
        subtitle: 'Open source · GitHub content tool',
        status: 'Paused — picking it back up',
        links: [
          { id: 'myworldx-home', label: 'Home', href: links.myworldx.home },
          {
            id: 'myworldx-page',
            label: 'My page',
            href: links.myworldx.raferdev,
          },
          {
            id: 'myworldx-repo',
            label: 'Repository',
            href: links.myworldx.repository,
          },
        ],
        details: [
          {
            label: 'Problem',
            text: 'Showing content that lives in GitHub repositories is harder than it should be.',
          },
          {
            label: 'Outcome',
            text: 'Turns the markdown files in your repositories into a content tree you can organize and share.',
          },
        ],
        stack: ['TypeScript', 'Next.js', 'React', 'Turborepo', 'Vitest'],
        mockup: 'tree',
      },
    ],
  },
  toolbox: {
    label: 'tools',
    title: 'Toolbox',
    groups: [
      {
        id: 'backend',
        label: 'Backend',
        items: ['Node.js', 'TypeScript', 'NestJS', 'Java'],
      },
      { id: 'frontend', label: 'Frontend', items: ['React', 'Next.js'] },
      { id: 'data', label: 'Data', items: ['PostgreSQL', 'MongoDB', 'Redis'] },
      {
        id: 'architecture',
        label: 'Architecture',
        items: ['REST APIs', 'Microservices', 'Event-driven'],
      },
      {
        id: 'cloud',
        label: 'Cloud',
        items: ['AWS', 'Docker', 'Terraform', 'Serverless'],
      },
      {
        id: 'delivery',
        label: 'Delivery',
        items: ['GitHub Actions', 'CI/CD', 'CloudWatch'],
      },
      {
        id: 'quality',
        label: 'Quality',
        items: ['Jest', 'Playwright', 'Clean Code', 'SOLID', 'DDD'],
      },
      {
        id: 'ai',
        label: 'AI & next',
        items: ['Claude Code', 'Prompt engineering', 'Rust'],
      },
    ],
  },
}

export { work }
