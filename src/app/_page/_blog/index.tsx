import { getContent } from '@/config/content'
import { feedPath, Locale } from '@/config/i18n'
import { getPosts } from '@/lib/blog'
import { Container } from '@/components/Container'
import { SectionLabel } from '@/components/SectionLabel'

import { PostList } from './postList'

const BlogPage = ({ locale }: { locale: Locale }) => {
  const { blog } = getContent(locale)
  const posts = getPosts(locale)

  return (
    <main id="main">
      <section id="blog" aria-labelledby="blog-title" data-ga-section="blog">
        <Container className="py-14 md:py-20">
          <SectionLabel>{blog.label}</SectionLabel>
          <h1
            id="blog-title"
            className="mt-2 w-fit -rotate-1 font-hand text-[2.75rem] font-bold leading-[1.12] text-ink sm:text-[3.5rem]"
          >
            {blog.meta.title}
          </h1>
          <p className="mt-4 max-w-[60ch] font-sans text-lg leading-8 text-ink-soft">
            {blog.meta.description}
          </p>
          <a
            href={feedPath(locale)}
            type="application/rss+xml"
            className="mt-3 inline-block font-sans text-sm font-bold text-pen underline underline-offset-4 hover:text-ink"
          >
            {blog.labels.feed}
          </a>

          <div className="mt-10">
            {posts.length > 0 ? (
              <PostList locale={locale} posts={posts} />
            ) : (
              <p className="font-hand text-2xl text-ink-subtle">
                {blog.labels.empty}
              </p>
            )}
          </div>
        </Container>
      </section>
    </main>
  )
}

export { BlogPage }
