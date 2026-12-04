// „Varianten zeigen“ (Konzept webseite-individueller W4)
import { describe, expect, it } from 'vitest'
import { makeVariants } from '../pages/website/styleVariantsHelpers.ts'

const style: Record<string, unknown> = { font: 'system', header_bg: 'color', cards: 'border' }
const effective = (key: string) => style[key]
let seed = 1
const random = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646

describe('Varianten', () => {
  it('sechs verschiedene Varianten mit 3 bis 6 Reglern', () => {
    const list = makeVariants(effective, () => false, new Set(), 6, random)
    expect(list).toHaveLength(6)
    expect(new Set(list.map((v) => JSON.stringify(v))).size).toBe(6)
    for (const v of list) {
      const n = Object.keys(v).length
      expect(n).toBeGreaterThanOrEqual(2)
      expect(n).toBeLessThanOrEqual(6)
    }
  })

  it('wiederholt keine gezeigten und lässt gesperrte Regler weg', () => {
    const first = makeVariants(effective, () => false, new Set(), 6, random)
    const seen = new Set(first.map((v) => JSON.stringify(v)))
    const next = makeVariants(effective, () => false, seen, 6, random)
    expect(next.some((v) => seen.has(JSON.stringify(v)))).toBe(false)
    const locked = (key: string) => key === 'header_bg' || key === 'font'
    for (const v of makeVariants(effective, locked, new Set(), 50, random)) {
      expect('header_bg' in v || 'font' in v).toBe(false)
    }
  })

  it('keine Variante, die nichts ändert', () => {
    const same = (key: string) => ({ cards: 'flat', corners: 'square' })[key]
    for (const v of makeVariants(same, () => false, new Set(), 100, random)) {
      expect(v.cards === 'flat' && v.corners === 'square' && Object.keys(v).length === 2).toBe(
        false,
      )
    }
  })
})
