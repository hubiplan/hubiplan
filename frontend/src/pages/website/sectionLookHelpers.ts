// Aussehen eines Abschnitts (SectionLook.tsx): welche Kachel gilt, und was eine Wahl ändert.
import type { HomeSection } from '../../api/website.ts'

export type Tile = 'plain' | 'surface' | 'color' | 'card' | 'highlight' | 'photo'

// Arten, die selbst ein großes Bild sind: kein Bild dahinter (wie NO_PHOTO im Server)
export const NO_PHOTO = new Set(['carousel', 'banner', 'cover', 'images', 'album', 'albums'])

const colored = (bg?: string) => !!bg && bg !== 'none' && bg !== 'light'

/** Welche Kachel der Galerie gerade gilt */
export function tileOf(s: HomeSection): Tile {
  if (s.look === 'card' || s.look === 'highlight' || s.look === 'photo') return s.look
  if (s.bg === 'light') return 'surface'
  if (colored(s.bg)) return 'color'
  return 'plain'
}

/** Abschnitt nach Wahl einer Kachel; Felder, die nicht mehr passen, fallen weg */
export function withTile(s: HomeSection, tile: Tile, firstColor: string | null): HomeSection {
  const base: HomeSection = { ...s, look: undefined, photo: undefined, focus: undefined }
  switch (tile) {
    case 'plain':
      return { ...base, bg: 'none', mark: null, edge: undefined }
    case 'surface':
      return { ...base, bg: 'light', edge: undefined }
    case 'color':
      return { ...base, bg: colored(s.bg) ? s.bg : (firstColor ?? 'light') }
    case 'card':
    case 'highlight':
      return { ...base, look: tile, bg: 'none', mark: null, edge: undefined }
    case 'photo':
      return { ...base, look: 'photo', bg: 'none', mark: null, photo: s.photo, focus: s.focus }
  }
}

/** Arten, die immer voll breit bleiben (W11, gleiche Liste in website/home.py) */
export const NO_ROW = new Set([
  'carousel',
  'banner',
  'cover',
  'album',
  'albums',
  'table',
  'columns',
  'images',
])

/** Darf ``s`` neben den vorigen Abschnitt ``prev``? Höchstens drei in einer Reihe. */
export function canBeside(list: HomeSection[], index: number): boolean {
  const s = list[index]
  const prev = list[index - 1]
  if (!s || !prev) return false
  if (NO_ROW.has(s.kind ?? s.key) || NO_ROW.has(prev.kind ?? prev.key)) return false
  if ((prev.column ?? 'main') !== (s.column ?? 'main')) return false
  // die Reihe davor hat schon drei
  return Boolean(s.beside) || rowSize(list, index - 1) < 3
}

/** Größe der Reihe, zu der der Abschnitt an ``index`` gehört */
export function rowSize(list: HomeSection[], index: number): number {
  let start = index
  while (start > 0 && list[start].beside) start--
  let end = start
  while (end + 1 < list.length && list[end + 1].beside) end++
  return end - start + 1
}
