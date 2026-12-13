"""Namentliche Mitgliedermeldung im Verbund (Paket „members“, Stufe B; P4-B, P5, P14).

Unten (Verein) baut der Stand je gemeldeter Mitgliedschaft nur das Minimum:
Name, Vorname, Geburtsdatum, Verbandsnummer, gemeldete Mitgliedsarten mit
Zeiträumen und Ein-/Austritte (Austrittsgrund nur „Wechsel“ oder „sonstiges“).
Nie Anschrift, E-Mail, Telefon, Bankdaten, Fotos, Zusatzfelder, Rollen, Züge.

Oben (Dachverband) werden daraus Mitgliedschaften im Platzhalter des Vereins.
So gelten Verbandsnummer, „nur eine aktive Mitgliedschaft“, Mitgliedsdauer und
Jubiläen wie bei Vereinen auf derselben Instanz. Ist eine Person schon bekannt
(gleicher Name und Geburtsdatum, aber keine Verbandsnummer), entsteht ein
Klärfall, den der Dachverband entscheidet. Fällt jemand aus der Meldung
(Widerspruch, Art ohne Meldung, Freigabe entzogen) oder löscht der Verein nach
Ablauf der Löschfrist, kürzt der Dachverband auf das Minimum.
"""

from __future__ import annotations

import datetime
import logging

from django.db.models import Q
from django.utils import timezone
from django.utils.translation import gettext

from core.change_context import suppress
from core.tenancy import rls_bypass, tenant_context, unit_context
from members import services as member_services
from members import workflows
from members.models import (
    ExitReason,
    FederationMember,
    Membership,
    MembershipPeriod,
    MemberType,
    MemberTypeAssignment,
    Person,
    PersonKind,
    TransferRequest,
)
from members.personmarks import candidates
from members.services import persons_matching
from portal.models import ChangeRequest

from .models import Coupling, RemoteMember, RemoteState

LIMIT = 20000
# Höchstens so viele Nummern je Meldung und offene Vorschläge je Partner (Gesamtaudit S-05)
MAX_NUMBERS = LIMIT
MAX_OPEN_PER_MEMBER = 3
MAX_OPEN_PER_PARTNER = 200

logger = logging.getLogger(__name__)
NOTE = "nicht mehr gemeldet (Verbund)"
IDENTITY = ("last_name", "first_name", "birth_date")


def _date(value):
    try:
        return datetime.date.fromisoformat(str(value)[:10])
    except (TypeError, ValueError):
        return None


# --- unten: Stand bauen ---


def build_rows(coupling: Coupling) -> list[dict]:

    club = coupling.local_unit
    numbers = dict(
        RemoteMember.objects.filter(coupling=coupling, number__isnull=False).values_list(
            "uid", "number"
        )
    )
    from .versions import supports_organizations

    with_organizations = supports_organizations(coupling.peer)
    rows = []
    with tenant_context(club.pk):
        memberships = (
            Membership.objects.filter(organization=club)
            .select_related("person")
            .prefetch_related("periods", "type_assignments__member_type")
            .order_by("pk")
        )
        for m in memberships[:LIMIT]:
            types = [
                {
                    "name": ta.member_type.name,
                    "active": ta.member_type.active,
                    "from": ta.valid_from.isoformat(),
                    "until": ta.valid_until.isoformat() if ta.valid_until else None,
                }
                for ta in sorted(m.type_assignments.all(), key=lambda t: t.valid_from)
                if ta.member_type.reported
            ]
            if not types:
                continue
            uid = f"m{m.pk}"
            person = m.person
            if person.is_organization and not with_organizations:
                # Gegenstelle zu alt für Organisationsmitglieder (Fassung 2, J6)
                continue
            rows.append(
                {
                    "uid": uid,
                    **(
                        {"kind": "organization", "name_suffix": person.name_suffix}
                        if person.is_organization
                        else {}
                    ),
                    "last_name": person.last_name,
                    "first_name": person.first_name,
                    "birth_date": person.birth_date.isoformat() if person.birth_date else None,
                    "number": numbers.get(uid),
                    "purged": bool(m.purged_at),
                    "periods": [
                        {
                            "entry": p.entry_date.isoformat(),
                            "exit": p.exit_date.isoformat() if p.exit_date else None,
                            "transfer": p.exit_reason == ExitReason.TRANSFER,
                        }
                        for p in sorted(m.periods.all(), key=lambda p: p.entry_date)
                    ],
                    "types": types,
                }
            )
    return rows


