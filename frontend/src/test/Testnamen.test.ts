// Testdateien heißen nach Bereich oder Ablauf, nicht nach der Prüfung, aus der sie stammen
// (UxAudit1116Tabellen.test.tsx): Wer die Tests eines Bereichs sucht, findet sie sonst nicht.
// Die Prüfkennung steht als Kommentar im Test. Der Bestand unten darf nur schrumpfen: Wer eine
// dieser Dateien anfasst, benennt sie nach ihrem Thema und streicht sie hier.
import { describe, expect, it } from 'vitest'

const TESTS = Object.keys(import.meta.glob(['/src/**/*.test.ts', '/src/**/*.test.tsx'])).map(
  (pfad) => pfad.replace('/src/', ''),
)

const PRUEFNAME = /audit|fachfrage|(?<![0-9])[0-9]{4}(?![0-9])/i

const BESTAND = [
  'test/Audit2910b.test.tsx',
  'test/Audit2910c.test.tsx',
  'test/Audit2910d.test.tsx',
  'test/AuditForms.test.tsx',
  'test/Gesamtaudit.test.tsx',
  'test/Gesamtaudit0111.test.tsx',
  'test/Sicherheit1130.test.ts',
  'test/Sicherheit1214.test.ts',
  'test/UiUxAudit1217.test.ts',
  'test/UxAudit0811.test.tsx',
  'test/UxAudit0811Runde3.test.tsx',
  'test/UxAudit0911.test.tsx',
  'test/UxAudit1116.test.tsx',
  'test/UxAudit1116Handy.test.tsx',
  'test/UxAudit1116Klein.test.tsx',
  'test/UxAudit1116Leerzustand.test.tsx',
  'test/UxAudit1116Meldungen.test.tsx',
  'test/UxAudit1116Menue.test.ts',
  'test/UxAudit1116Niedrig.test.tsx',
  'test/UxAudit1116PaketH.test.tsx',
  'test/UxAudit1116PaketI.test.tsx',
  'test/UxAudit1116Rueckfragen.test.tsx',
  'test/UxAudit1116Speichern.test.ts',
  'test/UxAudit1116Speichern.test.tsx',
  'test/UxAudit1116Tabellen.test.tsx',
  'test/UxAudit1116Wettbewerbe.test.tsx',
  'test/UxAudit1118.test.tsx',
  'test/UxAudit1119.test.ts',
  'test/UxAudit1119Offline.test.tsx',
  'test/UxAudit1119Tabellen.test.tsx',
  'test/UxAudit3110.test.ts',
]

describe('Namen der Testdateien', () => {
  const gefunden = TESTS.filter((pfad) => PRUEFNAME.test(pfad.split('/').pop() ?? ''))

  it('neue Testdateien heißen nach ihrem Thema, nicht nach Prüfung oder Datum', () => {
    expect(gefunden.filter((pfad) => !BESTAND.includes(pfad))).toEqual([])
  })

  it('umbenannte Dateien sind aus dem Bestand gestrichen', () => {
    expect(BESTAND.filter((pfad) => !gefunden.includes(pfad))).toEqual([])
  })
})
