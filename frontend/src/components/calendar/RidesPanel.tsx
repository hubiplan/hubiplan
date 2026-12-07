// Fahrgemeinschaften zu einem Termin im Mitgliederbereich (Modul „Fahrgemeinschaften“):
// Fahrten anbieten, mitfahren, eine Mitfahrt suchen. Ohne Modul antwortet der Server mit 404,
// dann erscheint nichts.
import { useState, type FormEvent } from 'react'
import type { CalendarBase } from '../../api/events.ts'
import { rideApi } from '../../api/rides.ts'
import type { RideDay, RideOffer } from '../../api/rides.ts'
import { t } from '../../i18n/index.ts'
import { confirmDialog } from '../dialog.ts'
import { errorMessage, useLoad } from '../forms.ts'
import { Alert, Field } from '../ui.tsx'

export function RidesPanel({
  base,
  eventId,
  date,
}: {
  base: CalendarBase
  eventId: number
  /** Tag des Termins (JJJJ-MM-TT) */
  date: string
}) {
  const loaded = useLoad(
    () => rideApi.day(base, eventId, date).catch(() => null),
    [base, eventId, date],
  )
  const [day, setDay] = useState<RideDay | null>(null)
  const [form, setForm] = useState<'offer' | 'search' | null>(null)
  const [problem, setProblem] = useState('')
  const data = day ?? loaded.data
  if (!data) return null
  if (!data.open && data.offers.length === 0 && data.requests.length === 0) return null

  async function run(action: () => Promise<RideDay>) {
    setProblem('')
    try {
      setDay(await action())
      setForm(null)
    } catch (err) {
      setProblem(errorMessage(err))
    }
  }

  async function withdraw(offer: RideOffer) {
    if (
      offer.passengers.length > 0 &&
      !(await confirmDialog({
        title: t('Angebot zurückziehen?'),
        message: t('{names} fahren dann nicht mehr bei dir mit.', {
          names: offer.passengers.join(', '),
        }),
        confirmLabel: t('Zurückziehen'),
        danger: true,
        final: true,
      }))
    )
      return
    await run(() => rideApi.withdraw(base, eventId, date))
  }

  const free = data.open && !data.driving && data.seat === null
  const mine = data.offers.find((o) => o.mine)
  return (
    <section className="card stack-sm">
      <h3>{t('Fahrgemeinschaften')}</h3>
      {data.offers.length === 0 && data.requests.length === 0 && (
        <p className="muted small">{t('Noch bietet niemand eine Fahrt an.')}</p>
      )}
      {data.offers.length > 0 && (
        <ul className="plain-list stack-sm">
          {data.offers.map((o) => (
            <li key={o.id}>
              <strong>{o.driver_name}</strong>
              {' · '}
              {o.free > 0
                ? t('{n} von {seats} Plätzen frei', { n: o.free, seats: o.seats })
                : t('voll')}
              {o.departs_at && ` · ${t('Abfahrt {time}', { time: o.departs_at })}`}
              {o.meeting_point && ` · ${t('Treffpunkt: {place}', { place: o.meeting_point })}`}
              {o.note && <div className="muted small">{o.note}</div>}
              {o.passengers.length > 0 && (
                <div className="small">
                  {t('Es fahren mit: {names}', { names: o.passengers.join(', ') })}
                </div>
              )}
              <div className="button-row">
                {free && o.free > 0 && (
                  <button
                    type="button"
                    className="button button-secondary"
                    onClick={() => void run(() => rideApi.join(base, eventId, o.id))}
                  >
                    {t('Mitfahren')}
                  </button>
                )}
                {o.joined && (
                  <button
                    type="button"
                    className="button button-ghost"
                    onClick={() => void run(() => rideApi.leave(base, eventId, date))}
                  >
                    {t('Nicht mehr mitfahren')}
                  </button>
                )}
                {o.mine && data.open && (
                  <button
                    type="button"
                    className="button button-ghost"
                    onClick={() => setForm('offer')}
                  >
                    {t('Angebot ändern')}
                  </button>
                )}
                {o.mine && (
                  <button
                    type="button"
                    className="button button-ghost"
                    onClick={() => void withdraw(o)}
                  >
                    {t('Angebot zurückziehen')}
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
      {data.requests.length > 0 && (
        <div className="stack-sm">
          <h4>{t('Suchen eine Mitfahrt')}</h4>
          <ul className="plain-list">
            {data.requests.map((q) => (
              <li key={q.id}>
                <strong>{q.name}</strong>
                {q.place && ` · ${t('ab {place}', { place: q.place })}`}
                {q.note && <span className="muted small"> · {q.note}</span>}
              </li>
            ))}
          </ul>
        </div>
      )}
      {!data.open && data.closed_reason && <p className="muted small">{data.closed_reason}</p>}
      {problem && <Alert kind="error">{problem}</Alert>}
      {form === 'offer' && (
        <OfferForm
          initial={mine ?? null}
          onCancel={() => setForm(null)}
          onSubmit={(input) => run(() => rideApi.offer(base, eventId, date, input))}
        />
      )}
      {form === 'search' && (
        <SearchForm
          onCancel={() => setForm(null)}
          onSubmit={(input) => run(() => rideApi.search(base, eventId, date, input))}
        />
      )}
      {form === null && (free || (data.open && data.searching)) && (
        <div className="button-row">
          {free && (
            <button
              type="button"
              className="button button-secondary"
              onClick={() => setForm('offer')}
            >
              {t('Fahrt anbieten')}
            </button>
          )}
          {free && !data.searching && (
            <button type="button" className="button button-ghost" onClick={() => setForm('search')}>
              {t('Mitfahrt suchen')}
            </button>
          )}
          {data.searching && (
            <button
              type="button"
              className="button button-ghost"
              onClick={() => void run(() => rideApi.stopSearch(base, eventId, date))}
            >
              {t('Gesuch zurücknehmen')}
            </button>
          )}
        </div>
      )}
      <p className="muted small">
        {t(
          'Wer eine Fahrt anbietet, mitfährt oder sucht, ist für die anderen Mitglieder, die den Termin sehen, mit Namen sichtbar.',
        )}
      </p>
    </section>
  )
}

function OfferForm({
  initial,
  onCancel,
  onSubmit,
}: {
  initial: RideOffer | null
  onCancel: () => void
  onSubmit: (input: {
    seats: number
    meeting_point: string
    departs_at: string | null
    note: string
  }) => Promise<void>
}) {
  const [seats, setSeats] = useState(String(initial?.seats ?? 3))
  const [place, setPlace] = useState(initial?.meeting_point ?? '')
  const [time, setTime] = useState(initial?.departs_at ?? '')
  const [note, setNote] = useState(initial?.note ?? '')
  const [busy, setBusy] = useState(false)
  async function submit(e: FormEvent) {
    e.preventDefault()
    setBusy(true)
    await onSubmit({ seats: Number(seats), meeting_point: place, departs_at: time || null, note })
    setBusy(false)
  }
  return (
    <form className="stack-sm" onSubmit={(e) => void submit(e)}>
      <div className="grid-2">
        <Field
          label={t('Freie Plätze')}
          type="number"
          min={1}
          max={8}
          required
          value={seats}
          onChange={(e) => setSeats(e.target.value)}
        />
        <Field
          label={t('Abfahrt')}
          type="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
        />
      </div>
      <Field
        label={t('Treffpunkt')}
        maxLength={200}
        placeholder={t('z. B. Parkplatz am Vereinsheim')}
        value={place}
        onChange={(e) => setPlace(e.target.value)}
      />
      <Field
        label={t('Hinweis')}
        maxLength={300}
        value={note}
        onChange={(e) => setNote(e.target.value)}
      />
      <div className="button-row">
        <button type="submit" className="button" disabled={busy}>
          {initial ? t('Angebot ändern') : t('Fahrt anbieten')}
        </button>
        <button type="button" className="button button-ghost" onClick={onCancel}>
          {t('Abbrechen')}
        </button>
      </div>
    </form>
  )
}

function SearchForm({
  onCancel,
  onSubmit,
}: {
  onCancel: () => void
  onSubmit: (input: { place: string; note: string }) => Promise<void>
}) {
  const [place, setPlace] = useState('')
  const [note, setNote] = useState('')
  const [busy, setBusy] = useState(false)
  async function submit(e: FormEvent) {
    e.preventDefault()
    setBusy(true)
    await onSubmit({ place, note })
    setBusy(false)
  }
  return (
    <form className="stack-sm" onSubmit={(e) => void submit(e)}>
      <Field
        label={t('Abfahrtsort')}
        maxLength={200}
        placeholder={t('z. B. Ortsteil oder Straße')}
        value={place}
        onChange={(e) => setPlace(e.target.value)}
      />
      <Field
        label={t('Hinweis')}
        maxLength={300}
        value={note}
        onChange={(e) => setNote(e.target.value)}
      />
      <div className="button-row">
        <button type="submit" className="button" disabled={busy}>
          {t('Gesuch eintragen')}
        </button>
        <button type="button" className="button button-ghost" onClick={onCancel}>
          {t('Abbrechen')}
        </button>
      </div>
    </form>
  )
}