def number_for(membership) -> RemoteMember | None:
    """Verbandsnummer einer eigenen Mitgliedschaft, die der ferne Dachverband vergeben hat."""
    return (
        RemoteMember.objects.filter(
            coupling__local_unit_id=membership.organization_id,
            coupling__direction=Coupling.Direction.PARENT,
            uid=f"m{membership.pk}",
        )
        .select_related("coupling__remote_unit")
        .order_by("-coupling__created_at")
        .first()
    )


def _active_up(coupling: Coupling) -> bool:
    return (
        coupling.direction == Coupling.Direction.PARENT and coupling.state == Coupling.State.ACTIVE
    )


def _named_up(coupling: Coupling) -> bool:
    """Unten: Meldet diese Seite der aktiven Kopplung namentlich nach oben? Nur dann gibt es
    Mitglieder, zu denen oben Nummern kommen dürfen (Sicherheitsprüfung 13.12.2026, M-03)."""
    return _active_up(coupling) and coupling.level("members") == "b"


def _reported_ids(coupling: Coupling) -> set[int]:
    """Mitgliedschaften, die über diese Kopplung gemeldet werden (wie ``build_rows``)."""
    club = coupling.local_unit
    with tenant_context(club.pk):
        return set(
            Membership.objects.filter(
                organization=club, type_assignments__member_type__reported=True
            )
            .values_list("pk", flat=True)
            .distinct()
        )


def _unit_member_ids(coupling: Coupling) -> set[int]:
    """Ausgegliederte Einheit: Mitgliedschaften, die sie dem Verein schickt (wie
    ``packet_unit_members.build``: aktuelle und aus dem Verein übernommene)."""
    unit, today = coupling.local_unit, timezone.localdate()
    current = Q(periods__entry_date__lte=today) & (
        Q(periods__exit_date__isnull=True) | Q(periods__exit_date__gte=today)
    )
    with tenant_context(unit.pk):
        return set(
            Membership.objects.filter(organization=unit, purged_at__isnull=True)
            .filter(current | ~Q(origin_ref=""))
            .values_list("pk", flat=True)
            .distinct()
        )


def _suggestable_ids(coupling: Coupling) -> set[int]:
    """Mitglieder, zu denen von oben Korrekturvorschläge kommen dürfen: nur, was diese Seite
    nach oben schickt (Sicherheitsprüfung 13.12.2026, M-03)."""
    if not _active_up(coupling):
        return set()
    ids: set[int] = set()
    if coupling.level("members") == "b":
        ids |= _reported_ids(coupling)
    if coupling.level("unit_members") == "on":
        ids |= _unit_member_ids(coupling)
    return ids


def receive_numbers(coupling: Coupling, data: dict) -> None:

    if not _named_up(coupling):
        return
    own = _reported_ids(coupling)
    numbers = data.get("numbers")
    if not isinstance(numbers, dict):
        return
    for uid, number in list(numbers.items())[:MAX_NUMBERS]:
        uid = str(uid)[:40]
        if not uid.startswith("m") or not uid[1:].isdigit() or int(uid[1:]) not in own:
            continue
        try:
            number = int(number)
        except (TypeError, ValueError):
            continue
        RemoteMember.objects.update_or_create(
            coupling=coupling,
            uid=uid,
            defaults={"membership_id": int(uid[1:]), "number": number},
        )


# --- oben: Stand übernehmen ---


def _clean_row(row) -> dict | None:
    if not isinstance(row, dict):
        return None
    birth = _date(row.get("birth_date"))
    uid = str(row.get("uid") or "")[:40]
    last = str(row.get("last_name") or "").strip()[:100]
    first = str(row.get("first_name") or "").strip()[:100]
    organization = row.get("kind") == "organization"
    if organization:
        # Organisationen: nur Name und Zusatz, kein Vorname, kein Geburtsdatum (J6)
        first, birth = "", None
    if not (uid and last and (first or organization)):
        return None
    periods = []
    for p in (row.get("periods") or [])[:50]:
        entry = _date(p.get("entry")) if isinstance(p, dict) else None
        if entry:
            periods.append(
                {"entry": entry, "exit": _date(p.get("exit")), "transfer": bool(p.get("transfer"))}
            )
    types = []
    for t in (row.get("types") or [])[:50]:
        start = _date(t.get("from")) if isinstance(t, dict) else None
        if start:
            types.append(
                {
                    "name": str(t.get("name") or "gemeldet")[:100],
                    "active": bool(t.get("active")),
                    "from": start,
                    "until": _date(t.get("until")),
                }
            )
    if not periods or not types:
        return None
    try:
        number = int(row["number"]) if row.get("number") is not None else None
    except (TypeError, ValueError):
        number = None
    return {
        "uid": uid,
        "kind": "organization" if organization else "person",
        "name_suffix": str(row.get("name_suffix") or "").strip()[:100] if organization else "",
        "last_name": last,
        "first_name": first,
        "birth_date": birth,
        "number": number,
        "purged": bool(row.get("purged")),
        "periods": periods,
        "types": types,
    }


