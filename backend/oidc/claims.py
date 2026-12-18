"""Wer darf sich bei einem Dienst anmelden, und was erfährt der Dienst über ihn?

Grundlage ist allein die Einheit, die den Dienst eingetragen hat:

- aktive Rollen der Einheit (Vorstand, Kassierer, …) am Benutzerkonto,
- Rollen von Untereinheiten (z. B. Zugführer) über die eigene Mitgliedschaft,
- je nach Einstellung auch der Mitgliederzugang mit laufender Mitgliedschaft.

Rechte höherer Einheiten (z. B. Dachverband) zählen nicht: Wer in die Nextcloud eines
Vereins darf, entscheidet nur der Verein.
"""

from __future__ import annotations

import hashlib
import hmac
from dataclasses import dataclass, field

from django.db.models import F, Q
from django.utils.translation import gettext

from access.models import RoleAssignment
from accounts.mfa_policy import gate
from core.tenancy import tenant_context
from memberaccess.models import PortalAccess
from members.models import DepartmentMembership, DepartmentRoleHolder, today

from .models import Client

# Gruppennamen in der Nextcloud dürfen höchstens 64 Zeichen haben
GROUP_MAX = 64
# Feste Namen (nicht übersetzt): Die Nextcloud erkennt Gruppen am Namen
BOARD_GROUP = "Vorstand"
MEMBERS_GROUP = "Mitglieder"
# Nie senden: Administratorgruppe der Nextcloud (Gesamtaudit 15.11., AUTH-07/OIDC-1)
NEVER_GROUPS = frozenset({"admin"})


# Warum jemand nicht hinein darf (``NotAllowed.reason``)
REASON_INACTIVE = "inactive"  # Konto, Einheit oder Dienst gesperrt
REASON_MFA = "mfa"  # Rolle vorhanden, ihre Rechte ruhen ohne Zwei-Faktor-Anmeldung
REASON_NONE = "none"  # keine Rolle (oder Mitgliedschaft) mit Zugang


class NotAllowed(Exception):
    """Der Benutzer darf sich bei diesem Dienst nicht anmelden (Text für die Oberfläche).

    ``reason``: einer der ``REASON_…``-Werte, für den Kontenabgleich der Nextcloud."""

    def __init__(self, message: str, reason: str = REASON_NONE):
        super().__init__(message)
        self.reason = reason


@dataclass
class Profile:
    name: str = ""
    given_name: str = ""
    family_name: str = ""
    email: str = ""
    # Bisheriger Benutzername in der Nextcloud, nur wenn eingetragen
    username: str = ""
    groups: list[str] = field(default_factory=list)


def subject(client: Client, user) -> str:
    """Kennung des Benutzers für genau diesen Dienst (bleibt gleich, solange es ihn gibt)."""
    mac = hmac.new(client.subject_salt.encode(), f"user:{user.pk}".encode(), hashlib.sha256)
    return mac.hexdigest()[:32]


def function_groups(client: Client) -> list[str]:
    """Gruppen, an denen HUBIplan in der Nextcloud selbst etwas freigibt: Ordner und Kalender.

    Zugeordnete und laufend abgeglichene Gruppen gehören nicht dazu: Dort darf eine
    Untereinheit bewusst ihre eigene Gruppe haben („Jugend“)."""
    names = [
        client.files_board_group,
        client.files_finance_group,
        client.files_members_group,
        client.calendar_board_group,
        client.calendar_members_group,
    ]
    return [n for n in names if n]


def _group(name: str) -> str:
    return " ".join(str(name or "").split())[:GROUP_MAX]


def _counts(user, assignment) -> bool:
    """Zählt die Rolle? Wie in HUBIplan nur, soweit die Zwei-Faktor-Regel ihre Rechte gewährt.

    Ohne zweiten Faktor ruhen nach Ablauf der Frist alle Verwaltungsrechte (accounts.mfa_policy).
    Die Nextcloud-Anmeldung las die Rollen bisher direkt; ein Vorstand ohne 2FA bekam so weiter
    die Gruppe „Vorstand“ (Gesamtaudit 15.11., AUTH-03). Rollen ohne Rechte zählen wie bisher.
    """

    perms = set(assignment.role.permissions or [])
    return not perms or bool(gate(user, perms))


