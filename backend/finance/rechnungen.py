"""Was die Kasse von den Rechnungen braucht, ohne sie zu importieren.

Die Rechnungen (``billing``) bauen auf der Kasse auf: Sie buchen Zahlungen, ziehen
Lastschriften ein und nennen Konten und Kategorien. Die Kasse kennt Rechnungen trotzdem an
einigen Stellen: Bankabgleich (Rechnung, Lastschriftlauf, Mandat), Quittung zur Barzahlung
einer Rechnung, Spender aus einer Rechnung, offene Rechnungen vor dem Jahresabschluss und in
Veranstaltungen.

- Modelle der Rechnungen erreicht die Kasse über die Verweise, die ihre eigenen Modelle (oder
  Einheit und Mitgliedschaft) schon auf sie haben (``invoice_model()`` usw.).
- Abläufe der Rechnungen (Zahlung erfassen, Lastschriftlauf buchen …) meldet ``billing`` in
  seiner ``apps.py`` an (``register``); ``tests/test_schicht_anmeldungen.py`` prüft das.
"""

from __future__ import annotations

from collections.abc import Callable
from dataclasses import dataclass


def _target(model, field: str):
    return model._meta.get_field(field).related_model


def invoice_model():
    from .models import BankLine

    return _target(BankLine, "suggested_invoice")


def debit_run_model():
    from .models import BankLine

    return _target(BankLine, "suggested_run")


def debit_item_model():
    return _target(debit_run_model(), "items")


def partner_model():
    from .models import Booking

    return _target(Booking, "partner")


def payment_model():
    from .models import CashReceipt

    return _target(CashReceipt, "payment")


def settings_model():
    """Rechnungseinstellungen der Einheit (Umsatzsteuer, Steuernummer, Beitragskategorie)."""
    from organizations.models import Organization

    return _target(Organization, "billing_settings")


def mandate_model():
    from members.models import Membership

    return _target(Membership, "mandates")


def tax_number(org) -> str:
    """Steuernummer aus den Rechnungseinstellungen ("" ohne)."""
    cfg = settings_model().objects.filter(organization=org).only("tax_number").first()
    return (cfg.tax_number if cfg else "") or ""


@dataclass(frozen=True)
class Rechnungen:
    # (invoice, *, date, amount, method, account, user) -> Payment
    add_payment: Callable
    # (run, user): Lastschriftlauf buchen
    book_run: Callable
    # invoice: Rechnung für die Änderung sperren (select_for_update)
    lock_invoice: Callable
    # invoice: bezahlten Stand neu berechnen
    update_paid: Callable
    # invoice: Zahlungen ohne Zuordnung zu Vorschüssen sicherstellen
    ensure_unallocated: Callable
    # org -> Rechnungseinstellungen (angelegt, falls nötig)
    settings_for: Callable
    # (org, membership, *, for_invoice) -> {"recipient_name", "recipient_address", …}
    member_recipient: Callable
    # Buchung -> Mitgliedschaft, die im Arbeitsbereich sichtbar ist (oder None)
    visible_membership: Callable


_rechnungen: Rechnungen | None = None


def register(rechnungen: Rechnungen) -> None:
    global _rechnungen
    _rechnungen = rechnungen


def rechnungen() -> Rechnungen:
    if _rechnungen is None:
        raise RuntimeError("Keine Rechnungen angemeldet (billing/apps.py)")
    return _rechnungen
