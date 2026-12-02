import { describe, expect, it } from 'vitest'
import { formGloss, formPlace, FORM_FAMILIES } from './formFamilies'
import { GUIDE_FORMS } from './guideData'

const ALL_FORMS = ['dictionary', ...GUIDE_FORMS]

describe('Form Families', () => {
  it('puts every Form in one known family, with a Form Gloss', () => {
    for (const form of ALL_FORMS) {
      expect(FORM_FAMILIES.map((f) => f.key), form).toContain(formPlace(form).family)
      expect(formGloss(form), form).not.toBe('')
    }
  })

  it('gives no two Forms the same grid cell', () => {
    const cells = ALL_FORMS.map(formPlace)
      .filter((p) => p.cell)
      .map((p) => JSON.stringify(p))
    expect(new Set(cells).size).toBe(cells.length)
  })

  it('picks the most specific base', () => {
    expect(formPlace('polite causative passive past negative')).toEqual({ family: 'causative passive', cell: { polite: true, negative: true, past: true } })
    expect(formPlace('passive te-form')).toEqual({ family: 'passive', cell: null })
    expect(formPlace('dictionary')).toEqual({ family: '', cell: { polite: false, negative: false, past: false } })
    expect(formGloss('past negative')).toBe('did not ~')
  })

  it('glosses an adjective as a state', () => {
    expect(formGloss('dictionary', 'i-adjective')).toBe('is ~')
    expect(formGloss('polite past negative', 'na-adjective')).toBe('was not ~')
    expect(formGloss('provisional', 'i-adjective')).toBe('if ~ (〜ば)')
  })
})
