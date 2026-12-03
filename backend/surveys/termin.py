"""Umfragen am Termin (angemeldet bei ``events/anschluesse.py``)."""

from __future__ import annotations

from events import anschluesse

from .services import drop_after_decline


def register() -> None:
    # Umfragen „nur wer zugesagt hat“: Antworten mit Namen entfallen mit der Zusage
    anschluesse.register_on_declined("surveys", drop_after_decline)
