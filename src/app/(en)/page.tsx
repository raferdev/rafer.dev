import { pageMetadata } from '../_layout'
import { HomePage } from '../_page/_home'

const metadata = pageMetadata('en', 'home')

const Page = () => <HomePage locale="en" />

export { metadata }

export default Page
