import { describe, expect, it } from 'vitest'
import { batches, checkBatch, collectItems } from './ai-check-content.mjs'

describe('the content check', () => {
  it('collects every item of the 4 content sets', () => {
    const sets = new Set(collectItems().map((i) => i.set))
    expect([...sets].sort()).toEqual(['example-sentences', 'grammar', 'guide', 'particles'])
  })

  it('splits items into batches of limited size without losing an item', () => {
    const items = collectItems()
    expect(batches(items).flat()).toHaveLength(items.length)
  })

  it('asks again for smaller halves when the AI skips an item', async () => {
    const batch = [{ id: 'a', text: 'x' }, { id: 'b', text: 'y' }]
    const ask = async (_role, prompt) => ({ items: prompt.includes('=== 2') ? [{ id: '1', problems: [] }] : [{ id: '1', problems: ['bad'] }] })
    expect([...(await checkBatch(batch, ask))]).toEqual([['a', ['bad']], ['b', ['bad']]])
  })

  it('fails when the AI never answers for an item', async () => {
    await expect(checkBatch([{ id: 'a', text: 'x' }], async () => ({ items: [] }))).rejects.toThrow('a')
  })
})
