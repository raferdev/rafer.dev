import type { BlogContent } from '../types'

const blog: BlogContent = {
  meta: {
    title: 'Blog',
    description:
      'Notas de Rafael Fernandes sobre engenharia de produto, sistemas backend e o que a produção ensina.',
  },
  label: 'notas',
  labels: {
    readingTime: 'min de leitura',
    published: 'Publicado',
    updated: 'Atualizado',
    draft: 'Rascunho',
    empty: 'Nenhum post ainda.',
    all: 'Todos os posts',
    feed: 'Feed RSS',
  },
}

export { blog }
