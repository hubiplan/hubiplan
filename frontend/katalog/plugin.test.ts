// Leistung 14.12.2026: englischer Katalog in Kern und Teile je Seite
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { split } from './plugin.ts'

function project(files: Record<string, string>): string {
  const root = mkdtempSync(join(tmpdir(), 'katalog-'))
  for (const [name, text] of Object.entries(files)) {
    mkdirSync(join(root, name, '..'), { recursive: true })
    writeFileSync(join(root, name), text)
  }
  return root
}

describe('Englischer Katalog in Teilen', () => {
  it('gibt Seiten nur Texte, die sonst nirgends vorkommen', () => {
    const src = project({
      'main.tsx': "import './gemeinsam.ts'\nvoid import('./boot.tsx')",
      'boot.tsx': "import './App.tsx'\nconst a = t('Speichern')",
      'gemeinsam.ts': "export const x = t('Abbrechen')\nvoid import('./hilfe.tsx')",
      'hilfe.tsx': "t('Hilfe zur Seite')",
      'App.tsx':
        "const A = lazyPage(() => import('./pages/A.tsx'), 'APage')\n" +
        "const B = lazyPage(\n  () => import('./pages/B.tsx'),\n  'BPage',\n)",
      'pages/A.tsx': "import './teil.ts'\nt('Nur A')\nt('Speichern')\nt('Hilfe zur Seite')",
      'pages/B.tsx': "import './teil.ts'\nt('Nur B')",
      'pages/teil.ts': "t('A und B')\ntc('social', 'Beitrag')",
    })
    const catalog = {
      Speichern: 'Save',
      Abbrechen: 'Cancel',
      'Hilfe zur Seite': 'Page help',
      'Nur A': 'Only A',
      'Nur B': 'Only B',
      'A und B': 'A and B',
      'social|Beitrag': 'Post',
      'Vom Server': 'From the server',
    }
    const { kern, teile } = split(src, catalog)
    expect(Object.keys(kern).sort()).toEqual(
      ['Abbrechen', 'Hilfe zur Seite', 'Speichern', 'Vom Server', 'social|Beitrag'].sort(),
    )
    expect(teile.APage).toEqual({ 'Nur A': 'Only A', 'A und B': 'A and B' })
    expect(teile.BPage).toEqual({ 'Nur B': 'Only B', 'A und B': 'A and B' })
  })

  it('lässt sich von Kommentaren und Vorlagen nicht täuschen', () => {
    const src = project({
      'main.tsx': "import './kopf.tsx'",
      // Ein Apostroph im Kommentar darf die folgenden Zeichenketten nicht verschieben
      'kopf.tsx':
        "// Pfad, h1 und das Menü (don't)\nconst a = `Vorlage ${1}`\nt('Weitere Aktionen')",
      'App.tsx': "lazyPage(() => import('./A.tsx'), 'APage')",
      'A.tsx': "import './kopf.tsx'\nt('Weitere Aktionen')\nt(\"Rock 'n' Roll\")",
    })
    const { kern, teile } = split(src, { 'Weitere Aktionen': 'More actions', "Rock 'n' Roll": 'x' })
    expect(kern).toEqual({ 'Weitere Aktionen': 'More actions' })
    expect(teile.APage).toEqual({ "Rock 'n' Roll": 'x' })
  })

  it('verliert keinen Text und verkleinert den Kern', () => {
    const src = resolve('src')
    const catalog = JSON.parse(readFileSync(join(src, 'i18n', 'en.json'), 'utf8'))
    const { kern, teile } = split(src, catalog)
    const parts = Object.values(teile)
    for (const key of Object.keys(catalog)) {
      expect(key in kern || parts.some((part) => key in part)).toBe(true)
    }
    expect(Object.keys(kern).length).toBeLessThan(Object.keys(catalog).length / 2)
  })
})
