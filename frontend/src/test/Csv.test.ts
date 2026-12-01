import { describe, expect, it } from 'vitest'
import { safeCsvCell } from '../components/csv.ts'

// Sicherheitsprüfung 01.12.2026, FE-M3
describe('CSV aus dem Browser', () => {
  it('entschärft Text, den ein Tabellenprogramm als Formel läse', () => {
    for (const text of ['=1+1', '+49 151 5550100', '-Muster', '@summe', '  =A1', '\t=A1']) {
      expect(safeCsvCell(text)).toBe("'" + text)
    }
  })

  it('lässt gewöhnlichen Text und Zahlen, wie sie sind', () => {
    expect(safeCsvCell('Erika Musterfrau')).toBe('Erika Musterfrau')
    expect(safeCsvCell('-12,50')).toBe('-12,50')
    expect(safeCsvCell(-12.5)).toBe('-12.5')
    expect(safeCsvCell('')).toBe('')
  })
})
