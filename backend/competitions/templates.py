"""Vorlagen für einen neuen Wettbewerb: welche Wertungen er gleich mitbekommt."""

from __future__ import annotations

from decimal import Decimal

from . import bird
from .models import Competition, Scoring, Team


def apply(org, comp: Competition, template) -> None:
    """Wertungen (und bei fremden Wettbewerben eine Mannschaft) nach der gewählten Vorlage."""
    if template == "schiessen":
        # Vorlage „Schießen mit Einzel- und Zugwertung“ (Leitszenario des Pilotvereins)
        single = Scoring.objects.create(
            organization=org,
            competition=comp,
            name="Einzelwertung",
            kind=Scoring.Kind.INDIVIDUAL,
            sort_order=1,
            shots=5,
            counted_shots=3,
            max_per_shot=Decimal(10),
            prize_places=10,
            shootoff_shots=3,
        )
        label = org.department_label or "Untereinheit"
        Scoring.objects.create(
            organization=org,
            competition=comp,
            name=f"{label}wertung" if " " not in label else f"Wertung {label}",
            kind=Scoring.Kind.UNIT,
            sort_order=2,
            source=single,
            team_mode=Scoring.TeamMode.SUM_BEST,
            team_size=5,
            prize_places=3,
            shootoff_shots=1,
        )
    elif template == "einfach":
        Scoring.objects.create(
            organization=org, competition=comp, name="Einzelwertung", sort_order=1
        )
    elif template == "vogel" or comp.form == Competition.Form.BIRD:
        if comp.form != Competition.Form.BIRD:
            comp.form = Competition.Form.BIRD
            comp.save(update_fields=["form"])
        bird.create_template(org, comp)
    elif template == "fremd" or not comp.own:
        # Fremder Wettbewerb: eigene Schützen und Mannschaften mit Platz des Ausrichters
        if comp.own:
            comp.own = False
            comp.save(update_fields=["own"])
        Scoring.objects.create(
            organization=org,
            competition=comp,
            name="Einzelwertung",
            kind=Scoring.Kind.INDIVIDUAL,
            sort_order=1,
        )
        Scoring.objects.create(
            organization=org,
            competition=comp,
            name="Mannschaftswertung",
            kind=Scoring.Kind.TEAM,
            sort_order=2,
        )
        Team.objects.create(organization=org, competition=comp, name="Mannschaft 1")
