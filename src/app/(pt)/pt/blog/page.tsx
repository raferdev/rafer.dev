import { pageMetadata } from '../../../_layout'
import { BlogPage } from '../../../_page/_blog'

const metadata = pageMetadata('pt', 'blog')

const Page = () => <BlogPage locale="pt" />

export { metadata }

export default Page
