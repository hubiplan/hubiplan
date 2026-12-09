"""Ausgabe an Mitglieder und Wartung, für jedes Material (Prüfung der Modularisierung, F4).

Uniformen, Trikots, Instrumente, Schlüssel: Ausgeben setzt den Ort des Materials auf das
Mitglied und merkt den alten Ort, Zurücknehmen stellt ihn wieder her oder setzt einen neuen.
Wartungen halten Zustand und nächste Fälligkeit fest. Rechte, Sperre des Materials,
Transaktion und Protokoll bleiben beim Aufrufer (``views.LoanView``, Musikausstattung).
"""

from __future__ import annotations

from django.shortcuts import get_object_or_404
from django.utils import timezone
from django.utils.translation import gettext
from rest_framework import serializers

from .models import CONDITIONS, MaterialLoan, MaterialMaintenance
from .serializers import ItemInput


def open_loan(item):
    return item.loans.filter(returned_at=None).first()


def issue(user, scope, item, *, member_id=None, name="", due_date=None, note="") -> MaterialLoan:
    """Material an ein Mitglied (oder einen Gast mit Namen) ausgeben."""
    due = serializers.DateField().run_validation(due_date)
    if due < timezone.localdate() or item.condition not in ["ready", "limited"] or open_loan(item):
        raise serializers.ValidationError(
            gettext(
                "Bitte einsatzfähiges, nicht ausgegebenes Material "
                "und eine gültige Rückgabefrist wählen."
            )
        )
    note = serializers.CharField(max_length=1000, allow_blank=True, default="").run_validation(
        note or ""
    )
    name = serializers.CharField(max_length=200, allow_blank=True, default="").run_validation(
        name or ""
    )
    if not member_id and not name.strip():
        raise serializers.ValidationError(gettext("Bitte wählen, an wen es ausgegeben wird."))
    location = {
        k: getattr(item, k) for k in ["location_kind", "member_id", "address", "location_note"]
    }
    if member_id:
        form = ItemInput(
            data={"location_kind": "member", "member": member_id},
            partial=True,
            context={"scope": scope, "item": item},
        )
        form.is_valid(raise_exception=True)
        for field, value in form.validated_data.items():
            setattr(item, field, value)
        item.location_note = ""
        name = ""
    else:
        item.location_kind, item.member_id, item.address = "unknown", None, {}
        item.location_note = gettext("Ausgegeben an {name}.").format(name=name.strip())[:300]
    return MaterialLoan.objects.create(
        organization_id=item.organization_id,
        department_id=item.department_id,
        item=item,
        member_id=member_id or None,
        borrower_name=name.strip(),
        due_date=due,
        issued_by=user,
        location_before=location,
        issue_condition=item.condition,
        note=note,
    )


def take_back(user, scope, item, data) -> MaterialLoan:
    """Ausgabe beenden: Ort wiederherstellen oder neu setzen, Zustand festhalten."""
    loan_id = serializers.IntegerField(min_value=1).run_validation(data.get("loan"))
    loan = get_object_or_404(item.loans, pk=loan_id, returned_at=None)
    restore = serializers.BooleanField().run_validation(data.get("restore_location"))
    location = (
        dict(loan.location_before)
        if restore
        else {
            "location_kind": "address",
            "address": data.get("address", {}),
            "location_note": "",
        }
    )
    if "member_id" in location:
        location["member"] = location.pop("member_id")
    if location.get("location_kind") not in ["address", "member"]:
        raise serializers.ValidationError(gettext("Bitte einen gültigen Rückgabeort wählen."))
    form = ItemInput(data=location, partial=True, context={"scope": scope, "item": item})
    form.is_valid(raise_exception=True)
    for field, value in form.validated_data.items():
        setattr(item, field, value)
    item.condition = serializers.ChoiceField(choices=CONDITIONS).run_validation(
        data.get("condition")
    )
    item.condition_note = serializers.CharField(max_length=500, allow_blank=True).run_validation(
        data.get("condition_note", "")
    )
    loan.returned_at, loan.returned_by, loan.return_condition = (
        timezone.now(),
        user,
        item.condition,
    )
    loan.return_note = serializers.CharField(max_length=1000, allow_blank=True).run_validation(
        data.get("note", "")
    )
    loan.save()
    return loan


def maintain(user, item, data) -> MaterialMaintenance:
    """Wartung eintragen und die nächste Fälligkeit am Material merken."""
    date = serializers.DateField().run_validation(data.get("date"))
    next_due = serializers.DateField(allow_null=True).run_validation(data.get("next_due"))
    if date > timezone.localdate() or (next_due and next_due < date):
        raise serializers.ValidationError(
            gettext("Bitte Wartungsdatum und nächste Fälligkeit prüfen.")
        )
    item.condition = serializers.ChoiceField(choices=CONDITIONS).run_validation(
        data.get("condition")
    )
    note = serializers.CharField(max_length=1000, allow_blank=True).run_validation(
        data.get("note", "")
    )
    item.condition_note = note[:500]
    item.maintenance_due = next_due
    return MaterialMaintenance.objects.create(
        organization_id=item.organization_id,
        department_id=item.department_id,
        item=item,
        date=date,
        next_due=next_due,
        condition=item.condition,
        note=note,
        actor=user,
    )


def borrower(loan) -> str:
    """Anzeigename: Mitglied oder Gast."""
    if loan.member_id:
        return str(loan.member.person)
    return loan.borrower_name or gettext("Gelöschtes Mitglied")


def loan_rows(item, include_location=False, names=True) -> dict:
    """Ausgaben und Wartungen eines Materials für die Ansicht. Ohne Leserecht für Mitglieder
    steht statt des Namens nur „Mitglied“ (wie beim Ort des Materials)."""
    loans = list(item.loans.select_related("member__person").order_by("-pk")[:100])
    active = next((row for row in loans if row.returned_at is None), None)
    today = timezone.localdate()
    return {
        "size": item.size,
        "maintenance_due": item.maintenance_due,
        "maintenance_overdue": bool(item.maintenance_due and item.maintenance_due <= today),
        "active_loan": active.pk if active else None,
        "return_location": active.location_before if active and include_location else None,
        "loans": [
            {
                "id": row.pk,
                "member": row.member_id,
                "name": borrower(row) if names or not row.member_id else gettext("Mitglied"),
                "issued_at": row.issued_at,
                "due_date": row.due_date,
                "returned_at": row.returned_at,
                "overdue": not row.returned_at and row.due_date < today,
                "issue_condition": row.issue_condition,
                "return_condition": row.return_condition,
                "note": row.note,
                "return_note": row.return_note,
            }
            for row in loans
        ],
        "maintenance": list(
            item.maintenance.order_by("-date", "-pk").values(
                "id", "date", "next_due", "condition", "note"
            )[:100]
        ),
    }
