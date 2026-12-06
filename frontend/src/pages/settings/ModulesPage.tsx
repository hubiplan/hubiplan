// Einstellungen › Module: freigegebene Module ein- und ausschalten (konzepte/module-neustruktur.md, M3)
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { moduleApi, moduleTree } from '../../api/modules.ts'
import type { OrgModule, OrgModules } from '../../api/modules.ts'
import { PERM } from '../../api/orgs.ts'
import { errorMessage, useLoad } from '../../components/forms.ts'
import { confirmDialog } from '../../components/dialog.ts'
import { Alert, Checkbox, LoadError, Loading } from '../../components/ui.tsx'
import { useActiveOrg, useOrg } from '../../org/OrgContext.tsx'
import { t } from '../../i18n/index.ts'
import { NoAccessPage } from '../NoticePages.tsx'

// Einrichtung der Module, soweit es eine eigene Seite gibt
const SETUP: Record<string, string> = {
  members: '/mitglieder/einrichtung',
  events: '/termine/einrichtung',
  competitions: '/wettbewerbe/einrichtung',
  finance: '/finanzen/einrichtung/konten',
  tax: '/finanzen/einrichtung/kategorien',
  billing: '/finanzen/einrichtung/beitraege',
  donations: '/finanzen/einrichtung/zuwendungen',
  music: '/musik/instrumente',
}

export function ModulesPage() {
  const org = useActiveOrg()
  const { refresh } = useOrg()
  const canEdit = org.permissions.includes(PERM.settingsEdit)
  const load = useLoad(() => moduleApi.ofOrg(org.id), [org.id])
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState<{ kind: 'error' | 'success'; text: string } | null>(null)

  if (org.type !== 'club' && org.type !== 'federation')
    return <NoAccessPage reason="right" embedded />
  if (load.error) return <LoadError message={load.error} onRetry={load.reload} />
  if (!load.data) return <Loading />
  const all = load.data.groups.flatMap((g) => g.modules)
  const name = (id: string) => all.find((m) => m.id === id)?.label ?? id
  const released = (id: string) => all.some((m) => m.id === id && m.released)
  // Nicht freigegebene Module (oder solche, deren Voraussetzung nicht freigegeben ist) sieht die
  // Einheit gar nicht; eingeschaltete bleiben sichtbar, damit sie sich ausschalten lassen.
  const shown = (m: OrgModule) =>
    m.enabled ||
    (m.released &&
      m.requires.every(released) &&
      (!m.requires_any.length || m.requires_any.some(released)))
  const groups = load.data.groups
    .map((g) => ({ ...g, modules: g.modules.filter(shown) }))
    .filter((g) => g.modules.length > 0)
  const enabled = all.filter((m) => m.enabled).map((m) => m.id)

  async function toggle(m: OrgModule, on: boolean) {
    const wanted = on ? [...enabled, m.id] : enabled.filter((x) => x !== m.id)
    setMessage(null)
    setBusy(true)
    try {
      const preview = await moduleApi.setOrg(org.id, wanted, true)
      const extraOn = (preview.changes?.on ?? []).filter((x) => x !== m.id)
      const extraOff = (preview.changes?.off ?? []).filter((x) => x !== m.id)
      if (extraOn.length || extraOff.length || !on) {
        const parts = [
          on
            ? t('„{x}“ wird eingeschaltet.', { x: m.label })
            : t(
                '„{x}“ wird ausgeschaltet. Die Daten bleiben erhalten, öffentliche Teile gehen offline.',
                { x: m.label },
              ),
          ...(extraOn.length
            ? [t('Mit eingeschaltet: {x}.', { x: extraOn.map(name).join(', ') })]
            : []),
          ...(extraOff.length
            ? [t('Mit ausgeschaltet: {x}.', { x: extraOff.map(name).join(', ') })]
            : []),
        ]
        if (
          !(await confirmDialog({
            message: parts.join(' '),
            confirmLabel: t('Übernehmen'),
            danger: false,
          }))
        )
          return
      }
      const saved: OrgModules = await moduleApi.setOrg(org.id, wanted)
      load.setData(saved)
      setMessage({ kind: 'success', text: t('Gespeichert.') })
      await refresh()
    } catch (err) {
      setMessage({ kind: 'error', text: errorMessage(err) })
    } finally {
      setBusy(false)
    }
  }

  async function switchExtra(id: string, on: boolean) {
    setMessage(null)
    setBusy(true)
    try {
      load.setData(await moduleApi.setExtras(org.id, { [id]: on }))
      setMessage({ kind: 'success', text: t('Gespeichert.') })
      await refresh()
    } catch (err) {
      setMessage({ kind: 'error', text: errorMessage(err) })
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="card card-wide stack">
      <h2>{t('Module')}</h2>
      <p className="muted small">
        {t(
          'Schalte ein, was euer Verein nutzt; ausgeschaltete Module verschwinden aus dem Menü, ihre Daten bleiben erhalten. Welche Module zur Wahl stehen, gibt die Plattform-Verwaltung frei.',
        )}
      </p>
      {message && <Alert kind={message.kind}>{message.text}</Alert>}
      {groups.map((group) => (
        <fieldset key={group.id} className="stack">
          <legend>{group.label}</legend>
          {moduleTree(group.modules).map(({ module: m, child }) => {
            const needs = [
              ...m.requires.map(name),
              ...(m.requires_any.length
                ? [
                    m.requires_any
                      .filter((x) => released(x) || !m.requires_any.some(released))
                      .map(name)
                      .join(' / '),
                  ]
                : []),
            ]
            const hint = [
              m.description,
              ...(needs.length ? [t('braucht {x}', { x: needs.join(', ') })] : []),
              ...(m.released ? [] : [t('von der Plattform nicht freigegeben')]),
            ].join(' · ')
            return (
              <div key={m.id} className={child ? 'stack module-child' : 'stack'}>
                <div className="module-row">
                  <Checkbox
                    label={m.label}
                    hint={hint}
                    checked={m.enabled}
                    disabled={!canEdit || (!m.released && !m.enabled)}
                    busy={busy}
                    onChange={(on) => void toggle(m, on)}
                  />
                  {/* Sprung zur Einrichtung direkt am Modul, nicht als eigene Zeile darunter */}
                  {m.enabled && SETUP[m.id] && (
                    <Link
                      className="small module-setup"
                      to={SETUP[m.id]}
                      aria-label={t('Einrichtung von „{x}“', { x: m.label })}
                    >
                      {t('Einrichten')}
                    </Link>
                  )}
                </div>
                {m.enabled && m.extras.length > 0 && (
                  <div className="stack module-extras">
                    {m.extras.map((x) => (
                      <Checkbox
                        key={x.id}
                        label={x.label}
                        checked={x.on}
                        disabled={!canEdit}
                        busy={busy}
                        onChange={(on) => void switchExtra(x.id, on)}
                      />
                    ))}
                  </div>
                )}
              </div>
            )
          })}
        </fieldset>
      ))}
    </div>
  )
}
