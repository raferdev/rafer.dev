import { legal } from '../shared'
import type { HomeContent } from '../types'

const home: HomeContent = {
  meta: {
    description:
      'Rafael Fernandes (raferdev), product engineer construindo software de ponta a ponta com Node.js, TypeScript, NestJS, Java e React.',
  },
  hero: {
    label: 'product engineer',
    lines: ['Resolvo problemas.', 'Construo'],
    highlight: 'produtos.',
    summary:
      'Engenharia de produto de ponta a ponta, com base sólida em sistemas backend, arquitetura e produção.',
    focus: ['Backend', 'System design', 'Produto'],
    proof: {
      steps: ['problema → modelo', 'modelo → solução'],
      draft: 'for (let i = 0; i <',
      conclusion: 'código é só uma consequência.',
    },
    name: legal.owner,
    cta: 'Ver meu trabalho',
    portrait:
      'Desenho a carvão de uma cabeça de perfil, com o cérebro aparecendo: o logo do rafer.dev',
  },
  now: {
    label: 'agora',
    at: 'na',
  },
  pages: {
    label: 'sumário',
    title: 'Por onde seguir.',
    items: [
      {
        id: 'work',
        text: 'Experiência, open source, projetos e as ferramentas que uso.',
      },
      {
        id: 'about',
        text: 'Como penso engenharia, como cheguei aqui e o que faço fora do código.',
      },
      {
        id: 'blog',
        text: 'Notas sobre engenharia de produto, sistemas backend e produção.',
      },
    ],
  },
  latest: {
    title: 'Últimos posts',
  },
}

export { home }
