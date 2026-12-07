// Verzehrkonto in der Verwaltung: Strichliste für den Thekendienst, offene Konten mit Abrechnung
// per Rechnung, Artikel und Obergrenze (Lückenliste 06.12.2026, Nr. 10). Kein Barverkauf.
import { useState } from 'react'
import { PERM } from '../../api/orgs.ts'
import { tabsApi } from '../../api/tabs.ts'
import { PageHeader } from '../../components/PageHeader.tsx'
import { useLoad } from '../../components/forms.ts'
import { LoadError, Loading } from '../../components/ui.tsx'
import { formatEuro } from '../../i18n/format.ts'
import { t } from '../../i18n/index.ts'
import { useOrg } from '../../org/OrgContext.tsx'
import { NoAccessPage } from '../NoticePages.tsx'
import { TabAccounts } from './TabAccounts.tsx'
import { TabItems } from './TabItems.tsx'
import { TallySheet } from './TallySheet.tsx'
import './tabs.css'

type View = 'tally' | 'accounts' | 'items'

export function TabsPage() {
  const { active } = useOrg()
  const permissions = active?.permissions ?? []
  if (
    !active ||
    !active.modules.includes('tabs') ||
    !(permissions.includes(PERM.tabsView) || permissions.includes(PERM.tabsEdit))
  ) {
    return <NoAccessPage reason="right" />
  }
  return <Tabs key={active.id} orgId={active.id} canEdit={permissions.includes(PERM.tabsEdit)} />
}

function Tabs({ orgId, canEdit }: { orgId: number; canEdit: boolean }) {
  const { data, error, reload } = useLoad(() => tabsApi.overview(orgId), [orgId])
  const [view, setView] = useState<View>(canEdit ? 'tally' : 'accounts')
  if (error) return <LoadError message={error} onRetry={reload} />
  if (!data) return <Loading />
  const views: { id: View; label: string }[] = [
    ...(data.can_edit ? [{ id: 'tally' as View, label: t('Strichliste') }] : []),
    { id: 'accounts', label: t('Konten') },
    { id: 'items', label: t('Artikel') },
  ]
  return (
    <div className="stack">
      <PageHeader
        subtitle={t(
          'Getränke und Speisen im Vereinsheim und auf Festen gehen als Strich auf das Konto des Mitglieds. Abgerechnet wird gesammelt per Rechnung, mit Lastschrift im nächsten Lastschriftlauf. Bargeld nimmt HUBIplan nicht an.',
        )}
      />
      <p className="muted">
        {t('Offen: {sum} auf {n} Konten', {
          sum: formatEuro(Number(data.summary.open_total)),
          n: data.summary.open_members,
        })}
        {data.settings.limit &&
          ` · ${t('Obergrenze je Konto: {sum}', { sum: formatEuro(Number(data.settings.limit)) })}`}
      </p>
      <div className="button-row tabs-views" role="group" aria-label={t('Ansicht')}>
        {views.map((v) => (
          <button
            key={v.id}
            type="button"
            className={view === v.id ? 'button' : 'button button-ghost'}
            aria-pressed={view === v.id}
            onClick={() => setView(v.id)}
          >
            {v.label}
          </button>
        ))}
      </div>
      {view === 'tally' && data.can_edit && (
        <TallySheet orgId={orgId} data={data} onChanged={() => void reload()} />
      )}
      {view === 'accounts' && (
        <TabAccounts orgId={orgId} data={data} onChanged={() => void reload()} />
      )}
      {view === 'items' && <TabItems orgId={orgId} data={data} onChanged={() => void reload()} />}
    </div>
  )
}
