import type { Preview } from '@storybook/react'
import { GLOBALS_UPDATED, SET_GLOBALS } from 'storybook/internal/core-events'
import { addons } from 'storybook/internal/preview-api'

import '../src/app/_layout/global.css'
import './storybook.css'

import { GraphiteFilter } from '../src/components/GraphiteFilter'
import { fontHand, fontMono, fontSans } from '../src/lib/fonts'
import { paperDocsTheme } from './components/raferdevTheme'

type Scheme = 'light' | 'dark'

// Same setup as the site's root layout: the three font variables and the
// paper/ink body, so every story and docs page sits on the real sheet.
const root = document.documentElement
root.classList.add(fontSans.variable, fontMono.variable, fontHand.variable)
document.body.classList.add('font-sans', 'text-ink', 'antialiased')

const applyTheme = (theme?: Scheme) =>
  root.setAttribute('data-theme', theme === 'dark' ? 'dark' : 'light')

// Docs pages render without decorators, so follow the toolbar from the channel too.
const channel = addons.getChannel()
const onGlobals = ({ globals }: { globals: { theme?: Scheme } }) =>
  applyTheme(globals.theme)
channel.on(SET_GLOBALS, onGlobals)
channel.on(GLOBALS_UPDATED, onGlobals)

const preview: Preview = {
  globalTypes: {
    theme: {
      description: 'Site color theme',
      toolbar: {
        title: 'Theme',
        icon: 'mirror',
        items: [
          { value: 'light', icon: 'sun', title: 'Light' },
          { value: 'dark', icon: 'moon', title: 'Dark' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    theme: 'light',
  },
  decorators: [
    (Story, { globals }) => {
      applyTheme(globals.theme)
      return (
        <>
          <GraphiteFilter />
          <Story />
        </>
      )
    },
  ],
  parameters: {
    actions: { argTypesRegex: '^on[A-Z].*' },
    controls: {
      matchers: {
        color: /(background|color|fill|iconFill)$/i,
        date: /Date$/,
      },
    },
    // The paper texture is the background; the Theme toolbar switches light/dark.
    backgrounds: { disable: true },
    docs: { theme: paperDocsTheme },
    nextjs: { appDirectory: true },
  },
}

export default preview
