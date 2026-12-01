"""Bestand übernehmen (P2, GP-8): häufige Freitexte „Empfänger/Zahler“ als Geschäftspartner."""

from __future__ import annotations

from django.db import transaction
from django.utils.translation import gettext
from rest_framework import serializers

from audit.log import diff, record, snapshot

from .models import BusinessPartner
from .partners import next_number


def _open_bookings(org):
    from finance.models import Booking

    return Booking.objects.filter(organization=org, partner__isnull=True).exclude(counterparty="")


def _known(org) -> set[str]:
    return {p.name.casefold() for p in BusinessPartner.objects.filter(organization=org)}


def suggestions(org) -> list[dict]:
    """Freitexte, die mindestens zweimal vorkommen und noch keinem Partner entsprechen."""
    known = _known(org)
    names: dict[str, dict] = {}
    for name, membership in _open_bookings(org).values_list("counterparty", "membership_id"):
        key = " ".join(name.split()).casefold()
        if not key or key in known or membership:
            continue
        entry = names.setdefault(key, {"name": " ".join(name.split()), "count": 0})
        entry["count"] += 1
    result = sorted(
        (e for e in names.values() if e["count"] >= 2),
        key=lambda e: (-e["count"], e["name"].casefold()),
    )
    return result[:100]


def adopt(org, user, name: str, kind: str, roles: list[str]):
    """Partner anlegen und Buchungen und Bankzeilen mit genau diesem Freitext verknüpfen.

    Rückgabe: der Partner und die Zahl der verknüpften Buchungen."""
    from finance.models import BankLine, Booking

    name = " ".join(name.split())
    if name.casefold() in _known(org):
        raise serializers.ValidationError(
            {"name": gettext("Einen Geschäftspartner mit diesem Namen gibt es schon.")}
        )
    with transaction.atomic():
        partner = BusinessPartner(
            organization=org,
            name=name,
            details={"name": name, "country": "DE"},
            kind=kind,
            roles=sorted(set(roles)),
            number=next_number(org),
        )
        partner.save()
        record(org, user, "create", partner, diff({}, snapshot(partner)))
        needle = name.casefold()
        ids = [
            pk
            for pk, text in _open_bookings(org).values_list("pk", "counterparty")
            if " ".join(text.split()).casefold() == needle
        ]
        linked = Booking.objects.filter(pk__in=ids).update(partner=partner)
        lines = [
            pk
            for pk, text in BankLine.objects.filter(
                organization=org, partner__isnull=True
            ).values_list("pk", "name")
            if " ".join((text or "").split()).casefold() == needle
        ]
        BankLine.objects.filter(pk__in=lines).update(partner=partner)
        if linked:
            record(org, user, "update", partner, {"Buchungen verknüpft": [None, linked]})
    return partner, linked
