// Saisonstatistik einer Mannschaft (Stufe 4): Bilanz der gespielten Spiele und je Spieler
// Einsätze (aus der Aufstellung) und bei Toren oder Punkten die Treffer.
import type { TeamStats as Stats } from '../../api/teams.ts'
import { useLoad } from '../../components/forms.ts'
import { LoadError, Loading } from '../../components/ui.tsx'
import { t, tn } from '../../i18n/index.ts'

export function TeamStats({ load }: { load: () => Promise<Stats> }) {
  const stats = useLoad(load, [load])
  if (stats.error) return <LoadError message={stats.error} onRetry={stats.reload} />
  if (!stats.data) return <Loading small />
  const { mode, table, players } = stats.data
  if (table.played === 0)
    return <p className="muted">{t('Noch keine Ergebnisse in dieser Saison.')}</p>
  const scoreLabel = mode === 'sets' ? t('Sätze') : mode === 'goals' ? t('Tore') : t('Endstand')
  return (
    <div className="stack-sm">
      <p>
        {tn('{n} Spiel', '{n} Spiele', table.played)}
        {': '}
        {t('{won} gewonnen, {drawn} unentschieden, {lost} verloren', {
          won: table.won,
          drawn: table.drawn,
          lost: table.lost,
        })}
      </p>
      <p className="muted">
        {scoreLabel}
        {': '}
        {table.for}:{table.against}
      </p>
      {players.length > 0 && (
        <ul className="plain-list">
          {players.map((p) => (
            <li key={p.membership}>
              {p.name}
              <span className="muted small">
                {' · '}
                {tn('{n} Einsatz', '{n} Einsätze', p.appearances)}
                {mode === 'goals' && ` · ${tn('{n} Tor', '{n} Tore', p.goals)}`}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
