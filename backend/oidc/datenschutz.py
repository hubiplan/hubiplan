"""Datenschutz-Steckbrief: Anmeldung für andere Dienste.

Angemeldet in ``apps.py``, gesammelt in ``core/datenschutz.py`` (Verzeichnis nach Art. 30
DSGVO, Empfänger in den Datenschutzhinweisen).
"""

from __future__ import annotations

from django.utils.translation import gettext_noop

from core.datenschutz import Connection, register_connection

from .models import Client

CONNECTIONS = (
    Connection(
        "nextcloud",
        ("accounts",),
        gettext_noop("Nextcloud des Vereins (Anmeldung mit dem HUBIplan-Konto)"),
        gettext_noop("wie der Betreiber der Nextcloud"),
        False,
        "",
        lambda org: Client.objects.filter(organization=org).exists(),
    ),
)


def register() -> None:
    register_connection(*CONNECTIONS)
