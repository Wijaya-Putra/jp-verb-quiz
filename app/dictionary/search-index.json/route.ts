import { ALL_WORDS } from '@/features/dictionary/data'
import { buildSearchIndex } from '@/features/dictionary/search'

// Built once at build time; the Dictionary search page fetches it on demand.
export const dynamic = 'force-static'

export function GET() {
  return Response.json(buildSearchIndex(ALL_WORDS))
}
