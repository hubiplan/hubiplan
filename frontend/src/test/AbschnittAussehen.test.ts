// Aussehen eines Abschnitts als Galerie (Konzept webseite-individueller W1/W2)
import { describe, expect, it } from 'vitest'
import type { HomeSection } from '../api/website.ts'
import { tileOf, withTile } from '../pages/website/sectionLookHelpers.ts'

const base: HomeSection = { key: 'c:a', on: true, kind: 'text', bg: 'none' }

describe('Galerie „Aussehen“', () => {
  it('bildet die bisherigen Hintergründe ab', () => {
    expect(tileOf({ ...base, bg: 'none' })).toBe('plain')
    expect(tileOf({ ...base, bg: undefined })).toBe('plain')
    expect(tileOf({ ...base, bg: 'light' })).toBe('surface')
    expect(tileOf({ ...base, bg: 'p2' })).toBe('color')
    expect(tileOf({ ...base, bg: 'g0' })).toBe('color')
    expect(tileOf({ ...base, look: 'card' })).toBe('card')
    expect(tileOf({ ...base, look: 'photo', photo: 3 })).toBe('photo')
  })

  it('Farbe übernimmt die erste Palettenfarbe, wenn noch keine gewählt ist', () => {
    expect(withTile(base, 'color', 'p0').bg).toBe('p0')
    expect(withTile({ ...base, bg: 'g1' }, 'color', 'p0').bg).toBe('g1')
  })

  it('Karte und Bild nehmen Hintergrund, Wasserzeichen und Kante weg', () => {
    const colored: HomeSection = { ...base, bg: 'p1', mark: 'logo', edge: 'wave' }
    const card = withTile(colored, 'card', 'p0')
    expect(card).toMatchObject({ look: 'card', bg: 'none', mark: null })
    expect(card.edge).toBeUndefined()
    const photo = withTile(colored, 'photo', 'p0')
    expect(photo).toMatchObject({ look: 'photo', bg: 'none', mark: null })
  })

  it('zurück auf Schlicht vergisst das Bild', () => {
    const photo: HomeSection = { ...base, look: 'photo', photo: 4, focus: 'top', edge: 'slant' }
    const plain = withTile(photo, 'plain', 'p0')
    expect(plain.look).toBeUndefined()
    expect(plain.photo).toBeUndefined()
    expect(plain.edge).toBeUndefined()
  })
})
