"""Was sich an einer Buchung noch ändern lässt, je nachdem, woran sie hängt."""

from __future__ import annotations

from django.core.exceptions import ValidationError as DjangoValidationError
from django.utils.translation import gettext
from rest_framework import serializers

from . import services
from .receipts import QUITTUNG_LOCKED, _quittung_of


def ensure_change_allowed(instance, data: dict) -> None:
    """Prüft die geänderten Felder gegen Festschreibung, Storno, Quittung, Zahlungseingang,
    Splitbuchung und zugeordneten Kontoumsatz; sonst Fehlermeldung."""
    # Festgeschrieben (Folgemonat abgelaufen oder „Festschreiben bis“): nur noch Storno
    try:
        services.ensure_not_fixed(instance)
    except DjangoValidationError as exc:
        raise serializers.ValidationError(" ".join(exc.messages)) from exc
    if services.in_storno(instance):
        locked = ("amount", "kind", "account", "to_account", "date", "number", "category")
        if any(k in data and data[k] != getattr(instance, k) for k in locked):
            raise serializers.ValidationError(
                gettext(
                    "Die Buchung gehört zu einem Storno. Betrag, Art, Konto, Datum, Nummer "
                    "und Kategorie bleiben, wie sie sind."
                )
            )
    if _quittung_of(instance) is not None:
        locked = ("amount", "kind", "account", "date", "number", "category", "counterparty")
        if any(k in data and data[k] != getattr(instance, k) for k in locked):
            raise serializers.ValidationError(QUITTUNG_LOCKED)
    if hasattr(instance, "payment"):
        locked = ("amount", "kind", "account", "date")
        if any(k in data and data[k] != getattr(instance, k) for k in locked):
            raise serializers.ValidationError(
                gettext(
                    "Die Buchung gehört zu einem Zahlungseingang. Datum, Betrag und Konto "
                    "bitte über die Zahlung unter Beiträge → Rechnungen ändern."
                )
            )
    lead = instance.split_of if instance.split_of_id else instance
    if instance.split_of_id or instance.split_parts.exists():
        # Splitbuchung: ein Zahlungsvorgang, Datum, Art und Konto gelten für alle Teile
        locked = ["kind", "account", "date"]
        if lead.bank_lines.exists():
            locked.append("amount")
        if any(k in data and data[k] != getattr(instance, k) for k in locked):
            raise serializers.ValidationError(
                gettext(
                    "Die Buchung ist Teil einer Splitbuchung. Datum, Art und Konto (bei "
                    "zugeordnetem Kontoumsatz auch der Betrag) gelten für alle Teile; bitte "
                    "stornieren und neu buchen."
                )
            )
    if instance.bank_lines.exists():
        # Audit 31.10. FIN31-R03: zugeordneter Kontoumsatz muss zur Buchung passen
        locked = ("amount", "kind", "account")
        if any(k in data and data[k] != getattr(instance, k) for k in locked):
            raise serializers.ValidationError(
                gettext(
                    "Die Buchung ist einem Kontoumsatz zugeordnet. Betrag, Art und Konto "
                    "bitte nur ändern, nachdem die Zuordnung unter Kontoauszüge gelöst ist."
                )
            )
