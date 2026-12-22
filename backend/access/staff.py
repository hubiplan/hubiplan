"""Mitarbeitende: Beschäftigungen anlegen, ändern und beenden (Modul ``staff``).

Konzept „Zugang für hauptamtliche Mitarbeitende“ (Ralf 22.12.2026, F1–F6 wie empfohlen):
Mitarbeitende sind keine Mitglieder. Sie haben ein persönliches Konto und Rollen der Art
„Tätigkeit“ (``Role.Kind.ACTIVITY``), die an der Beschäftigung hängen
(``RoleAssignment.employment``). Endet die Beschäftigung, enden diese Rollen am selben Tag.
Ein Jahr nach dem Ende bleiben nur Name, Tätigkeit und Zeitraum (``reduce_due``).
"""

from __future__ import annotations

import datetime

from django.db import transaction
from django.db.models import Q
from django.utils import timezone
from django.utils.translation import gettext, gettext_noop
from rest_framework import serializers
from rest_framework.exceptions import NotFound

from accounts.invitations import send_invitation
from accounts.mfa_policy import has_mfa
from accounts.models import User
from accounts.tokens import is_invitation
from audit.log import diff, record, snapshot
from core.tenancy import rls_bypass

from . import leads
from .catalog import enabled_codes_for, normalize
from .models import Employment, Role, RoleAssignment

MODULE = "staff"
# Nach dem Ende so lange sichtbar, danach nur Historie (F6)
KEEP_DAYS = 365
MAX_TEXT = 100

# Vorlagen für Tätigkeitsrollen; beim Anlegen nur die Rechte, die es in der Einheit gibt
TEMPLATES: tuple[dict, ...] = (
    {
        "id": "office",
        "name": gettext_noop("Geschäftsstelle"),
        "description": gettext_noop("Mitglieder, Termine, Anmeldungen, Belegung, Rundschreiben"),
        "permissions": [
            "members.edit",
            "cards.edit",
            "logins.edit",
            "events.edit",
            "registrations.edit",
            "bookings.edit",
            "circulars.edit",
            "docs.edit",
            "pinboard.edit",
            "todos.edit",
        ],
    },
    {
        "id": "accounting",
        "name": gettext_noop("Buchhaltung"),
        "description": gettext_noop("Kasse, Rechnungen, Beiträge, Auslagen, Geschäftspartner"),
        "permissions": [
            "finance.edit",
            "billing.edit",
            "expenses.edit",
            "partners.edit",
            "members.view",
            "docs.view",
            "todos.edit",
        ],
    },
    {
        "id": "caretaker",
        "name": gettext_noop("Hauswart"),
        "description": gettext_noop("Belegung, Räume und Anlagen, Material"),
        "permissions": [
            "infrastructure.edit",
            "bookings.edit",
            "material.edit",
            "events.view",
            "todos.edit",
        ],
    },
    {
        "id": "counter",
        "name": gettext_noop("Theke und Kasse"),
        "description": gettext_noop("Verzehrkonto bei Veranstaltungen"),
        "permissions": ["tabs.edit", "events.view"],
    },
)
TEMPLATE_BY_ID = {t["id"]: t for t in TEMPLATES}


def template_permissions(org, template: dict) -> list[str]:
    allowed = enabled_codes_for(org)
    return [c for c in normalize(template["permissions"]) if c in allowed]


def templates(org) -> list[dict]:
    return [
        {
            "id": t["id"],
            "name": gettext(t["name"]),
            "description": gettext(t["description"]),
            "permissions": template_permissions(org, t),
        }
        for t in TEMPLATES
    ]


@transaction.atomic
def role_from_template(org, user, template_id: str) -> Role:
    """Tätigkeitsrolle aus einer Vorlage anlegen (Name einmalig: „Geschäftsstelle 2“ …)."""
    template = TEMPLATE_BY_ID.get(template_id)
    if template is None:
        raise serializers.ValidationError({"template": gettext("Unbekannte Vorlage.")})
    base = gettext(template["name"])
    taken = {
        n.lower()
        for n in Role.objects.filter(organization=org, department__isnull=True).values_list(
            "name", flat=True
        )
    }
    name, n = base, 1
    while name.lower() in taken:
        n += 1
        name = f"{base} {n}"
    role = Role.objects.create(
        organization=org,
        name=name,
        description=gettext(template["description"]),
        kind=Role.Kind.ACTIVITY,
        is_board=False,
        permissions=template_permissions(org, template),
    )
    record(org, user, "create", role, diff({}, snapshot(role)))
    return role


