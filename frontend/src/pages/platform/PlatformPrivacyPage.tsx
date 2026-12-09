// Plattform › Datenschutz (Datenschutzkonzept Stufe 5): Der Betreiber verarbeitet die Daten der
// Vereine in ihrem Auftrag. Hier stehen seine Angaben für das Verzeichnis nach Art. 30 Abs. 2
// DSGVO und das Muster des Vertrags zur Auftragsverarbeitung. Ein Muster, keine Rechtsberatung.
import { useState } from 'react'
import { operatorPrivacyApi } from '../../api/dsgvo.ts'
import type { OperatorPrivacy } from '../../api/dsgvo.ts'
import { errorMessage, useLoad } from '../../components/forms.ts'
import { Alert, Field, LoadError, Loading } from '../../components/ui.tsx'
import { t } from '../../i18n/index.ts'
import { TextArea } from '../settings/TextArea.tsx'
import '../dsgvo/dsgvo.css'

export function PlatformPrivacyPage() {
  const { data, error, reload } = useLoad(() => operatorPrivacyApi.load(), [])
  if (error) return <LoadError message={error} onRetry={reload} />
  if (!data) return <Loading />
  return (
    <div className="stack">
      <OperatorForm data={data} />
      <section className="card card-wide stack">
        <h2>{t('Technische und organisatorische Maßnahmen')}</h2>
        <dl className="dsgvo-fields">
          {data.measures.map((m) => (
            <div key={m.label}>
              <dt>{m.label}</dt>
              <dd>
                {m.value}
                {m.state === 'hint' && (
                  <>
                    {' '}
                    <span className="badge badge-open">{t('bitte prüfen')}</span>
                  </>
                )}
              </dd>
            </div>
          ))}
        </dl>
      </section>
      <section className="card card-wide stack">
        <h2>{t('Verantwortliche')}</h2>
        <p className="muted small">
          {t(
            'Für jeden Verein und Dachverband die Kategorien von Verarbeitungen aus seinen eingeschalteten Modulen.',
          )}
        </p>
        {data.clubs.length === 0 ? (
          <p>{t('Noch keine Vereine angelegt.')}</p>
        ) : (
          <ul className="item-list dsgvo-list">
            {data.clubs.map((c) => (
              <li key={c.id} className="item-row">
                <div className="item-row-info">
                  <strong>{c.name}</strong>
                  <div className="muted small">
                    {t('{n} Verarbeitungstätigkeiten', { n: c.activities.length })}
                    {c.third_countries.length > 0 &&
                      ' · ' +
                        t('Drittland möglich: {names}', { names: c.third_countries.join('; ') })}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}

function OperatorForm({ data }: { data: OperatorPrivacy }) {
  const [d, setD] = useState(data.settings)
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState<{ kind: 'error' | 'success'; text: string } | null>(null)
  const op = data.operator
  return (
    <form
      className="card card-wide stack"
      onSubmit={async (e) => {
        e.preventDefault()
        setBusy(true)
        setMessage(null)
        try {
          const saved = await operatorPrivacyApi.save(d)
          setD({ ...d, ...saved })
          setMessage({ kind: 'success', text: t('Gespeichert.') })
        } catch (err) {
          setMessage({ kind: 'error', text: errorMessage(err) })
        } finally {
          setBusy(false)
        }
      }}
    >
      <div className="card-head">
        <h2>{t('Betreiber als Auftragsverarbeiter')}</h2>
        <div className="button-row">
          <a
            className="button"
            href={operatorPrivacyApi.registerPdfUrl}
            target="_blank"
            rel="noreferrer"
          >
            {t('Verzeichnis als PDF')}
          </a>
          <a
            className="button"
            href={operatorPrivacyApi.avvPdfUrl}
            target="_blank"
            rel="noreferrer"
          >
            {t('Vertragsmuster als PDF')}
          </a>
        </div>
      </div>
      <p className="muted small">
        {t(
          'Der Betreiber verarbeitet die Daten der Vereine in ihrem Auftrag (Art. 28 DSGVO). Name und Anschrift kommen aus dem Impressum der Plattform; das Vertragsmuster bekommt jeder Verein unter DSGVO › Auftragsverarbeiter mit seinen Angaben.',
        )}
      </p>
      {op.missing ? (
        <Alert kind="info">
          {t('Bitte unter Impressum Name bzw. Firma und Anschrift des Betreibers eintragen.')}
        </Alert>
      ) : (
        <p className="small">
          <strong>{op.name}</strong>
          {op.address && (
            <>
              <br />
              {op.address}
            </>
          )}
        </p>
      )}
      <div className="grid-2">
        <Field
          label={t('Datenschutzbeauftragte/r')}
          maxLength={200}
          value={d.dpo_name}
          onChange={(e) => setD({ ...d, dpo_name: e.target.value })}
        />
        <Field
          label={t('Kontakt')}
          maxLength={300}
          value={d.dpo_contact}
          onChange={(e) => setD({ ...d, dpo_contact: e.target.value })}
        />
      </div>
      <TextArea
        label={t('Unterauftragsverarbeiter')}
        hint={t(
          'Je Zeile ein Dienstleister mit Sitz und Aufgabe, etwa Rechenzentrum, Mailversand oder Sicherungsziel.',
        )}
        rows={4}
        value={d.subprocessors}
        onChange={(v) => setD({ ...d, subprocessors: v })}
      />
      <TextArea
        label={t('Weitere Maßnahmen des Betreibers')}
        hint={t(
          'Was HUBIplan nicht messen kann, etwa Zutritt zum Rechenzentrum oder Zugriff der Administratoren.',
        )}
        rows={4}
        value={d.toms}
        onChange={(v) => setD({ ...d, toms: v })}
      />
      {message && <Alert kind={message.kind}>{message.text}</Alert>}
      <div className="button-row">
        <button type="submit" className="button button-primary" disabled={busy}>
          {t('Speichern')}
        </button>
      </div>
    </form>
  )
}
