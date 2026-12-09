"""Datenschutz-Steckbrief: Online-Bezahlung.

Angemeldet in ``apps.py``, gesammelt in ``core/datenschutz.py`` (Verzeichnis nach Art. 30
DSGVO, Empfänger in den Datenschutzhinweisen).
"""

from __future__ import annotations

from django.utils.translation import gettext_noop

from core.datenschutz import Connection, register_connection

from .models import Provider, ProviderConfig


def _active(provider: str):
    def on(org) -> bool:
        return ProviderConfig.objects.filter(
            organization=org, provider=provider, active=True
        ).exists()

    return on


CONNECTIONS = (
    Connection(
        "mollie",
        ("fees",),
        gettext_noop("Mollie B.V. (Online-Bezahlung)"),
        gettext_noop("Niederlande"),
        False,
        "https://www.mollie.com/privacy",
        _active(Provider.MOLLIE),
    ),
    Connection(
        "stripe",
        ("fees",),
        gettext_noop("Stripe (Online-Bezahlung)"),
        gettext_noop("Irland, Konzern in den USA"),
        True,
        "https://stripe.com/privacy",
        _active(Provider.STRIPE),
    ),
    Connection(
        "paypal",
        ("fees",),
        gettext_noop("PayPal (Online-Bezahlung)"),
        gettext_noop("Luxemburg, Konzern in den USA"),
        True,
        "https://www.paypal.com/privacy",
        _active(Provider.PAYPAL),
    ),
)


def register() -> None:
    register_connection(*CONNECTIONS)
