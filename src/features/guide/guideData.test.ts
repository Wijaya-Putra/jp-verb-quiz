import { existsSync, readdirSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { formGuide, formSlug, GUIDE_FORMS, OVERVIEWS, parentForm } from './guideData'

const FORMS_DIR = path.resolve(import.meta.dirname, '../../../content/guide/forms')

describe('Guide data', () => {
  it('has an MDX page for every Form in the engine, and no page for a Form the engine lacks', () => {
    const missing = GUIDE_FORMS.filter((form) => !existsSync(path.join(FORMS_DIR, `${formSlug(form)}.mdx`)))
    expect(missing).toEqual([])
    const slugs = GUIDE_FORMS.map(formSlug)
    const orphans = readdirSync(FORMS_DIR).filter((file) => !slugs.includes(file.replace(/\.mdx$/, '')))
    expect(orphans).toEqual([])
  })

  it('has an MDX file for every overview page', () => {
    for (const { slug } of OVERVIEWS) expect(existsSync(path.resolve(FORMS_DIR, `../${slug}.mdx`))).toBe(true)
  })

  it('knows the Forms that every Verb Group has, and the ones only some have', () => {
    expect(GUIDE_FORMS).toContain('te-form')
    expect(GUIDE_FORMS).toContain('polite causative passive past negative')
    expect(new Set(GUIDE_FORMS).size).toBe(GUIDE_FORMS.length)
  })

  it('builds each Form on a simpler Form', () => {
    expect(parentForm('negative')).toBe('dictionary')
    expect(parentForm('past negative')).toBe('past')
    expect(parentForm('polite past negative')).toBe('past negative')
    expect(parentForm('polite sou')).toBe('sou')
    expect(parentForm('causative passive past negative')).toBe('causative passive past')
    expect(parentForm('te-form negative')).toBe('te-form')
  })

  it('gives the rule for each regular Verb Group, with an example Word', () => {
    const { rules, exceptions } = formGuide('te-form')!
    const godan = rules.find((g) => g.group === 'godan')!
    const ku = godan.rows.find((row) => row.rule === '〜く → 〜いて')!
    expect(ku.example).toMatchObject({ result: expect.stringMatching(/いて$/) })
    const ichidan = rules.find((g) => g.group === 'ichidan')!
    expect(ichidan.rows[0]).toMatchObject({ rule: '〜る → 〜て' })
    expect(ichidan.rows[0].example?.key).toBeTruthy()
    expect(exceptions.find((g) => g.group === 'iku')!.rows[0]).toMatchObject({ rule: '行く → 行って', example: { key: '行く', result: '行って' } })
    expect(exceptions.find((g) => g.group === 'kuru')!.rows[0].rule).toBe('来る → 来て')
  })

  it('leaves out a Verb Group that has no such Form', () => {
    const { rules, exceptions } = formGuide('causative')!
    expect([...rules, ...exceptions].map((g) => g.group)).not.toContain('i-adjective')
    expect([...rules, ...exceptions].map((g) => g.group)).not.toContain('aru')
  })

  it('has no guide for a Form the engine lacks', () => {
    expect(formGuide('flying')).toBeNull()
  })
})
