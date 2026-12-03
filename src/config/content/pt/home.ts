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
    aside: ['código é só uma', 'consequência.'],
    name: legal.owner,
    cta: 'Ver meu trabalho',
    portrait:
      'Desenho a carvão de uma cabeça de perfil, com o cérebro aparecendo: o logo do rafer.dev',
  },
}

export { home }
