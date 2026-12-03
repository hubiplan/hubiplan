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

  it('Außenfläche hebt sich klar vom Block ab', () => {
    // nicht fast dieselbe Farbe wie innen (Ralf 03.12.)
    expect(regel(index, 'html:has(.app-shell)')).toContain('background: var(--color-shell-outside)')
    expect(theme).toContain('--color-shell-outside: color-mix(in srgb, var(--color-bg) 84%, #000)')
    expect(regel(index, 'body:has(.app-shell)')).toContain('background: transparent')
    expect(regel(index, '.app-shell')).toContain('background: var(--color-bg)')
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

  it('Schritt F: Seiten richten sich nach der Breite des Inhaltsbereichs', () => {
    expect(regel(index, '.content')).toContain('container: inhalt / inline-size')
    const breit = index.split('@container inhalt (min-width: 72rem)').slice(1).join('')
    expect(breit).not.toBe('')
    // Karten hören nicht bei 40 bzw. 64 rem auf, einzelne Felder bleiben lesbar schmal
    expect(breit).toMatch(/\.card:not\(\.card \.card, \.login-card\) \{\s*max-width: none;/)
    expect(breit).toContain('max-width: 48rem')
    // Kartenfolgen paarweise im Raster (feste Plätze), höchstens zwei Spalten, nie in Karten
    expect(breit).toContain('repeat(auto-fit, minmax(max(34rem, calc((100% - 1rem) / 2)), 1fr))')
    expect(breit).toContain(':not(:is(.card, dialog, .modal, .side-sheet) .stack)')
    expect(breit).not.toMatch(/[;{\s]columns:/)
  })

  it('Schritt F: Webseite-Seiten ohne Vorschau haben keine leere rechte Spalte', () => {
    const admin = lies('../pages/website/WebsiteAdmin.tsx')
    // ohne Vorschau ein Stapel, damit Karten auf breiten Schirmen paarweise stehen
    expect(admin).toMatch(/!preview \? \(/)
    expect(admin).toContain('className="stack design-split-solo"')
  })

  it('Listen: Spalten eng, Anlege-Formular neben der Liste', () => {
    const listen = index.split('Große Bildschirme, Listen (Ralf 03.12.)')[1] ?? ''
    expect(listen).toContain('@container inhalt (min-width: 72rem)')
    // freier Platz nur einmal am Zeilenende, nicht zwischen den Spalten
    // nur Tabellen, deren Zeilen mit Knöpfen enden (auch wenn der Kopf keine Klasse hat)
    expect(listen).toContain('.table:not(.table-fixed):has(> tbody > tr > td.actions:last-child)')
    expect(listen).toMatch(/:last-child \{\s*width: 100%;/)
    // erste Spalte darf umbrechen, aber nicht unter 16rem (kein Überlauf, keine Wortsäulen)
    expect(listen).toContain('min-width: 16rem')
    expect(listen).toContain('white-space: nowrap')
    // Formular am Ende einer Seite mit Liste steht rechts daneben, Felder untereinander
    expect(listen).toContain('.stack:has(> .card .table):has(> form.card:last-child)')
    expect(listen).toContain('grid-template-columns: minmax(0, 1fr) minmax(24rem, 30rem)')
    // kein verschachteltes :has (ungültig, die Regel griffe nie)
    expect(listen).not.toMatch(/:has\([^)]*:has\(/)
  })

  it('Hilfe steht bei breitem Block als Spalte neben dem Inhalt', () => {
    expect(regel(index, '.app-shell')).toContain('container: shell / inline-size')
    expect(hilfe).toContain('@container shell (min-width: 90rem)')
    expect(regel(hilfe, '.app-shell:has(#seitenhilfe) > .content')).toContain(
      'padding-inline-end: calc(26rem + 1.5rem)',
    )
  })

  it('Sehr breiter Inhalt: bis zu drei Karten, allein stehende Karten über die ganze Breite', () => {
    const drei = index.split('@container inhalt (min-width: 104rem)')[1] ?? ''
    expect(drei).toContain('minmax(max(32rem, calc((100% - 2rem) / 3)), 1fr)')
    expect(index).toContain('> .card:not(.card + .card):not(:has(+ .card))')
    expect(index).toContain('grid-auto-flow: dense')
  })

  it('Anlege-Formular neben der Liste überdeckt keinen Bearbeiten-Bereich', () => {
    const neben = regel(
      index,
      '.stack:has(> .card .table):has(> form.card:last-child) > form.card:last-child',
    )
    expect(neben).toContain('grid-row: 1')
    expect(neben).not.toContain('sticky')
  })

  it('Stammdaten kompakt: Person, Kontakt und Anschrift je in einer Zeile', () => {
    const stamm = lies('../pages/members/MasterData.tsx')
    expect(stamm).toContain('className="grid-4 grid-person"')
    expect(stamm).toContain('className="grid-4 grid-anschrift"')
    expect(index).toContain('.grid-4.grid-person')
  })

  it('Kachel-Links: nur der Titel ist fett', () => {
    expect(regel(index, '.task-tile')).toContain('font-weight: normal')
  })
})
