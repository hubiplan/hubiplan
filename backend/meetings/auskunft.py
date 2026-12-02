"""Beitrag der Versammlungen zur Auskunft nach Art. 15 DSGVO (``members/auskunft.py``)."""

from __future__ import annotations

from members import auskunft
from members.auskunft import Anfrage, dump, row

from .models import Attendance, Ballot, Motion, PollOption, Resolution, VoteCast


def teil(anfrage: Anfrage) -> dict[str, str | bytes]:
    files: dict[str, str | bytes] = {}
    membership = anfrage.membership
    files["versammlungen.json"] = dump(
        {
            "anwesenheit": [
                {
                    "versammlung": a.meeting.event.title,
                    "beginn": a.meeting.event.starts_at,
                    **row(
                        a,
                        {
                            "meeting",
                            "membership",
                            "organization",
                            "represented_by",
                            "delegate_membership",
                        },
                    ),
                }
                for a in Attendance.objects.filter(membership=membership).select_related(
                    "meeting__event"
                )
            ],
            "gewaehlt": [
                {
                    "versammlung": r.meeting.event.title,
                    "amt": r.office,
                    "ergebnis": r.get_result_display(),
                    "nummer": r.number,
                }
                for r in Resolution.objects.filter(elected=membership).select_related(
                    "meeting__event"
                )
            ],
            # Online-Abstimmungen (V7): offene mit Antwort, geheime nur „abgestimmt“
            "abstimmungen": [
                {
                    "versammlung": c.poll.meeting.event.title,
                    "frage": c.poll.question,
                    "geheim": c.poll.secret,
                    "antwort": ""
                    if c.poll.secret
                    else next(
                        (
                            b.option.label
                            for b in Ballot.objects.filter(
                                poll=c.poll, attendance=c.attendance
                            ).select_related("option")
                        ),
                        "",
                    ),
                }
                for c in VoteCast.objects.filter(attendance__membership=membership).select_related(
                    "poll__meeting__event"
                )
            ],
            # Zur Wahl gestanden (Online-Wahl, V7)
            "kandidaturen": [
                {
                    "versammlung": o.poll.meeting.event.title,
                    "frage": o.poll.question,
                    "amt": o.poll.office,
                    "name": o.label,
                }
                for o in PollOption.objects.filter(membership=membership).select_related(
                    "poll__meeting__event"
                )
            ],
            "antraege": [
                {
                    "versammlung": m.meeting.event.title,
                    "titel": m.title,
                    "begruendung": m.text,
                    "stand": m.get_status_display(),
                    "antwort": m.reply,
                    "eingereicht": m.created_at,
                }
                for m in Motion.objects.filter(membership=membership).select_related(
                    "meeting__event"
                )
            ],
        }
    )
    return files


def register() -> None:
    auskunft.register_part("meetings", teil)
