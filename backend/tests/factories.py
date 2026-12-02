"""Hilfsfunktionen für Testdaten (alles erfunden).

Die Fabriken legen ihre Daten unter ``rls_bypass`` an (Gesamtaudit 15.11., AZ-04): Sie
bereiten nur vor, was ein Test braucht, und gelingen so auch, wenn der Test unter der
Rolle der Anwendung läuft. Was der Test selbst prüft, bleibt unter dem Zeilenschutz.
"""

from __future__ import annotations

import datetime

from access.catalog import DEFAULT_MODULES, codes_for
from access.models import Role, RoleAssignment
from accounts.models import User
from core.tenancy import rls_bypass
from organizations.models import Organization

PASSWORD = "Sicheres-Passwort-123"


def named(qs, **names):
    """Testdatensätze anhand entschlüsselter Namen finden, ohne SQL-Klartextabfrage."""

    def value(row, path):
        for part in path.split("__"):
            row = getattr(row, part) if row is not None else None
        return row

    ids = [
        row.pk
        for row in qs.order_by()
        if all(value(row, path) == name for path, name in names.items())
    ]
    return qs.filter(pk__in=ids)


def make_org(name: str, type_: str = "club", parent: Organization | None = None, **extra):
    defaults = {
        "founding_year": 1900,
        "street": "Hauptstraße 1",
        "postal_code": "12345",
        "city": "Musterstadt",
        # Wie ein bestehender Verein: Würden an, Mitgliederbereich erst mit dem Schalter
        "enabled_modules": [m for m in DEFAULT_MODULES if m != "portal"] + ["honors"],
    }
    defaults.update(extra)
    with rls_bypass():
        return Organization.objects.create(
            name=name, type=type_, parent=parent or Organization.platform(), **defaults
        )


def make_user(email: str, **extra) -> User:
    return User.objects.create_user(email=email, password=PASSWORD, **extra)


def give_role(
    user: User,
    org: Organization,
    permissions: list[str] | None = None,
    name: str = "Vorstand",
    valid_from: datetime.date | None = None,
    valid_until: datetime.date | None = None,
) -> RoleAssignment:
    with rls_bypass():
        role, _ = Role.objects.get_or_create(
            organization=org,
            name=name,
            defaults={"permissions": codes_for(org.type) if permissions is None else permissions},
        )
        return RoleAssignment.objects.create(
            organization=org,
            role=role,
            user=user,
            valid_from=valid_from or datetime.date(2020, 1, 1),
            valid_until=valid_until,
        )


def make_member(
    club: Organization,
    first_name: str,
    last_name: str,
    email: str = "",
    member_type=None,
    departments=(),
    entry_date: datetime.date | None = None,
    birth_date: datetime.date | None = None,
):
    """Nimmt ein Mitglied über die Fachlogik auf (mit Kontakt und Abteilungen)."""
    from core.tenancy import tenant_context
    from members import services
    from members.models import MemberType

    with rls_bypass(), tenant_context(club.pk):
        if member_type is None:
            member_type, _ = MemberType.objects.get_or_create(
                organization=club, name="aktiv", defaults={"active": True}
            )
        return services.admit(
            club,
            {
                "member_type": member_type,
                "entry_date": entry_date or datetime.date(2015, 1, 1),
                "last_name": last_name,
                "first_name": first_name,
                "birth_date": birth_date or datetime.date(1980, 5, 17),
                "email": email or f"{first_name.lower()}@example.org",
                "street": "Lindenweg 4",
                "postal_code": "12345",
                "city": "Musterstadt",
                "departments": list(departments),
            },
        )


def make_website(org: Organization, **fields):
    """Webseite einer Einheit anlegen (Testvorbereitung)."""
    from website.models import Website

    with rls_bypass():
        return Website.objects.create(organization=org, **fields)


def give_portal_access(org: Organization, membership, user: User):
    """Zugang zum Mitgliederbereich (Testvorbereitung)."""
    from memberaccess.models import PortalAccess

    with rls_bypass():
        return PortalAccess.objects.create(organization=org, membership=membership, user=user)


_ANY = object()


def audit_with(key: str, value=_ANY, **filters) -> list:
    """Protokolleinträge mit diesem Schlüssel in den Änderungen (verschlüsselt, daher
    nicht in der Datenbank abfragbar)."""
    from audit.models import AuditEntry

    return [
        entry
        for entry in AuditEntry.objects.filter(**filters)
        if isinstance(entry.changes, dict)
        and key in entry.changes
        and (value is _ANY or entry.changes[key] == value)
    ]


def found(person_id: int) -> dict:
    """Angaben aus der Dublettensuche, mit denen eine vorhandene Person verknüpft wird
    (Audit 02.11. GA-S01: die Personen-ID allein reicht nicht)."""
    from members.models import Person

    with rls_bypass():
        person = Person.objects.get(pk=person_id)
    return {
        "last_name": person.last_name,
        "first_name": person.first_name,
        "birth_date": person.birth_date.isoformat(),
    }
