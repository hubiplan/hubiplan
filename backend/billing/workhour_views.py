"""Arbeitsstunden mit Ersatzbeitrag: Einstellung je Mitgliedsart und Stand je Mitglied."""

from __future__ import annotations

from decimal import Decimal

from django.db import transaction
from django.utils import timezone
from django.utils.translation import gettext
from rest_framework import serializers
from rest_framework.exceptions import NotFound
from rest_framework.response import Response
from rest_framework.views import APIView

from access.api_base import OrgScopedMixin
from access.catalog import MEMBERS_EDIT, MEMBERS_VIEW
from access.modules import module_on
from members.models import MemberType
from organizations.models import Organization

from . import services, workhours
from .models import WorkHourRule


def _num(value: Decimal | None) -> str | None:
    return None if value is None else f"{value:.2f}"


class WorkHoursMixin(OrgScopedMixin):
    """Modul „Arbeitsstunden“ bei den Mitgliedern: Rechte der Mitgliederverwaltung."""

    read_permission = MEMBERS_VIEW
    write_permission = MEMBERS_EDIT
    allowed_org_types = (Organization.Type.CLUB,)

    def initial(self, request, *args, **kwargs):
        super().initial(request, *args, **kwargs)
        if not module_on(self.org, "workhours"):
            raise NotFound(gettext("Arbeitsstunden sind hier nicht eingeschaltet."))


class WorkHoursView(WorkHoursMixin, APIView):
    """GET Einstellung; PUT {min_age, max_age, rows: [{member_type, hours, rate}]}.

    Leere Stunden heißen: keine Pflichtstunden für diese Mitgliedsart."""

    def data(self) -> dict:
        cfg = services.settings_for(self.org)
        rules = {r.member_type_id: r for r in WorkHourRule.objects.filter(organization=self.org)}
        year = self.org.fiscal_year_of(timezone.localdate())
        return {
            "helpers_on": module_on(self.org, "helpers"),
            "billing_on": module_on(self.org, "billing"),
            "min_age": cfg.work_min_age,
            "max_age": cfg.work_max_age,
            "years": [
                {"year": y, "label": self.org.fiscal_label(y)} for y in (year, year - 1, year - 2)
            ],
            "rows": [
                {
                    "member_type": t.pk,
                    "name": t.name,
                    "active": t.active,
                    "hours": _num(rules[t.pk].hours) if t.pk in rules else None,
                    "rate": _num(rules[t.pk].rate) if t.pk in rules else None,
                }
                for t in MemberType.objects.filter(
                    organization=self.org, is_archived=False
                ).order_by("sort_order", "name")
            ],
        }

    def get(self, request, org_id: int):
        return Response(self.data())

    @staticmethod
    def _value(raw, digits: int, key: str) -> Decimal | None:
        if raw in (None, ""):
            return None
        field = serializers.DecimalField(max_digits=digits, decimal_places=2, min_value=0)
        try:
            return field.run_validation(raw)
        except serializers.ValidationError as exc:
            raise serializers.ValidationError({key: exc.detail}) from exc

    @staticmethod
    def _age(raw, key: str) -> int | None:
        if raw in (None, ""):
            return None
        field = serializers.IntegerField(min_value=0, max_value=120)
        try:
            return field.run_validation(raw)
        except serializers.ValidationError as exc:
            raise serializers.ValidationError({key: exc.detail}) from exc

    @transaction.atomic
    def put(self, request, org_id: int):
        data = request.data if isinstance(request.data, dict) else {}
        cfg = services.settings_for(self.org)
        if "min_age" in data or "max_age" in data:
            min_age = self._age(data.get("min_age"), "min_age")
            max_age = self._age(data.get("max_age"), "max_age")
            if min_age is not None and max_age is not None and min_age > max_age:
                raise serializers.ValidationError(
                    {
                        "max_age": gettext(
                            "Das Höchstalter muss mindestens so hoch sein wie das Mindestalter."
                        )
                    }
                )
            workhours.set_ages(self.org, request.user, cfg, min_age, max_age)
        types = {t.pk: t for t in MemberType.objects.filter(organization=self.org)}
        rows = data.get("rows") if isinstance(data.get("rows"), list) else []
        for row in rows:
            if not isinstance(row, dict):
                continue
            mt = types.get(row.get("member_type"))
            if mt is None:
                raise serializers.ValidationError(gettext("Unbekannte Mitgliedsart."))
            key = str(mt.pk)
            hours = self._value(row.get("hours"), 5, f"hours-{key}")
            rate = self._value(row.get("rate"), 8, f"rate-{key}")
            workhours.set_rule(self.org, request.user, mt, hours, rate)
        return Response(self.data())


class WorkHoursBalanceView(WorkHoursMixin, APIView):
    """Stand je Mitglied für ein Geschäftsjahr: Soll, geleistet, fehlend, Ersatzbeitrag."""

    def get(self, request, org_id: int):
        raw = str(request.query_params.get("jahr") or "")
        year = int(raw) if raw.isdigit() else self.org.fiscal_year_of(timezone.localdate())
        rows = sorted(
            workhours.balances(self.org, year).values(),
            key=lambda b: (-b.missing, b.name.casefold()),
        )
        return Response(
            {
                "year": year,
                "label": self.org.fiscal_label(year),
                "people": [
                    {
                        "membership": b.membership_id,
                        "name": b.name,
                        "member_type": b.member_type,
                        "required": _num(b.required),
                        "done": _num(b.done),
                        "missing": _num(b.missing),
                        "amount": _num(b.amount),
                    }
                    for b in rows
                ],
                "total": _num(sum((b.amount for b in rows), Decimal("0"))),
            }
        )
