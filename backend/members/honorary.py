"""Ehrungen: Bezeichnungen je Verein oder Dachverband, Verleihung am Mitglied.

- Vereine und Dachverbände legen ihre Ehrungen selbst an (Mitglieder › Einrichtung).
  Je Ehrung optional eine Beitragsanpassung: beitragsfrei, fester Jahresbeitrag
  oder Abschlag in Prozent. Ehrungen des Vereins wirken auf den Vereinsbeitrag,
  Ehrungen des Dachverbands auf den Verbandsbeitrag des Vereins für dieses Mitglied.
- Verliehen wird mit Von-/Bis-Datum; mehrere Ehrungen gleichzeitig sind möglich.
  Hat ein Mitglied mehrere Ehrungen mit Beitragsanpassung, gilt die günstigste.
- Ein Verein sieht zusätzlich die Ehrungen, die der Dachverband seinen Mitgliedern
  verliehen hat (nur lesen).
"""

from __future__ import annotations

import datetime
from decimal import ROUND_HALF_UP, Decimal

from django.db.models import Q
from django.utils.translation import gettext
from rest_framework import serializers

from organizations.models import Organization

from .models import HonoraryTitle, HonoraryTitleAward, overlaps, today

CENT = Decimal("0.01")


# --- Abfragen ---


def current_awards(on: datetime.date | None = None):
    on = on or today()
    return HonoraryTitleAward.objects.filter(valid_from__lte=on).filter(
        Q(valid_until__isnull=True) | Q(valid_until__gte=on)
    )


def visible_orgs(org: Organization) -> list[int]:
    """Organisationen, deren Ehrungen ``org`` an seinen Mitgliedern sieht."""
    ids = [org.pk]
    if org.type == Organization.Type.CLUB and org.parent_id:
        ids.append(org.parent_id)
    return ids


def titles_by_person(person_ids, org: Organization, on=None, full_names=False):
    """Person → aktuelle Ehrungen (Namen), eigene zuerst, dann die des Dachverbands."""
    result: dict[int, list[str]] = {}
    own_first = sorted(
        current_awards(on)
        .filter(person_id__in=person_ids, organization_id__in=visible_orgs(org))
        .select_related("title"),
        key=lambda a: (a.organization_id != org.pk, a.title.sort_order, a.title.name),
    )
    for a in own_first:
        names = result.setdefault(a.person_id, [])
        if a.title.name not in names:
            names.append(a.title.name)
    return result


def adjusted_fee(titles, normal: Decimal) -> tuple[Decimal, str] | None:
    """Beitrag nach Ehrungen (günstigste gilt) und Name der Ehrung, sonst None.

    Eine Ehrung verteuert nie: Liegt der Ehrenbeitrag über dem normalen Beitrag, bleibt
    es beim normalen (Datenaudit 08.11. DA-07, FD-03)."""
    best = None
    for t in titles:
        if t.fee_mode == HonoraryTitle.FeeMode.FREE:
            amount = Decimal("0.00")
        elif t.fee_mode == HonoraryTitle.FeeMode.AMOUNT and t.fee_amount is not None:
            amount = t.fee_amount
        elif t.fee_mode == HonoraryTitle.FeeMode.DISCOUNT and t.fee_discount_percent is not None:
            factor = (Decimal(100) - t.fee_discount_percent) / Decimal(100)
            amount = (normal * factor).quantize(CENT, ROUND_HALF_UP)
        else:
            continue
        if best is None or amount < best[0]:
            best = (amount, t.name)
    if best is not None and best[0] > normal:
        return None
    return best


# --- Bezeichnungen ---


