import { feedResponse } from '@/lib/feed'

const dynamic = 'force-static'

const GET = () => feedResponse('pt')

export { dynamic, GET }
