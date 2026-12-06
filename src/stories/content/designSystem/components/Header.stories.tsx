import type { Meta, StoryObj } from '@storybook/react'

import { Brand } from '@/app/_layout/_components/brand'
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

/** The full sticky header: brand, language and theme toggles, and the page navigation. */
export const FullHeader: Story = {
  args: BrandMark.args,
  parameters: { layout: 'fullscreen' },
  render: () => <SiteHeader locale="en" />,
}

export const FullHeaderPortuguese: Story = {
  args: BrandMark.args,
  parameters: {
    layout: 'fullscreen',
    nextjs: { navigation: { pathname: '/pt' } },
  },
  render: () => <SiteHeader locale="pt" />,
}
