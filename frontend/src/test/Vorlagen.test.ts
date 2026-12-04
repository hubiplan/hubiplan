// Abschnitts- und Seitenvorlagen (Konzept webseite-individueller W9)
import { describe, expect, it } from 'vitest'
import type { HomeSection } from '../api/website.ts'
import { freshKeys, pageFrom } from '../pages/website/templateHelpers.ts'

const text = (key: string): HomeSection => ({ key, kind: 'text', on: true, data: { title: key } })

describe('Vorlagen', () => {
  it('eigene Abschnitte bekommen neue Schlüssel, feste bleiben', () => {
    const [a, b] = freshKeys([text('c:a'), { key: 'events', on: true }], [text('c:a')])
    expect(a.key).not.toBe('c:a')
    expect(a.key.startsWith('c:')).toBe(true)
    expect(b.key).toBe('events')
  })

  it('ganze Seite: Unbekanntes fällt weg, nicht Genanntes bleibt ausgeschaltet', () => {
    const current: HomeSection[] = [
      { key: 'greeting', on: true },
      { key: 'events', on: true },
      text('c:alt'),
    ]
    const next = pageFrom(
      [{ key: 'events', on: true, look: 'card' }, { key: 'gibtsnicht', on: true }, text('c:neu')],
      current,
    )
    expect(next.map((s) => s.key.startsWith('c:') || s.key)).toEqual(['events', true, 'greeting'])
    expect(next[0].look).toBe('card')
    expect(next[2].on).toBe(false)
    // der alte eigene Abschnitt ist weg
    expect(next.some((s) => s.data?.title === 'c:alt')).toBe(false)
  })
})
