// Spieler des Spiels: ab Anpfiff drei Tage lang abstimmen (Beteiligte, Eltern für ihr Kind,
// Trainer), danach das Ergebnis für alle. Wer wen gewählt hat, zeigt die Seite nie.
import type { Match } from '../../api/teams.ts'
import { formatDateTime } from '../../components/forms.ts'
import { t, tn } from '../../i18n/index.ts'

export function MatchVote({
  match,
  onVote,
}: {
  match: Match
  onVote?: (player: number | null) => void
}) {
  const vote = match.vote
  if (!vote) return null
  if (!vote.open && !vote.closed) return null
  return (
    <section className="stack-xs" aria-label={t('Spieler des Spiels')}>
      <h3 className="h4">{t('Spieler des Spiels')}</h3>
      {vote.closed ? (
        vote.winners.length > 0 ? (
          <p>
            <strong>{vote.winners.map((w) => w.name).join(', ')}</strong>
            <span className="muted small">
              {' · '}
              {tn('{n} Stimme', '{n} Stimmen', vote.winners[0].votes)}
            </span>
          </p>
        ) : (
          <p className="muted">{t('Niemand hat abgestimmt.')}</p>
        )
      ) : (
        <>
          <p className="muted small">
            {t('Abstimmung bis {zeit}', { zeit: formatDateTime(vote.until) })}
            {' · '}
            {tn('{n} Stimme abgegeben', '{n} Stimmen abgegeben', vote.votes)}
          </p>
          {vote.can_vote && onVote && (
            <label className="field">
              <span>{t('Deine Wahl')}</span>
              <select
                value={vote.my_choice ?? ''}
                onChange={(e) => onVote(e.target.value ? Number(e.target.value) : null)}
              >
                <option value="">{t('noch keine')}</option>
                {vote.candidates.map((c) => (
                  <option key={c.membership} value={c.membership}>
                    {c.name}
                  </option>
                ))}
              </select>
            </label>
          )}
        </>
      )}
    </section>
  )
}
