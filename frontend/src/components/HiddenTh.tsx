// Tabellenkopf ohne sichtbaren Text (Aktions- oder Auswahlspalte): Screenreader lesen trotzdem,
// wofür die Spalte da ist (UI-/UX-Audit 17.12.2026, W-11; axe „empty-table-header“).
import type { ReactNode } from 'react'
import { t } from '../i18n/index.ts'

export function HiddenTh({ label, className }: { label?: ReactNode; className?: string }) {
  return (
    <th className={className}>
      <span className="sr-only">{label ?? t('Aktionen')}</span>
    </th>
  )
}
