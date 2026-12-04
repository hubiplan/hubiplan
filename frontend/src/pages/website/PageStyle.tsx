// Gestaltung je Seite (webseite-individueller W12): eine Textseite weicht bei einigen Reglern für
// den Inhalt ab. Kopf, Menü und Fuß bleiben immer wie auf der ganzen Webseite (IW-13).
import { useState } from 'react'
import { websiteApi } from '../../api/website.ts'
import type { OwnDesign, StyleValues } from '../../api/website.ts'
import { SelectField } from '../../components/ui.tsx'
import { useActiveOrg } from '../../org/OrgContext.tsx'
import { t } from '../../i18n/index.ts'
import { ROWS } from './styleTuningCatalog.ts'

export const PAGE_STYLE_KEYS = [
  'font',
  'heading_font',
  'headings',
  'heading_align',
  'page_title',
  'cards',
  'corners',
  'spacing',
  'sections',
  'photos',
]

/** Nur die Regler für den Inhalt aus einer Gestaltung */
export function pageStyleFrom(style: StyleValues): StyleValues {
  return Object.fromEntries(Object.entries(style).filter(([k]) => PAGE_STYLE_KEYS.includes(k)))
}

export function PageStyle({
  value,
  onChange,
}: {
  value: StyleValues
  onChange: (next: StyleValues) => void
}) {
  const org = useActiveOrg()
  const [own, setOwn] = useState<OwnDesign[] | null>(null)
  const rows = ROWS().filter((r) => PAGE_STYLE_KEYS.includes(r.key) && r.options)
  const changed = Object.keys(value).length

  function set(key: string, option: string) {
    const next = { ...value }
    if (option === '') delete next[key]
    else next[key] = option
    onChange(next)
  }

  return (
    <details className="page-style">
      <summary>
        {t('Aussehen der Seite')}
        {changed > 0 && <span className="muted"> · {t('{n} verstellt', { n: changed })}</span>}
      </summary>
      <p className="muted small">
        {t(
          'Weicht nur auf dieser Seite ab. Kopf, Menü und Fuß bleiben wie auf der ganzen Webseite.',
        )}
      </p>
      <div className="grid-2">
        {rows.map((r) => (
          <SelectField
            key={r.key}
            label={r.label}
            value={String(value[r.key] ?? '')}
            onChange={(e) => set(r.key, e.target.value)}
          >
            <option value="">{t('wie die Webseite')}</option>
            {Object.entries(r.options ?? {}).map(([k, label]) => (
              <option key={k} value={k}>
                {label}
              </option>
            ))}
          </SelectField>
        ))}
      </div>
      <div className="button-row">
        {own === null ? (
          <button
            type="button"
            className="button button-ghost"
            onClick={() =>
              void websiteApi
                .ownDesigns(org.id)
                .then((x) => setOwn(x.designs))
                .catch(() => setOwn([]))
            }
          >
            {t('Aus eigenem Design übernehmen')}
          </button>
        ) : own.length === 0 ? (
          <span className="muted small">{t('Noch keine eigenen Designs.')}</span>
        ) : (
          own.map((d) => (
            <button
              key={d.id}
              type="button"
              className="button button-ghost"
              onClick={() => onChange(pageStyleFrom(d.values.style))}
            >
              {d.name}
            </button>
          ))
        )}
        {changed > 0 && (
          <button type="button" className="button button-ghost" onClick={() => onChange({})}>
            {t('Wie die Webseite')}
          </button>
        )}
      </div>
    </details>
  )
}
