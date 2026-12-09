"""Datenschutz-Steckbrief: Webseite.

Angemeldet in ``apps.py``, gesammelt in ``core/datenschutz.py`` (Verzeichnis nach Art. 30
DSGVO, Empfänger in den Datenschutzhinweisen).
"""

from __future__ import annotations

from django.utils.translation import gettext_noop

from access.modules import module_on
from core.datenschutz import (
    Activity,
    Connection,
    Risk,
    register_activity,
    register_connection,
    register_risk,
)

from .social_models import SocialFeed

ACTIVITIES = (
    Activity(
        140,
        "website",
        "website",
        gettext_noop("Vereinswebseite"),
        gettext_noop("Öffentliche Darstellung des Vereins, Kontaktformular"),
        gettext_noop("Art. 6 Abs. 1 lit. a und f DSGVO"),
        gettext_noop("Mitglieder mit Funktion, Abgebildete, Besucher der Webseite"),
        gettext_noop(
            "Name und Funktion, Fotos mit Einwilligung, Anfragen über das Kontaktformular"
        ),
        gettext_noop("Öffentlichkeit (nur veröffentlichte Inhalte)"),
        gettext_noop("Bis zum Widerruf bzw. Widerspruch; Kontaktformular nach 7 Tagen geleert"),
        jobs=("webseite-nachrichten-aufraeumen",),
    ),
    Activity(
        340,
        "chronicle",
        "chronicle",
        gettext_noop("Chronik"),
        gettext_noop("Zeitleiste der Vereinsgeschichte, auch auf der Webseite"),
        gettext_noop("Art. 6 Abs. 1 lit. f DSGVO (Vereinsgeschichte)"),
        gettext_noop("In der Chronik genannte oder abgebildete Personen"),
        gettext_noop("Namen in Einträgen, Bilder"),
        gettext_noop("Öffentlichkeit, soweit auf der Webseite veröffentlicht"),
        gettext_noop("Dauerhaft; jährliche Durchsicht, Namen auf Widerspruch entfernt"),
    ),
    Activity(
        400,
        "social",
        "social",
        gettext_noop("Beiträge aus Social Media"),
        gettext_noop("Beiträge aus Instagram und Facebook auf der Webseite zeigen"),
        gettext_noop("Art. 6 Abs. 1 lit. f DSGVO"),
        gettext_noop("Abgebildete und Kommentierende"),
        gettext_noop("Text, Bilder, Namen und Kommentare der Beiträge"),
        gettext_noop("Öffentlichkeit (Webseite)"),
        gettext_noop(
            "Im Kanal Gelöschtes beim nächsten Abgleich entfernt; alles beim Trennen des Kanals"
        ),
    ),
)


def _social(org) -> bool:
    return (
        module_on(org, "social")
        and SocialFeed.objects.filter(organization=org, status=SocialFeed.Status.OK).exists()
    )


CONNECTIONS = (
    Connection(
        "meta",
        ("social",),
        gettext_noop("Meta Platforms (Instagram, Facebook)"),
        gettext_noop("Irland, Konzern in den USA"),
        True,
        "https://www.facebook.com/privacy/policy/",
        _social,
    ),
)


RISKS = (
    Risk(
        "publication",
        "website",
        gettext_noop("Veröffentlichung von Personendaten im Internet"),
        gettext_noop("Namen, Fotos und Chronik auf der Webseite sind weltweit abrufbar"),
        lambda org: True,
    ),
)


def register() -> None:
    register_activity(*ACTIVITIES)
    register_connection(*CONNECTIONS)
    register_risk(*RISKS)
