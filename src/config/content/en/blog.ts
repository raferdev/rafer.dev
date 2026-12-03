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
    feed: 'RSS feed',
  },
}

export { blog }
