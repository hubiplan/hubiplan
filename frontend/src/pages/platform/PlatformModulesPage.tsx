// Plattform › Module: welche Module eine Einheit nutzen darf (Freigabe, Obergrenze).
// Die Einheit schaltet freigegebene Module unter Einstellungen › Module selbst ein und aus.
import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { displayName, platformApi } from '../../api/orgs.ts'
import type { PlatformOrg } from '../../api/orgs.ts'
import {
  flatModules,
  moduleApi,
  moduleTree,
  requirementText,
  withoutDependents,
  withRequirements,
} from '../../api/modules.ts'
import type { ModuleInfo } from '../../api/modules.ts'
import { Alert, Checkbox, LoadError, Loading, SelectField } from '../../components/ui.tsx'
import { errorMessage, useLoad } from '../../components/forms.ts'
import { t } from '../../i18n/index.ts'

function sameSet(a: string[], b: string[]) {
  return a.length === b.length && a.every((x) => b.includes(x))
}

export function PlatformModulesPage() {
  const orgs = useLoad(() => platformApi.orgs(), [])
  const directory = useLoad(() => moduleApi.directory(), [])
  const [params, setParams] = useSearchParams()

  if (orgs.error) return <LoadError message={orgs.error} onRetry={orgs.reload} />
  if (directory.error) return <LoadError message={directory.error} onRetry={directory.reload} />
  if (!orgs.data || !directory.data) return <Loading />

  const list = orgs.data
  const federations = list.filter((o) => o.type === 'federation')
  const clubsOf = (fed: number | null) =>
    list.filter((o) => o.type === 'club' && o.federation === fed)
  const wanted = Number(params.get('einheit'))
  const org = list.find((o) => o.id === wanted) ?? list[0]

  if (!org) {
    return (
      <div className="card card-wide">
        <p className="muted">{t('Es gibt noch keine Einheit. Lege sie unter Einheiten an.')}</p>
      </div>
    )
  }

  return (
    <div className="card card-wide stack">
      <p className="muted small">
        {t(
          'Hier legst du fest, welche Module eine Einheit nutzen darf. Neu freigegebene Module werden eingeschaltet; die Einheit kann sie unter Einstellungen › Module selbst aus- und wieder einschalten.',
        )}
      </p>
      <SelectField
        label={t('Einheit')}
        value={String(org.id)}
        onChange={(ev) => setParams({ einheit: ev.target.value }, { replace: true })}
      >
        {federations.map((f) => (
          <optgroup key={f.id} label={displayName(f)}>
            <option value={f.id}>{displayName(f)}</option>
            {clubsOf(f.id).map((c) => (
              <option key={c.id} value={c.id}>
                {'  '}
                {displayName(c)}
              </option>
            ))}
          </optgroup>
        ))}
        {clubsOf(null).length > 0 && (
          <optgroup label={t('Ohne übergeordnete Einheit')}>
            {clubsOf(null).map((c) => (
              <option key={c.id} value={c.id}>
                {displayName(c)}
              </option>
            ))}
          </optgroup>
        )}
      </SelectField>
      <OrgRelease
        key={org.id}
        org={org}
        groups={directory.data}
        onSaved={(saved) => orgs.setData(list.map((o) => (o.id === saved.id ? saved : o)))}
      />
    </div>
  )
}

