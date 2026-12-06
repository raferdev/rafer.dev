import type { Heading } from '@/lib/headings'
import { PencilUnderline } from '@/components/PencilUnderline'

type Section = Heading & { children: Heading[] }

const nest = (headings: Heading[]) =>
  headings.reduce<Section[]>((sections, heading) => {
    const last = sections.at(-1)
    if (heading.depth === 3 && last) last.children.push(heading)
    else sections.push({ ...heading, children: [] })
    return sections
  }, [])

const itemLink =
  'pencil-trigger rounded-sm transition-colors hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-pen'

type PostContentsProps = { label: string; headings: Heading[] }

const PostContents = ({ label, headings }: PostContentsProps) => {
  if (headings.length < 2) return null

  return (
    <nav
      aria-label={label}
      className="mt-10 w-fit max-w-full border-l-2 border-dashed border-ink-subtle/50 pl-5 font-sans"
    >
      <p className="w-fit -rotate-[0.5deg] font-hand text-lead font-bold text-ink">
        {label}
      </p>
      <ol className="mt-3 space-y-2 text-body text-ink-soft">
        {nest(headings).map((section, index) => (
          <li key={section.id}>
            <span
              aria-hidden
              className="mr-3 font-mono text-meta text-ink-subtle"
            >
              {index + 1}.
            </span>
            <a href={`#${section.id}`} className={itemLink}>
              <PencilUnderline text={section.title} />
            </a>
            {section.children.length > 0 && (
              <ol className="mt-2 space-y-1.5 pl-8 text-meta">
                {section.children.map((child, childIndex) => (
                  <li key={child.id}>
                    <span
                      aria-hidden
                      className="mr-3 font-mono text-ink-subtle"
                    >
                      {index + 1}.{childIndex + 1}
                    </span>
                    <a href={`#${child.id}`} className={itemLink}>
                      <PencilUnderline text={child.title} />
                    </a>
                  </li>
                ))}
              </ol>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}

export { PostContents }
