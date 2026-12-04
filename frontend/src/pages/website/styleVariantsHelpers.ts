// „Varianten zeigen“ (Konzept webseite-individueller W4): Abwandlungen des aktuellen Stands
// entlang fester, geprüfter Achsen. Jede Variante ändert zwei Achsen, also 3 bis 6 Regler.
// Keine Farben: die Kontrastprüfung der Webseite (auch AAA) bleibt unberührt.
import type { StyleValues } from '../../api/website.ts'

export type Axis = { id: string; options: StyleValues[] }

export const AXES: Axis[] = [
  {
    id: 'schrift',
    options: [
      { font: 'clear', heading_font: 'elegant' },
      { font: 'modern', heading_font: 'strong' },
      { font: 'festive', heading_font: 'fraktur' },
      { font: 'readable', heading_font: 'text' },
    ],
  },
  {
    id: 'kopf',
    options: [
      { header_bg: 'white', line: 'thin' },
      { header_bg: 'color', line: 'none' },
      { header_bg: 'color', line: 'strong', nav_active: 'filled' },
    ],
  },
  {
    id: 'karten',
    options: [
      { cards: 'flat', corners: 'square' },
      { cards: 'border', corners: 'slight' },
      { cards: 'shadow', corners: 'round' },
    ],
  },
  {
    id: 'rhythmus',
    options: [
      { sections: 'line' },
      { sections: 'alternate' },
      { sections: 'none', spacing: 'generous' },
    ],
  },
  {
    id: 'titelbild',
    options: [
      { hero: 'low', hero_shade: 'none' },
      { hero: 'high', hero_shade: 'light' },
      { hero_shade: 'strong', hero_name: true, hero_text: 'center' },
    ],
  },
]

/** Ändert die Variante wirklich etwas (gegenüber dem wirksamen Stand)? */
function changes(option: StyleValues, effective: (key: string) => unknown): boolean {
  return Object.entries(option).some(([k, v]) => effective(k) !== v)
}

/** Sechs Varianten, ohne schon gezeigte (``seen``) und ohne gesperrte Regler. ``random`` ist
 * austauschbar, damit Tests feste Ergebnisse bekommen. */
export function makeVariants(
  effective: (key: string) => unknown,
  locked: (key: string, option?: string) => boolean,
  seen: Set<string>,
  count = 6,
  random: () => number = Math.random,
): StyleValues[] {
  const usable = AXES.map((axis) => ({
    ...axis,
    options: axis.options.filter(
      (o) =>
        changes(o, effective) &&
        Object.entries(o).every(([k, v]) => !locked(k) && !(typeof v === 'string' && locked(k, v))),
    ),
  })).filter((axis) => axis.options.length > 0)
  const all: StyleValues[] = []
  for (let i = 0; i < usable.length; i++)
    for (let j = i + 1; j < usable.length; j++)
      for (const a of usable[i].options) for (const b of usable[j].options) all.push({ ...a, ...b })
  const fresh = all.filter((v) => !seen.has(JSON.stringify(v)))
  // Mischen (Fisher-Yates), dann die ersten nehmen
  for (let i = fresh.length - 1; i > 0; i--) {
    const k = Math.floor(random() * (i + 1))
    ;[fresh[i], fresh[k]] = [fresh[k], fresh[i]]
  }
  return fresh.slice(0, count)
}
