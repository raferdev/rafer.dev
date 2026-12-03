import type { SiteContent } from '../types'
import { about } from './about'
import { blog } from './blog'
import { footer } from './footer'
import { home } from './home'
import { ui } from './ui'
import { work } from './work'

const pt: SiteContent = { ui, footer, home, work, about, blog }

export { pt }