def _json_row(row: dict) -> dict:
    out = dict(row)
    out["birth_date"] = row["birth_date"].isoformat() if row["birth_date"] else None
    out["periods"] = [
        {**p, "entry": p["entry"].isoformat(), "exit": p["exit"] and p["exit"].isoformat()}
        for p in row["periods"]
    ]
    out["types"] = [
        {**t, "from": t["from"].isoformat(), "until": t["until"] and t["until"].isoformat()}
        for t in row["types"]
    ]
    return out


def _row_from_json(data: dict) -> dict | None:
    return _clean_row(data)


def apply_rows(coupling: Coupling, rows: list) -> None:
    """Stand der namentlichen Meldung beim Dachverband übernehmen."""

    placeholder = coupling.remote_unit
    federation = placeholder.parent
    known = {rm.uid: rm for rm in RemoteMember.objects.filter(coupling=coupling)}
    seen = set()
    with suppress():
        for raw in rows[:LIMIT]:
            row = _clean_row(raw)
            if row is None or row["uid"] in seen:
                continue
            seen.add(row["uid"])
            rm = known.get(row["uid"])
            if rm is not None and rm.membership_id:
                _update(rm, row)
            elif rm is not None and rm.status == RemoteMember.Status.UNCLEAR:
                rm.data = {**rm.data, "row": _json_row(row)}
                rm.save(update_fields=["data", "updated_at"])
            else:
                _import(coupling, federation, row, rm)
        relinked = set(
            RemoteMember.objects.filter(
                coupling=coupling, uid__in=seen, status=RemoteMember.Status.ACTIVE
            ).values_list("membership_id", flat=True)
        )
        for uid, rm in known.items():
            if uid in seen or rm.status == RemoteMember.Status.WITHDRAWN:
                continue
            if rm.membership_id and rm.membership_id in relinked:
                # Dieselbe Person unter neuer Kennung (z. B. nach einem Umzug des Vereins)
                rm.status = RemoteMember.Status.WITHDRAWN
                rm.membership = None
                rm.data = {}
                rm.save(update_fields=["status", "membership", "data", "updated_at"])
            else:
                withdraw(rm)
    send_numbers(coupling)


def _person_for(federation, row):
    """Vorhandene Person zur Zeile: über die Verbandsnummer, sonst None."""

    if row["number"]:
        fm = (
            FederationMember.objects.filter(scope=federation, member_number=row["number"])
            .select_related("person")
            .first()
        )
        if fm is not None:
            return fm.person
    return None


def _shared(person, placeholder) -> bool:
    """Ist die Person auch außerhalb dieses Platzhalters Mitglied (anderer Verein)?

    Ohne RLS gelesen (nur ja/nein): Mitgliedschaften anderer Vereine fehlen sonst und die
    Prüfung fiele zugunsten des Partners aus.
    """

    with rls_bypass():
        return (
            person.memberships.exclude(organization_id=placeholder.pk)
            .filter(purged_at__isnull=True)
            .exists()
        )


def _transferred(person, placeholder) -> bool:
    """Hat der Dachverband den Wechsel dieser Person zu diesem Verein bestätigt?"""

    with rls_bypass():
        return TransferRequest.objects.filter(
            person=person, to_org_id=placeholder.pk, status=TransferRequest.Status.ACCEPTED
        ).exists()


def _candidates(federation, row):

    if row.get("kind") == "organization":
        return _organizations_matching(federation, row)
    found = persons_matching(
        federation.pk, row["last_name"], row["first_name"], row["birth_date"], limit=5
    )
    return [p.pk for p in found]


