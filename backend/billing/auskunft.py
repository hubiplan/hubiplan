"""Beitrag der Rechnungen zur Auskunft nach Art. 15 DSGVO (``members/auskunft.py``)."""

from __future__ import annotations

from decimal import Decimal

from django.db.models import Q

from members import auskunft
from members.auskunft import Anfrage, dump, row, rows
from members.models import Membership
from partners.models import BusinessPartner

from .models import HouseholdPayer, Invoice, Mandate


def _paid_households(membership: Membership) -> list[int]:
    """Haushalte und Firmen, für die die Person zahlt (Gesamtaudit 15.11., PF-20)."""
    return list(
        HouseholdPayer.objects.filter(membership=membership).values_list("household_id", flat=True)
    )


def _own(inv, membership: Membership, households: list[int]) -> bool:
    """Rechnung an die Person selbst: an sie oder an einen Haushalt, für den sie zahlt."""
    return inv.membership_id == membership.pk or (
        inv.household_id is not None and inv.household_id in households
    )


def _invoices(membership: Membership):
    households = _paid_households(membership)
    return list(
        Invoice.objects.filter(
            Q(membership=membership)
            | Q(lines__membership=membership)
            | Q(household_id__in=households)
        )
        .distinct()
        .prefetch_related("lines", "payments")
        .order_by("date", "pk")
    )


# Sammelrechnung an jemand anderen: nur der nötige Zusammenhang (Fachfrage FQ13)
SHARED_INVOICE_FIELDS = (
    "number",
    "year",
    "status",
    "recipient_name",
    "date",
    "due_date",
    "subject",
    "cancelled_at",
)


def _invoice_rows(invoices, membership: Membership | None = None) -> list[dict]:
    """Rechnungen an die Person vollständig. Steht die Person nur in einzelnen Posten einer
    Sammelrechnung an jemand anderen, gehören nur ihre eigenen Posten in die Auskunft, mit
    Nummer, Datum und Rechnungsempfänger als Zusammenhang; Posten, Anschrift und Zahlungen
    der anderen bleiben draußen (Fachfrage FQ13)."""
    result = []
    households = _paid_households(membership) if membership is not None else []
    for inv in invoices:
        if membership is not None and not _own(inv, membership, households):
            own = [line for line in inv.lines.all() if line.membership_id == membership.pk]
            data = {name: getattr(inv, name) for name in SHARED_INVOICE_FIELDS}
            data["sammelrechnung"] = True
            data["positionen"] = [row(line) for line in own]
            data["eigene_summe"] = sum((line.amount for line in own), Decimal("0"))
            result.append(data)
            continue
        data = row(inv, {"created_by"})
        data["positionen"] = [row(line) for line in inv.lines.all()]
        data["zahlungen"] = [row(p, {"created_by", "booking"}) for p in inv.payments.all()]
        result.append(data)
    return result


def teil(anfrage: Anfrage) -> dict[str, str | bytes]:
    membership = anfrage.membership
    files: dict[str, str | bytes] = {}
    invoices = _invoices(membership)
    files["rechnungen.json"] = dump(_invoice_rows(invoices, membership))
    # Als PDF nur Rechnungen an die Person selbst; eine Sammelrechnung zeigt alle Posten
    households = _paid_households(membership)
    issued = [i for i in invoices if i.number and _own(i, membership, households)]
    if issued:
        from . import pdf

        files["rechnungen.pdf"] = pdf.render(issued)
    # Auch Mandate eines Haushalts, für den die Person zahlt (PF-20)
    files["mandate.json"] = dump(
        [
            row(m)
            for m in Mandate.objects.filter(
                Q(membership=membership) | Q(household_id__in=households)
            )
        ]
    )
    files["zahler.json"] = dump(rows(HouseholdPayer.objects.filter(**anfrage.mine)))
    files["geschaeftspartner.json"] = dump(rows(BusinessPartner.objects.filter(**anfrage.mine)))
    return files


def register() -> None:
    auskunft.register_part("billing", teil)