def activity_roles(org) -> list[Role]:
    return list(
        Role.objects.filter(
            organization=org, department__isnull=True, kind=Role.Kind.ACTIVITY
        ).order_by("position", "name")
    )


def unit_roles(org) -> list[Role]:
    """Rollen selbst verwalteter Untereinheiten: Sie geben Rechte nur dort und darunter.

    Dieselben Bedingungen wie in ``memberaccess.services.department_contexts``; was dort keine
    Rechte gibt, steht hier nicht zur Wahl."""
    if not org.department_access_enabled:
        return []
    return list(
        Role.all_objects.filter(
            organization=org, department__is_active=True, department__self_managed=True
        )
        .select_related("department")
        .order_by("department__sort_order", "department__name", "position", "name")
    )


def role_label(role: Role) -> str:
    """Name der Rolle, bei Untereinheiten mit deren Namen: „Kassierer (Jugendabteilung)“."""
    if role.department_id is None:
        return role.name
    return f"{role.name} ({role.department.display_name})"


def role_choices(org) -> list[dict]:
    """Rollen, die eine Beschäftigung haben kann; ``unit`` nennt die Untereinheit."""
    return [
        {
            "id": r.pk,
            "name": role_label(r),
            "unit": r.department.display_name if r.department_id else None,
            "permissions": r.permissions,
        }
        for r in [*activity_roles(org), *unit_roles(org)]
    ]


# --- Lesen ---

# Wer die Verpflichtung auf Vertraulichkeit bestätigt hat: meldet der Datenschutz in seiner
# ``apps.py`` an (``privacy/vertraulichkeit.py``), damit dieser Bereich ihn nicht importiert
_pledged_users = None


def register_pledges(lookup) -> None:
    """``lookup(org)`` liefert die Konten mit gültiger Bestätigung."""
    global _pledged_users
    _pledged_users = lookup


def pledged_users(org) -> set[int] | None:
    return _pledged_users(org) if _pledged_users else None


def _roles_of(employment: Employment, day: datetime.date) -> list[dict]:
    rows = []
    for a in employment.assignments.all():
        if a.valid_until is not None and a.valid_until < day:
            continue
        rows.append(
            {
                "assignment": a.pk,
                "id": a.role_id,
                "name": role_label(a.role),
                "valid_from": a.valid_from,
                "valid_until": a.valid_until,
            }
        )
    return rows


def as_dict(employment: Employment, pledged: set[int] | None = None) -> dict:
    today = timezone.localdate()
    user = employment.user
    reduced = employment.reduced_at is not None
    return {
        "id": employment.pk,
        "first_name": employment.first_name,
        "last_name": employment.last_name,
        "name": employment.name,
        "activity": employment.activity,
        "kind": employment.kind,
        "kind_label": str(Employment.Kind(employment.kind).label),
        "email": user.email if user and not reduced else "",
        "phone": "" if reduced else employment.phone,
        "valid_from": employment.valid_from,
        "valid_until": employment.valid_until,
        "active": employment.is_active_on(today),
        "website_consent": employment.website_consent_on is not None,
        "website_consent_on": employment.website_consent_on,
        "ended": employment.valid_until is not None and employment.valid_until < today,
        "reduced": reduced,
        "person": employment.person_id,
        "roles": [] if reduced else _roles_of(employment, today),
        "has_mfa": bool(user) and has_mfa(user),
        "awaiting_password": bool(user) and is_invitation(user),
        "last_login": user.last_login if user else None,
        "pledged": None if pledged is None or not user else user.pk in pledged,
        "version": employment.version,
    }


def listing(org) -> list[Employment]:
    """Laufende zuerst, dann nach Name (verschlüsselt, daher in Python sortiert)."""
    today = timezone.localdate()
    rows = list(
        Employment.objects.filter(organization=org)
        .select_related("user")
        .prefetch_related("assignments__role__department")
    )
    rows.sort(
        key=lambda e: (
            e.valid_until is not None and e.valid_until < today,
            e.last_name.casefold(),
            e.first_name.casefold(),
        )
    )
    return rows


