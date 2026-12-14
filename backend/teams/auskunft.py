"""Beitrag der Mannschaften zur Auskunft nach Art. 15 DSGVO (``members/auskunft.py``)."""

from __future__ import annotations

from members import auskunft
from members.auskunft import Anfrage, dump

from .models import (
    AvailabilityAnswer,
    MatchReply,
    MatchScorer,
    MatchSquad,
    MatchVote,
    TeamMember,
)
from .services import person_name


def teil(anfrage: Anfrage) -> dict[str, str | bytes]:
    # Mannschaften: Kaderplätze mit Rolle, Rückennummer und Position
    return {
        "mannschaften.json": dump(
            [
                {
                    "mannschaft": m.team.name,
                    "saison": f"{m.team.season_start} – {m.team.season_end}",
                    "rolle": m.get_role_display(),
                    "rueckennummer": m.number,
                    "position": m.position,
                    "seit": m.created_at,
                }
                for m in TeamMember.objects.filter(membership=anfrage.membership).select_related(
                    "team"
                )
            ]
        ),
        # Spiele: Zu- und Absagen mit Bemerkung und wer geantwortet hat, Nominierungen, Tore
        "spiele.json": dump(
            {
                "antworten": [
                    {
                        "spiel": r.match.event.title,
                        "anpfiff": r.match.event.starts_at,
                        "antwort": r.get_answer_display(),
                        "bemerkung": r.note,
                        "von": r.get_by_display(),
                        "am": r.answered_at,
                    }
                    for r in MatchReply.objects.filter(
                        membership=anfrage.membership
                    ).select_related("match__event")
                ],
                "nominierungen": [
                    {
                        "spiel": s.match.event.title,
                        "anpfiff": s.match.event.starts_at,
                        "status": s.get_status_display(),
                        "startaufstellung": s.starting,
                        "rueckennummer": s.number,
                        "position": s.position,
                    }
                    for s in MatchSquad.objects.filter(
                        membership=anfrage.membership
                    ).select_related("match__event")
                ],
                "verfuegbarkeit": [
                    {
                        "abfrage": a.option.poll.title,
                        "termin": a.option.starts_at,
                        "antwort": a.get_answer_display(),
                        "von": a.get_by_display(),
                        "am": a.answered_at,
                    }
                    for a in AvailabilityAnswer.objects.filter(
                        membership=anfrage.membership
                    ).select_related("option__poll")
                ],
                # Eigene Stimmen (wen die Person gewählt hat); wer sie gewählt hat, bleibt geheim
                "spieler_des_spiels_stimmen": [
                    {
                        "spiel": v.match.event.title,
                        "gewaehlt": person_name(v.player),
                        "am": v.voted_at,
                    }
                    for v in MatchVote.objects.filter(voter=anfrage.membership).select_related(
                        "match__event", "player__person"
                    )
                ],
                "tore": [
                    {
                        "spiel": s.match.event.title,
                        "anpfiff": s.match.event.starts_at,
                        "tore": s.goals,
                    }
                    for s in MatchScorer.objects.filter(
                        membership=anfrage.membership
                    ).select_related("match__event")
                ],
            }
        ),
    }


def register() -> None:
    auskunft.register_part("teams", teil)
