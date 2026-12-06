import { paths } from '@/config/i18n'

import type { Ui } from '../types'

const ui: Ui = {
  skipToContent: 'Pular para o conteúdo',
  brand: {
    label: 'rafer.dev, portfólio de Rafael Fernandes',
  },
  listening: {
    button: 'ouvindo',
    title: 'no repeat enquanto programo',
    player: 'Player do Spotify',
    note: 'Tocado pelo Spotify, que pode criar cookies próprios.',
    policy: 'Privacidade',
    close: 'Fechar player',
  },
  primaryNav: 'Principal',
  toc: 'Nesta página',
  nav: [
    { id: 'home', label: 'Início', href: paths.pt.home },
    { id: 'work', label: 'Trabalho', href: paths.pt.work },
    { id: 'about', label: 'Sobre', href: paths.pt.about },
    { id: 'blog', label: 'Blog', href: paths.pt.blog },
  ],
  language: 'Idioma',
  theme: { label: 'Tema', system: 'Sistema', light: 'Claro', dark: 'Escuro' },
  newTab: '(abre em nova aba)',
  stack: 'Stack',
  merged: 'mergeado',
  prClosed: 'PR fechado',
  columns: { contact: 'Contato', social: 'Em outros lugares', site: 'Site' },
  privacyChoices: 'Preferências de privacidade',
  consent: {
    text: 'Uso o Google Analytics para ver quais projetos as pessoas leem. Sem anúncios, nada é vendido, e você pode desativar quando quiser.',
    policy: 'Política de privacidade',
    accept: 'OK',
    decline: 'Não, obrigado',
    note: ['você decide :)'],
  },
}

export { ui }
