"""Mitglieder eines Dachverbands über alle Vereine: Abfrage, Filter und Zeilen."""

from __future__ import annotations

from django.db.models import Exists, OuterRef, Q, Subquery

from .listing import member_rows
from .models import Membership, MembershipPeriod, MemberTypeAssignment, today
from .personsearch import name_ids, ordered


def federation_queryset(federation):
    on = today()
    open_period = MembershipPeriod.objects.filter(
        membership=OuterRef("pk"), entry_date__lte=on
    ).filter(Q(exit_date__isnull=True) | Q(exit_date__gte=on))
    current_type = MemberTypeAssignment.objects.filter(
        membership=OuterRef("pk"), valid_from__lte=on
    ).filter(Q(valid_until__isnull=True) | Q(valid_until__gte=on))
    first_entry = MembershipPeriod.objects.filter(membership=OuterRef("pk")).order_by("entry_date")
    last_exit = MembershipPeriod.objects.filter(membership=OuterRef("pk")).order_by("-entry_date")
    return (
        Membership.objects.filter(scope=federation)
        .select_related("person", "person__federation", "organization")
        .annotate(
            is_current=Exists(open_period),
            current_type_id=Subquery(current_type.values("member_type_id")[:1]),
            current_type_name=Subquery(current_type.values("member_type__name")[:1]),
            current_type_reported=Subquery(current_type.values("member_type__reported")[:1]),
            current_type_active=Subquery(current_type.values("member_type__active")[:1]),
            entry_date=Subquery(first_entry.values("entry_date")[:1]),
            exit_date=Subquery(last_exit.values("exit_date")[:1]),
        )
    )


def filter_federation(qs, params):
    status = params.get("status", "aktiv")
    if status == "aktiv":
        qs = qs.filter(is_current=True)
    elif status == "ehemalig":
        qs = qs.filter(is_current=False)
    if params.get("verein"):
        qs = qs.filter(organization_id=params["verein"])
    if params.get("gemeldet") == "1":
        qs = qs.filter(current_type_reported=True)
    if params.get("aktiv") == "1":
        qs = qs.filter(current_type_active=True)
    title = str(params.get("ehrentitel") or "")
    if title == "mit" or title.isdigit():
        from .honorary import current_awards

        # nur Ehrungen des Dachverbands (Verbandsbereich der Mitgliedschaft)
        awards = current_awards().filter(
            person_id=OuterRef("person_id"), organization_id=OuterRef("scope_id")
        )
        if title.isdigit():
            awards = awards.filter(title_id=int(title))
        qs = qs.filter(Exists(awards))
    search = (params.get("suche") or "").strip()
    for word in search.split():
        q = Q(pk__in=name_ids(qs, word))
        if word.isdigit():
            q |= Q(person__federation__member_number=int(word))
        qs = qs.filter(q)
    ordering = {
        "name": ("person__last_name", "person__first_name"),
        "-name": ("-person__last_name", "-person__first_name"),
        "verein": ("organization__name", "person__last_name"),
        "nummer": ("person__federation__member_number",),
    }.get(params.get("sortierung", "name"), ("person__last_name", "person__first_name"))
    return ordered(qs, *ordering, "pk")


def federation_rows(memberships, full_names: bool = False) -> list[dict]:
    """Zeilen je Mitgliedschaft; Kontakt/Abteilungen aus Sicht des jeweiligen Vereins."""
    by_club: dict[int, list] = {}
    for m in memberships:
        by_club.setdefault(m.organization_id, []).append(m)
    rows_by_id = {}
    for items in by_club.values():
        club = items[0].organization
        for row in member_rows(items, club, full_names):
            row["club"] = club.name if full_names else club.display_name
            row["club_id"] = club.pk
            rows_by_id[row["id"]] = row
    return [rows_by_id[m.pk] for m in memberships]


def correct_person(org, user, m: Membership, values: dict) -> None:
    """Der Dachverband berichtigt Namen, Geburtsdatum und Kontakt einer Person; die Änderung
    steht im Protokoll des Verbands und des Vereins."""
    from django.utils.translation import gettext
    from rest_framework.exceptions import ValidationError

    from audit.log import diff, record, snapshot

    from . import services

    person = m.person
    before = snapshot(person)
    for f in ("last_name", "first_name", "birth_date", "gender", "title"):
        if f in values:
            setattr(person, f, values[f])
    person.save()
    changes = diff(before, snapshot(person))
    contact = {k: values[k] for k in services.CONTACT_FIELDS if k in values}
    if contact:
        old = services.contact_for(person, m.organization)
        new = services.save_contact(person, m.organization, contact)
        changes.update(diff(snapshot(old) if old else {}, snapshot(new)))
    changes.pop("Verbandsbereich", None)
    changes.pop("person", None)
    if not changes:
        raise ValidationError(gettext("Keine Änderungen."))
    m.save(update_fields=["version", "updated_at"])
    changes["geändert durch Dachverband"] = [None, org.name]
    record(org, user, "update", m, changes, person=person)
    record(m.organization, user, "update", m, changes, person=person)
