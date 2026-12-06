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
    contents: 'Sumário',
    feed: 'Feed RSS',
  },
  comments: {
    title: 'Comentários',
    intro:
      'Os comentários ficam na pull request que publicou este post, então a conversa fica junto da mudança.',
    viewOnGitHub: 'Abrir a pull request no GitHub',
    empty: 'Nenhum comentário ainda. Seja o primeiro.',
    loading: 'Carregando comentários…',
    unavailable: 'Os comentários estão indisponíveis agora.',
    noPullRequest: 'Os comentários abrem quando este post for publicado.',
    login: 'Entrar com GitHub para comentar',
    logout: 'Sair',
    signedInAs: 'Comentando como',
    placeholder: 'Escreva um comentário. Markdown funciona.',
    submit: 'Comentar',
    sending: 'Enviando…',
    markdownHint: 'Publicado no GitHub com a sua conta.',
    edit: 'Editar',
    delete: 'Apagar',
    save: 'Salvar',
    saving: 'Salvando…',
    cancel: 'Cancelar',
    deleting: 'Apagando…',
    confirmDelete: 'Apagar este comentário? Ele também sai do GitHub.',
    edited: '(editado)',
    errors: {
      generic: 'Algo deu errado. Tente de novo.',
      login_required: 'Sua sessão expirou. Entre de novo.',
      comment_too_long: 'Esse comentário está longo demais.',
      comments_locked: 'Os comentários deste post estão fechados.',
      not_your_comment: 'Você só pode alterar os seus comentários.',
      comment_not_found: 'Esse comentário não existe mais.',
      rate_limited:
        'Muitas tentativas seguidas. Espere alguns minutos e tente de novo.',
    },
  },
}

export { blog }
