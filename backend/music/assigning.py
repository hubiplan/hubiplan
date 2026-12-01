"""Musiker für einen Auftritt einteilen: der Ablauf, ohne HTTP."""

from __future__ import annotations

from collections import Counter

from django.utils.translation import gettext
from rest_framework import serializers
from rest_framework.exceptions import NotFound

from audit.log import record

from .availability import Availability, performance_interval
from .models import Assignment, Musician
from .scores import voice


def assign(org, performance, rows, user) -> dict:
    """Mehrere Musiker auf Stimmen setzen; geprüft wird alles, bevor etwas angelegt wird."""
    ids = [r["musician"] for r in rows]
    if len(ids) != len(set(ids)):
        raise serializers.ValidationError(
            gettext("Jeder Musiker darf nur einmal ausgewählt werden.")
        )
    musicians = {
        m.pk: m
        for m in Musician.objects.select_for_update()
        .filter(organization=org, pk__in=ids, active=True)
        .order_by("pk")
        .prefetch_related("skills")
    }
    positions = {p.pk: p for p in performance.positions.select_for_update().order_by("pk")}
    existing = {
        a.musician_id: a for a in performance.assignments.select_for_update().order_by("pk")
    }
    reserved = Counter(a.position_id for a in existing.values() if a.status != "declined")
    availability = Availability(
        org, musicians.values(), performance.event, *performance_interval(performance)
    )
    pending = []
    for row in rows:
        musician, position = musicians.get(row["musician"]), positions.get(row["position"])
        if musician is None or position is None:
            raise NotFound()
        old = existing.get(musician.pk)
        if old:
            if old.position_id == position.pk and old.status != "declined":
                continue
            raise serializers.ValidationError(
                gettext(
                    "Dieser Musiker ist bereits eingeteilt oder hat abgesagt. "
                    "Bitte die bestehende Einteilung einzeln bearbeiten."
                )
            )
        if availability.reasons(musician):
            raise serializers.ValidationError(
                gettext(
                    "Für diesen Musiker liegt eine Abwesenheit, Absage "
                    "oder Terminüberschneidung vor."
                )
            )
        if voice(position.instrument, position.register) not in {
            voice(s.instrument, s.register) for s in musician.skills.all()
        }:
            raise serializers.ValidationError(
                gettext("Für diese Stimme fehlt die instrumentale Fähigkeit.")
            )
        reserved[position.pk] += 1
        if reserved[position.pk] > position.required:
            raise serializers.ValidationError(
                gettext(
                    "Die Auswahl überschreitet die freie Sollbesetzung. "
                    "Bitte die Auswahl oder die Sollzahl anpassen."
                )
            )
        pending.append((musician, position))
    for musician, position in pending:
        assignment = Assignment.objects.create(
            organization=org,
            performance=performance,
            musician=musician,
            position=position,
            status="pending",
        )
        record(
            org,
            user,
            "create",
            assignment,
            {
                "Einteilung": [
                    None,
                    {"musician": musician.pk, "position": position.pk, "status": "pending"},
                ]
            },
        )
    return {"created": len(pending)}