# --- Prüfen ---


def _text(data: dict, key: str, label: str, *, required: bool, limit: int = MAX_TEXT) -> str:
    value = data.get(key, "")
    if value is None:
        value = ""
    if not isinstance(value, str):
        raise serializers.ValidationError({key: gettext("Bitte einen Text angeben.")})
    value = value.strip()
    if required and not value:
        raise serializers.ValidationError({key: gettext("{x} fehlt.").format(x=label)})
    if len(value) > limit:
        raise serializers.ValidationError({key: gettext("Höchstens {n} Zeichen.").format(n=limit)})
    return value


def _date(data: dict, key: str, *, required: bool) -> datetime.date | None:
    value = data.get(key)
    if value in (None, ""):
        if required:
            raise serializers.ValidationError({key: gettext("Bitte ein Datum angeben.")})
        return None
    try:
        return datetime.date.fromisoformat(str(value))
    except ValueError:
        raise serializers.ValidationError({key: gettext("Ungültiges Datum.")}) from None


def _kind(data: dict) -> str:
    value = data.get("kind", Employment.Kind.EMPLOYED)
    if value not in Employment.Kind.values:
        raise serializers.ValidationError({"kind": gettext("Unbekannte Art.")})
    return value


def _website_consent(data: dict, current: datetime.date | None = None) -> datetime.date | None:
    """Einwilligung für die Webseite: Haken setzt den heutigen Tag, ohne Haken ist sie weg."""
    if "website_consent" not in data:
        return current
    value = data["website_consent"]
    if not isinstance(value, bool):
        raise serializers.ValidationError(
            {"website_consent": gettext("Bitte ja oder nein angeben.")}
        )
    return (current or timezone.localdate()) if value else None


def _role_ids(org, data: dict, employment: Employment | None = None) -> list[Role] | None:
    """Gewählte Rollen. Was die Beschäftigung schon hat, darf bleiben, auch wenn es nicht mehr
    zur Wahl steht (etwa weil die Untereinheit gerade nicht selbst verwaltet ist)."""
    if "roles" not in data:
        return None
    ids = data.get("roles")
    if not isinstance(ids, list) or not all(
        isinstance(i, int) and not isinstance(i, bool) for i in ids
    ):
        raise serializers.ValidationError({"roles": gettext("Bitte Rollen auswählen.")})
    roles = {r.pk: r for r in [*activity_roles(org), *unit_roles(org)]}
    if employment is not None:
        for a in employment.assignments.select_related("role"):
            roles.setdefault(a.role_id, a.role)
    unknown = [i for i in ids if i not in roles]
    if unknown:
        raise serializers.ValidationError(
            {"roles": gettext("Nur Tätigkeitsrollen und Rollen selbst verwalteter Untereinheiten.")}
        )
    return [roles[i] for i in dict.fromkeys(ids)]


def _check_period(start: datetime.date, end: datetime.date | None) -> None:
    if end is not None and end < start:
        raise serializers.ValidationError(
            {"valid_until": gettext("Das Ende liegt vor dem Beginn.")}
        )


# --- Schreiben ---


def _assign(org, actor, employment: Employment, role: Role, start: datetime.date) -> None:
    assignment = RoleAssignment.objects.create(
        role=role,
        user=employment.user,
        person=employment.person,
        employment=employment,
        valid_from=start,
        valid_until=employment.valid_until,
    )
    record(org, actor, "create", assignment, diff({}, snapshot(assignment)))


def _close(org, actor, assignment: RoleAssignment, day: datetime.date) -> None:
    """Zuordnung zum Tag ``day`` beenden; beginnt sie erst danach, entfällt sie."""
    before = snapshot(assignment)
    if assignment.valid_from > day:
        record(org, actor, "delete", assignment, diff(before, {}))
        assignment.delete()
        return
    if assignment.valid_until is not None and assignment.valid_until <= day:
        return
    assignment.valid_until = day
    assignment.save(update_fields=["valid_until"])
    record(org, actor, "update", assignment, diff(before, snapshot(assignment)))


