"""Was ein Partnerzugang geschrieben hat, und die Schreibabläufe dazu, ohne HTTP."""

from __future__ import annotations

from django.utils.translation import gettext as _

from core import change_context as tracking

from .auth import Problem
from .models import ApiAccess, WrittenRecord

EVENT = "event"


TRAINING = "training"


STARTER = "starter"


PROPOSAL = "proposal"


CIRCULAR = "circular"


KINDS = (EVENT, TRAINING, PROPOSAL, CIRCULAR)


# Offene Vorschläge: je Mitglied und je Zugang
MAX_OPEN_PER_MEMBER = 3


MAX_OPEN_PER_ACCESS = 200


def written(access: ApiAccess, kind: str, object_id) -> WrittenRecord | None:
    """Hat dieser Zugang den Datensatz angelegt?"""
    try:
        pk = int(object_id)
    except (TypeError, ValueError):
        return None
    return WrittenRecord.objects.filter(access=access, kind=kind, object_id=pk).first()


def check_external(access: ApiAccess, kind: str, external_id: str) -> None:
    """Die eigene Kennung gibt es schon: 409 mit der Kennung des vorhandenen Datensatzes."""
    if not external_id:
        return
    found = WrittenRecord.objects.filter(access=access, kind=kind, external_id=external_id).first()
    if found is not None:
        raise Problem(
            409,
            "external_id_exists",
            _("Diese eigene Kennung ist schon vergeben"),
            id=str(found.object_id),
            external_id=external_id,
        )


def remember(access: ApiAccess, kind: str, object_id: int, external_id: str = "") -> None:
    with tracking.suppress():
        WrittenRecord.objects.create(
            organization=access.organization,
            access=access,
            kind=kind,
            object_id=object_id,
            external_id=external_id or "",
        )


def _message(exc) -> str:
    detail = getattr(exc, "detail", None)
    if isinstance(detail, dict):
        detail = next(iter(detail.values()), "")
    if isinstance(detail, (list, tuple)):
        detail = detail[0] if detail else ""
    return str(detail or exc)


# Kontaktdaten: lesbar nur mit der Feldgruppe „contact“ des Zugangs
CONTACT_FIELDS = ("email", "phone", "street", "postal_code", "city", "country")


PROPOSAL_FIELDS = (
    "last_name",
    "first_name",
    "birth_date",
    "email",
    "phone",
    "street",
    "postal_code",
    "city",
    "country",
)


def proposal_prefix(access: ApiAccess) -> str:
    return f"Vorschlag über den API-Zugang {access.name}"


