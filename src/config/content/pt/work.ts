import { links } from '../shared'
import type { WorkContent } from '../types'

const work: WorkContent = {
  meta: {
    title: 'Trabalho',
    description:
      'Experiência, contribuições open source, projetos e ferramentas de Rafael Fernandes, da automação de TI a sistemas em produção.',
  },
  index: 'Nesta página',
  experience: {
    label: 'experiência',
    title: 'Produtos reais. Problemas reais.',
    intro: ['Produção muda', 'o jeito de pensar software.'],
    items: [
      {
        id: 'ntt-data',
        period: 'Out 2026 —',
        role: 'Consultor em Engenharia de Sistemas Sênior',
        company: 'NTT DATA',
        context: 'Multinacional de serviços de TI · certificada Top Employer',
        summary: [
          'Consultor sênior em sistemas corporativos com Java e React.',
        ],
        stack: ['Java', 'React'],
      },
      {
        id: 'pagaleve',
        period: '2024 — 2026',
        role: 'Desenvolvedor de Software',
        company: 'PagaLeve',
        context: 'Fintech · sistemas em produção',
        summary: [
          'Construí APIs e microsserviços do repositório ao deploy, em sistemas críticos que movimentam dinheiro de verdade.',
          'Levei projetos internos do zero à produção e cuidei de pipelines, scripts e deploys em massa.',
          'Liderei uma equipe em um hackathon interno.',
        ],
        stack: [
          'Node.js',
          'TypeScript',
          'NestJS',
          'PostgreSQL',
          'AWS',
          'CI/CD',
        ],
        note: ['confiabilidade', 'não é opcional.'],
      },
      {
        id: 'independent',
        period: '2022 — 2024',
        role: 'Desenvolvedor full-stack',
        company: 'Independente',
        context: 'Estudo e projetos por conta própria',
        summary: [
          'Uma imersão full-stack em Node.js e React.',
          'Depois, projetos independentes com Next.js, SQL e NoSQL, AWS e serverless.',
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
            label: 'Arquivo de projetos',
            href: links.profile.archive,
          },
        ],
      },
      {
        id: 'automation',
        period: '2019 — 2020',
        role: 'TI & automação',
        company: 'Parceira Claro',
        context: 'Revenda de telefonia empresarial',
        summary: [
          'Automação com VBA, Python e planilhas.',
          'Fiz o site da empresa, treinei o time e descobri a programação.',
        ],
        stack: ['VBA', 'Python'],
      },
    ],
  },
  openSource: {
    label: 'open source',
    title: 'Em público.',
    intro: ['Trabalhar dentro do sistema dos outros', 'faz parte do trabalho.'],
    contributions: [
      {
        id: 'nextjs',
        project: 'Next.js',
        org: 'Vercel',
        summary:
          'Atualizei o guia de OpenTelemetry para o atributo de nome de serviço que não foi descontinuado.',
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
          'Tornei o refresh token opcional nos tipos da autenticação de GitHub Apps.',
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
      summary: 'Quatro respostas, todas aceitas por quem perguntou.',
      profile: links.profile.stackoverflow,
      items: [
        {
          id: 'so-jest-chained-calls',
          label: 'Jest: mock de chamadas encadeadas',
          href: 'https://stackoverflow.com/questions/79449932/jest-mock-chained-calls/79450174#79450174',
        },
        {
          id: 'so-csp-unsafe-eval',
          label: 'CSP com uma biblioteca que depende de unsafe-eval',
          href: 'https://stackoverflow.com/questions/77680331/using-csp-with-a-library-using-unsafe-eval/77680448#77680448',
        },
        {
          id: 'so-github-actions-two-repos',
          label: 'Juntando dois repositórios no deploy com GitHub Actions',
          href: 'https://stackoverflow.com/questions/77667914/combining-two-repos-for-deployment-with-github-actions/77668288#77668288',
        },
        {
          id: 'so-next-nested-routes',
          label:
            'Next.js App Router: redirecionando todas as rotas para rotas dinâmicas aninhadas',
          href: 'https://stackoverflow.com/questions/77663750/nextjs-app-router-redirect-all-routes-to-two-nested-dynamic-routes-as-root/77664429#77664429',
        },
      ],
    },
  },
  projects: {
    label: 'projetos',
    title: 'Feito por conta própria.',
    intro: ['Projetos pessoais,', 'com código aberto.'],
    archive: {
      text: 'E mais 35 projetos full-stack menores — estudados, documentados e arquivados antes do boom da IA.',
      label: 'Ver no GitHub',
      href: links.profile.archive,
    },
    items: [
      {
        id: 'myworldx',
        index: '01',
        title: 'MyWorldx',
        subtitle: 'Open source · ferramenta de conteúdo para o GitHub',
        status: 'Pausado — retomando em breve',
        links: [
          { id: 'myworldx-home', label: 'Site', href: links.myworldx.home },
          {
            id: 'myworldx-page',
            label: 'Minha página',
            href: links.myworldx.raferdev,
          },
          {
            id: 'myworldx-repo',
            label: 'Repositório',
            href: links.myworldx.repository,
          },
        ],
        details: [
          {
            label: 'Problema',
            text: 'Mostrar conteúdo que vive em repositórios do GitHub é mais difícil do que deveria.',
          },
          {
            label: 'Resultado',
            text: 'Transforma os arquivos markdown dos seus repositórios em uma árvore de conteúdo que você organiza e compartilha.',
          },
        ],
        stack: ['TypeScript', 'Next.js', 'React', 'Turborepo', 'Vitest'],
        mockup: 'tree',
      },
    ],
  },
  toolbox: {
    label: 'ferramentas',
    title: 'Ferramentas',
    groups: [
      {
        id: 'backend',
        label: 'Backend',
        items: ['Node.js', 'TypeScript', 'NestJS', 'Java'],
      },
      { id: 'frontend', label: 'Frontend', items: ['React', 'Next.js'] },
      { id: 'data', label: 'Dados', items: ['PostgreSQL', 'MongoDB', 'Redis'] },
      {
        id: 'architecture',
        label: 'Arquitetura',
        items: ['APIs REST', 'Microsserviços', 'Orientado a eventos'],
      },
      {
        id: 'cloud',
        label: 'Cloud',
        items: ['AWS', 'Docker', 'Terraform', 'Serverless'],
      },
      {
        id: 'delivery',
        label: 'Entrega',
        items: ['GitHub Actions', 'CI/CD', 'CloudWatch'],
      },
      {
        id: 'quality',
        label: 'Qualidade',
        items: ['Jest', 'Playwright', 'Clean Code', 'SOLID', 'DDD'],
      },
      {
        id: 'ai',
        label: 'IA & próximos',
        items: ['Claude Code', 'Engenharia de prompt', 'Rust'],
      },
    ],
  },
}

export { work }
