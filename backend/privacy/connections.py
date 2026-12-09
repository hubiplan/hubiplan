"""Angebundene Dienste als Empfänger im Verzeichnis der Verarbeitungstätigkeiten.

Schaltet ein Verein eine Anbindung ein (Online-Bezahlung, Wallet, Social Media, KI-Assistent,
Bankabruf, Nextcloud) oder hat der Betrieb Push für die App eingerichtet, erscheint der Dienst
bei der passenden Tätigkeit als Empfänger. Hat der Anbieter seinen Sitz oder seinen Konzern
außerhalb der EU, nennt das Verzeichnis ihn unter „Übermittlung in Drittländer“ mit der Bitte,
den Übermittlungsweg zu prüfen (Fachfrage F4 im Konzept: HUBIplan beurteilt ihn nicht).
Ein Vorschlag, keine Rechtsberatung.
"""

from __future__ import annotations

from collections.abc import Callable
from dataclasses import dataclass

from django.conf import settings
from django.utils.translation import gettext, gettext_noop

from access.modules import EXTRA_BY_ID, extra_available, extra_on, module_on
from oidc.models import Client
from onlinepay.models import Provider, ProviderConfig
from website.social_models import SocialFeed


@dataclass(frozen=True)
class Connection:
    key: str
    # Tätigkeiten im Katalog (``catalog.ACTIVITIES``), bei denen der Dienst Empfänger ist
    activities: tuple[str, ...]
    recipient: str
    # Sitz des Anbieters, wie er ihn selbst angibt
    seat: str
    # Sitz oder Konzern außerhalb von EU und EWR: Übermittlungsweg prüfen
    outside_eu: bool
    # Datenschutzangaben des Anbieters
    info_url: str
    is_on: Callable[[object], bool]

    def recipient_text(self) -> str:
        return gettext(self.recipient)

    def third_country_text(self) -> str:
        return gettext("{name} (Sitz {seat}; Datenschutzangaben: {url})").format(
            name=gettext(self.recipient), seat=gettext(self.seat), url=self.info_url
        )


def _onlinepay(provider: str) -> Callable[[object], bool]:
    def on(org) -> bool:
        return ProviderConfig.objects.filter(
            organization=org, provider=provider, active=True
        ).exists()

    return on


def _wallet(org) -> bool:
    extra = EXTRA_BY_ID["wallet"]
    return module_on(org, "cards") and extra_available(extra) and extra_on(org, extra)


def _bank(org) -> bool:
    extra = EXTRA_BY_ID["bank_access"]
    return module_on(org, "finance") and extra_available(extra) and extra_on(org, extra)


def _social(org) -> bool:
    return (
        module_on(org, "social")
        and SocialFeed.objects.filter(organization=org, status=SocialFeed.Status.OK).exists()
    )


def _push(org) -> bool:
    return bool(settings.PUSH_GATEWAY_URL)


def _nextcloud(org) -> bool:
    return Client.objects.filter(organization=org).exists()


CONNECTIONS: tuple[Connection, ...] = (
    Connection(
        "mollie",
        ("fees",),
        gettext_noop("Mollie B.V. (Online-Bezahlung)"),
        gettext_noop("Niederlande"),
        False,
        "https://www.mollie.com/privacy",
        _onlinepay(Provider.MOLLIE),
    ),
    Connection(
        "stripe",
        ("fees",),
        gettext_noop("Stripe (Online-Bezahlung)"),
        gettext_noop("Irland, Konzern in den USA"),
        True,
        "https://stripe.com/privacy",
        _onlinepay(Provider.STRIPE),
    ),
    Connection(
        "paypal",
        ("fees",),
        gettext_noop("PayPal (Online-Bezahlung)"),
        gettext_noop("Luxemburg, Konzern in den USA"),
        True,
        "https://www.paypal.com/privacy",
        _onlinepay(Provider.PAYPAL),
    ),
    Connection(
        "wallet",
        ("cards",),
        gettext_noop("Apple und Google (Ausweis in der Wallet, auf Wunsch des Mitglieds)"),
        gettext_noop("Irland, Konzerne in den USA"),
        True,
        "https://policies.google.com/privacy, https://www.apple.com/legal/privacy/",
        _wallet,
    ),
    Connection(
        "fints",
        ("finance",),
        gettext_noop("Kreditinstitut des Vereins (Kontoabruf über FinTS)"),
        gettext_noop("wie das Kreditinstitut"),
        False,
        "",
        _bank,
    ),
    Connection(
        "meta",
        ("social",),
        gettext_noop("Meta Platforms (Instagram, Facebook)"),
        gettext_noop("Irland, Konzern in den USA"),
        True,
        "https://www.facebook.com/privacy/policy/",
        _social,
    ),
    Connection(
        "ai",
        ("mcp",),
        gettext_noop("Anbieter des KI-Assistenten"),
        gettext_noop("je nach Anbieter, oft in den USA"),
        True,
        "",
        lambda org: module_on(org, "mcp"),
    ),
    Connection(
        "push",
        ("accounts",),
        gettext_noop("Apple und Google (verschlüsseltes Wecksignal an die App, ohne Inhalte)"),
        gettext_noop("Irland, Konzerne in den USA"),
        True,
        "https://policies.google.com/privacy, https://www.apple.com/legal/privacy/",
        _push,
    ),
    Connection(
        "nextcloud",
        ("accounts",),
        gettext_noop("Nextcloud des Vereins (Anmeldung mit dem HUBIplan-Konto)"),
        gettext_noop("wie der Betreiber der Nextcloud"),
        False,
        "",
        _nextcloud,
    ),
)


def active(org) -> dict[str, list[Connection]]:
    """Eingeschaltete Dienste je Tätigkeit (Schlüssel aus dem Katalog)."""

    out: dict[str, list[Connection]] = {}
    for c in CONNECTIONS:
        if c.is_on(org):
            for key in c.activities:
                out.setdefault(key, []).append(c)
    return out


def third_country_text(items: list[Connection]) -> str:
    outside = [c for c in items if c.outside_eu]
    if not outside:
        return gettext("keine")
    return gettext("möglich, Übermittlungsweg bitte prüfen: {names}").format(
        names="; ".join(c.third_country_text() for c in outside)
    )
