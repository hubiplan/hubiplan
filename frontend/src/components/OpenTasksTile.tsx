// Startseiten-Kachel „Zu erledigen“: Aufgaben, Freigaben, Anfragen, überfällige Rechnungen.
import { Link } from 'react-router-dom'
import { orgApi, PERM } from '../api/orgs.ts'
import type { OpenTaskList, OrgSummary } from '../api/orgs.ts'
import { LoadError } from './ui.tsx'
import { useLoad } from './forms.ts'
import { t } from '../i18n/index.ts'
import { api } from '../api/client.ts'
import { useState } from 'react'
import { errorMessage } from './forms.ts'
import { TaskTileRow } from './TaskTileRow.tsx'
import '../pages/todos.css'
import { TileIcon } from './icons.tsx'

/** Höchstens so viele Zeilen, bevor „Alle N ansehen“ den Rest zeigt (UI-/UX-Audit 17.12., W-13) */
const MAX_ROWS = 5

type OpenTask = OpenTaskList['items'][number]

export function OpenTasksTile({ org }: { org: OrgSummary }) {
  const { data, error, reload } = useLoad(() => orgApi.openTasks(org.id), [org.id])
  const items = data?.items ?? []
  const [actionError, setActionError] = useState<string | null>(null)
  const [all, setAll] = useState(false)
  // Je Art eine Zeile mit Zähler, aufklappbar (UI-/UX-Audit 17.12., W-13; vorher Kapseln
  // „Mitgliedsantrag 2“ über der vollen Liste, die die erste Bildschirmhöhe füllte)
  const groups: { label: string; items: OpenTask[] }[] = []
  for (const item of items) {
    const g = groups.find((x) => x.label === item.kind_label)
    if (g) g.items.push(item)
    else groups.push({ label: item.kind_label, items: [item] })
  }
  const single = groups.length === 1
  const hidden = single ? items.length > MAX_ROWS : groups.length > 1
  const row = (tm: OpenTask, i: number, withKind: boolean) => (
    <TaskTileRow
      key={`${tm.kind}-${i}`}
      title={tm.title}
      link={tm.link}
      kind={withKind ? tm.kind_label : undefined}
      detail={tm.detail}
      due={tm.highlight ? tm.due_label : undefined}
      overdue={tm.highlight && tm.overdue}
      onComplete={
        tm.kind === 'todo' && tm.can_edit
          ? () => {
              void api
                .patch(`/api/orgs/${org.id}/todos/${tm.ref}/`, {
                  status: 'done',
                  version: tm.version,
                })
                .then(() => reload())
                .catch((err: unknown) => setActionError(errorMessage(err)))
            }
          : undefined
      }
    />
  )
  return (
    <div className="card tile task-overview tile-wide">
      <div className="task-overview-head">
        <h2>
          <TileIcon name="check" />
          {t('Zu erledigen')}
          {items.length > 0 && <span className="badge">{items.length}</span>}
        </h2>
      </div>
      {actionError && <p role="alert">{actionError}</p>}
      {error && (
        <LoadError message={t('Was zu erledigen ist, ließ sich nicht laden.')} onRetry={reload} />
      )}
      {data && items.length === 0 && <p className="muted">{t('Nichts zu erledigen.')}</p>}
      {single && (
        <ul className="plain-list task-overview-list">
          {(all ? items : items.slice(0, MAX_ROWS)).map((tm, i) => row(tm, i, true))}
        </ul>
      )}
      {groups.length > 1 && (
        <ul className="plain-list task-groups" aria-label={t('Nach Art')}>
          {(all ? groups : groups.slice(0, MAX_ROWS)).map((g) => (
            <li key={g.label}>
              <details open={all || undefined}>
                <summary>
                  <span className="task-group-label">{g.label}</span>
                  <span className="badge">{g.items.length}</span>
                </summary>
                <ul className="plain-list task-overview-list">
                  {g.items.map((tm, i) => row(tm, i, false))}
                </ul>
              </details>
            </li>
          ))}
        </ul>
      )}
      {hidden && (
        <p className="task-overview-more">
          <button type="button" className="link-button" onClick={() => setAll(!all)}>
            {all ? t('Weniger anzeigen') : t('Alle {n} ansehen', { n: items.length })}
          </button>
        </p>
      )}
      {org.permissions.includes(PERM.todosView) && (
        <div className="home-tile-actions">
          <Link className="button button-primary" to={`/aufgaben?einheit=${org.id}&neu=1`}>
            <span aria-hidden="true">+</span> {t('Neue Aufgabe')}
          </Link>
          <Link to={`/aufgaben?einheit=${org.id}`}>{t('Alle Aufgaben')}</Link>
        </div>
      )}
    </div>
  )
}
