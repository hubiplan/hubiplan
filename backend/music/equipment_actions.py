"""Musikausstattung: ausgeben, zurücknehmen und warten, ohne HTTP.

Die Funktionen prüfen die Angaben der Anfrage Schritt für Schritt und ändern Material, Ausgabe
und Wartung. Rechte, Sperre des Materials, Transaktion und Protokoll bleiben in der View
(``equipment.EquipmentView``).
"""

from __future__ import annotations

from django.shortcuts import get_object_or_404
from django.utils import timezone
from django.utils.translation import gettext
from rest_framework import serializers

from materials.serializers import ItemInput

from .models import EquipmentLoan, EquipmentMaintenance, Musician

CONDITIONS = ["ready", "limited", "defective", "retired"]


def issue(org, user, scope, item, equipment, data) -> None:
    """Ausstattung an einen Musiker ausgeben; der Ort des Materials wechselt zum Mitglied."""
    musician_id = serializers.IntegerField(min_value=1).run_validation(data.get("musician"))
    musician = get_object_or_404(Musician, pk=musician_id, organization=org, active=True)
    due = serializers.DateField().run_validation(data.get("due_date"))
    if (
        due < timezone.localdate()
        or item.condition not in ["ready", "limited"]
        or equipment.loans.filter(returned_at=None).exists()
    ):
        raise serializers.ValidationError(
            gettext(
                "Bitte einsatzfähiges, nicht ausgegebenes Material "
                "und eine gültige Rückgabefrist wählen."
            )
        )
    note = serializers.CharField(max_length=1000, allow_blank=True, default="").run_validation(
        data.get("note", "")
    )
    location = {
        k: getattr(item, k) for k in ["location_kind", "member_id", "address", "location_note"]
    }
    if musician.membership_id:
        form = ItemInput(
            data={"location_kind": "member", "member": musician.membership_id},
            partial=True,
            context={"scope": scope, "item": item},
        )
        form.is_valid(raise_exception=True)
        for field, value in form.validated_data.items():
            setattr(item, field, value)
        item.location_note = ""
    else:
        item.location_kind, item.member_id, item.address = "unknown", None, {}
        item.location_note = gettext(
            "Ausgegeben an Gastmusiker; Zuordnung in der Musikausstattung."
        )
    EquipmentLoan.objects.create(
        organization=org,
        equipment=equipment,
        musician=musician,
        due_date=due,
        issued_by=user,
        location_before=location,
        issue_condition=item.condition,
        note=note,
    )


def take_back(user, scope, item, equipment, data) -> None:
    """Ausgabe beenden: Ort wiederherstellen oder neu setzen, Zustand festhalten."""
    loan_id = serializers.IntegerField(min_value=1).run_validation(data.get("loan"))
    loan = get_object_or_404(equipment.loans, pk=loan_id, returned_at=None)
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


def maintain(org, user, item, equipment, data) -> None:
    """Wartung eintragen und die nächste Fälligkeit merken."""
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
    EquipmentMaintenance.objects.create(
        organization=org,
        equipment=equipment,
        date=date,
        next_due=next_due,
        condition=item.condition,
        note=note,
        actor=user,
    )
    equipment.maintenance_due = next_due
    equipment.save(update_fields=["maintenance_due"])
