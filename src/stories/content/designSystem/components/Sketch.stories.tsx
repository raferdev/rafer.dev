import type { Meta, StoryObj } from '@storybook/react'

import { Sketch, SketchName } from '@/components/Sketch'

const names: SketchName[] = [
  'asterisk',
  'circled-note',
  'crumbs',
  'double-underline',
  'graphite-swash',
  'heavy-underline',
  'hours-circle',
  'list-marks',
  'loop-arrow',
  'note-arrow',
  'notebook-scratch',
  'pencil-dash',
  'portrait-arrow',
  'rubbing-edge',
  'rubbing-margin',
  'rubbing-signoff',
  'signoff-flourish',
  'timeline',
]

const meta = {
  title: 'Design System/Components/Sketch',
  component: Sketch,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    name: { control: 'select', options: names },
  },
} satisfies Meta<typeof Sketch>

export default meta
type Story = StoryObj<typeof meta>

/** Pencil marks drawn for the site. They float on the paper and invert in dark mode. */
export const Default: Story = {
  args: { name: 'circled-note' },
}

export const AllSketches: Story = {
  args: { name: 'asterisk' },
  parameters: { layout: 'padded' },
  render: () => (
    <ul className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3">
      {names.map((name) => (
        <li key={name} className="flex flex-col items-start gap-3">
          <div className="flex h-24 w-full items-center justify-center">
            <Sketch name={name} className="max-h-24 w-auto max-w-full" />
          </div>
          <code className="font-mono text-meta text-ink-subtle">{name}</code>
        </li>
      ))}
    </ul>
  ),
}
