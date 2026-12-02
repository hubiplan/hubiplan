"""Beitrag der Aufnahme zum Löschen einer Mitgliedschaft (``members/loeschung.py``)."""

from __future__ import annotations

from django.utils import timezone

from members import loeschung

from .models import Application


def traces(entry: loeschung.Loeschung) -> None:
    """Online-Antrag: PDF (mit Unterschrift, Erziehungsberechtigten, Mandat) und Angaben
    löschen; Nummer, Daten und Entscheidung bleiben (Fachfrage FF-28 (a), Gesamtaudit 15.11.,
    PF-03)."""
    for app in Application.objects.filter(membership=entry.membership):
        if app.pdf:
            app.pdf.delete(save=False)
        data = app.data or {}
        app.data = {k: data[k] for k in ("first_name", "last_name") if data.get(k)}
        app.mandate = {}
        app.guardians = []
        app.signature = {}
        app.data_purged_at = app.data_purged_at or timezone.now()
        app.save()


def register() -> None:
    loeschung.register_trace_step("admission", traces)
