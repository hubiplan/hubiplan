// Einstellungen › Mitarbeitende (Modul „staff“): Hauptamtliche, Minijobber, Honorarkräfte und
// Beauftragte ohne Mitgliedschaft, mit eigenem Konto und genau festgelegten Rechten
// (docs/mitarbeitende.md). Ein Jahr nach dem Ende bleiben nur Name, Tätigkeit und Zeitraum.
import { useState } from 'react'
import type { FormEvent } from 'react'
import { staffApi } from '../../api/staff.ts'
import type { Employment, EmploymentInput, StaffList } from '../../api/staff.ts'
import { todayIso } from '../../api/members.ts'
import { PERM } from '../../api/orgs.ts'
import { useRowSearch } from '../../components/RowSearch.tsx'
import { useRowSort } from '../../components/RowSort.tsx'
import { confirmDialog } from '../../components/dialog.ts'
import {
  errorMessage,
  formatDate,
  formatDateTime,
  useForm,
  useLoad,
} from '../../components/forms.ts'
import { Alert, Checkbox, Field, LoadError, Loading, SelectField } from '../../components/ui.tsx'
import { useActiveOrg, useOrg } from '../../org/OrgContext.tsx'
import { t, tn } from '../../i18n/index.ts'

function emptyInput(): EmploymentInput {
  return {
    first_name: '',
    last_name: '',
    email: '',
    activity: '',
    kind: 'employed',
    phone: '',
    valid_from: todayIso(),
    valid_until: null,
    roles: [],
    website_consent: false,
  }
}

function period(e: Employment): string {
  return e.valid_until
    ? t('{from} bis {until}', { from: formatDate(e.valid_from), until: formatDate(e.valid_until) })
    : t('seit {from}', { from: formatDate(e.valid_from) })
}

