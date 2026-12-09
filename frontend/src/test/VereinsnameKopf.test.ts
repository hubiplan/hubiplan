import { describe, expect, it } from 'vitest'
import { fitName } from '../components/useFitName.ts'

/** Kopf-Element mit Namen; die Breite des Textes hängt von der Stufe ab. */
function brandWith(widths: Record<string, number>, room = 300) {
  const brand = document.createElement('a')
  const name = document.createElement('span')
  name.className = 'logo-name'
  brand.append(name)
  Object.defineProperty(name, 'clientWidth', { get: () => room })
  Object.defineProperty(name, 'scrollWidth', {
    get: () => widths[brand.dataset.namePasst ?? ''] ?? 0,
  })
  return brand
}

describe('Vereinsname im Kopf', () => {
  it('lässt kurze Namen unverändert', () => {
    const brand = brandWith({ '': 200, klein: 180 })
    expect(fitName(brand)).toBe('')
    expect(brand.dataset.namePasst).toBe('')
  })

  it('verkleinert nur, wenn das reicht', () => {
    const brand = brandWith({ '': 330, klein: 297 })
    expect(fitName(brand)).toBe('klein')
  })

  it('bricht erst um, wenn auch kleiner nicht passt', () => {
    const brand = brandWith({ '': 700, klein: 630 })
    expect(fitName(brand)).toBe('umbruch')
    expect(brand.dataset.namePasst).toBe('umbruch')
  })

  it('geht zurück, wenn wieder Platz ist', () => {
    const widths = { '': 700, klein: 630 }
    const brand = brandWith(widths)
    fitName(brand)
    widths[''] = 250
    expect(fitName(brand)).toBe('')
  })
})
