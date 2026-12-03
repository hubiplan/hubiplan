// Schichten der Web-Oberfläche (docs/architektur.md): Seiten und Bausteine sprechen nur über
// api/ mit dem Server, und Rechte prüfen sie über die Konstanten PERM statt über Text.
import { describe, expect, it } from 'vitest'
import { PERM } from '../api/orgs.ts'

const QUELLEN = import.meta.glob(
  ['../**/*.ts', '../**/*.tsx', '!../test/**', '!../**/*.test.ts', '!../**/*.test.tsx'],
  { query: '?raw', import: 'default', eager: true },
) as Record<string, string>

// Liest mitgelieferte Dateien (Neuigkeiten, Fassung), nicht die Schnittstelle
const LIEST_EIGENE_DATEIEN = ['news/']

function ohneKommentare(text: string): string {
  return text.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '')
}

describe('Schichten der Web-Oberfläche', () => {
  it('nur api/ ruft fetch auf', () => {
    const gefunden = Object.entries(QUELLEN)
      .map(([pfad, text]) => [pfad.replace('../', ''), ohneKommentare(text)] as const)
      .filter(([pfad]) => !pfad.startsWith('api/'))
      .filter(([pfad]) => !LIEST_EIGENE_DATEIEN.some((ordner) => pfad.startsWith(ordner)))
      .filter(([, text]) => /(?<![.\w])fetch\(/.test(text))
      .map(([pfad]) => pfad)
    expect(gefunden, 'Aufruf in eine Datei unter api/ verlegen').toEqual([])
  })

  it('api/ bindet nur api/ und die Übersetzung ein, keine Oberflächenteile', () => {
    const gefunden: string[] = []
    for (const [pfad, text] of Object.entries(QUELLEN)) {
      if (!pfad.startsWith('../api/')) continue
      for (const treffer of ohneKommentare(text).matchAll(/from\s+'(\.\.?\/[^']+)'/g)) {
        const ziel = treffer[1]
        if (ziel.startsWith('./') || ziel.startsWith('../i18n/')) continue
        gefunden.push(`${pfad.replace('../', '')}: ${ziel}`)
      }
    }
    expect(
      gefunden,
      'Gemeinsame Formen nach api/typen.ts, Oberflächenteile geben sie weiter',
    ).toEqual([])
  })

  it('Rechte stehen als PERM.… im Code, nicht als Text', () => {
    const codes = new Set<string>(Object.values(PERM))
    const gefunden: string[] = []
    for (const [pfad, text] of Object.entries(QUELLEN)) {
      if (pfad === '../api/orgs.ts') continue
      for (const treffer of ohneKommentare(text).matchAll(
        /\.(?:includes|has)\(\s*['"]([a-z_]+\.[a-z_]+)['"]\s*\)/g,
      )) {
        if (codes.has(treffer[1])) gefunden.push(`${pfad.replace('../', '')}: ${treffer[1]}`)
      }
    }
    expect(gefunden, 'Bitte PERM.… aus api/orgs.ts verwenden').toEqual([])
  })
})
