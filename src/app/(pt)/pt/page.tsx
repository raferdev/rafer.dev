import { pageMetadata } from '../../_layout'
import { HomePage } from '../../_page/_home'

const metadata = pageMetadata('pt', 'home')

const Page = () => <HomePage locale="pt" />

export { metadata }

export default Page
