import Link from 'next/link'

import { getContent } from '@/config/content'
import { Locale, paths } from '@/config/i18n'
import { trackable } from '@/lib/analytics'
import { withBlog } from '@/lib/blog'
import { Container } from '@/components/Container'
import { PencilLine } from '@/components/PencilLine'

import { SectionTitle } from '../_shared/sectionHeader'

const PagesSection = ({ locale }: { locale: Locale }) => {
  const content = getContent(locale)
  const { pages } = content.home
  const items = withBlog(pages.items)

  return (
    <section id="pages" aria-labelledby="pages-title" data-ga-section="pages">
      <Container className="pt-8">
        <SectionTitle
          id="pages-title"
          index="01"
          label={pages.label}
          title={pages.title}
        />

        <ul className="mt-10 grid gap-10 md:grid-cols-3">
          {items.map(({ id, text }, position) => (
            <li key={id}>
              <Link
                href={paths[locale][id]}
                {...trackable('nav_click', { section: id })}
                className="pencil-trigger group block h-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pen"
              >
                <PencilLine variant={position} className="mb-4" />
                <span
                  aria-hidden="true"
                  className="font-sans text-meta font-bold leading-6 text-ink-subtle"
                >
                  0{position + 1}
                </span>
                <h3 className="ink-lift mt-1 font-sans text-lead font-bold text-ink group-hover:text-pen">
                  {content[id].meta.title}{' '}
                  <span
                    aria-hidden="true"
                    className="inline-block transition-transform duration-300 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </h3>
                <p className="mt-2 font-sans text-body text-ink-soft">{text}</p>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}

export { PagesSection }
