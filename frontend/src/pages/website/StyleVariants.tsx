// „Varianten zeigen“ (Konzept webseite-individueller W4): Auswählen statt Einstellen. Jede
// Variante landet sofort im Entwurf, damit die Vorschau sie zeigt; „Abbrechen“ stellt den
// Ausgangsstand wieder her, „Übernehmen“ behält die gezeigte.
import { useState } from 'react'
import type { StyleValues } from '../../api/website.ts'
import { t } from '../../i18n/index.ts'
import { makeVariants } from './styleVariantsHelpers.ts'

export function StyleVariants({
  value,
  effective,
  locked,
  describe,
  onChange,
}: {
  value: StyleValues
  effective: (key: string) => unknown
  locked: (key: string, option?: string) => boolean
  /** Klartext einer Änderung, etwa „Kopf › Hintergrund: weiß“ */
  describe: (key: string, option: string | boolean) => string
  onChange: (next: StyleValues) => void
}) {
  const [start, setStart] = useState<StyleValues | null>(null)
  const [list, setList] = useState<StyleValues[]>([])
  const [seen, setSeen] = useState<Set<string>>(new Set())
  const [index, setIndex] = useState(0)

  function show(i: number, variants = list, base = start ?? value) {
    setIndex(i)
    onChange({ ...base, ...variants[i] })
  }

  function begin(base: StyleValues, shown: Set<string>) {
    const next = makeVariants(effective, locked, shown)
    if (next.length === 0) return
    const all = new Set(shown)
    for (const v of next) all.add(JSON.stringify(v))
    setSeen(all)
    setList(next)
    setStart(base)
    show(0, next, base)
  }

  if (start === null)
    return (
      <div className="button-row">
        <button type="button" className="button" onClick={() => begin(value, seen)}>
          {t('Varianten zeigen')}
        </button>
        <span className="muted small">
          {t('Sechs Abwandlungen deines Stands zum Durchblättern in der Vorschau.')}
        </span>
      </div>
    )

  const current = list[index]
  return (
    <div className="style-variants stack" role="group" aria-label={t('Varianten')}>
      <div className="button-row">
        <button
          type="button"
          className="button button-ghost"
          aria-label={t('Vorige Variante')}
          disabled={index === 0}
          onClick={() => show(index - 1)}
        >
          ‹
        </button>
        <strong aria-live="polite">{t('{n} von {m}', { n: index + 1, m: list.length })}</strong>
        <button
          type="button"
          className="button button-ghost"
          aria-label={t('Nächste Variante')}
          disabled={index === list.length - 1}
          onClick={() => show(index + 1)}
        >
          ›
        </button>
      </div>
      <ul className="small">
        {Object.entries(current).map(([key, v]) => (
          <li key={key}>{describe(key, v)}</li>
        ))}
      </ul>
      <div className="button-row">
        <button type="button" className="button" onClick={() => setStart(null)}>
          {t('Übernehmen')}
        </button>
        <button type="button" className="button button-ghost" onClick={() => begin(start, seen)}>
          {t('Andere Varianten')}
        </button>
        <button
          type="button"
          className="button button-ghost"
          onClick={() => {
            onChange(start)
            setStart(null)
          }}
        >
          {t('Abbrechen')}
        </button>
      </div>
    </div>
  )
}
