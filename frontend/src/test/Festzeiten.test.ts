// Festzeiten (Konzept webseite-individueller W8)
import { describe, expect, it } from 'vitest'
import { newSeason, seasonState, withStyle } from '../pages/website/seasonsHelpers.ts'

const heute = new Date(2027, 5, 1)

describe('Festzeiten', () => {
  it('neue Festzeit liegt in einer Woche und ist in der Vorschau zu sehen', () => {
    const s = newSeason([], heute)
    expect(s).toMatchObject({ id: 'f1', start: '2027-06-08', end: '2027-06-10', preview: true })
    expect(newSeason([s], heute).id).toBe('f2')
    expect(newSeason([{ ...s, id: 'f2' }], heute).id).toBe('f3')
  })

  it('leer heißt „wie die Webseite“', () => {
    expect(withStyle({ font: 'festive' }, 'font', '')).toEqual({})
    expect(withStyle({}, 'heading_font', 'fraktur')).toEqual({ heading_font: 'fraktur' })
  })

  it('erkennt, ob die Festzeit gerade gilt', () => {
    const s = newSeason([], heute)
    expect(seasonState(s, heute)).toBe('future')
    expect(seasonState(s, new Date(2027, 5, 10))).toBe('now')
    expect(seasonState(s, new Date(2027, 5, 11))).toBe('past')
  })
})
