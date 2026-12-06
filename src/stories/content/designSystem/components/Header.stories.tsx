import type { Meta, StoryObj } from '@storybook/react'

import { Brand } from '@/app/_layout/_components/brand'
import { Navigation } from '@/app/_layout/_components/navigation'
import { SiteHeader } from '@/app/_layout/_components/siteHeader'
import { TableOfContents } from '@/app/_layout/_components/tableOfContents'

const meta = {
  title: 'Design System/Components/Header',
  component: Brand,
  parameters: {
    layout: 'padded',
    nextjs: { navigation: { pathname: '/' } },
  },
  tags: ['autodocs'],
  argTypes: {
    href: { description: 'Where the name links to (the home page).' },
    label: { description: 'Accessible name for the link.' },
  },
} satisfies Meta<typeof Brand>

export default meta
type Story = StoryObj<typeof meta>

/** GitHub avatar and name, synced from the GitHub profile. */
export const BrandMark: Story = {
  args: { href: '/', label: 'rafer.dev, home' },
}

/** Under 360px the avatar hides and the name gets smaller. */
export const BrandMarkMobile: Story = {
  args: BrandMark.args,
  globals: { viewport: { value: 'mobile1', isRotated: false } },
}

const topics = [
  ['engineering', 'Engineering, end to end'],
  ['journey', 'How I got here'],
  ['interests', 'Things I like'],
]

const Page = () => (
  <main className="px-5 sm:px-8">
    {topics.map(([id, title]) => (
      <section key={id} aria-labelledby={id} className="h-[60vh] pt-10">
        <h2 id={id} className="font-hand text-title text-ink">
          {title}
        </h2>
      </section>
    ))}
  </main>
)

/**
 * The header stays on top. It is transparent over the top of the page and turns
 * into translucent paper once scrolling starts. The open page is circled in
 * pencil, and the summary shows the section in view.
 */
export const FullHeader: Story = {
  args: BrandMark.args,
  parameters: { layout: 'fullscreen' },
  render: () => (
    <>
      <SiteHeader locale="en" />
      <Page />
    </>
  ),
}

export const FullHeaderOnWork: Story = {
  args: BrandMark.args,
  parameters: {
    layout: 'fullscreen',
    nextjs: { navigation: { pathname: '/work' } },
  },
  render: FullHeader.render,
}

export const FullHeaderPortuguese: Story = {
  args: BrandMark.args,
  parameters: {
    layout: 'fullscreen',
    nextjs: { navigation: { pathname: '/pt/sobre' } },
  },
  render: () => (
    <>
      <SiteHeader locale="pt" />
      <Page />
    </>
  ),
}

/** 320px: the links take a second row, still in one line. */
export const FullHeaderMobile: Story = {
  args: BrandMark.args,
  parameters: { layout: 'fullscreen' },
  globals: { viewport: { value: 'mobile1', isRotated: false } },
  render: FullHeader.render,
}

/** Plain menu links; the open page gets a pencil circle. */
export const MenuLinks: Story = {
  args: BrandMark.args,
  parameters: { nextjs: { navigation: { pathname: '/about' } } },
  render: () => (
    <Navigation
      label="Primary"
      items={[
        { id: 'home', label: 'Home', href: '/' },
        { id: 'work', label: 'Work', href: '/work' },
        { id: 'about', label: 'About', href: '/about' },
        { id: 'blog', label: 'Blog', href: '/blog' },
      ]}
    />
  ),
}

/** Shows the section in view; hover or tap opens the full list. */
export const PageSummary: Story = {
  args: BrandMark.args,
  parameters: { layout: 'fullscreen' },
  render: () => (
    <>
      <div className="sticky top-0 flex justify-end p-4">
        <TableOfContents label="On this page" />
      </div>
      <Page />
    </>
  ),
}
