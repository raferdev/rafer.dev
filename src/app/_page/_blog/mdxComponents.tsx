import type { ComponentPropsWithoutRef } from 'react'
import NextLink from 'next/link'

import { getContent } from '@/config/content'
import { Locale } from '@/config/i18n'

const isExternal = (href = '') => /^https?:\/\//.test(href)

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

  return { a: Anchor }
}

export { mdxComponents }