class HonoraryTitleSerializer(serializers.ModelSerializer):
    in_use = serializers.SerializerMethodField()
    own = serializers.SerializerMethodField()
    owner_name = serializers.CharField(source="organization.display_name", read_only=True)
    fee_text = serializers.CharField(read_only=True)
    plural = serializers.CharField(read_only=True)

    class Meta:
        model = HonoraryTitle
        fields = [
            "id",
            "name",
            "name_plural",
            "plural",
            "fee_mode",
            "fee_amount",
            "fee_discount_percent",
            "fee_text",
            "is_archived",
            "sort_order",
            "is_public",
            "year_only",
            "in_use",
            "own",
            "owner_name",
        ]

    def get_in_use(self, obj) -> bool:
        return obj.awards.exists()

    def get_own(self, obj) -> bool:
        org = self.context.get("org")
        return org is not None and obj.organization_id == org.pk

    def validate_name(self, value: str) -> str:
        value = value.strip()
        org = self.context["org"]
        qs = HonoraryTitle.objects.filter(organization=org, name__iexact=value)
        if self.instance:
            qs = qs.exclude(pk=self.instance.pk)
        if qs.exists():
            raise serializers.ValidationError(gettext("Diese Ehrung gibt es schon."))
        return value

    def validate(self, attrs):
        get = lambda k: attrs.get(k, getattr(self.instance, k, None))  # noqa: E731
        mode = get("fee_mode") or HonoraryTitle.FeeMode.NONE
        amount, percent = get("fee_amount"), get("fee_discount_percent")
        if mode == HonoraryTitle.FeeMode.AMOUNT:
            if amount is None:
                raise serializers.ValidationError(
                    {"fee_amount": gettext("Bitte einen Betrag angeben.")}
                )
            if amount < 0:
                raise serializers.ValidationError(
                    {"fee_amount": gettext("Der Beitrag darf nicht negativ sein.")}
                )
        if mode == HonoraryTitle.FeeMode.DISCOUNT and (percent is None or not (0 < percent <= 100)):
            raise serializers.ValidationError(
                {"fee_discount_percent": gettext("Der Abschlag liegt zwischen 0 und 100 Prozent.")}
            )
        return attrs


# --- Verleihungen ---


class AwardSerializer(serializers.ModelSerializer):
    title_name = serializers.CharField(source="title.name", read_only=True)
    fee_text = serializers.CharField(source="title.fee_text", read_only=True)
    owner_name = serializers.CharField(source="organization.display_name", read_only=True)
    year_only = serializers.BooleanField(source="title.year_only", read_only=True)

    class Meta:
        model = HonoraryTitleAward
        fields = [
            "id",
            "title",
            "title_name",
            "fee_text",
            "owner_name",
            "valid_from",
            "valid_until",
            "note",
            "display_title",
            "year_only",
            "version",
        ]

    def get_fields(self):
        fields = super().get_fields()
        org = self.context.get("org")
        if org is not None:
            fields["title"].queryset = HonoraryTitle.objects.filter(organization=org)
        return fields

    def validate_display_title(self, value: str) -> str:
        return " ".join(value.split())

    def validate(self, attrs):
        start = attrs.get("valid_from", getattr(self.instance, "valid_from", None))
        end = attrs.get("valid_until", getattr(self.instance, "valid_until", None))
        title = attrs.get("title", getattr(self.instance, "title", None))
        if title is not None and title.year_only and start:
            # Nur Jahr der Verleihung: 1.1. des Jahres
            start = start.replace(month=1, day=1)
            attrs["valid_from"] = start
        if end and start and end < start:
            raise serializers.ValidationError(
                {"valid_until": gettext("Das Ende liegt vor dem Beginn.")}
            )
        if self.instance is None and title is not None and title.is_archived:
            raise serializers.ValidationError({"title": gettext("Diese Ehrung ist archiviert.")})
        person_id = self.context["person_id"]
        others = HonoraryTitleAward.objects.filter(
            organization=self.context["org"], person_id=person_id, title=title
        )
        if self.instance:
            others = others.exclude(pk=self.instance.pk)
        for other in others:
            if overlaps(start, end, other.valid_from, other.valid_until):
                raise serializers.ValidationError(
                    gettext("Das Mitglied hat diese Ehrung im Zeitraum bereits.")
                )
        return attrs


def awards_of(person_id: int, org: Organization) -> dict:
    """Ehrungen einer Person aus Sicht von ``org``: eigene und (Verein) die des Dachverbands."""
    qs = HonoraryTitleAward.objects.filter(person_id=person_id).select_related(
        "title", "organization"
    )
    own = qs.filter(organization=org)
    data = {"own": AwardSerializer(own, many=True).data}
    if org.type == Organization.Type.CLUB and org.parent_id:
        data["federation"] = AwardSerializer(
            qs.filter(organization_id=org.parent_id), many=True
        ).data
    return data


def stale_award() -> str:
    return gettext("Die Ehrung wurde inzwischen geändert. Bitte neu laden.")
