import NextLink from 'next/link'

import { Locale, postPath } from '@/config/i18n'
import type { Post } from '@/lib/blog'
import { PencilUnderline } from '@/components/PencilUnderline'

import { PostMeta, PostTags } from './postMeta'

type PostListProps = {
  locale: Locale
  posts: Post[]
  heading?: 'h2' | 'h3'
}

const PostList = ({
  locale,
  posts,
  heading: Heading = 'h2',
}: PostListProps) => (
  <ol className="divide-y divide-line border-y border-line">
    {posts.map((post) => (
      <li key={post.slug} className="py-8">
        <article className="space-y-3">
          <Heading className="font-hand text-title font-bold text-ink">
            <NextLink
              href={postPath(locale, post.slug)}
              className="pencil-trigger hover:text-pen focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pen"
            >
              <PencilUnderline text={post.title} weight={2} />
            </NextLink>
          </Heading>
          <PostMeta locale={locale} post={post} />
          <p className="max-w-[70ch] font-sans text-body leading-8 text-ink-soft">
            {post.description}
          </p>
          <PostTags tags={post.tags} />
        </article>
      </li>
    ))}
  </ol>
)

export { PostList }
