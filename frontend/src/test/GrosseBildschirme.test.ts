// Große Bildschirme (Ralf 03.12.2026, Variante G2): Die ganze Oberfläche steht als Block fester
// Höchstbreite mittig. Der Block ist auf jeder Seite gleich breit, damit Menü und Kopfleiste beim
// Seitenwechsel nicht springen; Seitenleisten (Hilfe, Seitenblatt) hängen an seinem Rand.
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { DRITTEL_AB } from '../components/home/HomeBoard.tsx'
import { BP_SHELL } from '../theme/breakpoints.ts'

const lies = (datei: string) => readFileSync(resolve(__dirname, datei), 'utf8')
const index = lies('../index.css')
const theme = lies('../theme/theme.css')
const hilfe = lies('../help/help.css')

function regel(css: string, selektor: string): string {
  const start = css.indexOf(`${selektor} {`)
  if (start < 0) throw new Error(`Regel ${selektor} fehlt`)
  return css.slice(start, css.indexOf('}', start))
}

describe('Oberfläche als mittiger Block', () => {
  it('Block mit fester Höchstbreite, mittig', () => {
    expect(theme).toMatch(/--shell-max:\s*100rem;/)
    // zweite Stufe nur nach Fensterbreite, nie je Seite
    expect(BP_SHELL).toBe('140rem')
    expect(theme).toMatch(/@media \(min-width: 140rem\) \{\s*:root \{\s*--shell-max: 130rem;/)
    const shell = regel(index, '.app-shell')
    expect(shell).toContain('max-width: var(--shell-max)')
    expect(shell).toContain('margin-inline: auto')
  })

  it('Platz für die Bildlaufleiste bleibt frei, damit der Block nicht springt', () => {
    expect(regel(index, 'html:has(.app-shell)')).toContain('scrollbar-gutter: stable')
  })

  it('Hilfe und Seitenblatt stehen am Rand des Blocks', () => {
    const amRand = 'right: max(0px, calc((100% - var(--shell-max)) / 2))'
    expect(regel(hilfe, '.help-panel')).toContain(amRand)
    expect(regel(index, '.side-sheet')).toContain(amRand)
  })

  it('Startseite: Drittel erst, wenn das Raster breit genug ist', () => {
    expect(regel(index, ".home-grid-drittel > .home-block[data-cols='6']")).toContain(
      'grid-column: span 4',
    )
    // erste Stufe (100rem) bleibt zweispaltig, erst die zweite (130rem) zeigt Drittel
    expect(DRITTEL_AB).toBeGreaterThan(100 - 6.75 - 3)
    expect(DRITTEL_AB).toBeLessThanOrEqual(130 - 6.75 - 13.75 - 3)
  })

  it('Startseite ohne eigene Höchstbreite (der Block regelt die Breite)', () => {
    expect(regel(index, '.home-grid')).not.toContain('max-width')
  })
})