def _sync_roles(org, actor, employment: Employment, roles: list[Role]) -> None:
    today = timezone.localdate()
    start = max(today, employment.valid_from)
    current = [
        a
        for a in employment.assignments.select_related("role")
        if a.valid_until is None or a.valid_until >= today
    ]
    wanted = {r.pk for r in roles}
    have = {a.role_id for a in current}
    for a in current:
        if a.role_id not in wanted:
            _close(org, actor, a, today - datetime.timedelta(days=1))
    for role in roles:
        if role.pk not in have:
            _assign(org, actor, employment, role, start)


@transaction.atomic
def create(org, actor, data: dict) -> tuple[Employment, bool]:
    """Beschäftigung mit Konto anlegen. Zurück: (Beschäftigung, Einladung verschickt)."""
    first = _text(data, "first_name", gettext("Vorname"), required=True, limit=150)
    last = _text(data, "last_name", gettext("Name"), required=True, limit=150)
    activity = _text(data, "activity", gettext("Tätigkeit"), required=True)
    phone = _text(data, "phone", gettext("Telefon"), required=False, limit=40)
    email = _text(data, "email", gettext("E-Mail-Adresse"), required=True, limit=254).lower()
    try:
        serializers.EmailField().run_validation(email)
    except serializers.ValidationError:
        raise serializers.ValidationError(
            {"email": gettext("Bitte eine gültige E-Mail-Adresse angeben.")}
        ) from None
    start = _date(data, "valid_from", required=True)
    end = _date(data, "valid_until", required=False)
    _check_period(start, end)
    roles = _role_ids(org, data) or []
    user, created = User.objects.get_or_create(email=email)
    if created:
        # Wie beim Besetzen einer Rolle: Passwort legt die Person über die Einladung fest
        user.set_unusable_password()
        user.first_name, user.last_name = first, last
        user.save(update_fields=["password", "first_name", "last_name"])
    elif (
        Employment.objects.filter(organization=org, user=user)
        .filter(Q(valid_until__isnull=True) | Q(valid_until__gte=timezone.localdate()))
        .exists()
    ):
        raise serializers.ValidationError(
            {"email": gettext("Für dieses Konto gibt es hier schon eine laufende Beschäftigung.")}
        )
    employment = Employment.objects.create(
        organization=org,
        user=user,
        person=_person_of(org, user),
        first_name=first,
        last_name=last,
        activity=activity,
        kind=_kind(data),
        phone=phone,
        valid_from=start,
        valid_until=end,
        website_consent_on=_website_consent(data),
    )
    record(org, actor, "create", employment, diff({}, snapshot(employment)))
    for role in roles:
        _assign(org, actor, employment, role, start)
    invited = send_invitation(user, org, activity) if created else False
    return employment, invited


def _person_of(org, user):
    """Mitgliedsakte, wenn die Person in dieser Einheit schon ein Amt mit Akte hat."""
    return (
        RoleAssignment.objects.filter(organization=org, user=user, person__isnull=False)
        .values_list("person_id", flat=True)
        .first()
    )


def _locked(org, pk: int) -> Employment:
    employment = (
        Employment.objects.select_for_update(of=("self",))
        .filter(organization=org, pk=pk)
        .select_related("user")
        .first()
    )
    if employment is None:
        raise NotFound()
    return employment


