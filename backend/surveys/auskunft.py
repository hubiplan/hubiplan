"""Beitrag der Umfragen zur Auskunft nach Art. 15 DSGVO (``members/auskunft.py``)."""

from __future__ import annotations

from members import auskunft
from members.auskunft import Anfrage, dump

from .models import SurveyAnswer, SurveyParticipation


def teil(anfrage: Anfrage) -> dict[str, str | bytes]:
    files: dict[str, str | bytes] = {}
    membership = anfrage.membership
    # Umfragen: eigene Antworten mit Namen; anonyme Antworten sind keiner Person zuzuordnen
    files["umfragen.json"] = dump(
        [
            {
                "umfrage": p.survey.title,
                "beantwortet": p.answered_at,
                "anonym": p.survey.anonymous,
                "antworten": []
                if p.survey.anonymous
                else [
                    {
                        "frage": a.question.text,
                        "antwort": a.option.label if a.option_id else "",
                        "termin": a.option.starts_at if a.option_id else None,
                        "wert": a.value,
                        "menge": a.quantity,
                        "text": a.text,
                    }
                    for a in SurveyAnswer.objects.filter(participation=p).select_related(
                        "question", "option"
                    )
                ],
            }
            for p in SurveyParticipation.objects.filter(membership=membership).select_related(
                "survey"
            )
        ]
    )

    return files


def register() -> None:
    auskunft.register_part("surveys", teil)
