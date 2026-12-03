import type { SiteContent } from '../types'
import { about } from './about'
import { footer } from './footer'
import { home } from './home'
import { ui } from './ui'
import { work } from './work'

const pt: SiteContent = { ui, footer, home, work, about }

export { pt }
