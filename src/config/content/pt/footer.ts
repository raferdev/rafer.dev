import { pageAnchor, paths } from '@/config/i18n'

import { legal, links, social } from '../shared'
import type { Footer } from '../types'

const footer: Footer = {
  title: 'Vamos conversar.',
  tagline:
    'Product engineer construindo software de ponta a ponta, da API à produção.',
  location: 'Remoto · Brasil (UTC−3)',
  ...legal,
  farewell: ['Obrigado pela visita!'],
  contact: [
    {
      id: 'email',
      label: 'contact@rafer.dev',
      href: links.profile.email.pt,
    },
    {
      id: 'whatsapp',
      label: '+55 48 99654-6409',
      href: links.profile.whatsapp,
      external: true,
    },
    { id: 'cv', label: 'CV sob pedido', href: links.profile.email.cvPt },
  ],
  social,
  site: [
    { id: 'work', label: 'Trabalho', href: paths.pt.work },
    {
      id: 'open-source',
      label: 'Open source',
      href: pageAnchor('pt', 'work', 'open-source'),
    },
    {
      id: 'projects',
      label: 'Projetos',
      href: pageAnchor('pt', 'work', 'projects'),
    },
    { id: 'about', label: 'Sobre', href: paths.pt.about },
    { id: 'blog', label: 'Blog', href: paths.pt.blog },
    { id: 'docs', label: 'Docs', href: links.storybook, external: true },
    {
      id: 'source',
      label: 'Código-fonte',
      href: links.self.repository,
      external: true,
    },
    {
      id: 'privacy',
      label: 'Política de privacidade',
      href: paths.pt.privacy,
    },
  ],
}

export { footer }
