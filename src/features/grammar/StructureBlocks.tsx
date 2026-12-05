import Link from 'next/link'
import { FormLink } from '@/features/guide/FormPage'
import { particleByText } from '@/features/particles/particleData'
import { cn } from '@/lib/utils'
import { BLOCK_STYLES } from './blockStyles'
import type { StructureBlock } from './grammarData'

function Block({ block }: { block: StructureBlock }) {
  const { label, className } = BLOCK_STYLES[block.kind]
  const particle = block.kind === 'particle' ? particleByText(block.text) : null
  return (
    <span className={cn('flex flex-col gap-1 rounded-sm px-4 py-2.5', className)}>
      <span className="text-xs font-bold uppercase">{label}</span>{' '}
      <span lang={block.kind === 'slot' ? undefined : 'ja'} className="text-2xl font-black sm:text-3xl">
        {block.form ? (
          <FormLink form={block.form}>{block.text}</FormLink>
        ) : particle ? (
          <Link href={`/particles/${particle.slug}`} className="underline underline-offset-4">
            {block.text}
          </Link>
        ) : (
          block.text
        )}
      </span>
    </span>
  )
}

/** One row of structure blocks, joined by "+". A Verb slot links to its Form page, a particle block to its Particle page. */
export function StructureBlocks({ blocks }: { blocks: StructureBlock[] }) {
  return blocks.map((block, i) => (
    <span key={i} className="contents">
      {i > 0 && (
        <span aria-hidden="true" className="text-input self-center text-2xl font-black">
          {' + '}
        </span>
      )}
      <Block block={block} />
    </span>
  ))
}