def _organizations_matching(scope, row) -> list[int]:
    """Organisationen im Verbandsbereich mit gleichem Namen und Zusatz."""

    name = row["last_name"].strip().casefold()
    suffix = (row.get("name_suffix") or "").strip().casefold()
    found = candidates(scope.pk, row["last_name"], "", None, strict=True, organization=True)
    return [
        p.pk
        for p in Person.objects.filter(
            pk__in=found.values("pk"), kind=PersonKind.ORGANIZATION
        ).order_by("pk")
        if p.last_name.strip().casefold() == name and p.name_suffix.strip().casefold() == suffix
    ][:5]


def _new_person(scope, row):

    organization = row["kind"] == "organization"
    return Person.objects.create(
        scope=scope,
        kind=PersonKind.ORGANIZATION if organization else PersonKind.PERSON,
        last_name=row["last_name"],
        first_name=row["first_name"],
        birth_date=row["birth_date"],
        name_suffix=row["name_suffix"],
    )


def _import(coupling, federation, row, rm=None, person=None):

    found = None
    if person is None:
        found = _person_for(federation, row)
        # Eine Verbandsnummer allein beweist nicht, dass der Partner für diese Person
        # spricht: Ist sie schon Mitglied eines anderen Vereins, entscheidet der
        # Dachverband im Klärfall (Gesamtaudit 01.11., GA-S02).
        if found is not None and (
            not _shared(found, coupling.remote_unit) or _transferred(found, coupling.remote_unit)
        ):
            person = found
    if person is None:
        candidates = _candidates(federation, row)
        if found is not None and found.pk not in candidates:
            candidates = [found.pk, *candidates][:5]
        if candidates:
            rm = rm or RemoteMember(coupling=coupling, uid=row["uid"])
            rm.status = RemoteMember.Status.UNCLEAR
            rm.data = {"row": _json_row(row), "candidates": candidates}
            rm.save()
            return rm
        person = _new_person(federation, row)
    membership = _membership(coupling.remote_unit, federation, person)
    rm = rm or RemoteMember(coupling=coupling, uid=row["uid"])
    rm.membership = membership
    rm.status = RemoteMember.Status.ACTIVE
    rm.data = {}
    rm.save()
    _update(rm, row)
    return rm


def _membership(placeholder, federation, person):

    membership, _ = Membership.objects.get_or_create(
        organization=placeholder, person=person, defaults={"scope": federation}
    )
    if membership.purged_at:
        membership.purged_at = None
        membership.save(update_fields=["purged_at", "updated_at"])
        from members import loeschliste

        loeschliste.note_readmitted(membership)
    return membership


def _update(rm: RemoteMember, row: dict) -> None:

    membership = rm.membership
    placeholder = membership.organization
    person = membership.person
    # Berichtigung (Art. 16/19): Name und Geburtsdatum kommen vom Verein. Ist die Person
    # auch in einem anderen Verein, gibt der Dachverband die Änderung frei (GA-S02).
    fields = ("last_name", "name_suffix") if person.is_organization else IDENTITY
    changed = [f for f in fields if getattr(person, f) != row[f]]
    data = dict(rm.data or {})
    if changed and _shared(person, placeholder):
        data[CORRECTION] = {
            f: row[f].isoformat() if f == "birth_date" and row[f] else row[f] for f in changed
        }
    else:
        data.pop(CORRECTION, None)
        if changed:
            for f in changed:
                setattr(person, f, row[f])
            person.save(update_fields=[*changed, "updated_at"])
    if data != (rm.data or {}):
        rm.data = data
        rm.save(update_fields=["data", "updated_at"])
    membership.periods.all().delete()
    membership.type_assignments.all().delete()
    for p in row["periods"]:
        reason = ""
        if p["exit"]:
            reason = ExitReason.TRANSFER if p["transfer"] else ExitReason.EXIT
        MembershipPeriod.objects.create(
            organization=placeholder,
            membership=membership,
            entry_date=p["entry"],
            exit_date=p["exit"],
            exit_reason=reason,
        )
    for t in row["types"]:
        member_type, _ = MemberType.objects.get_or_create(
            organization=placeholder,
            name=t["name"],
            defaults={"active": t["active"], "reported": True},
        )
        if member_type.active != t["active"]:
            member_type.active = t["active"]
            member_type.save(update_fields=["active"])
        MemberTypeAssignment.objects.create(
            organization=placeholder,
            membership=membership,
            member_type=member_type,
            valid_from=t["from"],
            valid_until=t["until"],
        )
    member_services.ensure_federation_member(person, placeholder)
    data = {k: v for k, v in (rm.data or {}).items() if k != "active_elsewhere"}
    today = timezone.localdate()
    current = membership.current_type(today)
    if current is not None and current.member_type.active and membership.current_period(today):
        other = member_services.active_elsewhere(person, placeholder, today)
        if other:
            data["active_elsewhere"] = other
    if row["purged"] and not membership.purged_at:
        workflows.purge_membership(membership)
    if data != (rm.data or {}) or rm.status != RemoteMember.Status.ACTIVE:
        rm.data = data
        rm.status = RemoteMember.Status.ACTIVE
        rm.save(update_fields=["data", "status", "updated_at"])


