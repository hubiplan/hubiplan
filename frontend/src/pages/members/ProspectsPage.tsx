// Mitglieder › Mitgliedsanträge › Interessenten: wer zum Schnuppern oder Probetraining kommt,
// mit Einwilligung, Probeterminen, Erinnerung und Einladung zum Online-Antrag
// (Lückenliste 09.12.2026, Punkt 4; docs/interessenten.md).
import { useState } from 'react'
import type { FormEvent } from 'react'
import { prospectApi } from '../../api/admission.ts'
import type { Prospect, ProspectList, ProspectStatus } from '../../api/admission.ts'
import { PERM } from '../../api/orgs.ts'
import { confirmDialog } from '../../components/dialog.ts'
import { EmptyList } from '../../components/EmptyList.tsx'
import { Modal } from '../../components/Modal.tsx'
import { useRowSearch } from '../../components/RowSearch.tsx'
import { useRowSort } from '../../components/RowSort.tsx'
import { errorMessage, formatDate, useLoad } from '../../components/forms.ts'
import { Alert, Checkbox, Field, LoadError, Loading, SelectField } from '../../components/ui.tsx'
import { t } from '../../i18n/index.ts'
import { useActiveOrg } from '../../org/OrgContext.tsx'

function statusOptions(): { value: ProspectStatus; label: string }[] {
  return [
    { value: 'new', label: t('neu') },
    { value: 'trial', label: t('Probetraining') },
    { value: 'invited', label: t('zum Antrag eingeladen') },
    { value: 'joined', label: t('Mitglied geworden') },
    { value: 'closed', label: t('kein Interesse mehr') },
  ]
}

