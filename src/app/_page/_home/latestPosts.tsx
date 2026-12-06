import Link from 'next/link'

import { getContent } from '@/config/content'
import { Locale, paths } from '@/config/i18n'
import { getPosts } from '@/lib/blog'
import { Container } from '@/components/Container'
import { PencilUnderline } from '@/components/PencilUnderline'

import { PostList } from '../_blog/postList'
import { SectionTitle } from '../_shared/sectionHeader'

const LATEST = 3

const LatestPosts = ({ locale }: { locale: Locale }) => {
  const posts = getPosts(locale).slice(0, LATEST)
  if (!posts.length) return null

  const { home, blog } = getContent(locale)

  return (
    <section
      id="latest-posts"
      aria-labelledby="latest-posts-title"
      data-ga-section="latest-posts"
    >
      <Container className="pt-12 md:pt-16">
        <SectionTitle
          id="latest-posts-title"
          index="02"
          label={blog.label}
          title={home.latest.title}
        />
        <div className="mt-8">
          <PostList locale={locale} posts={posts} heading="h3" />
        </div>
        <Link
          href={paths[locale].blog}
          className="pencil-trigger mt-6 inline-block font-sans text-body font-bold text-pen hover:text-ink"
        >
          <PencilUnderline text={blog.labels.all} drawn />{' '}
          <span aria-hidden="true">→</span>
        </Link>
      </Container>
    </section>
  )
}

export { LatestPosts }
