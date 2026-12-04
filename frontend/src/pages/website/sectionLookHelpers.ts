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