export function ProspectsPage() {
  const org = useActiveOrg()
  const [all, setAll] = useState(false)
  const [adding, setAdding] = useState(false)
  const [open, setOpen] = useState<number | null>(null)
  const { data, error, reload } = useLoad(() => prospectApi.list(org.id, all), [org.id, all])
  const canEdit = org.permissions.includes(PERM.membersEdit)
  const rows = data?.results ?? []
  const search = useRowSearch(rows, (r) => `${r.name} ${r.interest}`, t('Interessenten'))
  const sort = useRowSort(search.shown, {
    name: (r) => r.name,
    interest: (r) => r.interest,
    next: (r) => r.next_trial ?? '',
    status: (r) => r.status_label,
  })
  const current = rows.find((r) => r.id === open)
  return (
    <div className="stack">
      <p className="muted">
        {t(
          'Wer zum Schnuppern oder Probetraining kommt, steht hier mit Kontakt und Probeterminen. Am Vortag eines Termins erinnert eine Mail. Wer bleiben möchte, bekommt den Link zum Online-Antrag. Ohne Kontakt löscht HUBIplan die Angaben nach {n} Monaten.',
          { n: data?.purge_months ?? 6 },
        )}
      </p>
      <div className="button-row">
        {canEdit && rows.length > 0 && (
          <button type="button" className="button" onClick={() => setAdding(true)}>
            {t('Interessent eintragen')}
          </button>
        )}
        <Checkbox label={t('Auch abgeschlossene zeigen')} checked={all} onChange={setAll} />
      </div>
      {error ? (
        <LoadError message={error} onRetry={reload} />
      ) : !data ? (
        <Loading />
      ) : rows.length === 0 ? (
        <EmptyList
          title={t('Noch keine Interessenten.')}
          canAdd={canEdit}
          action={{ label: t('Interessent eintragen'), onClick: () => setAdding(true) }}
        />
      ) : (
        <>
          {search.field}
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  {sort.head('name', t('Name'))}
                  {sort.head('interest', t('Interesse'))}
                  {sort.head('next', t('Nächster Probetermin'))}
                  {sort.head('status', t('Stand'))}
                </tr>
              </thead>
              <tbody>
                {sort.rows.map((r) => (
                  <tr key={r.id}>
                    <td>
                      <button type="button" className="link-button" onClick={() => setOpen(r.id)}>
                        {r.name}
                      </button>
                    </td>
                    <td>{r.interest}</td>
                    <td>{r.next_trial ? formatDate(r.next_trial) : ''}</td>
                    <td>{r.status_label}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
      {adding && data && (
        <Modal title={t('Interessent eintragen')} onClose={() => setAdding(false)}>
          <NewProspect
            orgId={org.id}
            list={data}
            onDone={() => {
              setAdding(false)
              reload()
            }}
          />
        </Modal>
      )}
      {current && data && (
        <Modal title={current.name} onClose={() => setOpen(null)} guard={false}>
          <ProspectDetail
            orgId={org.id}
            prospect={current}
            joinUrl={data.join_url}
            canEdit={canEdit}
            onChanged={reload}
            onDeleted={() => {
              setOpen(null)
              reload()
            }}
          />
        </Modal>
      )}
    </div>
  )
}

function NewProspect({
  orgId,
  list,
  onDone,
}: {
  orgId: number
  list: ProspectList
  onDone: () => void
}) {
  const [values, setValues] = useState({
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
    birth_year: '',
    interest: '',
    note: '',
  })
  const [remind, setRemind] = useState(true)
  const [consent, setConsent] = useState(false)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const set = (key: keyof typeof values) => (e: { target: { value: string } }) =>
    setValues((v) => ({ ...v, [key]: e.target.value }))
  const send = async (e: FormEvent) => {
    e.preventDefault()
    setBusy(true)
    setError('')
    try {
      await prospectApi.create(orgId, { ...values, remind, consent })
      onDone()
    } catch (err) {
      setError(errorMessage(err))
    } finally {
      setBusy(false)
    }
  }
  return (
    <form className="stack" onSubmit={(e) => void send(e)}>
      <div className="form-grid">
        <Field label={t('Vorname')} value={values.first_name} onChange={set('first_name')} />
        <Field label={t('Nachname')} value={values.last_name} onChange={set('last_name')} />
        <Field label={t('E-Mail')} type="email" value={values.email} onChange={set('email')} />
        <Field label={t('Telefon')} type="tel" value={values.phone} onChange={set('phone')} />
        <Field
          label={t('Geburtsjahr')}
          inputMode="numeric"
          value={values.birth_year}
          onChange={set('birth_year')}
        />
        <Field
          label={t('Interesse')}
          hint={t('z. B. Gruppe, Disziplin oder Instrument')}
          value={values.interest}
          onChange={set('interest')}
        />
      </div>
      <Field label={t('Bemerkung')} value={values.note} onChange={set('note')} />
      <Checkbox
        label={t('Am Vortag eines Probetermins per E-Mail erinnern')}
        checked={remind}
        onChange={setRemind}
      />
      <Checkbox
        label={t('Die Person ist einverstanden:')}
        checked={consent}
        onChange={setConsent}
      />
      <p className="muted small">{list.consent_text}</p>
      {error && <Alert kind="error">{error}</Alert>}
      <div className="button-row">
        <button type="submit" className="button" disabled={busy || !consent}>
          {t('Eintragen')}
        </button>
        <button type="button" className="button button-secondary" onClick={onDone}>
          {t('Abbrechen')}
        </button>
      </div>
    </form>
  )
}

function ProspectDetail({
  orgId,
  prospect: p,
  joinUrl,
  canEdit,
  onChanged,
  onDeleted,
}: {
  orgId: number
  prospect: Prospect
  joinUrl: string
  canEdit: boolean
  onChanged: () => void
  onDeleted: () => void
}) {
  const [day, setDay] = useState('')
  const [time, setTime] = useState('')
  const [note, setNote] = useState('')
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [busy, setBusy] = useState(false)
  const run = async (action: () => Promise<unknown>, done = '') => {
    setBusy(true)
    setError('')
    setNotice('')
    try {
      await action()
      setNotice(done)
      onChanged()
    } catch (err) {
      setError(errorMessage(err))
    } finally {
      setBusy(false)
    }
  }
  const addTrial = (e: FormEvent) => {
    e.preventDefault()
    void run(async () => {
      await prospectApi.addTrial(orgId, p.id, { date: day, time, note })
      setDay('')
      setTime('')
      setNote('')
    })
  }
  const remove = async () => {
    const ok = await confirmDialog({
      title: t('Interessent löschen?'),
      message: t('Die Angaben und Probetermine sind danach weg.'),
      confirmLabel: t('Löschen'),
      final: true,
    })
    if (ok) void run(() => prospectApi.remove(orgId, p.id)).then(onDeleted)
  }
  return (
    <div className="stack">
      <dl className="facts">
        <dt>{t('Kontakt')}</dt>
        <dd>{[p.email, p.phone].filter(Boolean).join(' · ')}</dd>
        {p.birth_year && (
          <>
            <dt>{t('Geburtsjahr')}</dt>
            <dd>{p.birth_year}</dd>
          </>
        )}
        {p.interest && (
          <>
            <dt>{t('Interesse')}</dt>
            <dd>{p.interest}</dd>
          </>
        )}
        {p.note && (
          <>
            <dt>{t('Bemerkung')}</dt>
            <dd>{p.note}</dd>
          </>
        )}
        <dt>{t('Einwilligung')}</dt>
        <dd>{p.consent.at ? formatDate(p.consent.at) : ''}</dd>
        <dt>{t('Wird gelöscht am')}</dt>
        <dd>{formatDate(p.purge_after)}</dd>
      </dl>
      {canEdit && (
        <SelectField
          label={t('Stand')}
          value={p.status}
          disabled={busy}
          onChange={(e) =>
            void run(() =>
              prospectApi.update(orgId, p.id, { status: e.target.value, version: p.version }),
            )
          }
        >
          {statusOptions().map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </SelectField>
      )}
      <h3>{t('Probetermine')}</h3>
      {p.trials.length === 0 ? (
        <p className="muted">{t('Noch kein Probetermin.')}</p>
      ) : (
        <ul className="plain-list">
          {p.trials.map((trial, i) => (
            <li key={`${trial.date}-${trial.time}-${i}`} className="button-row">
              <span>
                {[formatDate(trial.date), trial.time, trial.note].filter(Boolean).join(' · ')}
              </span>
              {canEdit ? (
                <>
                  <Checkbox
                    label={t('war da')}
                    checked={trial.done}
                    disabled={busy}
                    onChange={(v) => void run(() => prospectApi.setTrial(orgId, p.id, i, v))}
                  />
                  <button
                    type="button"
                    className="button button-ghost"
                    disabled={busy}
                    onClick={() => void run(() => prospectApi.removeTrial(orgId, p.id, i))}
                  >
                    {t('Entfernen')}
                  </button>
                </>
              ) : (
                trial.done && <span className="muted">{t('war da')}</span>
              )}
            </li>
          ))}
        </ul>
      )}
      {canEdit && (
        <form className="stack" onSubmit={addTrial}>
          <div className="form-grid">
            <Field
              label={t('Datum')}
              type="date"
              required
              value={day}
              onChange={(e) => setDay(e.target.value)}
            />
            <Field
              label={t('Uhrzeit')}
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
            />
            <Field label={t('Hinweis')} value={note} onChange={(e) => setNote(e.target.value)} />
          </div>
          <div className="button-row">
            <button type="submit" className="button button-secondary" disabled={busy || !day}>
              {t('Probetermin eintragen')}
            </button>
          </div>
        </form>
      )}
      {error && <Alert kind="error">{error}</Alert>}
      {notice && <Alert kind="success">{notice}</Alert>}
      {canEdit && (
        <div className="button-row">
          {p.email && joinUrl && (
            <button
              type="button"
              className="button"
              disabled={busy}
              onClick={() =>
                void run(
                  () => prospectApi.invite(orgId, p.id),
                  t('Die Einladung zum Online-Antrag ist verschickt.'),
                )
              }
            >
              {t('Zum Online-Antrag einladen')}
            </button>
          )}
          <button type="button" className="button button-ghost" disabled={busy} onClick={remove}>
            {t('Löschen')}
          </button>
        </div>
      )}
      {canEdit && !joinUrl && (
        <p className="muted small">
          {t(
            'Der Online-Antrag ist aus. Wer Mitglied werden möchte, nimmst du unter „Mitglied aufnehmen“ auf.',
          )}
        </p>
      )}
    </div>
  )
}
