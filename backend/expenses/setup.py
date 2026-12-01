"""Einstellungen der Auslagen: Eingaben prüfen und übernehmen (ohne Speichern)."""

from __future__ import annotations

from django.utils import timezone
from django.utils.translation import gettext
from rest_framework import serializers

from . import services
from .data import drf_errors
from .models import ExpenseSettings


def apply(org, cfg: ExpenseSettings, data) -> None:
    """Geänderte Felder an ``cfg`` setzen; gespeichert und protokolliert wird in der View."""
    with drf_errors():
        if "submitters" in data:
            if data["submitters"] not in ExpenseSettings.Submitters.values:
                raise serializers.ValidationError({"submitters": gettext("Ungültig.")})
            cfg.submitters = data["submitters"]
        for field in ("self_limit", "km_rate"):
            if field in data:
                value = services.money(data[field])
                if value < 0 or value > services.MAX_AMOUNT:
                    raise serializers.ValidationError({field: gettext("Ungültiger Betrag.")})
                setattr(cfg, field, value)
        if "second_from" in data:
            value = data["second_from"]
            cfg.second_from = None if value in (None, "") else services.money(value)
            if cfg.second_from is not None and cfg.second_from <= 0:
                raise serializers.ValidationError({"second_from": gettext("Ungültiger Betrag.")})
        if "hint_months" in data:
            try:
                months = int(data["hint_months"])
            except (TypeError, ValueError) as exc:
                raise serializers.ValidationError({"hint_months": gettext("Ungültig.")}) from exc
            if not 0 <= months <= 36:
                raise serializers.ValidationError({"hint_months": gettext("0 bis 36 Monate.")})
            cfg.hint_months = months
        if "confirm_departments" in data:
            from organizations.models import Department

            ids = [int(i) for i in data["confirm_departments"] or [] if str(i).isdigit()]
            valid = set(
                Department.objects.filter(organization=org, pk__in=ids).values_list("pk", flat=True)
            )
            cfg.confirm_departments = sorted(valid)
        for field in ("mileage_enabled", "advances_enabled", "links_enabled"):
            if field in data:
                setattr(cfg, field, bool(data[field]))
        if "waiver_basis" in data:
            cfg.waiver_basis = " ".join(str(data["waiver_basis"] or "").split())[:300]
        if "waiver_basis_date" in data:
            cfg.waiver_basis_date = services._date(data["waiver_basis_date"], "waiver_basis_date")
            if cfg.waiver_basis_date and cfg.waiver_basis_date > timezone.localdate():
                raise serializers.ValidationError(
                    {"waiver_basis_date": gettext("Das Datum liegt in der Zukunft.")}
                )
        if bool(cfg.waiver_basis) != bool(cfg.waiver_basis_date):
            raise serializers.ValidationError(
                {
                    "waiver_basis": gettext(
                        "Für Spenden statt Erstattung bitte Grundlage und Datum angeben."
                    )
                }
            )
