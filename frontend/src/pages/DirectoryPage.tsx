import { useEffect, useState, type FormEvent } from 'react'
import { directoryApi, type DirectoryClub } from '../api/directory.ts'
import { Logo } from '../components/Logo.tsx'
import { Field, Loading } from '../components/ui.tsx'
import { PublicUnavailable } from '../components/PublicUnavailable.tsx'
import { t } from '../i18n/index.ts'

/** Vereinssuche dieser Instanz (ohne Anmeldung): nur Einheiten, die sich eingetragen haben. */
export function DirectoryPage() {
  const [query, setQuery] = useState('')
  const [place, setPlace] = useState('')
  const [search, setSearch] = useState({ q: '', place: '' })
  const [clubs, setClubs] = useState<DirectoryClub[] | null>(null)
  const [unavailable, setUnavailable] = useState(false)
  // Die Plattform kann die Vereinssuche abschalten (Plattform › Einstellungen)
  const [off, setOff] = useState(false)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let alive = true
    directoryApi
      .list(search.q, search.place)
      .then((d) => {
        if (!alive) return
        setOff(d.enabled === false)
        setClubs(d.clubs)
      })
      .catch(() => alive && setUnavailable(true))
    return () => {
      alive = false
    }
  }, [search, attempt])

  function submit(e: FormEvent) {
    e.preventDefault()
    setClubs(null)
    setSearch({ q: query, place })
  }

  const filtered = search.q || search.place
  return (
    <main className="login-page">
      <div className="card public-photo">
        <div className="login-logo">
          <Logo name={undefined} logoUrl={null} />
        </div>
        <h1>{t('Vereinssuche')}</h1>
        <form onSubmit={submit} role="search">
          <Field
            label={t('Suchwort')}
            value={query}
            maxLength={100}
            hint={t('z. B. Name, Sportart oder Angebot')}
            onChange={(e) => setQuery(e.target.value)}
          />
          <Field
            label={t('PLZ oder Ort')}
            value={place}
            maxLength={60}
            onChange={(e) => setPlace(e.target.value)}
          />
          <button type="submit" className="btn btn-primary">
            {t('Suchen')}
          </button>
        </form>
        {unavailable && (
          <PublicUnavailable
            onRetry={() => {
              setUnavailable(false)
              setAttempt((n) => n + 1)
            }}
          />
        )}
        {!clubs && !unavailable && <Loading />}
        {clubs && clubs.length === 0 && (
          <p className="muted">
            {off
              ? t('Diese HUBIplan-Instanz bietet keine Vereinssuche an.')
              : filtered
                ? t('Nichts gefunden.')
                : t('Hier hat sich noch kein Verein eingetragen.')}
          </p>
        )}
        {clubs && clubs.length > 0 && (
          <ul className="plain-list" aria-label={t('Vereine')}>
            {clubs.map((c) => (
              <li key={c.id}>
                <h2>{c.name}</h2>
                {(c.postal_code || c.city) && (
                  <p className="muted small">{[c.postal_code, c.city].filter(Boolean).join(' ')}</p>
                )}
                {c.text && <p>{c.text}</p>}
                {c.offers.length > 0 && <p className="small">{c.offers.join(' · ')}</p>}
                <p>
                  {c.website && (
                    <a href={c.website} target="_blank" rel="noopener noreferrer">
                      {t('Webseite')}
                    </a>
                  )}
                  {c.website && c.join_url && ' · '}
                  {c.join_url && <a href={c.join_url}>{t('Mitglied werden')}</a>}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  )
}
