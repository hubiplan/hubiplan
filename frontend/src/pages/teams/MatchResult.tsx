// Ergebnis eines Spiels (Stufe 4): Anzeige für alle, Eintragen für Trainer und Verwaltung. Die
// Art kommt von der Mannschaft: Tore oder Punkte (mit Torschützen aus dem Kader), Sätze (je Satz
// eigene und gegnerische Punkte) oder nur der Endstand. Der Server rechnet die Satzzahl selbst.
import { useState } from 'react'
import type { Match, ResultInput } from '../../api/teams.ts'
import { confirmDialog } from '../../components/dialog.ts'
import { t } from '../../i18n/index.ts'

const MAX_SETS = 7

type Pair = [string, string]

function setsOf(match: Match): Pair[] {
  const sets = match.result?.sets ?? []
  if (sets.length > 0) return sets.map(([a, b]) => [String(a), String(b)])
  return [
    ['', ''],
    ['', ''],
    ['', ''],
  ]
}

function scorersOf(match: Match): Record<number, string> {
  const out: Record<number, string> = {}
  for (const s of match.scorers) out[s.membership] = String(s.goals)
  return out
}

function number(value: string): number | null {
  const n = Number.parseInt(value, 10)
  return Number.isFinite(n) ? n : null
}

export function outcomeLabel(outcome: NonNullable<Match['result']>['outcome']): string {
  if (outcome === 'win') return t('Sieg')
  if (outcome === 'draw') return t('Unentschieden')
  if (outcome === 'loss') return t('Niederlage')
  return ''
}

export function MatchResult({
  match,
  manage,
  onSave,
}: {
  match: Match
  manage: boolean
  onSave: (data: ResultInput) => Promise<void>
}) {
  const [now] = useState(() => Date.now())
  const started = new Date(match.starts_at).getTime() <= now + 60 * 60 * 1000
  const canEnter = manage && started && match.status !== 'cancelled'
  const [editing, setEditing] = useState(false)
  if (!match.result && !canEnter) return null
  return (
    <div className="stack-sm">
      <h3>{t('Ergebnis')}</h3>
      {match.result ? (
        <p>
          <strong>{match.result.text}</strong>
          {match.result.outcome && (
            <span className="badge">{outcomeLabel(match.result.outcome)}</span>
          )}
        </p>
      ) : (
        !editing && <p className="muted">{t('Noch kein Ergebnis eingetragen.')}</p>
      )}
      {match.scorers.length > 0 && (
        <p className="muted small">
          {match.score_mode === 'goals' ? t('Torschützen') : t('Punkte')}
          {': '}
          {match.scorers.map((s) => (s.goals > 1 ? `${s.name} (${s.goals})` : s.name)).join(', ')}
        </p>
      )}
      {canEnter && !editing && (
        <div className="button-row">
          <button type="button" className="button button-ghost" onClick={() => setEditing(true)}>
            {match.result ? t('Ergebnis ändern') : t('Ergebnis eintragen')}
          </button>
          {match.result && (
            <button
              type="button"
              className="button button-ghost"
              onClick={async () => {
                const yes = await confirmDialog({
                  title: t('Ergebnis entfernen?'),
                  message: t('Das Spiel gilt danach wieder als nicht gespielt.'),
                  confirmLabel: t('Entfernen'),
                  danger: true,
                  final: false,
                })
                if (yes) await onSave({ clear: true })
              }}
            >
              {t('Ergebnis entfernen')}
            </button>
          )}
        </div>
      )}
      {canEnter && editing && (
        <ResultForm
          match={match}
          onCancel={() => setEditing(false)}
          onSave={async (data) => {
            await onSave(data)
            setEditing(false)
          }}
        />
      )}
    </div>
  )
}