@dataclass
class Bindung:
    """Was den Benutzer mit der Einheit des Dienstes verbindet (Stichtag heute)."""

    roles: list = field(default_factory=list)
    unit_roles: list = field(default_factory=list)
    units: list = field(default_factory=list)
    access: PortalAccess | None = None
    membership: object | None = None


def bindung(org, user, on) -> Bindung:
    """Aktive Rollen, Mitgliederzugang mit laufender Mitgliedschaft, eigene Einheiten und Ämter."""
    with tenant_context(org.pk, user.pk):
        roles = list(
            RoleAssignment.objects.filter(user=user, organization=org)
            .active(on)
            .select_related("role", "person")
        )
        # Eigener Zugang vor dem Zugang als Ansprechpartner einer Organisation (J5)
        access = (
            PortalAccess.objects.filter(user=user, organization=org)
            .select_related("membership__person", "contact_person__person")
            .order_by(F("contact_person").asc(nulls_first=True), "pk")
            .first()
        )
        membership = access.membership if access else None
        if membership is not None and membership.current_period(on) is None:
            membership = None
        result = Bindung(roles=roles, access=access, membership=membership)
        # Einheiten und Ämter gehören dem Mitglied selbst: Ansprechpartner und
        # Erziehungsberechtigte erben sie nicht (wie portal.services.department_contexts,
        # Sicherheitsprüfung 29.11.2026, H-03)
        if membership is not None and access.contact_person_id is None:
            result.units = [
                dm.department
                for dm in DepartmentMembership.objects.filter(
                    membership=membership, valid_from__lte=on, department__is_active=True
                )
                .filter(Q(valid_until__isnull=True) | Q(valid_until__gte=on))
                .select_related("department")
            ]
            result.unit_roles = list(
                DepartmentRoleHolder.objects.filter(
                    membership=membership, role__department__is_active=True
                )
                .active(on)
                .select_related("role__department")
            )
    return result


def darf_hinein(client: Client, user, b: Bindung) -> Bindung:
    """Entscheidet, ob der Benutzer hinein darf; ``NotAllowed`` mit Grund, sonst die Bindung
    mit den Rollen, die zählen.

    Zählen nur Rollen, deren Rechte die Zwei-Faktor-Regel gewährt; Ämter in Untereinheiten
    nicht bei Diensten „nur Rollen dieser Einheit“; die Mitgliedschaft nur bei Diensten für
    Mitglieder."""
    org = client.organization
    if not user.is_active or not org.is_active or not client.is_active:
        raise NotAllowed(
            gettext("Die Anmeldung bei diesem Dienst ist nicht möglich."), REASON_INACTIVE
        )
    unit_roles = b.unit_roles
    if client.audience == Client.Audience.ROLES:
        # Nur Rollen dieser Einheit: Ämter in Untereinheiten zählen nicht, auch nicht als Gruppe
        unit_roles = []
    # Gäbe es Zugang, wenn die Zwei-Faktor-Regel die Rechte nicht ruhen ließe? (für den Grund)
    resting = bool(b.roles) or bool(unit_roles)
    roles = [a for a in b.roles if _counts(user, a)]
    unit_roles = [h for h in unit_roles if _counts(user, h)]
    allowed = bool(roles) or bool(unit_roles)
    if client.audience == Client.Audience.MEMBERS:
        allowed = allowed or b.membership is not None
    if not allowed:
        raise NotAllowed(
            gettext("Dein Konto hat bei {org} keinen Zugang zu „{name}“.").format(
                org=org.name, name=client.name
            ),
            REASON_MFA if resting else REASON_NONE,
        )
    return Bindung(
        roles=roles,
        unit_roles=unit_roles,
        units=b.units,
        access=b.access,
        membership=b.membership,
    )


