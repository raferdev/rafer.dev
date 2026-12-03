import { pageMetadata } from '../../_layout'
import { BlogPage } from '../../_page/_blog'

const metadata = pageMetadata('en', 'blog')

const Page = () => <BlogPage locale="en" />

export { metadata }

export default Page