def withdraw(rm: RemoteMember) -> None:
    """Nicht mehr gemeldet: offene Zeiträume enden heute, dann nur das Minimum."""

    membership = rm.membership
    if membership is not None:
        today = timezone.localdate()
        for period in membership.periods.filter(exit_date__isnull=True):
            period.exit_date = max(today, period.entry_date)
            period.exit_reason = ExitReason.EXIT
            period.note = NOTE
            period.save()
        membership.type_assignments.filter(valid_until__isnull=True).update(valid_until=today)
        if not membership.purged_at:
            workflows.purge_membership(membership)
    rm.status = RemoteMember.Status.WITHDRAWN
    rm.data = {}
    rm.save(update_fields=["status", "data", "updated_at"])


def withdraw_all(coupling: Coupling) -> None:

    with suppress():
        for rm in RemoteMember.objects.filter(coupling=coupling).exclude(
            status=RemoteMember.Status.WITHDRAWN
        ):
            if rm.membership_id is None:
                rm.delete()  # Klärfall ohne übernommene Daten: nichts zu behalten
            else:
                withdraw(rm)


def send_numbers(coupling: Coupling) -> None:
    """Verbandsnummern der gemeldeten Personen an den Verein schicken (wenn geändert)."""

    from . import packets, services

    mapping = {}
    for uid, person_id in RemoteMember.objects.filter(
        coupling=coupling, status=RemoteMember.Status.ACTIVE, membership__isnull=False
    ).values_list("uid", "membership__person_id"):
        mapping[uid] = person_id
    numbers = dict(
        FederationMember.objects.filter(person_id__in=mapping.values()).values_list(
            "person_id", "member_number"
        )
    )
    payload = {"numbers": {uid: numbers[pid] for uid, pid in mapping.items() if pid in numbers}}
    digest = packets.digest(payload)
    state, _ = RemoteState.objects.get_or_create(coupling=coupling, key="numbers_sent")
    if state.data.get("digest") == digest:
        return
    state.data = {"digest": digest}
    state.save()
    if payload["numbers"]:
        services.enqueue(coupling, "register.numbers", payload)


# --- oben: Klärfälle ---

# Vom Verein gemeldete Berichtigung einer Person, die auch woanders Mitglied ist
CORRECTION = "berichtigung"


def decide_correction(rm: RemoteMember, apply: bool) -> RemoteMember:
    """Gemeldete Berichtigung übernehmen (``apply``) oder verwerfen."""
    import datetime

    from django.core.exceptions import ValidationError

    proposal = (rm.data or {}).get(CORRECTION)
    if not proposal or rm.membership_id is None:
        raise ValidationError(gettext("Keine offene Berichtigung."))
    if apply:
        # Die Mitgliedschaft gehört dem Platzhalter des Vereins; im Kontext des Dachverbands
        # wäre sie unter dem Zeilenschutz unsichtbar (Fehler 500; Gesamtaudit 15.11., AZ-04).
        # Wie beim Eingang der Meldung im Bereich des Platzhalters.
        with suppress(), unit_context(rm.coupling.remote_unit_id):
            person = rm.membership.person
            fields = []
            for f, value in proposal.items():
                if f not in (*IDENTITY, "name_suffix"):
                    continue
                setattr(
                    person, f, datetime.date.fromisoformat(value) if f == "birth_date" else value
                )
                fields.append(f)
            person.save(update_fields=[*fields, "updated_at"])
    rm.data = {k: v for k, v in (rm.data or {}).items() if k != CORRECTION}
    rm.save(update_fields=["data", "updated_at"])
    return rm


