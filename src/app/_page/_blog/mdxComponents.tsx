import {
  Children,
  isValidElement,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from 'react'
import NextLink from 'next/link'

import { getContent } from '@/config/content'
import { Locale } from '@/config/i18n'

const isExternal = (href = '') => /^https?:\/\//.test(href)

const textOf = (node: ReactNode): string =>
  Children.toArray(node)
    .map((child) => {
      if (typeof child === 'string' || typeof child === 'number')
        return String(child)
      if (isValidElement<{ children?: ReactNode }>(child))
        return textOf(child.props.children)
      return ''
    })
    .join('')

const slugify = (text: string) =>
  text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'section'

const mdxComponents = (locale: Locale) => {
  const { newTab } = getContent(locale).ui

  const Anchor = ({
    href,
    children,
    ...props
  }: ComponentPropsWithoutRef<'a'>) => {
    if (isExternal(href)) {
      return (
        <a href={href} target="_blank" rel="noreferrer" {...props}>
          {children}
          <span className="sr-only"> {newTab}</span>
        </a>
      )
    }

    if (href?.startsWith('/')) {
      return (
        <NextLink href={href} {...props}>
          {children}
        </NextLink>
      )
    }

    return (
      <a href={href} {...props}>
        {children}
      </a>
    )
  }

  const taken = new Map<string, number>()
  const headingId = (children: ReactNode) => {
    const base = slugify(textOf(children))
    const count = taken.get(base) ?? 0
    taken.set(base, count + 1)
    return count ? `${base}-${count + 1}` : base
  }

  const H2 = ({ id, children, ...props }: ComponentPropsWithoutRef<'h2'>) => (
    <h2 id={id ?? headingId(children)} {...props}>
      {children}
    </h2>
  )

  const H3 = ({ id, children, ...props }: ComponentPropsWithoutRef<'h3'>) => (
    <h3 id={id ?? headingId(children)} {...props}>
      {children}
    </h3>
  )

  return { a: Anchor, h2: H2, h3: H3 }
}

export { mdxComponents }
