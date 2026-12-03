import { pageMetadata } from '../../_layout'
import { AboutPage } from '../../_page/_about'

const metadata = pageMetadata('en', 'about')

const Page = () => <AboutPage locale="en" />

export { metadata }

export default Page
