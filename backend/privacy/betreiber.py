"""Betreiber der Instanz als Auftragsverarbeiter (Datenschutzkonzept Stufe 5).

- Verzeichnis nach Art. 30 Abs. 2 DSGVO: je Verein oder Dachverband (Verantwortlicher) die
  Kategorien von Verarbeitungen aus seinen eingeschalteten Modulen, Übermittlungen in
  Drittländer und die technischen und organisatorischen Maßnahmen des Betriebs.
- Muster eines Vertrags zur Auftragsverarbeitung (Art. 28 Abs. 3 DSGVO) zwischen Verein und
  Betreiber, mit den Angaben beider Seiten und den Maßnahmen als Anlage.

Die Angaben des Betreibers (Name und Anschrift) kommen aus Plattform › Impressum; was HUBIplan
nicht kennt (Datenschutzbeauftragter, Unterauftragsverarbeiter wie Rechenzentrum oder
Mailversand, eigene Maßnahmen), trägt der Betreiber unter Plattform › Datenschutz ein. Die
Einstellungen liegen in ``PrivacySettings`` der Plattform-Einheit. Ein Muster, keine
Rechtsberatung.
"""

from __future__ import annotations

from django.utils.translation import gettext

from core import datenschutz
from core.tenancy import tenant_context
from organizations.models import Imprint, Organization

from . import services
from .catalog import suggestions
from .models import PrivacySettings


def platform() -> Organization:
    return Organization.platform()


def settings_for_operator() -> PrivacySettings:
    org = platform()
    # Auch aus dem Kontext eines Vereins (Vertragsmuster): die Zeile gehört der Plattform
    with tenant_context(org.pk):
        obj = PrivacySettings.objects.filter(organization=org).first()
    return obj or PrivacySettings(organization=org)


def operator() -> dict:
    """Name, Anschrift, Vertretung und Kontakt des Betreibers aus Plattform › Impressum. Ohne
    eingetragenen Namen ein Platzhalter (nie der Name der Instanz, siehe imprint_generator)."""

    org = platform()
    with tenant_context(org.pk):
        data = services.controller(org)
        named = Imprint.objects.filter(organization=org).exclude(name="").exists()
    if not named:
        data["name"] = gettext("[Name und Anschrift des Betreibers]")
    data["missing"] = not named
    return data


def clubs() -> list[Organization]:
    return list(
        Organization.objects.filter(
            type__in=[Organization.Type.CLUB, Organization.Type.FEDERATION]
        ).order_by("name")
    )


def club_entry(org: Organization) -> dict:
    """Ein Verantwortlicher im Verzeichnis des Betreibers."""

    with tenant_context(org.pk):
        controller = services.controller(org)
        titles = [gettext(a.title) for a in suggestions(org)]
        outside = sorted(
            {
                c.third_country_text()
                for items in datenschutz.active_connections(org).values()
                for c in items
                if c.outside_eu
            }
        )
    return {
        "id": org.pk,
        "name": controller["name"],
        "address": controller["address"],
        "representatives": controller["representatives"],
        "activities": titles,
        "third_countries": outside,
    }


def register() -> list[dict]:
    return [club_entry(org) for org in clubs()]