def gruppen(client: Client, b: Bindung) -> list[str]:
    """Gruppen für den Dienst aus den Rollen, die zählen (``darf_hinein``)."""
    groups: list[str] = []
    if client.groups_board and any(a.role.is_board for a in b.roles):
        groups.append(BOARD_GROUP)
    # Frei benannte Gruppen (Rollen- und Einheitsnamen) dürfen keine feste Gruppe ergeben: Eine
    # Untereinheit „Vorstand“ gäbe sonst allen ihren Mitgliedern die Vorstandsgruppe, eine Rolle
    # „admin“ die Administratorgruppe der Nextcloud (Gesamtaudit 15.11., OIDC-1). Solche Namen
    # entfallen; bestehende Gruppen werden nicht umbenannt.
    reserved = {_group(g).casefold() for g in (BOARD_GROUP, MEMBERS_GROUP, client.account_group)}
    reserved |= set(NEVER_GROUPS)
    reserved.discard("")

    # Untereinheiten benennt schon, wer Einstellungen ändern darf: Ihr Name darf außerdem keine
    # Gruppe ergeben, an die HUBIplan Ordner oder Kalender freigibt (etwa „Kassierer“ für den
    # Kassenordner). Rollennamen vergibt nur, wer Rollen ändern darf (Sicherheitsprüfung
    # 13.12.2026, H-01).
    functional = reserved | {_group(g).casefold() for g in function_groups(client)}
    functional.discard("")

    def free(name: str, taken: set[str] = reserved) -> None:
        if _group(name).casefold() not in taken:
            groups.append(name)

    # Zugeordnete Gruppen gehen immer mit; Rollen ohne Zuordnung nur mit „je Rolle eine Gruppe“
    named = [(a.role_id, a.role.name) for a in b.roles]
    named += [(h.role_id, f"{h.role.name} ({h.role.department.name})") for h in b.unit_roles]
    for role_id, role_name in named:
        mapped = client.groups_for_role(role_id)
        if mapped:
            groups += mapped
        elif client.groups_roles:
            free(role_name)
    if client.groups_units:
        for u in b.units:
            free(u.name, functional)
    if client.groups_members and b.membership is not None:
        groups.append(MEMBERS_GROUP)
    # Gruppe aller Konten über HUBIplan: Ihr Gruppen-Admin (Dienstkonto) kann sie deaktivieren
    if client.account_group:
        groups.append(client.account_group)
    seen: set[str] = set()
    unique = []
    for g in map(_group, groups):
        # Die Administratorgruppe nie, auch nicht über eine Zuordnung (AUTH-07)
        if g and g not in seen and g.casefold() not in NEVER_GROUPS:
            seen.add(g)
            unique.append(g)
    return unique


def namen(org, user, b: Bindung) -> tuple[str, str, str]:
    """Anzeigename, Vor- und Nachname: Mitglied, sonst Ansprechpartner, sonst Person der Rolle."""
    person = b.membership.person if b.membership is not None else None
    contact_names = None
    if b.access is not None and b.access.contact_person_id is not None:
        # Ansprechpartner: eigener Name, nicht der Name der Organisation
        from portal.services import contact_names as names_of

        person = None
        with tenant_context(org.pk, user.pk):
            contact_names = names_of(b.access.contact_person)
    if person is None and contact_names is None:
        person = next((a.person for a in b.roles if a.person_id), None)
    if contact_names is not None:
        given, family = (n.strip() for n in contact_names)
    else:
        given = (getattr(person, "first_name", "") or user.first_name or "").strip()
        family = (getattr(person, "last_name", "") or user.last_name or "").strip()
    name = " ".join(p for p in (given, family) if p) or user.email.split("@")[0]
    return name, given, family


def profile(client: Client, user) -> Profile:
    """Angaben für den Dienst; ``NotAllowed``, wenn der Benutzer nicht hinein darf."""
    org = client.organization
    if not user.is_active or not org.is_active or not client.is_active:
        raise NotAllowed(
            gettext("Die Anmeldung bei diesem Dienst ist nicht möglich."), REASON_INACTIVE
        )
    b = darf_hinein(client, user, bindung(org, user, today()))
    name, given, family = namen(org, user, b)
    return Profile(
        name=name,
        given_name=given,
        family_name=family,
        email=user.email,
        username=client.username_map().get(user.email.lower(), ""),
        groups=gruppen(client, b),
    )
