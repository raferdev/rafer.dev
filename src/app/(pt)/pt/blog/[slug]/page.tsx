import { postParams } from '@/lib/blog'

import { postMetadata, PostPage } from '../../../../_page/_blog/postPage'

type Props = { params: Promise<{ slug: string }> }

const generateStaticParams = postParams

const generateMetadata = async ({ params }: Props) =>
  postMetadata({ locale: 'pt', slug: (await params).slug })

const Page = async ({ params }: Props) => (
  <PostPage locale="pt" slug={(await params).slug} />
)

export { generateMetadata, generateStaticParams }

export default Page
