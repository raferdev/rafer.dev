import type { Meta, StoryObj } from '@storybook/react'

import { Annotation } from '@/components/Annotation'
import { Notebook } from '@/components/Notebook'
import { SectionLabel } from '@/components/SectionLabel'
import { SectionHeader } from '@/app/_page/_shared/sectionHeader'

const meta = {
  title: 'Design System/Components/Notes',
  component: Annotation,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
} satisfies Meta<typeof Annotation>

export default meta
type Story = StoryObj<typeof meta>

/** A handwritten note in the margin (Caveat, text-lead). */
export const MarginNote: Story = {
  args: { lines: ['code is just a', 'consequence.'], underline: false },
}

export const UnderlinedNote: Story = {
  args: { lines: ['Thanks for stopping by!'], underline: true },
}

/** Small bold label above a section, with an optional index. */
export const Label: Story = {
  args: MarginNote.args,
  render: () => <SectionLabel index="01">Pages</SectionLabel>,
}

/** Section heading used on the pages: index, label, a Caveat title and a margin note. */
export const SectionHeading: Story = {
  args: MarginNote.args,
  parameters: { layout: 'padded' },
  render: () => (
    <SectionHeader
      id="story-section"
      index="02"
      label="Work"
      title="Things I have built"
      intro={['a few of them,', 'with notes']}
    />
  ),
}

/** The layered notebook drawing. */
export const NotebookDrawing: Story = {
  args: MarginNote.args,
  render: () => <Notebook className="w-[21rem]" />,
}