@transaction.atomic
def update(org, actor, pk: int, data: dict) -> Employment:
    employment = _locked(org, pk)
    if employment.reduced_at is not None:
        raise serializers.ValidationError(
            gettext("Diese Beschäftigung ist abgeschlossen und nur noch Historie.")
        )
    version = data.get("version")
    if version is not None and str(version) != str(employment.version):
        exc = serializers.ValidationError(
            gettext("Die Beschäftigung wurde inzwischen geändert. Bitte neu laden.")
        )
        exc.status_code = 409
        raise exc
    before = snapshot(employment)
    labels = {
        "first_name": (gettext("Vorname"), True, 150),
        "last_name": (gettext("Name"), True, 150),
        "activity": (gettext("Tätigkeit"), True, MAX_TEXT),
        "phone": (gettext("Telefon"), False, 40),
    }
    for key, (label, required, limit) in labels.items():
        if key in data:
            setattr(employment, key, _text(data, key, label, required=required, limit=limit))
    if "kind" in data:
        employment.kind = _kind(data)
    employment.website_consent_on = _website_consent(data, employment.website_consent_on)
    if "valid_from" in data:
        employment.valid_from = _date(data, "valid_from", required=True)
    if "valid_until" in data:
        employment.valid_until = _date(data, "valid_until", required=False)
    _check_period(employment.valid_from, employment.valid_until)
    roles = _role_ids(org, data, employment)
    employment.save()
    changes = diff(before, snapshot(employment))
    if changes:
        record(org, actor, "update", employment, changes)
    # Zeitraum gilt für alle Rollen der Beschäftigung
    for a in employment.assignments.all():
        start = max(a.valid_from, employment.valid_from)
        end = employment.valid_until
        if a.valid_until is not None and (end is None or a.valid_until < end):
            end = a.valid_until if a.valid_until >= start else start
        if (start, end) != (a.valid_from, a.valid_until):
            if employment.valid_until is not None and start > employment.valid_until:
                record(org, actor, "delete", a, diff(snapshot(a), {}))
                a.delete()
                continue
            a_before = snapshot(a)
            a.valid_from, a.valid_until = start, end
            a.save(update_fields=["valid_from", "valid_until"])
            record(org, actor, "update", a, diff(a_before, snapshot(a)))
    if roles is not None:
        _sync_roles(org, actor, employment, roles)
    if employment.valid_until is not None:
        leads.close_after(employment, employment.valid_until)
    return employment


def end_preview(org, employment: Employment, day: datetime.date) -> dict:
    """Was mit dem Ende zum Tag ``day`` endet (für die Rückfrage vorab).

    ``other_roles``: Rollen des Kontos außerhalb der Beschäftigung, die weiterlaufen. Ohne sie
    und ohne Mitgliederbereich wird das Konto nach der üblichen Frist gelöscht
    (``accounts/deletion.py``)."""
    roles = [
        role_label(a.role)
        for a in employment.assignments.select_related("role__department")
        if a.valid_until is None or a.valid_until > day
    ]
    other = []
    if employment.user_id:
        other = [
            role_label(a.role)
            for a in RoleAssignment.all_objects.filter(organization=org, user_id=employment.user_id)
            .exclude(employment=employment)
            .filter(Q(valid_until__isnull=True) | Q(valid_until__gt=day))
            .select_related("role__department")
        ]
    return {
        "day": day,
        "roles": roles,
        "other_roles": other,
        "leads": leads.led_after(employment, day),
    }


@transaction.atomic
def end(org, actor, pk: int, day: datetime.date) -> Employment:
    """Beschäftigung zum Tag ``day`` beenden; ihre Rollen und Leitungen enden am selben Tag."""
    employment = _locked(org, pk)
    if day < employment.valid_from:
        raise serializers.ValidationError({"day": gettext("Das Ende liegt vor dem Beginn.")})
    before = snapshot(employment)
    employment.valid_until = day
    employment.save(update_fields=["valid_until"])
    record(org, actor, "update", employment, diff(before, snapshot(employment)))
    for a in employment.assignments.select_related("role", "user"):
        _close(org, actor, a, day)
    leads.close_after(employment, day)
    return employment


def reduce_due(now: datetime.datetime | None = None) -> int:
    """Ein Jahr nach dem Ende: Telefon leeren, Akte lösen; Name, Tätigkeit, Zeitraum bleiben."""
    now = now or timezone.now()
    limit = timezone.localdate(now) - datetime.timedelta(days=KEEP_DAYS)
    count = 0
    with rls_bypass():
        due = Employment.objects.filter(valid_until__lt=limit, reduced_at__isnull=True)
        for employment in due.iterator():
            employment.phone = ""
            employment.person = None
            employment.website_consent_on = None
            employment.reduced_at = now
            employment.save(update_fields=["phone", "person", "website_consent_on", "reduced_at"])
            count += 1
    return count


def active_user_ids(org) -> set[int]:
    """Konten mit laufender Beschäftigung in der Einheit."""
    today = timezone.localdate()
    return set(
        Employment.objects.filter(organization=org, user__isnull=False, valid_from__lte=today)
        .filter(Q(valid_until__isnull=True) | Q(valid_until__gte=today))
        .values_list("user_id", flat=True)
    )
