"""Musikausstattung: ausgeben, zurücknehmen und warten, ohne HTTP.

Ausgabe und Wartung gehören dem Material (``materials/loans.py``, Prüfung der Modularisierung
08.12.2026, F4); hier wird nur der Musiker zum Mitglied oder, bei Gastmusikern, zum Namen.
Rechte, Sperre des Materials, Transaktion und Protokoll bleiben in der View
(``equipment.EquipmentView``).
"""

from __future__ import annotations

from django.shortcuts import get_object_or_404
from rest_framework import serializers

from materials import loans

from .models import Musician


def issue(org, user, scope, item, equipment, data) -> None:
    """Ausstattung an einen Musiker ausgeben; der Ort des Materials wechselt zum Mitglied."""
    musician_id = serializers.IntegerField(min_value=1).run_validation(data.get("musician"))
    musician = get_object_or_404(Musician, pk=musician_id, organization=org, active=True)
    loans.issue(
        user,
        scope,
        item,
        member_id=musician.membership_id,
        name="" if musician.membership_id else (musician.name or str(musician)),
        due_date=data.get("due_date"),
        note=data.get("note", ""),
    )


def take_back(user, scope, item, equipment, data) -> None:
    """Ausgabe beenden: Ort wiederherstellen oder neu setzen, Zustand festhalten."""
    loans.take_back(user, scope, item, data)


def maintain(org, user, item, equipment, data) -> None:
    """Wartung eintragen und die nächste Fälligkeit merken."""
    loans.maintain(user, item, data)
