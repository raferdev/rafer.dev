import type { Meta, StoryObj } from '@storybook/react'

import { getContent } from '@/config/content'
import { Annotation } from '@/components/Annotation'
import { PencilCircle } from '@/components/PencilCircle'
import { Sketch } from '@/components/Sketch'
import { PortraitProof } from '@/app/_page/_home/portraitProof'

/**
 * The page stays still. Ink only moves in four spots, and none of it runs
 * under `prefers-reduced-motion: reduce`. The classes live in global.css.
 */
const { home, footer } = getContent('en')

const meta = {
  title: 'Design System/Styling & Theming/Ink motion',
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

/** Home, under the portrait: the little proof wanders (`.ink-wander`). */
export const PortraitNote: Story = {
  render: () => (
    <figure className="w-72">
      <figcaption className="flex justify-center">
        <PortraitProof proof={home.hero.proof} className="ink-wander" />
      </figcaption>
    </figure>
  ),
}

/** Home call to action: on hover the pencil circle redraws stroke by stroke (`.pencil-trigger`) and the words lift (`.ink-lift`). */
export const CallToActionHover: Story = {
  render: () => (
    <a
      href="#cta"
      className="pencil-trigger group relative inline-flex h-[4.875rem] w-[16.75rem] items-center justify-center rounded-full font-sans text-body font-bold text-pen focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pen"
    >
      <PencilCircle
        drawn
        className="absolute inset-0 h-full w-full transition-transform duration-300 group-hover:-rotate-2 group-hover:scale-[1.03]"
      />
      <span className="ink-lift relative">{home.hero.cta}</span>
    </a>
  ),
}

/** Home page cards: the heading lifts off the paper on hover (`.ink-lift`). */
export const CardHover: Story = {
  render: () => (
    <a
      href="#card"
      className="group block w-72 border-t-2 border-pen pt-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pen"
    >
      <span className="font-sans text-meta font-bold leading-6 text-ink-subtle">
        01
      </span>
      <h3 className="ink-lift mt-1 font-sans text-lead font-bold text-ink group-hover:text-pen">
        Work{' '}
        <span
          aria-hidden="true"
          className="inline-block transition-transform duration-300 group-hover:translate-x-1"
        >
          →
        </span>
      </h3>
      <p className="mt-2 font-sans text-body text-ink-soft">
        What I have built and where.
      </p>
    </a>
  ),
}

/** Footer sign-off: the farewell floats slowly (`.ink-float`). */
export const FooterSignOff: Story = {
  render: () => (
    <div className="ink-float relative pb-6 pr-2">
      <Annotation
        lines={footer.farewell}
        className="-rotate-3 text-title text-ink-soft"
      />
      <Sketch
        name="signoff-flourish"
        className="absolute -right-4 bottom-0 h-[1.625rem] w-[16.3rem] max-w-[110%]"
      />
    </div>
  ),
}
