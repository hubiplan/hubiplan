"""Datenschutz-Steckbrief: App-Geräte.

Angemeldet in ``apps.py``, gesammelt in ``core/datenschutz.py`` (Verzeichnis nach Art. 30
DSGVO, Empfänger in den Datenschutzhinweisen).
"""

from __future__ import annotations

from django.conf import settings
from django.utils.translation import gettext_noop

from core.datenschutz import Connection, register_connection

CONNECTIONS = (
    Connection(
        "push",
        ("accounts",),
        gettext_noop("Apple und Google (verschlüsseltes Wecksignal an die App, ohne Inhalte)"),
        gettext_noop("Irland, Konzerne in den USA"),
        True,
        "https://policies.google.com/privacy, https://www.apple.com/legal/privacy/",
        lambda org: bool(settings.PUSH_GATEWAY_URL),
    ),
)


def register() -> None:
    register_connection(*CONNECTIONS)
