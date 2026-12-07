// Mitglieder › Entwicklung › Stichtag: Bestandsmeldung an den Landessportbund als Datei der
// DOSB-Schnittstelle „SV-LSB“ (backend/members/verbandsmeldung.py).
import { useState } from 'react'
import { lsbApi } from '../../api/statistics.ts'
import type { CensusQuery, LsbSettings, LsbSettingsInput } from '../../api/statistics.ts'
import { PERM } from '../../api/orgs.ts'
import { errorMessage, useLoad, useQueryLoad } from '../../components/forms.ts'
import { useRowSearch } from '../../components/RowSearch.tsx'
import { useRowSort } from '../../components/RowSort.tsx'
import { Alert, Field, LoadError } from '../../components/ui.tsx'
import { locale, t } from '../../i18n/index.ts'
import { useActiveOrg } from '../../org/OrgContext.tsx'

const count = (n: number) => n.toLocaleString(locale())

export function LsbReportCard() {
  const org = useActiveOrg()
  const canEdit = org.permissions.includes(PERM.membersEdit)
  const [day, setDay] = useState(() => `${new Date().getFullYear()}-01-01`)
  const settings = useLoad(() => lsbApi.settings(org.id), [org.id])
  const [saved, setSaved] = useState(0)
  const query: CensusQuery = { stichtag: day || undefined }
  const report = useQueryLoad(() => lsbApi.report(org.id, query), [org.id, day, saved])
  const [error, setError] = useState<string | null>(null)

  async function save(data: LsbSettingsInput) {
    setError(null)
    try {
      settings.setData(await lsbApi.saveSettings(org.id, data))
      setSaved((n) => n + 1)
    } catch (err) {
      setError(errorMessage(err))
    }
  }

  const s = settings.data
  const r = report.data
  return (
    <div className="card card-wide stack" data-testid="lsb-report">
      <h3>{t('Bestandsmeldung an den Landessportbund')}</h3>
      <p className="muted small">
        {t(
          'Viele Landessportbünde nehmen die jährliche Bestandserhebung als Datei der DOSB-Schnittstelle an: Mitglieder je Geburtsjahrgang und Geschlecht, insgesamt und je Fachverband. Lade die Datei im Portal deines Landessportbunds hoch.',
        )}
      </p>
      {settings.error && (
        <LoadError message={settings.error} onRetry={() => void settings.reload()} />
      )}
      {s && (
        <>
          <div className="grid-3">
            <Field
              label={t('Vereinsnummer beim Landessportbund')}
              defaultValue={s.lsb_number}
              disabled={!canEdit}
              maxLength={20}
              onBlur={(e) => {
                if (e.target.value.trim() !== s.lsb_number)
                  void save({ lsb_number: e.target.value })
              }}
            />
            <Field
              label={t('Ansprechpartner')}
              defaultValue={s.lsb_contact}
              disabled={!canEdit}
              maxLength={100}
              onBlur={(e) => {
                if (e.target.value.trim() !== s.lsb_contact)
                  void save({ lsb_contact: e.target.value })
              }}
            />
            <Field
              label={t('Fachverband des Vereins (Code)')}
              hint={t('Gilt für Mitglieder, die in keiner Abteilung sind')}
              defaultValue={s.sport_code}
              disabled={!canEdit}
              inputMode="numeric"
              maxLength={4}
              onBlur={(e) => {
                if (e.target.value.trim() !== s.sport_code)
                  void save({ sport_code: e.target.value.trim() })
              }}
            />
          </div>
          {s.departments.length > 0 && (
            <DepartmentCodes
              departments={s.departments}
              canEdit={canEdit}
              onChange={(id, code) => void save({ departments: [{ id, sport_code: code }] })}
            />
          )}
          <p className="muted small">
            {t(
              'Den Code des Fachverbands nennt dein Landessportbund (Liste der Fachverbände nach DOSB), etwa im Portal der Bestandserhebung.',
            )}
          </p>
        </>
      )}
      {error && <Alert kind="error">{error}</Alert>}
      <div className="filters">
        <label>
          {t('Stichtag der Meldung')}{' '}
          <input type="date" value={day} onChange={(e) => setDay(e.target.value)} required />
        </label>
        {r && (
          <a className="button push-right" href={lsbApi.fileUrl(org.id, query)}>
            {t('Datei für den Landessportbund')}
          </a>
        )}
      </div>
      {report.error && <LoadError message={report.error} onRetry={() => void report.reload()} />}
      {r && (
        <>
          {r.warnings.map((w) => (
            <Alert key={w} kind="info">
              {w}
            </Alert>
          ))}
          <p>
            {t('{n} von {m} Mitgliedern gemeldet: {a} männlich, {b} weiblich, {c} divers.', {
              n: count(r.counted),
              m: count(r.persons),
              a: count(r.sums[0]),
              b: count(r.sums[1]),
              c: count(r.sums[2]),
            })}
          </p>
          {r.federations.length > 0 && (
            <ul className="plain-list">
              {r.federations.map((f) => (
                <li key={f.code}>
                  {t('Fachverband {code}: {n} Mitglieder', { code: f.code, n: count(f.count) })}
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </div>
  )
}

function DepartmentCodes({
  departments,
  canEdit,
  onChange,
}: {
  departments: LsbSettings['departments']
  canEdit: boolean
  onChange: (id: number, code: string) => void
}) {
  const search = useRowSearch(departments, (d) => `${d.name} ${d.sport_code}`, t('Abteilungen'))
  const sorting = useRowSort(search.shown, {
    name: (d) => d.name,
    code: (d) => d.sport_code,
  })
  return (
    <>
      {search.field}
      <table className="table">
        <thead>
          <tr>
            {sorting.head('name', t('Abteilung'))}
            {sorting.head('code', t('Fachverband (Code)'))}
          </tr>
        </thead>
        <tbody>
          {sorting.rows.map((d) => (
            <tr key={d.id} className={d.active ? undefined : 'muted'}>
              <td>{d.name}</td>
              <td>
                {canEdit ? (
                  <input
                    className="input-narrow"
                    inputMode="numeric"
                    maxLength={4}
                    aria-label={t('Fachverband für {n}', { n: d.name })}
                    defaultValue={d.sport_code}
                    onBlur={(e) => {
                      const code = e.target.value.trim()
                      if (code !== d.sport_code) onChange(d.id, code)
                    }}
                  />
                ) : (
                  d.sport_code || '–'
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  )
}
