import type { Meta, StoryObj } from '@storybook/react'

import { Brand } from '@/app/_layout/_components/brand'
import { Navigation } from '@/app/_layout/_components/navigation'
import { SiteHeader } from '@/app/_layout/_components/siteHeader'

const meta = {
  title: 'Design System/Components/Header',
  component: Brand,
  parameters: {
    layout: 'padded',
    nextjs: { navigation: { pathname: '/' } },
  },
  tags: ['autodocs'],
  argTypes: {
    href: { description: 'Where the wordmark links to (the home page).' },
    label: { description: 'Accessible name for the link.' },
  },
} satisfies Meta<typeof Brand>

export default meta
type Story = StoryObj<typeof meta>

/** GitHub avatar, the rafer.dev wordmark and the name, synced from the GitHub profile. */
export const BrandMark: Story = {
  args: { href: '/', label: 'rafer.dev, home' },
}

/** On narrow phones the name hides first, then the avatar. */
export const BrandMarkMobile: Story = {
  args: BrandMark.args,
  globals: { viewport: { value: 'mobile1', isRotated: false } },
}

const Sheet = () => (
  <div className="h-40 px-5 pt-10 text-ink-soft sm:px-8">
    The page continues here, on the same sheet as the open tab.
  </div>
)

/**
 * The header scrolls away with the page. Brand, language and theme toggles sit on
 * the desk; the navigation is a row of binder tabs. The open tab is cut from the
 * same sheet as the page and runs straight into it, the others sit a little lower,
 * one shade darker, tucked behind the sheet's top edge.
 */
export const FullHeader: Story = {
  args: BrandMark.args,
  parameters: { layout: 'fullscreen' },
  render: () => (
    <>
      <SiteHeader locale="en" />
      <Sheet />
    </>
  ),
}

/** Inner pages open their own tab; Home stays behind. */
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
      <Sheet />
    </>
  ),
}

/** 320px: tabs tighten up and may run to the screen edge, still on one row. */
export const FullHeaderMobile: Story = {
  args: BrandMark.args,
  parameters: { layout: 'fullscreen' },
  globals: { viewport: { value: 'mobile1', isRotated: false } },
  render: FullHeader.render,
}

/** Just the tabs, on the desk, with the sheet's edge under them. */
export const Tabs: Story = {
  args: BrandMark.args,
  parameters: {
    layout: 'fullscreen',
    nextjs: { navigation: { pathname: '/about' } },
  },
  render: () => (
    <div className="paper paper-desk relative px-8 pt-6">
      <Navigation
        label="Primary"
        items={[
          { id: 'home', label: 'Home', href: '/' },
          { id: 'work', label: 'Work', href: '/work' },
          { id: 'about', label: 'About', href: '/about' },
          { id: 'blog', label: 'Blog', href: '/blog' },
        ]}
      />
      <div className="absolute inset-x-0 bottom-0 z-[1] h-px bg-line" />
    </div>
  ),
}
