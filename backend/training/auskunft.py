"""Beitrag des Trainings zur Auskunft nach Art. 15 DSGVO (``members/auskunft.py``)."""

from __future__ import annotations

from members import auskunft
from members.auskunft import Anfrage, dump

from .models import Attendance as TrainingAttendance
from .models import GroupMember, PunchCard, SessionLeader, ShootingEntry


def teil(anfrage: Anfrage) -> dict[str, str | bytes]:
    files: dict[str, str | bytes] = {}
    membership = anfrage.membership
    # Training: Anwesenheit bei Übungsabenden und Trainings, Schießbuch (§ 14 WaffG)
    files["training.json"] = dump(
        {
            "anwesenheit": [
                {
                    "datum": a.session.date,
                    "training": a.session.title,
                    "art": a.session.get_kind_display(),
                    "eingetragen": a.get_source_display(),
                }
                for a in TrainingAttendance.objects.filter(membership=membership).select_related(
                    "session"
                )
            ],
            # Trainingsgruppen (Teilnehmer oder Übungsleiter) und geleitete Termine
            "gruppen": [
                {
                    "gruppe": g.group.name,
                    "rolle": g.get_role_display(),
                    "saison_bis": g.group.season_end,
                }
                for g in GroupMember.objects.filter(membership=membership).select_related("group")
            ],
            "geleitet": [
                {
                    "datum": s.session.date,
                    "training": s.session.title,
                    "faellt_aus": s.session.cancelled,
                }
                for s in SessionLeader.objects.filter(membership=membership).select_related(
                    "session"
                )
            ],
            "schiessbuch": [
                {
                    "datum": e.date,
                    "disziplin": e.discipline,
                    "waffe": e.get_weapon_class_display(),
                    "kaliber": e.caliber,
                    "erlaubnispflichtig": e.permit_required,
                    "eigene_waffe": e.own_weapon,
                    "wettkampf": e.competition,
                    "schiessstand": e.place,
                    "anderer_verein": e.external,
                    "bemerkung": e.note,
                    "stand": e.get_status_display(),
                    "bestaetigt_von": e.confirmed_by_name,
                    "bestaetigt_am": e.confirmed_at,
                    "selbst_bestaetigt": e.self_confirmed,
                }
                for e in ShootingEntry.objects.filter(membership=membership)
            ],
            # Zehner- und Punktekarten mit Stempeln
            "punktekarten": [
                {
                    "karte": c.card_type.name,
                    "einheiten": c.units,
                    "preis": c.price,
                    "verkauft_am": c.sold_on,
                    "gueltig_bis": c.valid_until,
                    "bezahlung": c.get_payment_display(),
                    "stempel": [
                        {
                            "tag": s.date,
                            "art": s.get_source_display(),
                            "notiz": s.note,
                            "zurueckgenommen": s.cancelled_at,
                        }
                        for s in c.stamps.all()
                    ],
                }
                for c in PunchCard.objects.filter(membership=membership)
                .select_related("card_type")
                .prefetch_related("stamps")
            ],
        }
    )

    return files


def register() -> None:
    auskunft.register_part("training", teil)