def write_results(org, access, comp, rows, members_ok: bool, in_reach) -> dict:
    """Ergebnisse eines Wettbewerbs zeilenweise übernehmen; fehlende Starter entstehen dabei.

    Jede Zeile gilt für sich: Eine abgelehnte Zeile ändert nichts und steht in ``rejected``.
    ``in_reach(pk)`` sagt, ob eine Mitgliedschaft in den Grenzen des Zugangs liegt; die
    Kennung allein genügt nicht (Sicherheitsprüfung 01.12.2026, BE-M2)."""
    from django.db import transaction
    from rest_framework.exceptions import ValidationError

    from competitions.models import Scoring
    from competitions.starters import create_starter, set_score

    from . import refs

    scorings = {str(s.pk): s for s in comp.scorings.filter(kind=Scoring.Kind.INDIVIDUAL)}
    starters = list(comp.starters.all())
    by_member = {s.membership_id: s for s in starters if s.membership_id}
    guests = {
        (s.name.strip().lower(), s.club.strip().lower()): s for s in starters if not s.membership_id
    }
    by_external = {
        w.external_id: w.object_id
        for w in WrittenRecord.objects.filter(access=access, kind=STARTER).exclude(external_id="")
    }
    by_pk = {s.pk: s for s in starters}
    accepted, rejected = 0, []
    for index, row in enumerate(rows):
        try:
            with transaction.atomic():
                scoring = scorings.get(str(row["scoring"]))
                if scoring is None:
                    raise ValidationError(_("Unbekannte Wertung."))
                made, member_pk, guest, external_id = False, None, None, ""
                starter = None
                if row.get("member"):
                    if members_ok:
                        member_pk = refs.resolve(org, refs.MEMBER, row["member"])
                    if member_pk is not None and not in_reach(member_pk):
                        member_pk = None
                    if member_pk is None:
                        raise ValidationError(_("Unbekanntes Mitglied."))
                    starter = by_member.get(member_pk)
                    if starter is None:
                        starter = create_starter(org, None, comp, {"membership": member_pk})
                        made = True
                else:
                    name = (row.get("name") or "").strip()
                    club = (row.get("club") or "").strip()
                    guest = (name.lower(), club.lower())
                    if row.get("external_id"):
                        # je Wettbewerb eindeutig
                        external_id = f"{comp.pk}:{row['external_id']}"
                        starter = by_pk.get(by_external.get(external_id))
                    if starter is None:
                        starter = guests.get(guest)
                    if starter is None:
                        starter = create_starter(
                            org,
                            None,
                            comp,
                            {"name": name, "club": club, "adult": row.get("adult", False)},
                        )
                        made = True
                        if external_id:
                            remember(access, STARTER, starter.pk, external_id)
                set_score(org, None, comp, scoring, starter, row["value"])
            accepted += 1
            if made:
                # Erst merken, wenn die Zeile gilt (sonst ist der Starter verworfen)
                by_pk[starter.pk] = starter
                if member_pk is not None:
                    by_member[member_pk] = starter
                else:
                    guests[guest] = starter
                    if external_id:
                        by_external[external_id] = starter.pk
        except ValidationError as exc:
            rejected.append({"index": index, "error": _message(exc)})
    return {"accepted": accepted, "rejected": rejected}


def propose_change(
    org,
    access,
    membership,
    values: dict,
    message: str,
    external_id: str,
    *,
    contact_readable: bool,
):
    """Änderungsvorschlag eines Partners als offene Meldung beim Verein ablegen."""
    from rest_framework.exceptions import ValidationError

    from audit.log import record
    from portal.changes import current_values
    from portal.models import ChangeRequest

    if membership.person.is_organization:
        for key in ("first_name", "birth_date"):
            values.pop(key, None)
    previous = current_values(org, membership)
    # Was der Zugang nicht lesen darf, wird nicht mit dem heutigen Stand verglichen,
    # sondern immer vorgeschlagen: „unverändert“ verriete sonst den Wert
    # (Sicherheitsprüfung 01.12.2026, BE-M2)
    unreadable = set()
    if not contact_readable:
        unreadable.update(CONTACT_FIELDS)
    if membership.person.birth_year_only:
        unreadable.add("birth_date")
    changed = {}
    for key in PROPOSAL_FIELDS:
        if key not in values:
            continue
        value = values[key]
        value = value.isoformat() if hasattr(value, "isoformat") else value.strip()
        if key in unreadable or value != (previous.get(key) or ""):
            changed[key] = value
    if not changed:
        raise ValidationError(_("Die Angaben entsprechen dem heutigen Stand."))
    prefix = proposal_prefix(access)
    pending = ChangeRequest.objects.filter(
        organization=org,
        user=None,
        status=ChangeRequest.Status.PENDING,
        message__startswith=prefix,
    )
    if (
        pending.filter(membership=membership).count() >= MAX_OPEN_PER_MEMBER
        or pending.count() >= MAX_OPEN_PER_ACCESS
    ):
        raise Problem(
            409,
            "too_many_open",
            _("Zu viele offene Vorschläge; der Verein muss erst welche bearbeiten"),
        )
    cr = ChangeRequest.objects.create(
        organization=org,
        membership=membership,
        user=None,
        data=changed,
        previous={k: previous.get(k) for k in changed},
        message=(prefix + (f": {message}" if message else ""))[:500],
    )
    record(
        org,
        None,
        "create",
        cr,
        {k: [previous.get(k), v] for k, v in changed.items()},
        person=membership.person,
    )
    remember(access, PROPOSAL, cr.pk, external_id)
    return cr
