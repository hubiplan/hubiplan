// Hilfen zu den Festzeiten (Seasons.tsx, Konzept webseite-individueller W8)
import type { Season, StyleValues } from '../../api/website.ts'
import { t } from '../../i18n/index.ts'

export const MAX_SEASONS = 5

function iso(day: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${day.getFullYear()}-${pad(day.getMonth() + 1)}-${pad(day.getDate())}`
}

/** Neue Festzeit: in einer Woche für drei Tage, gleich in der Vorschau zu sehen */
export function newSeason(existing: Season[], today = new Date()): Season {
  const used = new Set(existing.map((s) => s.id))
  let n = existing.length + 1
  while (used.has(`f${n}`)) n += 1
  const start = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 7)
  const end = new Date(start.getFullYear(), start.getMonth(), start.getDate() + 2)
  return {
    id: `f${n}`,
    name: t('Festzeit'),
    start: iso(start),
    end: iso(end),
    design: '',
    style: {},
    header_image: [],
    notice: '',
    preview: true,
  }
}

/** Regler der Festzeit setzen; leer heißt „wie die Webseite“ und fällt weg */
export function withStyle(style: StyleValues, key: string, value: string): StyleValues {
  const next = { ...style }
  if (value) next[key] = value
  else delete next[key]
  return next
}

/** Liegt die Festzeit heute, vorher oder ist sie vorbei? */
export function seasonState(season: Season, today = new Date()): 'now' | 'future' | 'past' {
  const day = iso(today)
  if (season.end < day) return 'past'
  if (season.start > day) return 'future'
  return 'now'
}