function ResultForm({
  match,
  onCancel,
  onSave,
}: {
  match: Match
  onCancel: () => void
  onSave: (data: ResultInput) => Promise<void>
}) {
  const mode = match.score_mode
  const [own, setOwn] = useState(match.result ? String(match.result.own) : '')
  const [opponent, setOpponent] = useState(match.result ? String(match.result.opponent) : '')
  const [sets, setSets] = useState<Pair[]>(() => setsOf(match))
  const [note, setNote] = useState(match.result?.note ?? '')
  const [scorers, setScorers] = useState<Record<number, string>>(() => scorersOf(match))
  const [busy, setBusy] = useState(false)
  // Neuer Spielstand von außen: Torschützen beim Rendern nachziehen
  const [seen, setSeen] = useState(match)
  if (seen !== match) {
    setSeen(match)
    setScorers(scorersOf(match))
  }
  const players = match.replies.filter((r) => r.role === 'player')

  async function submit() {
    setBusy(true)
    try {
      const data: ResultInput = { note: note.trim() }
      if (mode === 'sets') {
        data.sets = sets
          .filter(([a, b]) => a !== '' || b !== '')
          .map(([a, b]) => [number(a) ?? 0, number(b) ?? 0])
      } else {
        data.own = number(own)
        data.opponent = number(opponent)
      }
      if (mode === 'goals') {
        data.scorers = Object.entries(scorers)
          .map(([membership, goals]) => ({
            membership: Number(membership),
            goals: number(goals) ?? 0,
          }))
          .filter((s) => s.goals > 0)
      }
      await onSave(data)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="stack-sm">
      {mode === 'sets' ? (
        <div className="stack-xs">
          <p className="muted small">
            {t('Je Satz die eigenen Punkte und die des Gegners. Leere Sätze zählen nicht.')}
          </p>
          {sets.map(([a, b], i) => (
            <span key={i} className="button-row">
              <span>{t('{n}. Satz', { n: i + 1 })}</span>
              <input
                aria-label={t('{n}. Satz, eigene Punkte', { n: i + 1 })}
                value={a}
                size={3}
                inputMode="numeric"
                onChange={(e) =>
                  setSets((all) => all.map((p, j) => (j === i ? [e.target.value, p[1]] : p)))
                }
              />
              <span>:</span>
              <input
                aria-label={t('{n}. Satz, Punkte des Gegners', { n: i + 1 })}
                value={b}
                size={3}
                inputMode="numeric"
                onChange={(e) =>
                  setSets((all) => all.map((p, j) => (j === i ? [p[0], e.target.value] : p)))
                }
              />
            </span>
          ))}
          {sets.length < MAX_SETS && (
            <button
              type="button"
              className="button button-ghost"
              onClick={() => setSets((all) => [...all, ['', '']])}
            >
              {t('Satz hinzufügen')}
            </button>
          )}
        </div>
      ) : (
        <span className="button-row">
          <input
            aria-label={t('Eigene Tore oder Punkte')}
            value={own}
            size={3}
            inputMode="numeric"
            onChange={(e) => setOwn(e.target.value)}
          />
          <span>:</span>
          <input
            aria-label={t('Tore oder Punkte des Gegners')}
            value={opponent}
            size={3}
            inputMode="numeric"
            onChange={(e) => setOpponent(e.target.value)}
          />
          <span className="muted small">{t('eigene Mannschaft zuerst')}</span>
        </span>
      )}
      <label className="field">
        <span>{t('Zusatz (freiwillig)')}</span>
        <input
          value={note}
          maxLength={40}
          placeholder={t('z. B. n. V. oder kampflos')}
          onChange={(e) => setNote(e.target.value)}
        />
      </label>
      {mode === 'goals' && players.length > 0 && (
        <details>
          <summary>{t('Torschützen (freiwillig)')}</summary>
          <ul className="plain-list">
            {players.map((p) => (
              <li key={p.membership}>
                <label className="button-row">
                  <input
                    aria-label={t('Tore von {name}', { name: p.name })}
                    value={scorers[p.membership] ?? ''}
                    size={2}
                    inputMode="numeric"
                    onChange={(e) =>
                      setScorers((all) => ({ ...all, [p.membership]: e.target.value }))
                    }
                  />
                  <span>{p.name}</span>
                </label>
              </li>
            ))}
          </ul>
        </details>
      )}
      <div className="button-row">
        <button
          type="button"
          className="button button-primary"
          disabled={busy}
          onClick={() => void submit()}
        >
          {t('Ergebnis speichern')}
        </button>
        <button type="button" className="button button-ghost" onClick={onCancel}>
          {t('Abbrechen')}
        </button>
      </div>
    </div>
  )
}
