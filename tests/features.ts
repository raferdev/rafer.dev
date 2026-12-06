export const FEATURES = {
  home: {
    name: 'Início',
    files: ['section.hero', 'section.pages', 'components'],
  },
  work: {
    name: 'Trabalho',
    files: [
      'section.work',
      'section.projects',
      'section.open-source',
      'section.toolbox',
    ],
  },
  about: {
    name: 'Sobre',
    files: [
      'section.journey',
      'section.engineering',
      'section.interests',
      'section.contact-cta',
    ],
  },
  blog: { name: 'Blog e posts', files: ['blog', 'blog.empty'] },
  comments: { name: 'Comentários do blog', files: ['blog.comments'] },
  header: { name: 'Cabeçalho, menu e sumário', files: ['section.header'] },
  theme: { name: 'Tema claro e escuro', files: ['theme'] },
  i18n: { name: 'Português e inglês', files: ['i18n'] },
  footer: { name: 'Rodapé', files: ['section.footer'] },
  privacy: {
    name: 'Privacidade, consentimento e analytics',
    files: ['privacy', 'analytics'],
  },
  mobile: { name: 'Layout responsivo', files: ['responsive'] },
  a11y: { name: 'Acessibilidade', files: ['accessibility'] },
  seo: { name: 'SEO, ícones e links', files: ['seo', 'icons', 'links'] },
  visual: { name: 'Aparência (screenshots)', files: ['screenshot'] },
  server: { name: 'Servidor (cabeçalhos, API, 404)', files: [] },
} as const

export type FeatureKey = keyof typeof FEATURES

export const OTHER = 'Outros (sem feature definida)'

export const feature = (key: FeatureKey) => ({
  annotation: { type: 'feature', description: FEATURES[key].name },
})

export const featureOfFile = (file: string) => {
  const base = file.replace(/^.*[\\/]/, '').replace(/\.spec\.ts$/, '')
  const found = Object.values(FEATURES).find(({ files }) =>
    (files as readonly string[]).includes(base)
  )
  return found?.name ?? OTHER
}

export const FEATURE_ORDER: string[] = [
  ...Object.values(FEATURES).map(({ name }) => name),
  OTHER,
]
