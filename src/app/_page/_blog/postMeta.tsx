import { getContent } from '@/config/content'
import { Locale } from '@/config/i18n'
import { formatDate, type Post } from '@/lib/blog'

const PostMeta = ({ locale, post }: { locale: Locale; post: Post }) => {
  const { labels } = getContent(locale).blog

  return (
    <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-sans text-meta text-ink-subtle">
      <span>
        <span className="sr-only">{labels.published}: </span>
        <time dateTime={post.date}>{formatDate(locale, post.date)}</time>
      </span>
      {post.updated && (
        <span>
          <span aria-hidden="true">· </span>
          {labels.updated}{' '}
          <time dateTime={post.updated}>
            {formatDate(locale, post.updated)}
          </time>
        </span>
      )}
      <span>
        <span aria-hidden="true">· </span>
        {post.readingTime} {labels.readingTime}
      </span>
      {post.draft && (
        <span className="rounded-full border border-pen px-2 py-0.5 font-hand text-meta leading-none text-pen">
          {labels.draft}
        </span>
      )}
    </p>
  )
}

const PostTags = ({ tags }: { tags: string[] }) =>
  tags.length > 0 && (
    <ul className="flex flex-wrap gap-2 font-mono text-meta text-ink-subtle">
      {tags.map((tag) => (
        <li key={tag} className="rounded border border-line px-2 py-1">
          #{tag}
        </li>
      ))}
    </ul>
  )

export { PostMeta, PostTags }
