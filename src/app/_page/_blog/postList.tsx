import NextLink from 'next/link'

import { Locale, postPath } from '@/config/i18n'
import type { Post } from '@/lib/blog'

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
          <Heading className="font-hand text-[2rem] font-bold leading-tight text-ink">
            <NextLink
              href={postPath(locale, post.slug)}
              className="hover:text-pen hover:underline hover:underline-offset-8 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pen"
            >
              {post.title}
            </NextLink>
          </Heading>
          <PostMeta locale={locale} post={post} />
          <p className="max-w-[70ch] font-sans text-lg leading-8 text-ink-soft">
            {post.description}
          </p>
          <PostTags tags={post.tags} />
        </article>
      </li>
    ))}
  </ol>
)

export { PostList }
