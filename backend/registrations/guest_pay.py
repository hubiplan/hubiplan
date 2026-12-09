"""Online bezahlen ohne Mitgliederbereich (Gäste, öffentliche Anmeldung A4).

Wer sich über das öffentliche Formular angemeldet hat, kommt über den Link „Anmeldung ansehen“
an seine Anmeldung. Hat der Verein einen Anbieter für die Online-Bezahlung eingerichtet, lässt
sich dort die Rechnung der Anmeldung (Teilnahmegebühr, Eintrittskarten, Zusatzleistungen) oder
eine Stornogebühr bezahlen. Bezahlt wird wie im Mitgliederbereich über ``onlinepay.services``:
Zahlung zur Rechnung, Buchung auf dem Konto des Anbieters, Gebühr als eigene Ausgabe.

Der Link ist der Ausweis: Er nennt die Anmeldung und trägt ihren Zufallswert. Bezahlt werden
kann nur eine Rechnung, die zu dieser Anmeldung gehört.
"""

from __future__ import annotations

from django.core.exceptions import ValidationError
from django.utils.translation import gettext

from billing.models import Invoice
from onlinepay import services as pay
from onlinepay.models import OnlinePayment

from .models import Registration


def invoices(reg: Registration) -> list[Invoice]:
    """Rechnungen der Anmeldung: Teilnahmegebühr und (falls eigene) Stornogebühr."""
    found: list[Invoice] = []
    for inv in (reg.invoice, reg.fee_invoice):
        if inv is not None and all(inv.pk != other.pk for other in found):
            found.append(inv)
    return found


def payable(reg: Registration) -> Invoice | None:
    """Erste Rechnung der Anmeldung, die sich gerade online bezahlen lässt."""
    for inv in invoices(reg):
        if pay.can_pay(inv):
            return inv
    return None


def pay_data(reg: Registration) -> dict | None:
    """Angaben für den Knopf „Jetzt online bezahlen“ auf der Seite der Anmeldung."""
    inv = payable(reg)
    if inv is None:
        return None
    return {"invoice": inv.pk, "number": inv.display_number, **pay.pay_info(inv)}


def ready(reg: Registration) -> bool:
    """Ob der Hinweis „online bezahlen“ in die Bestätigung gehört."""
    return bool(reg.access_nonce) and payable(reg) is not None


def _invoice(reg: Registration, invoice_id) -> Invoice:
    for inv in invoices(reg):
        if str(inv.pk) == str(invoice_id):
            return inv
    raise ValidationError(gettext("Diese Rechnung gehört nicht zu der Anmeldung."))


def start(reg: Registration, invoice_id, return_url: str) -> OnlinePayment:
    """Bezahlvorgang über den offenen Betrag einer Rechnung der Anmeldung anlegen."""
    return pay.start(_invoice(reg, invoice_id), None, return_url)


def check(reg: Registration, invoice_id) -> dict:
    """Stand beim Anbieter abfragen (nach der Rückkehr von der Bezahlseite)."""
    inv = _invoice(reg, invoice_id)
    latest = inv.online_payments.first()
    for op in inv.online_payments.filter(status=OnlinePayment.Status.OPEN):
        pay.sync(op)
    inv.refresh_from_db()
    if latest is not None:
        latest.refresh_from_db()
    return {
        "status": latest.status if latest else "",
        "status_label": latest.get_status_display() if latest else "",
        "invoice_status": inv.status,
        "outstanding": f"{inv.outstanding:.2f}",
    }
