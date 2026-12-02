"""Mitglied meldet eigene Daten: heutige Werte und der Ablauf der Meldung, ohne HTTP."""

from __future__ import annotations

from django.db.models import Q

from memberaccess.models import PortalAccess
from members import services as member_services
from members.models import DepartmentMembership, Membership, today

from . import services


def current_values(club, membership) -> dict:
    """Heutige Werte der Felder, die ein Mitglied selbst melden kann."""
    current = dept_member_detail(club, membership, with_access=False)
    return {
        "last_name": current["last_name"],
        "first_name": current["first_name"],
        "birth_date": current["birth_date"].isoformat() if current["birth_date"] else None,
        "gender": current["gender"],
        "title": current.get("title", ""),
        **(current["contact"] or {}),
    }


def dept_member_detail(org, membership: Membership, with_access: bool) -> dict:
    person = membership.person
    contact = member_services.contact_for(person, org)
    current_type = membership.current_type()
    on = today()
    departments = (
        DepartmentMembership.objects.filter(membership=membership, valid_from__lte=on)
        .filter(Q(valid_until__isnull=True) | Q(valid_until__gte=on))
        .select_related("department")
    )
    first = membership.periods.order_by("entry_date").first()
    data = {
        "id": membership.pk,
        "version": membership.version,
        "kind": person.kind,
        "display_name": person.display_name,
        "last_name": person.last_name,
        "first_name": person.first_name,
        "birth_date": person.birth_date,
        "gender": person.gender,
        "title": person.title,
        "club_number": membership.club_number,
        "member_type": current_type.member_type.name if current_type else None,
        "entry_date": first.entry_date if first else None,
        "departments": [d.department.display_name for d in departments],
        "contact": (
            {f: getattr(contact, f) for f in member_services.CONTACT_FIELDS} if contact else None
        ),
    }
    if with_access:
        access = (
            PortalAccess.objects.filter(membership=membership, contact_person__isnull=True)
            .select_related("user")
            .first()
        )
        data["access"] = services.access_info(access)
    return data


def report_change(club, user, membership_id: int, values: dict, message: str):
    """Änderung der eigenen Daten: Kontaktdaten gelten sofort, der Rest wartet als Meldung.

    Rückgabe: die sofort übernommenen Werte und die offene Meldung (oder ``None``)."""
    from django.utils.translation import gettext
    from rest_framework import serializers

    from audit.log import record
    from members.update import update_member
    from organizations.terms import fill

    from .models import ChangeRequest

    membership = Membership.objects.select_related("person").get(pk=membership_id)
    if membership.person.is_organization:
        # Organisationen haben keinen Vornamen, kein Geburtsdatum, kein Geschlecht
        for key in ("first_name", "birth_date", "gender", "title"):
            values.pop(key, None)
    previous_values = current_values(club, membership)
    changed = {
        k: (v.isoformat() if hasattr(v, "isoformat") else v)
        for k, v in values.items()
        if (v.isoformat() if hasattr(v, "isoformat") else v) != previous_values.get(k)
    }
    if not changed:
        raise serializers.ValidationError(gettext("Es wurde nichts geändert."))
    direct = (
        {}
        if club.contact_changes_need_approval
        else {k: v for k, v in changed.items() if k in services.DIRECT_FIELDS}
    )
    pending = {k: v for k, v in changed.items() if k not in direct}
    if direct:
        # Kontaktdaten gelten sofort; update_member schreibt das Protokoll.
        update_member(club, membership, {k: values[k] for k in direct}, user)
    cr = None
    if pending:
        if ChangeRequest.objects.filter(
            membership=membership, status=ChangeRequest.Status.PENDING
        ).exists():
            raise serializers.ValidationError(
                fill(
                    "Es gibt schon eine offene Meldung. Bitte warten, bis {e_nom} sie ",
                    club,
                )
                + "bearbeitet hat."
            )
        cr = ChangeRequest.objects.create(
            organization=club,
            membership=membership,
            user=user,
            data=pending,
            previous={k: previous_values.get(k) for k in pending},
            message=message,
        )
        record(
            club,
            user,
            "create",
            cr,
            {k: [previous_values.get(k), v] for k, v in pending.items()},
            person=membership.person,
        )
    return direct, cr
