// Kosten aufteilen: ein Gesamtbetrag (z. B. Bus der Mannschaftsfahrt) wird gleich oder nach
// Anteilen auf ausgewählte Mitglieder verteilt; je Person entsteht eine Rechnung. Optional trägt
// der Verein einen Teil. Erst Vorschau, dann anlegen (und auf Wunsch gleich per Mail senden).
import { useState, type FormEvent } from 'react'
import { billingApi } from '../../api/billing.ts'
import type { CostSplitInput, CostSplitPreview } from '../../api/billing.ts'
import { ApiError, newRequestKey } from '../../api/client.ts'
import { euro, parseAmount } from '../../api/finance.ts'
import type { MemberRow } from '../../api/members.ts'
import { confirmDialog } from '../../components/dialog.ts'
import { MemberPicker } from '../../components/MemberPicker.tsx'
import { errorMessage, formatDate, useLoad } from '../../components/forms.ts'
import { Alert, Checkbox, Field, LoadError, Loading, SelectField } from '../../components/ui.tsx'
import { t } from '../../i18n/index.ts'
import { useActiveOrg } from '../../org/OrgContext.tsx'

interface Person {
  id: number
  name: string
  share: string
}

export function CostSplitForm({
  onCancel,
  onDone,
}: {
  onCancel: () => void
  onDone: (count: number) => void
}) {
  const org = useActiveOrg()
  const options = useLoad(() => billingApi.splitOptions(org.id), [org.id])
  const [subject, setSubject] = useState('')
  const [text, setText] = useState('')
  const [total, setTotal] = useState('')
  const [clubShare, setClubShare] = useState('')
  const [category, setCategory] = useState('')
  const [project, setProject] = useState('')
  const [due, setDue] = useState('')
  const [people, setPeople] = useState<Person[]>([])
  const [send, setSend] = useState(false)
  const [preview, setPreview] = useState<CostSplitPreview | null>(null)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [problem, setProblem] = useState('')
  const [busy, setBusy] = useState(false)
  // Ein Schlüssel je Eingabestand: ein zweiter Klick legt nichts doppelt an
  const [requestKey, setRequestKey] = useState(newRequestKey)

  if (options.error) return <LoadError message={options.error} onRetry={options.reload} />
  if (!options.data) return <Loading small />
  const choices = options.data

  function input(): CostSplitInput {
    return {
      subject: subject.trim(),
      text: text.trim(),
      total: parseAmount(total),
      club_share: parseAmount(clubShare),
      category: category ? Number(category) : '',
      project: project ? Number(project) : '',
      due_date: due,
      people: people.map((p) => ({ membership: p.id, share: Number(p.share) || 1 })),
      send,
    }
  }

  function changed() {
    setRequestKey(newRequestKey())
    setPreview(null)
    setProblem('')
  }

  function add(m: MemberRow | null) {
    if (!m || people.some((p) => p.id === m.id)) return
    setPeople((rows) => [
      ...rows,
      { id: m.id, name: `${m.last_name}, ${m.first_name}`, share: '1' },
    ])
    changed()
  }

  function failed(err: unknown) {
    if (err instanceof ApiError && Object.keys(err.fieldErrors).length > 0) {
      setErrors(err.fieldErrors)
      setProblem(err.message)
    } else {
      setProblem(errorMessage(err))
    }
  }

  async function check(event: FormEvent) {
    event.preventDefault()
    setBusy(true)
    setErrors({})
    setProblem('')
    try {
      setPreview(await billingApi.splitPreview(org.id, input()))
    } catch (err) {
      failed(err)
    } finally {
      setBusy(false)
    }
  }

  async function create() {
    if (!preview) return
    const yes = await confirmDialog({
      title: t('{n} Rechnungen anlegen?', { n: preview.people.length }),
      message: send
        ? t('Die Rechnungen werden festgeschrieben und per E-Mail verschickt.')
        : t('Die Rechnungen werden festgeschrieben. Verschicken können Sie sie danach einzeln.'),
      confirmLabel: t('Rechnungen anlegen'),
      final: true,
    })
    if (!yes) return
    setBusy(true)
    setProblem('')
    try {
      const done = await billingApi.split(org.id, input(), requestKey)
      onDone(done.invoices.length)
    } catch (err) {
      failed(err)
    } finally {
      setBusy(false)
    }
  }

  return (
    <form className="card stack-sm" onSubmit={(e) => void check(e)} noValidate>
      <h2>{t('Kosten aufteilen')}</h2>
      <p className="muted">
        {t(
          'Ein Gesamtbetrag wird gleich oder nach Anteilen auf die gewählten Mitglieder verteilt. Jede Person bekommt eine eigene Rechnung.',
        )}
      </p>
      <Field
        label={t('Betreff')}
        value={subject}
        maxLength={200}
        required
        error={errors.subject}
        onChange={(e) => {
          setSubject(e.target.value)
          changed()
        }}
      />
      <Field
        label={t('Text auf der Rechnung (optional)')}
        value={text}
        maxLength={200}
        error={errors.text}
        hint={t('Ohne Angabe steht der Betreff auf der Rechnung.')}
        onChange={(e) => {
          setText(e.target.value)
          changed()
        }}
      />
      <div className="form-grid">
        <Field
          label={t('Gesamtbetrag in €')}
          inputMode="decimal"
          value={total}
          required
          error={errors.total}
          onChange={(e) => {
            setTotal(e.target.value)
            changed()
          }}
        />
        <Field
          label={t('Davon trägt der Verein in € (optional)')}
          inputMode="decimal"
          value={clubShare}
          error={errors.club_share}
          onChange={(e) => {
            setClubShare(e.target.value)
            changed()
          }}
        />
        <Field
          label={t('Fällig am (optional)')}
          type="date"
          value={due}
          error={errors.due_date}
          hint={t('Ohne Angabe nach {n} Tagen.', { n: choices.due_days })}
          onChange={(e) => {
            setDue(e.target.value)
            changed()
          }}
        />
        <SelectField
          label={t('Kategorie (optional)')}
          value={category}
          error={errors.category}
          onChange={(e) => {
            setCategory(e.target.value)
            changed()
          }}
        >
          <option value="">{t('– keine –')}</option>
          {choices.categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </SelectField>
        {choices.projects.length > 0 && (
          <SelectField
            label={t('Veranstaltung (optional)')}
            value={project}
            error={errors.project}
            onChange={(e) => {
              setProject(e.target.value)
              changed()
            }}
          >
            <option value="">{t('– keine –')}</option>
            {choices.projects.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </SelectField>
        )}
      </div>

      <h3>{t('Mitglieder')}</h3>
      {people.length < choices.max_people && (
        <MemberPicker<MemberRow>
          orgId={org.id}
          value={null}
          label={t('Mitglied hinzufügen')}
          onChange={add}
        />
      )}
      {errors.people && <Alert kind="error">{errors.people}</Alert>}
      {people.length === 0 ? (
        <p className="muted">{t('Noch niemand ausgewählt.')}</p>
      ) : (
        <ul className="plain-list stack-xs">
          {people.map((p) => (
            <li key={p.id} className="button-row">
              <span>{p.name}</span>
              <Field
                label={t('Anteile')}
                type="number"
                min={1}
                max={99}
                value={p.share}
                onChange={(e) => {
                  const share = e.target.value
                  setPeople((rows) => rows.map((r) => (r.id === p.id ? { ...r, share } : r)))
                  changed()
                }}
              />
              <button
                type="button"
                className="button button-ghost"
                onClick={() => {
                  setPeople((rows) => rows.filter((r) => r.id !== p.id))
                  changed()
                }}
              >
                {t('Entfernen')}
              </button>
            </li>
          ))}
        </ul>
      )}
      <p className="muted small">
        {t('Mit 1 Anteil je Person zahlen alle gleich viel; 2 Anteile zahlen das Doppelte.')}
      </p>

      {preview && (
        <section className="subcard stack-xs" aria-live="polite">
          <h3>{t('Vorschau')}</h3>
          <p>
            {t('{split} werden auf {n} Personen verteilt, fällig am {datum}.', {
              split: euro(preview.split),
              n: preview.people.length,
              datum: formatDate(preview.due_date),
            })}
          </p>
          <ul className="plain-list">
            {preview.people.map((p) => (
              <li key={p.membership}>
                {p.name}: <strong>{euro(p.amount)}</strong>
                {p.share > 1 && (
                  <span className="muted small"> · {t('{n} Anteile', { n: p.share })}</span>
                )}
              </li>
            ))}
          </ul>
          <Checkbox
            label={t('Rechnungen gleich per E-Mail verschicken')}
            checked={send}
            onChange={(on) => {
              setSend(on)
              setRequestKey(newRequestKey())
            }}
            hint={t('Wer keine E-Mail-Adresse hat, bekommt die Rechnung wie gewohnt auf Papier.')}
          />
        </section>
      )}

      {problem && <Alert kind="error">{problem}</Alert>}
      <div className="button-row">
        {preview ? (
          <button
            type="button"
            className="button button-primary"
            disabled={busy}
            onClick={() => void create()}
          >
            {t('{n} Rechnungen anlegen', { n: preview.people.length })}
          </button>
        ) : (
          <button type="submit" className="button button-primary" disabled={busy}>
            {t('Vorschau zeigen')}
          </button>
        )}
        <button type="button" className="button button-ghost" onClick={onCancel}>
          {t('Abbrechen')}
        </button>
      </div>
    </form>
  )
}
