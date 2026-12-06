import { defineCollection, defineConfig } from '@content-collections/core'
import { compileMDX } from '@content-collections/mdx'
import rehypeShiki from '@shikijs/rehype'
import { z } from 'zod'

import { readHeadings } from './src/lib/headings'

const LOCALES = ['en', 'pt'] as const
const WORDS_PER_MINUTE = 200

const isoDate = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, 'Use an ISO date, like 2026-12-03')

const posts = defineCollection({
  name: 'posts',
  directory: 'content/blog',
  include: '**/*.mdx',
  schema: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    date: isoDate,
    updated: isoDate.optional(),
    tags: z.array(z.string().min(1)),
    draft: z.boolean(),
    content: z.string(),
  }),
  transform: async (document, context) => {
    const { directory, fileName, filePath } = document._meta
    const locale = LOCALES.find((code) => fileName === `${code}.mdx`)

    if (!locale || directory.includes('/') || !directory) {
      throw new Error(
        `${filePath}: posts live at content/blog/<slug>/en.mdx and pt.mdx`
      )
    }
    if (document.updated && document.updated < document.date) {
      throw new Error(`${filePath}: updated is before date`)
    }

    const words = document.content.split(/\s+/).filter(Boolean).length
    const body = await compileMDX(context, document, {
      rehypePlugins: [
        [
          rehypeShiki,
          {
            themes: {
              light: 'github-light-default',
              dark: 'github-dark-default',
            },
            defaultColor: false,
          },
        ],
      ],
    })

    return {
      title: document.title,
      description: document.description,
      date: document.date,
      updated: document.updated,
      tags: document.tags,
      draft: document.draft,
      slug: directory,
      locale,
      headings: readHeadings(document.content),
      readingTime: Math.max(1, Math.round(words / WORDS_PER_MINUTE)),
      body,
    }
  },
})

export default defineConfig({ content: [posts] })