def resolve(rm: RemoteMember, person_id: int | None) -> RemoteMember:
    """Klärfall entscheiden: ``person_id`` = dieselbe Person, None = andere Person."""
    from django.core.exceptions import ValidationError

    if rm.status != RemoteMember.Status.UNCLEAR:
        raise ValidationError(gettext("Kein offener Klärfall."))
    row = _row_from_json((rm.data or {}).get("row") or {})
    if row is None:
        raise ValidationError(gettext("Die gemeldeten Angaben sind unvollständig."))
    coupling = rm.coupling
    federation = coupling.remote_unit.parent
    person = None
    if person_id is not None:
        if person_id not in (rm.data or {}).get("candidates", []):
            raise ValidationError(gettext("Diese Person steht nicht zur Auswahl."))
        person = Person.objects.get(pk=person_id, scope=federation)
    else:
        person = _new_person(federation, row)
    # Die Mitgliedschaft gehört dem Platzhalter des Vereins (Verbandsbereich oben), wie beim
    # Eingang der Meldung (packet_members.apply). Im Kontext des Dachverbands verletzte das
    # Anlegen den Zeilenschutz; die Entscheidung endete mit Fehler 500 (Gesamtaudit 15.11., AZ-04).
    with suppress(), unit_context(coupling.remote_unit_id):
        _import(coupling, federation, row, rm, person=person)
        # Auch die Rückmeldung der Verbandsnummern liest die gemeldeten Mitgliedschaften des
        # Platzhalters; im Kontext des Dachverbands fand sie keine und schickte nichts
        # (Gesamtaudit 15.11., AZ-04). Wie beim Eingang der Meldung im Bereich des Platzhalters.
        send_numbers(coupling)
    rm.refresh_from_db()
    return rm


# --- Abfrage „aktive Mitgliedschaft vorhanden?“ (P7) ---


def parent_coupling(club) -> Coupling | None:
    """Aktive Kopplung nach oben mit namentlicher Meldung (sonst None)."""
    coupling = (
        Coupling.objects.filter(
            local_unit=club, direction=Coupling.Direction.PARENT, state=Coupling.State.ACTIVE
        )
        .select_related("peer", "local_unit")
        .first()
    )
    if coupling is None or coupling.level("members") != "b":
        return None
    return coupling


def ask_active_elsewhere(club, person, on, membership=None) -> str | None:
    """Fragt den fernen Dachverband, ob die Person anderswo aktiv ist.

    Gibt nur den Namen der anderen Einheit zurück. Ist der Dachverband nicht
    erreichbar, blockiert das die Aufnahme nicht (jede Instanz bleibt autark);
    der Dachverband sieht einen Widerspruch dann beim nächsten Stand als Klärfall.
    """
    import logging

    from . import services, transport
    from .transfers import skip_remote_check

    if skip_remote_check.get():
        return None  # Aufnahme nach bestätigtem Wechsel
    if person.is_organization:
        # Organisationen haben kein Geburtsdatum für die Suche beim Dachverband; einen
        # Widerspruch sieht der Dachverband beim nächsten Stand (J6)
        return None
    coupling = parent_coupling(club)
    if coupling is None:
        return None
    uid = f"m{membership.pk}" if membership is not None else ""
    number = (
        RemoteMember.objects.filter(coupling=coupling, uid=uid)
        .values_list("number", flat=True)
        .first()
        if uid
        else None
    )
    try:
        answer = transport.call(
            services.keys_of(coupling.peer),
            "/api/peering/v1/query/",
            {
                "from_unit": str(club.uuid),
                "to_unit": str(coupling.remote_uuid),
                "kind": "active",
                "uid": uid,
                "number": number,
                "last_name": person.last_name,
                "first_name": person.first_name,
                "birth_date": person.birth_date.isoformat() if person.birth_date else None,
                "on": on.isoformat(),
            },
        )
    except transport.PeerError as exc:
        logging.getLogger(__name__).info("Abfrage beim Dachverband nicht möglich: %s", exc)
        return None
    other = answer.get("active_in")
    return str(other)[:200] if other else None