export function StaffPage() {
  const org = useActiveOrg()
  const { can } = useOrg()
  const canEdit = can(PERM.rolesEdit)
  const data = useLoad(() => staffApi.list(org.id), [org.id])
  const [editing, setEditing] = useState<Employment | 'new' | null>(null)
  const [showEnded, setShowEnded] = useState(false)
  const [message, setMessage] = useState<{ kind: 'success' | 'error'; text: string } | null>(null)

  const all = data.data?.employments ?? []
  const endedCount = all.filter((e) => e.ended).length
  const search = useRowSearch(
    all.filter((e) => showEnded || !e.ended),
    (e) => `${e.name} ${e.email} ${e.activity}`,
    t('Mitarbeitende'),
  )
  const sorting = useRowSort(search.shown, {
    name: (e) => e.name,
    activity: (e) => e.activity,
    from: (e) => e.valid_from,
    roles: (e) => e.roles.map((r) => r.name).join(', '),
    mfa: (e) => e.has_mfa,
    pledged: (e) => e.pledged,
    login: (e) => e.last_login,
  })
  if (data.error) return <LoadError message={data.error} onRetry={data.reload} />
  if (!data.data) return <Loading />
  const list = data.data
  const rows = sorting.rows

  async function end(e: Employment) {
    const day = todayIso()
    setMessage(null)
    try {
      const preview = await staffApi.endPreview(org.id, e.id, day)
      const lines = [
        preview.roles.length > 0
          ? t('Diese Rollen enden mit: {roles}.', { roles: preview.roles.join(', ') })
          : t('Es enden keine Rollen.'),
      ]
      if (preview.leads?.length)
        lines.push(t('Diese Leitungen enden mit: {leads}.', { leads: preview.leads.join(', ') }))
      if (preview.other_roles.length > 0)
        lines.push(
          t('Weiter bestehen (nicht aus dieser Beschäftigung): {roles}.', {
            roles: preview.other_roles.join(', '),
          }),
        )
      lines.push(
        t(
          'Ein Jahr nach dem Ende bleiben nur Name, Tätigkeit und Zeitraum; Telefon und Kontoangaben werden entfernt.',
        ),
      )
      const ok = await confirmDialog({
        title: t('Beschäftigung von {name} heute beenden?', { name: e.name }),
        message: lines.join(' '),
        confirmLabel: t('Beenden'),
        final: false,
      })
      if (!ok) return
      await staffApi.end(org.id, e.id, day)
      setMessage({ kind: 'success', text: t('Beschäftigung beendet.') })
      setEditing(null)
      await data.reload()
    } catch (err) {
      setMessage({ kind: 'error', text: errorMessage(err) })
    }
  }

  return (
    <div className="stack">
      <div className="card card-wide">
        <div className="card-head">
          <h2>{t('Mitarbeitende')}</h2>
          {canEdit && (
            <button
              type="button"
              className="button button-ghost push-right"
              onClick={() => setEditing('new')}
            >
              {t('Mitarbeiterin oder Mitarbeiter hinzufügen')}
            </button>
          )}
        </div>
        <p className="muted small">
          {t(
            'Hier stehen Menschen, die für den Verein arbeiten, ohne Mitglied zu sein: Angestellte, Minijobber, Honorarkräfte, Freiwilligendienst und beauftragte Dienstleister. Sie melden sich mit eigenem Konto an und sehen nur, was ihre Tätigkeitsrollen erlauben. Zwei-Faktor-Anmeldung und die Verpflichtung auf Vertraulichkeit sind Pflicht.',
          )}
        </p>
        {message && <Alert kind={message.kind}>{message.text}</Alert>}
        {endedCount > 0 && (
          <Checkbox
            label={tn(
              'Beendete Beschäftigung zeigen',
              'Beendete Beschäftigungen zeigen ({n})',
              endedCount,
            )}
            checked={showEnded}
            onChange={setShowEnded}
          />
        )}
        {search.field}
        {all.length === 0 || (rows.length === 0 && !search.field) ? (
          <p className="muted">{t('Noch keine Mitarbeitenden eingetragen.')}</p>
        ) : (
          <div className="table-scroll">
            <table className="table" aria-label={t('Mitarbeitende')}>
              <thead>
                <tr>
                  {sorting.head('name', t('Name'))}
                  {sorting.head('activity', t('Tätigkeit'))}
                  {sorting.head('from', t('Zeitraum'))}
                  {sorting.head('roles', t('Rollen'))}
                  {sorting.head('mfa', t('Zwei-Faktor'))}
                  {sorting.head('pledged', t('Vertraulichkeit'))}
                  {sorting.head('login', t('Letzte Anmeldung'))}
                </tr>
              </thead>
              <tbody>
                {rows.map((e) => (
                  <tr key={e.id}>
                    <td>
                      {canEdit && !e.reduced ? (
                        <button type="button" className="link-button" onClick={() => setEditing(e)}>
                          {e.name}
                        </button>
                      ) : (
                        e.name
                      )}
                      {e.email && <div className="muted small">{e.email}</div>}
                    </td>
                    <td>
                      {e.activity}
                      <div className="muted small">{e.kind_label}</div>
                    </td>
                    <td>{period(e)}</td>
                    <td>
                      {e.roles.length > 0 ? (
                        e.roles.map((r) => r.name).join(', ')
                      ) : (
                        <span className="muted">–</span>
                      )}
                    </td>
                    <td>
                      {e.ended ? (
                        <span className="muted">–</span>
                      ) : e.has_mfa ? (
                        t('eingerichtet')
                      ) : (
                        <span className="status-overdue">{t('fehlt')}</span>
                      )}
                    </td>
                    <td>
                      {e.ended || e.pledged === null ? (
                        <span className="muted">–</span>
                      ) : e.pledged ? (
                        t('bestätigt')
                      ) : (
                        <span className="status-overdue">{t('offen')}</span>
                      )}
                    </td>
                    <td>
                      {e.last_login ? (
                        formatDateTime(e.last_login)
                      ) : (
                        <span className="muted">
                          {e.awaiting_password ? t('nie (eingeladen)') : t('nie')}
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
      {editing !== null && canEdit && (
        <EmploymentForm
          key={editing === 'new' ? 'new' : editing.id}
          orgId={org.id}
          list={list}
          employment={editing === 'new' ? null : editing}
          onDone={async (text) => {
            setEditing(null)
            setMessage({ kind: 'success', text })
            await data.reload()
          }}
          onCancel={() => setEditing(null)}
          onEnd={editing === 'new' || editing.ended ? undefined : () => void end(editing)}
          onRolesChanged={data.reload}
        />
      )}
    </div>
  )
}

function EmploymentForm({
  orgId,
  list,
  employment,
  onDone,
  onCancel,
  onEnd,
  onRolesChanged,
}: {
  orgId: number
  list: StaffList
  employment: Employment | null
  onDone: (text: string) => Promise<void>
  onCancel: () => void
  onEnd?: () => void
  onRolesChanged: () => Promise<unknown>
}) {
  const today = todayIso()
  const form = useForm<EmploymentInput>(
    employment
      ? {
          first_name: employment.first_name,
          last_name: employment.last_name,
          activity: employment.activity,
          kind: employment.kind,
          phone: employment.phone,
          valid_from: employment.valid_from,
          valid_until: employment.valid_until,
          roles: employment.roles
            .filter((r) => r.valid_until === null || r.valid_until >= today)
            .map((r) => r.id),
          website_consent: employment.website_consent,
        }
      : emptyInput(),
  )
  const v = form.values
  const [template, setTemplate] = useState('')
  const [templateBusy, setTemplateBusy] = useState(false)
  const templates = useLoad(() => staffApi.templates(orgId), [orgId])

  const clubRoles = list.roles.filter((r) => r.unit === null)
  const unitRoles = list.roles.filter((r) => r.unit !== null)

  function toggleRole(id: number, on: boolean) {
    form.set('roles', on ? [...v.roles, id] : v.roles.filter((r) => r !== id))
  }

  async function addTemplate() {
    if (!template) return
    setTemplateBusy(true)
    try {
      const role = await staffApi.fromTemplate(orgId, template)
      await onRolesChanged()
      form.set('roles', [...v.roles, role.id])
      setTemplate('')
    } catch (err) {
      form.setMessage({ kind: 'error', text: errorMessage(err) })
    } finally {
      setTemplateBusy(false)
    }
  }

  async function submit(ev: FormEvent) {
    ev.preventDefault()
    const result = await form.submit(() =>
      employment
        ? staffApi.update(orgId, employment.id, { ...v, version: employment.version })
        : staffApi.create(orgId, v),
    )
    if (!result) return
    const invited = !employment && (result as Employment).invited
    await onDone(
      invited ? t('Gespeichert. Die Einladung zum Konto ist unterwegs.') : t('Gespeichert.'),
    )
  }

  const kindHint =
    v.kind === 'external'
      ? t(
          'Beauftragte Dienstleister verarbeiten Daten im Auftrag des Vereins: Dafür braucht es einen Vertrag zur Auftragsverarbeitung (Art. 28 DSGVO).',
        )
      : undefined

  return (
    <form className="card card-wide stack" onSubmit={(ev) => void submit(ev)}>
      <h2>
        {employment
          ? t('Beschäftigung von {name}', { name: employment.name })
          : t('Mitarbeiterin oder Mitarbeiter hinzufügen')}
      </h2>
      {form.message && <Alert kind={form.message.kind}>{form.message.text}</Alert>}
      <div className="form-grid">
        <Field
          label={t('Vorname')}
          value={v.first_name}
          error={form.errors.first_name}
          required
          autoComplete="off"
          onChange={(e) => form.set('first_name', e.target.value)}
        />
        <Field
          label={t('Nachname')}
          value={v.last_name}
          error={form.errors.last_name}
          required
          autoComplete="off"
          onChange={(e) => form.set('last_name', e.target.value)}
        />
        {!employment && (
          <Field
            label={t('E-Mail-Adresse für die Anmeldung')}
            type="email"
            value={v.email ?? ''}
            error={form.errors.email}
            hint={t(
              'Gibt es dazu noch kein Konto, wird eines angelegt und eine Einladung verschickt.',
            )}
            required
            autoComplete="off"
            onChange={(e) => form.set('email', e.target.value)}
          />
        )}
        <Field
          label={t('Tätigkeit')}
          value={v.activity}
          error={form.errors.activity}
          hint={t('zum Beispiel Leitung der Geschäftsstelle, Buchhaltung, Hauswart')}
          required
          onChange={(e) => form.set('activity', e.target.value)}
        />
        <SelectField
          label={t('Art der Beschäftigung')}
          value={v.kind}
          error={form.errors.kind}
          hint={kindHint}
          onChange={(e) => form.set('kind', e.target.value as EmploymentInput['kind'])}
        >
          {list.kinds.map((k) => (
            <option key={k.value} value={k.value}>
              {k.label}
            </option>
          ))}
        </SelectField>
        <Field
          label={t('Telefon (dienstlich)')}
          type="tel"
          value={v.phone}
          error={form.errors.phone}
          onChange={(e) => form.set('phone', e.target.value)}
        />
        <Field
          label={t('Beginn')}
          type="date"
          value={v.valid_from}
          error={form.errors.valid_from}
          required
          onChange={(e) => form.set('valid_from', e.target.value)}
        />
        <Field
          label={t('Ende (falls befristet)')}
          type="date"
          value={v.valid_until ?? ''}
          error={form.errors.valid_until}
          onChange={(e) => form.set('valid_until', e.target.value || null)}
        />
      </div>
      <Checkbox
        label={t('Name und Tätigkeit auf der Webseite nennen (Einwilligung liegt vor)')}
        hint={
          employment?.website_consent_on && v.website_consent
            ? t('Eingetragen am {date}. Erscheint bei der Geschäftsstelle auf der Kontaktseite.', {
                date: formatDate(employment.website_consent_on),
              })
            : t(
                'Erscheint bei der Geschäftsstelle auf der Kontaktseite, nur während der Beschäftigung.',
              )
        }
        checked={v.website_consent}
        onChange={(on) => form.set('website_consent', on)}
      />
      <fieldset className="stack-sm">
        <legend>{t('Tätigkeitsrollen')}</legend>
        <p className="muted small">
          {t(
            'Die Rollen bestimmen, was die Person sehen und bearbeiten darf. Sie gelten so lange wie die Beschäftigung. Rollen der Art „Tätigkeit“ legst du unter Rollen und Rechte an oder hier aus einer Vorlage.',
          )}
        </p>
        {form.errors.roles && <Alert kind="error">{form.errors.roles}</Alert>}
        {clubRoles.length === 0 && (
          <p className="muted small">{t('Es gibt noch keine Tätigkeitsrollen.')}</p>
        )}
        {clubRoles.map((r) => (
          <Checkbox
            key={r.id}
            label={r.name}
            checked={v.roles.includes(r.id)}
            onChange={(on) => toggleRole(r.id, on)}
          />
        ))}
        {templates.data && templates.data.length > 0 && (
          <div className="button-row">
            <SelectField
              label={t('Neue Tätigkeitsrolle aus Vorlage')}
              value={template}
              hint={templates.data.find((x) => x.id === template)?.description}
              onChange={(e) => setTemplate(e.target.value)}
            >
              <option value="">{t('Vorlage wählen')}</option>
              {templates.data.map((x) => (
                <option key={x.id} value={x.id}>
                  {x.name}
                </option>
              ))}
            </SelectField>
            <button
              type="button"
              className="button"
              disabled={!template || templateBusy}
              onClick={() => void addTemplate()}
            >
              {t('Rolle anlegen')}
            </button>
          </div>
        )}
      </fieldset>
      {unitRoles.length > 0 && (
        <fieldset className="stack-sm">
          <legend>{t('Rollen in Untereinheiten')}</legend>
          <p className="muted small">
            {t(
              'Diese Rollen gelten nur in der genannten Untereinheit und allem darunter, nicht im übrigen Verein.',
            )}
          </p>
          {unitRoles.map((r) => (
            <Checkbox
              key={r.id}
              label={r.name}
              checked={v.roles.includes(r.id)}
              onChange={(on) => toggleRole(r.id, on)}
            />
          ))}
        </fieldset>
      )}
      <div className="button-row">
        <button type="submit" className="button button-primary" disabled={form.busy}>
          {t('Speichern')}
        </button>
        <button type="button" className="button" onClick={onCancel}>
          {t('Abbrechen')}
        </button>
        {onEnd && (
          <button type="button" className="button button-danger" onClick={onEnd}>
            {t('Beschäftigung beenden')}
          </button>
        )}
      </div>
    </form>
  )
}
