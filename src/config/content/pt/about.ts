import { pageAnchor } from '@/config/i18n'

import { links } from '../shared'
import type { AboutContent } from '../types'

const about: AboutContent = {
  meta: {
    title: 'Sobre',
    description:
      'Como Rafael Fernandes trabalha e chegou até aqui: engenharia de produto de ponta a ponta, uma trajetória que começou pela física e a vida fora do código.',
  },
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
    chapters: [
      {
        period: '2019',
        text: 'Automatizando uma revenda de telefonia empresarial com VBA, Python e planilhas, descobri a programação.',
      },
      {
        period: '2020',
        text: 'Depois veio a física, enquanto eu aprendia a programar por conta própria.',
      },
      {
        period: '2022',
        text: 'Uma imersão full-stack em Node.js e React virou projetos independentes com Next.js, SQL e NoSQL, AWS e serverless.',
      },
      {
        period: '2024',
        text: 'Desde então, produção: sistemas financeiros na PagaLeve e, agora, sistemas corporativos na NTT DATA.',
      },
    ],
    timeline: {
      label: 'Linha do tempo completa',
      href: pageAnchor('pt', 'work', 'work'),
    },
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