def answer_query(coupling: Coupling, payload: dict) -> dict:
    """Oben: Anfrage eines fernen Vereins beantworten (nur den Namen der anderen Einheit)."""

    if coupling.direction != Coupling.Direction.CHILD or coupling.state != Coupling.State.ACTIVE:
        return {"active_in": None}
    if coupling.remote_level("members") != "b" or payload.get("kind") != "active":
        return {"active_in": None}
    placeholder = coupling.remote_unit
    federation = placeholder.parent
    on = _date(payload.get("on")) or timezone.localdate()
    person = None
    rm = RemoteMember.objects.filter(
        coupling=coupling, uid=str(payload.get("uid") or "")[:40]
    ).first()
    if rm is not None and rm.membership_id:
        person = rm.membership.person
    if person is None and payload.get("number"):
        person = _person_for(federation, {"number": payload.get("number")})
    if person is None:
        birth = _date(payload.get("birth_date"))
        matches = member_services.persons_matching(
            federation.pk,
            str(payload.get("last_name") or ""),
            str(payload.get("first_name") or ""),
            birth,
            limit=2,
        )
        person = matches[0] if len(matches) == 1 else None
    if person is None:
        return {"active_in": None}
    return {"active_in": member_services.active_elsewhere(person, placeholder, on)}


# --- Korrekturvorschlag von oben (P6) ---

SUGGEST_FIELDS = ("last_name", "first_name", "birth_date")


def suggest(rm: RemoteMember, values: dict, message: str, user) -> None:
    """Oben: Korrektur zu einer gemeldeten Person vorschlagen. Ändern darf nur der Verein."""
    from django.core.exceptions import ValidationError

    from . import services

    if rm.status != RemoteMember.Status.ACTIVE or rm.membership is None:
        raise ValidationError(gettext("Die Person ist nicht mehr gemeldet."))
    if not rm.coupling.is_open:
        raise ValidationError(gettext("Die Kopplung ist nicht aktiv."))
    person = rm.membership.person
    data, previous = {}, {}
    for field in SUGGEST_FIELDS:
        if field not in values:
            continue
        new = values[field]
        old = getattr(person, field)
        if new != old:
            data[field] = new.isoformat() if hasattr(new, "isoformat") else str(new)
            previous[field] = old.isoformat() if hasattr(old, "isoformat") else str(old)
    if not data:
        raise ValidationError(gettext("Keine Änderungen."))
    services.enqueue(
        rm.coupling,
        "register.suggest",
        {"uid": rm.uid, "data": data, "previous": previous, "message": message[:300]},
        persons=1,
    )
    services._audit(rm.coupling, user, f"Korrektur zu {person} vorgeschlagen")


def receive_suggestion(coupling: Coupling, data: dict) -> int:
    """Unten: Vorschlag als Datenänderung anlegen; der Verein übernimmt oder lehnt ab."""

    if not _active_up(coupling):
        return 0
    uid = str(data.get("uid") or "")[:40]
    if not uid.startswith("m") or not uid[1:].isdigit():
        return 0
    if int(uid[1:]) not in _suggestable_ids(coupling):
        return 0
    membership = Membership.objects.filter(
        organization=coupling.local_unit, pk=int(uid[1:])
    ).first()
    if membership is None:
        return 0
    # Eingaben der Partnerinstanz nur in der erwarteten Form (Gesamtaudit 11.11., S-05)
    suggested = data.get("data")
    if not isinstance(suggested, dict):
        return 0
    prefix = f"Korrekturvorschlag von {coupling.remote_unit.name}"
    open_requests = ChangeRequest.objects.filter(
        organization=coupling.local_unit,
        user=None,
        status=ChangeRequest.Status.PENDING,
        message__startswith=prefix,
    )
    if (
        open_requests.filter(membership=membership).count() >= MAX_OPEN_PER_MEMBER
        or open_requests.count() >= MAX_OPEN_PER_PARTNER
    ):
        logger.warning("Verbund: Vorschlag von Kopplung %s verworfen, zu viele offene", coupling.pk)
        return 0
    values = {}
    for field in SUGGEST_FIELDS:
        value = suggested.get(field)
        if value is None or isinstance(value, (dict, list)):
            continue
        value = str(value).strip()[:100]
        if field == "birth_date" and _date(value) is None:
            continue
        if value:
            values[field] = value
    if not values:
        return 0
    before = data.get("previous")
    previous = {
        k: str(v)[:100]
        for k, v in (before.items() if isinstance(before, dict) else ())
        if k in SUGGEST_FIELDS and not isinstance(v, (dict, list))
    }
    text = data.get("message")
    text = text.strip()[:400] if isinstance(text, str) else ""
    ChangeRequest.objects.create(
        organization=coupling.local_unit,
        membership=membership,
        user=None,
        data=values,
        previous=previous,
        message=(prefix + (f": {text}" if text else ""))[:500],
    )
    return 1
