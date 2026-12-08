// Abschnittsarten der Webseite (pages/website/abschnittsarten.ts)
import { describe, expect, it } from 'vitest'
import { ARTEN, defaults, KINDS, kindHint, kindLabel } from '../pages/website/abschnittsarten.ts'

describe('Abschnittsarten', () => {
  it('jede Art hat Name, Hinweis, Inhalt und Formular', () => {
    expect(KINDS).toHaveLength(39)
    expect(KINDS.at(-1)).toBe('cover')
    for (const kind of KINDS) {
      expect(kindLabel(kind)).not.toBe('')
      expect(kindHint(kind)).not.toBe('')
      expect(['text', 'listen', 'verein']).toContain(ARTEN[kind].formular)
    }
  })

  it('ein neuer Abschnitt bekommt jedes Mal frische Daten', () => {
    const a = defaults('tiles')
    const b = defaults('tiles')
    expect(a).toEqual(b)
    expect(a).not.toBe(b)
    expect(a.tiles).not.toBe(b.tiles)
    expect(defaults('text_image')).toEqual({
      title: '',
      text: '',
      image: null,
      side: 'right',
      size: 'half',
    })
  })
})
