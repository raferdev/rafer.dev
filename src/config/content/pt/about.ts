import { links } from '../shared'
import type { AboutContent } from '../types'

const about: AboutContent = {
  meta: { title: 'Sobre' },
  engineering: {
    label: 'engenharia',
    title: 'Engenharia de produto de ponta a ponta.',
    summary: [
      'Construo software de ponta a ponta, com base sólida em backend e system design: APIs REST, microsserviços e sistemas orientados a eventos com Node.js, TypeScript, NestJS e Java, até o frontend com React e Next.js.',
      'Me importo com o produto e com as pessoas ao redor dele, não só com a entrega.',
    ],
    principle: ['As ferramentas mudam.', 'Os princípios de engenharia, não.'],
  },
  journey: {
    label: 'trajetória',
    title: 'Como cheguei aqui.',
    story:
      'Comecei pela física. Ela me ensinou a entender um sistema antes de tentar mudá-lo — um hábito que levei para o software.',
    steps: [
      {
        id: 'automation',
        period: '2019 — 2020',
        title: 'TI & automação',
        text: 'VBA, Python e planilhas numa revenda de telefonia empresarial (parceira Claro). Fiz o site da empresa, treinei o time e descobri a programação.',
      },
      {
        id: 'physics',
        period: '2020 — 2021',
        title: 'Física + programação',
        text: 'Estudei física enquanto aprendia a programar por conta própria.',
      },
      {
        id: 'full-stack',
        period: '2022 — 2024',
        title: 'Full-stack',
        text: 'Uma imersão full-stack em Node.js e React, depois projetos independentes com Next.js, SQL e NoSQL, AWS e serverless.',
      },
      {
        id: 'production',
        period: '2024 — 2026',
        title: 'Produção',
        text: 'APIs e microsserviços em sistemas financeiros na PagaLeve.',
      },
      {
        id: 'senior',
        period: 'Out 2026 →',
        title: 'Engenharia de sistemas sênior',
        text: 'Consultor sênior na NTT DATA, com Java e React.',
      },
    ],
    facts: [
      {
        id: 'wakatime',
        value: '3.700+',
        label: 'horas de código registradas desde janeiro de 2022',
        href: links.profile.wakatime,
      },
      {
        id: 'archive',
        value: '35',
        label: 'projetos full-stack construídos, documentados e arquivados',
        href: links.profile.archive,
      },
    ],
  },
  outside: {
    label: 'fora do código',
    title: 'Algumas coisas de que gosto',
    items: [
      {
        id: 'chess',
        title: 'Xadrez',
        description:
          'Desde 2022. Estratégia, paciência, iteração — e aberto a partidas diárias.',
        href: links.chess.invite,
      },
      {
        id: 'running',
        title: 'Corrida',
        description:
          'Treinando para uma maratona. Constância no longo prazo acima de intensidade no curto.',
      },
      {
        id: 'guitar',
        title: 'Violão',
        description: 'Outro jeito de resolver problemas.',
      },
      {
        id: 'physics',
        title: 'Física',
        description:
          'Entender como as coisas funcionam — sistemas, redes, computação.',
      },
    ],
  },
  contact: { title: 'Vamos trabalhar juntos?', cta: 'Fale comigo' },
}

export { about }
