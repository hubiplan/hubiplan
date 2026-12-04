// Regler-Budget (Konzept webseite-individueller, Leitplanke L1): Grundansicht der Feinabstimmung
// nicht mehr Regler als heute (Stand 04.12.2026: 41, Ziel 30), insgesamt höchstens 76. Ein neuer
// Regler in der Grundansicht ersetzt einen alten oder schiebt einen unter „Weitere“.
import { describe, expect, it } from 'vitest'
import { AREAS } from '../pages/website/styleTuningHelpers.ts'

describe('Regler-Budget', () => {
  it('Grundansicht wächst nicht, gesamt höchstens 76 Regler', () => {
    const slots = AREAS().flatMap((a) => a.parts.flatMap((p) => p.slots))
    const keys = slots.filter((x) => !x.key.startsWith('layout:'))
    expect(keys.filter((x) => !x.more).length).toBeLessThanOrEqual(41)
    expect(new Set(keys.map((x) => x.key)).size).toBeLessThanOrEqual(76)
  })
})