function OrgRelease({
  org,
  groups,
  onSaved,
}: {
  org: PlatformOrg
  groups: { id: string; label: string; modules: ModuleInfo[] }[]
  onSaved: (org: PlatformOrg) => void
}) {
  const saved = org.released_modules ?? org.enabled_modules
  const [released, setReleased] = useState<string[]>(saved)
  const [passDown, setPassDown] = useState(!!org.modules_pass_down)
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState<{ kind: 'error' | 'success'; text: string } | null>(null)
  const all = flatModules(groups)
  // Nur Module, die es für diese Art von Einheit gibt
  const offered = groups
    .map((g) => ({ ...g, modules: g.modules.filter((m) => m.org_types.includes(org.type)) }))
    .filter((g) => g.modules.length > 0)
  const offeredIds = offered.flatMap((g) => g.modules.map((m) => m.id))
  const dirty = !sameSet(released, saved) || passDown !== !!org.modules_pass_down

  // Vor dem Verlassen mit ungespeicherten Änderungen warnen
  useEffect(() => {
    if (!dirty) return
    const warn = (ev: BeforeUnloadEvent) => ev.preventDefault()
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [dirty])

  function set(id: string, on: boolean) {
    setMessage(null)
    setReleased(
      on
        ? withRequirements([...released, id], all)
        : withoutDependents(
            released.filter((x) => x !== id),
            all,
          ),
    )
  }

  function setGroup(ids: string[], on: boolean) {
    setMessage(null)
    setReleased(
      on
        ? withRequirements([...released, ...ids], all)
        : withoutDependents(
            released.filter((x) => !ids.includes(x)),
            all,
          ),
    )
  }

  async function save() {
    setBusy(true)
    setMessage(null)
    try {
      const result = await platformApi.update(org.id, {
        released_modules: released,
        ...(org.type === 'federation' ? { modules_pass_down: passDown } : {}),
      })
      setReleased(result.released_modules ?? result.enabled_modules)
      setPassDown(!!result.modules_pass_down)
      onSaved(result)
      setMessage({ kind: 'success', text: t('Gespeichert.') })
    } catch (err) {
      setMessage({ kind: 'error', text: errorMessage(err) })
    } finally {
      setBusy(false)
    }
  }

  const count = released.filter((x) => offeredIds.includes(x)).length
  return (
    <div className="stack">
      <p className="small">
        <strong>{displayName(org)}</strong> · {org.type_label} ·{' '}
        {t('{n} von {m} Modulen freigegeben', { n: count, m: offeredIds.length })}
      </p>
      {offered.map((group) => {
        const ids = group.modules.map((m) => m.id)
        const on = ids.filter((x) => released.includes(x)).length
        return (
          <fieldset key={group.id} className="stack module-group">
            <legend>
              {group.label}{' '}
              <span className="muted small">{t('{n} von {m}', { n: on, m: ids.length })}</span>
            </legend>
            <div className="button-row module-group-actions">
              <button
                type="button"
                className="link-button small"
                disabled={busy || on === ids.length}
                onClick={() => setGroup(ids, true)}
              >
                {t('Alle freigeben')}
              </button>
              <button
                type="button"
                className="link-button small"
                disabled={busy || on === 0}
                onClick={() => setGroup(ids, false)}
              >
                {t('Keine')}
              </button>
            </div>
            {moduleTree(group.modules).map(({ module: m, child }) => {
              const needs = requirementText(m, all)
              return (
                <div key={m.id} className={child ? 'module-child' : undefined}>
                  <Checkbox
                    label={m.label}
                    hint={
                      needs
                        ? t('{text} (braucht {needs})', { text: m.description, needs })
                        : m.description
                    }
                    checked={released.includes(m.id)}
                    busy={busy}
                    onChange={(val) => set(m.id, val)}
                  />
                </div>
              )
            })}
          </fieldset>
        )
      })}
      {org.type === 'federation' && (
        <Checkbox
          label={t('Darf den Einheiten darunter Module freigeben')}
          hint={t(
            'Dann ändert sie die Freigabe für diese Einheiten selbst, ohne die Plattform-Verwaltung.',
          )}
          checked={passDown}
          busy={busy}
          onChange={setPassDown}
        />
      )}
      {message && <Alert kind={message.kind}>{message.text}</Alert>}
      <div className="button-row">
        <button
          type="button"
          className="button button-primary"
          disabled={busy || !dirty}
          onClick={() => void save()}
        >
          {t('Speichern')}
        </button>
        <button
          type="button"
          className="button button-ghost"
          disabled={busy || !dirty}
          onClick={() => {
            setReleased(saved)
            setPassDown(!!org.modules_pass_down)
            setMessage(null)
          }}
        >
          {t('Verwerfen')}
        </button>
      </div>
    </div>
  )
}
