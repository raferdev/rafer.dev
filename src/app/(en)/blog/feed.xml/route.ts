import { feedResponse } from '@/lib/feed'

const dynamic = 'force-static'

const GET = () => feedResponse('en')

export { dynamic, GET }
