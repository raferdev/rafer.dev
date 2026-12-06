import type { BlogContent } from '../types'

const blog: BlogContent = {
  meta: {
    title: 'Blog',
    description:
      'Notes by Rafael Fernandes on product engineering, backend systems and what production teaches.',
  },
  label: 'notes',
  labels: {
    readingTime: 'min read',
    published: 'Published',
    updated: 'Updated',
    draft: 'Draft',
    empty: 'No posts yet.',
    all: 'All posts',
    contents: 'Contents',
    feed: 'RSS feed',
  },
  comments: {
    title: 'Comments',
    intro:
      'Comments live on the pull request that published this post, so the conversation stays next to the change.',
    viewOnGitHub: 'Open the pull request on GitHub',
    empty: 'No comments yet. Be the first.',
    loading: 'Loading comments…',
    unavailable: 'Comments are unavailable right now.',
    noPullRequest: 'Comments open once this post is published.',
    login: 'Sign in with GitHub to comment',
    logout: 'Sign out',
    signedInAs: 'Commenting as',
    placeholder: 'Write a comment. Markdown works.',
    submit: 'Comment',
    sending: 'Sending…',
    markdownHint: 'Posted on GitHub under your account.',
    edit: 'Edit',
    delete: 'Delete',
    save: 'Save',
    saving: 'Saving…',
    cancel: 'Cancel',
    deleting: 'Deleting…',
    confirmDelete: 'Delete this comment? It is removed from GitHub too.',
    edited: '(edited)',
    errors: {
      generic: 'Something went wrong. Try again.',
      login_required: 'Your session expired. Sign in again.',
      comment_too_long: 'That comment is too long.',
      comments_locked: 'Comments are closed for this post.',
      not_your_comment: 'You can only change your own comments.',
      comment_not_found: 'That comment no longer exists.',
      rate_limited:
        'Too many tries in a row. Wait a few minutes and try again.',
    },
  },
}

export { blog }
