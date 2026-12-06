import type { Metadata } from 'next'
import NextLink from 'next/link'
import { notFound } from 'next/navigation'
import { MDXContent } from '@content-collections/mdx/react'

import { getContent } from '@/config/content'
import { feedPath, Locale, paths, postPath } from '@/config/i18n'
import { getPost } from '@/lib/blog'
import { blogPostingLd, seoMetadata } from '@/lib/seo'
import { Container } from '@/components/Container'
import { JsonLd } from '@/components/JsonLd'
import { SectionLabel } from '@/components/SectionLabel'

import { Comments } from './comments'
import { mdxComponents } from './mdxComponents'
import { PostContents } from './postContents'
import { PostMeta, PostTags } from './postMeta'

type PostProps = { locale: Locale; slug: string }

const postMetadata = ({ locale, slug }: PostProps): Metadata => {
  const post = getPost(locale, slug)
  if (!post) return {}

  return seoMetadata({
    locale,
    paths: { en: postPath('en', slug), pt: postPath('pt', slug) },
    title: post.title,
    description: post.description,
    article: {
      publishedTime: post.date,
      modifiedTime: post.updated,
      tags: post.tags,
    },
    noindex: post.draft,
    feed: feedPath(locale),
  })
}

const PostPage = ({ locale, slug }: PostProps) => {
  const post = getPost(locale, slug)
  if (!post) notFound()

  const { blog } = getContent(locale)

  return (
    <main id="main">
      <JsonLd data={blogPostingLd(post)} />
      <Container className="pb-10 pt-14 md:py-20">
        <article
          aria-labelledby="post-title"
          data-ga-section="post"
          data-toc
          className="max-w-[70ch] text-body"
        >
          <NextLink
            href={paths[locale].blog}
            className="font-sans text-meta font-bold text-pen underline underline-offset-4 hover:text-ink"
          >
            <span aria-hidden="true">← </span>
            {blog.labels.all}
          </NextLink>
          <header className="mt-8 space-y-4">
            <SectionLabel>{blog.label}</SectionLabel>
            <h1
              id="post-title"
              className="font-hand text-title font-bold text-ink"
            >
              {post.title}
            </h1>
            <PostMeta locale={locale} post={post} />
            <PostTags tags={post.tags} />
          </header>

          <PostContents label={blog.labels.contents} headings={post.headings} />

          <div className="notebook-prose mt-10">
            <MDXContent code={post.body} components={mdxComponents(locale)} />
          </div>
        </article>
        <Comments slug={slug} locale={locale} copy={blog.comments} />
      </Container>
    </main>
  )
}

export { PostPage, postMetadata }
