"""Zehner- und Punktekarten: Kartenarten, Verkauf, Stempel und Übersicht (docs/training.md).

Stempel entstehen von selbst, wenn ein Mitglied als anwesend eingetragen wird oder per QR-Code
eincheckt (``stamp_attendance``), und werden zurückgenommen, wenn die Anwesenheit wieder
ausgetragen wird. Gestempelt wird die passende Karte, die am frühesten abläuft. Ohne passende
Karte mit Guthaben geschieht nichts: Die Anwesenheit zählt trotzdem.
"""

from __future__ import annotations

import datetime
from decimal import Decimal, InvalidOperation

from django.db import IntegrityError, transaction
from django.db.models import Count, Q, Sum
from django.utils import timezone
from django.utils.translation import gettext, gettext_noop
from rest_framework.exceptions import ValidationError

from access.modules import module_on
from audit.log import diff, record, snapshot
from billing import services as billing
from billing.models import Invoice, InvoiceLine
from finance import services as finance_services
from finance.models import Account, Booking, Category
from members.models import Membership

from .card_models import CardType, PunchCard, Stamp
from .models import Attendance, Kind, TrainingGroup, TrainingSession

MODULE = "punchcards"
MAX_UNITS = 500
MAX_PRICE = Decimal("10000")
MAX_MONTHS = 60
# Übersicht: Karten, die in so vielen Tagen ablaufen
SOON_DAYS = 30


def enabled(org) -> bool:
    return module_on(org, MODULE)


def today() -> datetime.date:
    return timezone.localdate()


# --- Kartenarten ------------------------------------------------------------------------


def _text(data, key: str, limit: int) -> str:
    return " ".join(str(data.get(key) or "").split())[:limit]


def _price(raw) -> Decimal:
    try:
        value = Decimal(str(raw).replace(",", ".").strip()).quantize(Decimal("0.01"))
    except (InvalidOperation, ValueError):
        raise ValidationError({"price": gettext("Bitte einen Preis angeben.")}) from None
    if value < 0 or value > MAX_PRICE:
        raise ValidationError({"price": gettext("Bitte einen Preis bis 10.000 € angeben.")})
    return value


def _int(raw, key: str, low: int, high: int, message: str) -> int:
    try:
        value = int(str(raw).strip())
    except (TypeError, ValueError):
        raise ValidationError({key: message}) from None
    if value < low or value > high:
        raise ValidationError({key: message})
    return value


def clean_type(org, data, *, partial=False) -> dict:
    out: dict = {}
    if not partial or "name" in data:
        out["name"] = _text(data, "name", 100)
        if not out["name"]:
            raise ValidationError({"name": gettext("Bitte eine Bezeichnung angeben.")})
    if not partial or "price" in data:
        out["price"] = _price(data.get("price"))
    if not partial or "units" in data:
        out["units"] = _int(
            data.get("units"),
            "units",
            1,
            MAX_UNITS,
            gettext("Bitte 1 bis {n} Einheiten angeben.").format(n=MAX_UNITS),
        )
    if "valid_months" in data:
        raw = data.get("valid_months")
        out["valid_months"] = (
            None
            if raw in (None, "", 0, "0")
            else _int(
                raw,
                "valid_months",
                1,
                MAX_MONTHS,
                gettext("Gültigkeit: 1 bis {n} Monate oder leer.").format(n=MAX_MONTHS),
            )
        )
    if "active" in data:
        out["active"] = bool(data.get("active"))
    if "category" in data:
        out["category"] = _income_category(org, data.get("category"))
    if not partial or {"scope", "group", "kind"} & set(data):
        out.update(_clean_scope(org, data))
    return out


def _income_category(org, raw) -> Category | None:
    if raw in (None, ""):
        return None
    cat = Category.objects.filter(
        pk=raw if str(raw).isdigit() else 0,
        organization=org,
        is_active=True,
        kind__in=(Category.Kind.INCOME, Category.Kind.BOTH),
    ).first()
    if cat is None:
        raise ValidationError({"category": gettext("Bitte eine Einnahme-Kategorie wählen.")})
    return cat


def _clean_scope(org, data) -> dict:
    scope = str(data.get("scope") or CardType.Scope.ANY)
    if scope not in CardType.Scope.values:
        raise ValidationError({"scope": gettext("Bitte wählen, wofür die Karte gilt.")})
    out = {"scope": scope, "group": None, "kind": ""}
    if scope == CardType.Scope.GROUP:
        raw = data.get("group")
        group = TrainingGroup.objects.filter(
            pk=raw if str(raw).isdigit() else 0, organization=org
        ).first()
        if group is None:
            raise ValidationError({"group": gettext("Bitte eine Trainingsgruppe wählen.")})
        out["group"] = group
    elif scope == CardType.Scope.KIND:
        kind = str(data.get("kind") or "")
        if kind not in Kind.values:
            raise ValidationError({"kind": gettext("Bitte eine Art von Termin wählen.")})
        out["kind"] = kind
    return out


def scope_label(t: CardType) -> str:
    if t.scope == CardType.Scope.GROUP:
        name = t.group.name if t.group_id else gettext("gelöschte Gruppe")
        return gettext("Gruppe {name}").format(name=name)
    if t.scope == CardType.Scope.KIND:
        return str(Kind(t.kind).label) if t.kind in Kind.values else t.kind
    return gettext("jedes Training")


def with_sold(qs):
    return qs.annotate(sold=Count("cards"))


def type_data(t: CardType) -> dict:
    return {
        "id": t.pk,
        "name": t.name,
        "price": f"{t.price:.2f}",
        "units": t.units,
        "valid_months": t.valid_months,
        "scope": t.scope,
        "scope_label": scope_label(t),
        "group": t.group_id,
        "kind": t.kind,
        "category": t.category_id,
        "active": t.active,
        "sold": getattr(t, "sold", None),
    }


def save_type(org, user, data, card_type: CardType | None = None) -> CardType:
    values = clean_type(org, data, partial=card_type is not None)
    if card_type is None:
        card_type = CardType.objects.create(organization=org, **values)
        record(org, user, "create", card_type, diff({}, snapshot(card_type)))
        return card_type
    before = snapshot(card_type)
    for key, value in values.items():
        setattr(card_type, key, value)
    card_type.save()
    record(org, user, "update", card_type, diff(before, snapshot(card_type)))
    return card_type


def delete_type(card_type: CardType, user) -> None:
    if card_type.cards.exists():
        raise ValidationError(
            {
                "detail": gettext(
                    "Von dieser Kartenart sind schon Karten verkauft. Bitte stattdessen aus dem "
                    "Verkauf nehmen."
                )
            }
        )
    record(card_type.organization, user, "delete", card_type, diff(snapshot(card_type), {}))
    card_type.delete()


# --- Karten -----------------------------------------------------------------------------


def _used(card: PunchCard) -> int:
    used = getattr(card, "used", None)
    if used is None:
        used = card.stamps.filter(cancelled_at__isnull=True).count()
    return used


def with_used(qs):
    return qs.annotate(used=Count("stamps", filter=Q(stamps__cancelled_at__isnull=True)))


def state(card: PunchCard, on: datetime.date | None = None) -> str:
    on = on or today()
    if _used(card) >= card.units:
        return "used"
    if card.valid_until and card.valid_until < on:
        return "expired"
    return "active"


STATE_LABELS = {
    "active": gettext_noop("gültig"),
    "used": gettext_noop("aufgebraucht"),
    "expired": gettext_noop("abgelaufen"),
}


def card_data(card: PunchCard, *, stamps: bool = False) -> dict:
    used = _used(card)
    st = state(card)
    data = {
        "id": card.pk,
        "type": card.card_type_id,
        "type_name": card.card_type.name,
        "scope_label": scope_label(card.card_type),
        "membership": card.membership_id,
        "member_name": card.membership.person.display_name,
        "units": card.units,
        "used": used,
        "remaining": max(0, card.units - used),
        "price": f"{card.price:.2f}",
        "sold_on": card.sold_on,
        "valid_until": card.valid_until,
        "payment": card.payment,
        "payment_label": card.get_payment_display(),
        "invoice": card.invoice_id,
        "invoice_number": card.invoice.display_number if card.invoice_id else "",
        "state": st,
        "state_label": gettext(STATE_LABELS[st]),
        "note": card.note,
    }
    if stamps:
        data["stamps"] = [stamp_data(s) for s in card.stamps.select_related("session")]
    return data


def stamp_data(s: Stamp) -> dict:
    return {
        "id": s.pk,
        "date": s.date,
        "session": s.session_id,
        "session_title": s.session.title if s.session_id else "",
        "source": s.source,
        "source_label": s.get_source_display(),
        "note": s.note,
        "cancelled": s.cancelled_at is not None,
        "cancelled_at": s.cancelled_at,
    }


def _valid_until(card_type: CardType, sold_on: datetime.date) -> datetime.date | None:
    if not card_type.valid_months:
        return None
    return billing.add_months(sold_on, card_type.valid_months) - datetime.timedelta(days=1)


def _member(org, raw) -> Membership:
    m = (
        Membership.objects.filter(pk=raw if str(raw).isdigit() else 0, organization=org)
        .select_related("person")
        .first()
    )
    if m is None:
        raise ValidationError({"membership": gettext("Bitte ein Mitglied wählen.")})
    if m.person.is_organization:
        raise ValidationError({"membership": gettext("Punktekarten gibt es nur für Personen.")})
    return m


def sell(org, user, data, permissions: set[str]) -> PunchCard:
    """Karte verkaufen: per Rechnung (festgeschrieben), bar in die Kasse oder ohne Bezahlung."""
    card_type = CardType.objects.filter(
        pk=data.get("type") if str(data.get("type")).isdigit() else 0,
        organization=org,
        active=True,
    ).first()
    if card_type is None:
        raise ValidationError({"type": gettext("Bitte eine Kartenart wählen.")})
    membership = _member(org, data.get("membership"))
    payment = str(data.get("payment") or "")
    if payment not in PunchCard.Payment.values:
        raise ValidationError({"payment": gettext("Bitte die Bezahlung wählen.")})
    if card_type.price == 0:
        payment = PunchCard.Payment.FREE
    needed = {"invoice": "billing.edit", "cash": "finance.edit"}.get(payment)
    if needed and needed not in permissions:
        raise ValidationError(
            {"payment": gettext("Dafür fehlt dir das Recht in Rechnungen bzw. Kasse.")}
        )
    sold_on = today()
    card = PunchCard.objects.create(
        organization=org,
        card_type=card_type,
        membership=membership,
        units=card_type.units,
        price=card_type.price if payment != PunchCard.Payment.FREE else Decimal("0.00"),
        sold_on=sold_on,
        valid_until=_valid_until(card_type, sold_on),
        payment=payment,
        note=_text(data, "note", 200),
        created_by=user,
    )
    if payment == PunchCard.Payment.INVOICE:
        card.invoice = _invoice(card, user)
    elif payment == PunchCard.Payment.CASH:
        card.booking = _cash_booking(card, data.get("account"), user)
    card.save(update_fields=["invoice", "booking"])
    record(org, user, "create", card, diff({}, snapshot(card)))
    return card


def _invoice(card: PunchCard, user) -> Invoice:
    org = card.organization
    cfg = billing.settings_for(org)
    invoice = Invoice.objects.create(
        organization=org,
        recipient_kind=Invoice.Recipient.MEMBER,
        membership=card.membership,
        payment_category=card.card_type.category,
        date=card.sold_on,
        due_date=card.sold_on + datetime.timedelta(days=cfg.due_days),
        subject=card.card_type.name[:200],
        created_by=user,
        **billing.member_recipient(org, card.membership),
    )
    InvoiceLine.objects.create(
        organization=org,
        invoice=invoice,
        position=1,
        text=card.card_type.name[:200],
        detail=gettext("{n} Einheiten").format(n=card.units)[:200],
        amount=card.price,
    )
    billing.finalize(invoice)
    return invoice


def _cash_booking(card: PunchCard, raw_account, user) -> Booking:
    org = card.organization
    account = Account.objects.filter(
        pk=raw_account if str(raw_account).isdigit() else 0, organization=org, is_active=True
    ).first()
    if account is None:
        raise ValidationError({"account": gettext("Bitte die Kasse wählen.")})
    finance_services.ensure_bookable(org, card.sold_on)
    year = org.fiscal_year_of(card.sold_on)
    booking = Booking(
        organization=org,
        year=year,
        number=finance_services.next_number(org.pk, year),
        date=card.sold_on,
        kind=Booking.Kind.INCOME,
        amount=card.price,
        account=account,
        category=card.card_type.category,
        text=gettext("{type} für {name}").format(
            type=card.card_type.name, name=card.membership.person.display_name
        )[:200],
        counterparty=card.membership.person.display_name[:200],
        created_by=user,
    )
    booking.full_clean(exclude=["organization", "created_by"])
    booking.save()
    finance_services.ensure_cash_ok([account], card.sold_on)
    return booking


# --- Stempel ----------------------------------------------------------------------------


def fits(card_type: CardType, session: TrainingSession) -> bool:
    if card_type.scope == CardType.Scope.GROUP:
        return card_type.group_id is not None and session.group_id == card_type.group_id
    if card_type.scope == CardType.Scope.KIND:
        return session.kind == card_type.kind
    return True


def card_for(membership_id: int, session: TrainingSession) -> PunchCard | None:
    """Passende Karte mit Guthaben, die am frühesten abläuft (ohne Ablauf zuletzt)."""
    cards = (
        with_used(
            PunchCard.objects.filter(
                organization_id=session.organization_id,
                membership_id=membership_id,
                sold_on__lte=session.date,
            ).filter(Q(valid_until__isnull=True) | Q(valid_until__gte=session.date))
        )
        .select_related("card_type")
        .order_by("valid_until", "sold_on", "pk")
    )
    # Postgres sortiert NULL bei aufsteigender Reihenfolge ans Ende
    for card in cards:
        if card.used < card.units and fits(card.card_type, session):
            return card
    return None


def stamp_attendance(att: Attendance, user) -> Stamp | None:
    """Anwesenheit eingetragen: passende Karte von selbst stempeln."""
    session = att.session
    if session.cancelled or not enabled(session.organization):
        return None
    try:
        with transaction.atomic():
            # Karten des Mitglieds sperren und erst dann das Guthaben zählen: Sonst stempeln
            # zwei gleichzeitige Einträge dieselbe letzte Einheit (Sicherheitsprüfung
            # 13.12.2026, L-5; wie StampView)
            list(
                PunchCard.objects.select_for_update()
                .filter(organization_id=session.organization_id, membership_id=att.membership_id)
                .order_by("pk")
                .values_list("pk", flat=True)
            )
            card = card_for(att.membership_id, session)
            if card is None:
                return None
            stamp = Stamp.objects.create(
                organization=session.organization,
                card=card,
                date=session.date,
                session=session,
                attendance=att,
                source=Stamp.Source.AUTO,
                created_by=user,
            )
    except IntegrityError:
        return None
    record(session.organization, user, "create", stamp, diff({}, snapshot(stamp)))
    return stamp


def unstamp_attendance(att: Attendance, user) -> None:
    """Anwesenheit ausgetragen: den Stempel dazu zurücknehmen."""
    for stamp in Stamp.objects.filter(attendance=att, cancelled_at__isnull=True):
        cancel_stamp(stamp, user)


def stamp_by_hand(card: PunchCard, user, data) -> Stamp:
    if _used(card) >= card.units:
        raise ValidationError({"detail": gettext("Die Karte ist aufgebraucht.")})
    raw = data.get("date")
    try:
        on = datetime.date.fromisoformat(str(raw)[:10]) if raw else today()
    except ValueError:
        raise ValidationError({"date": gettext("Bitte ein gültiges Datum angeben.")}) from None
    if on < card.sold_on or (card.valid_until and on > card.valid_until):
        raise ValidationError({"date": gettext("An diesem Tag ist die Karte nicht gültig.")})
    stamp = Stamp.objects.create(
        organization=card.organization,
        card=card,
        date=on,
        source=Stamp.Source.HAND,
        note=_text(data, "note", 200),
        created_by=user,
    )
    record(card.organization, user, "create", stamp, diff({}, snapshot(stamp)))
    return stamp


def cancel_stamp(stamp: Stamp, user) -> None:
    if stamp.cancelled_at is not None:
        return
    before = snapshot(stamp)
    stamp.cancelled_at = timezone.now()
    stamp.cancelled_by = user
    stamp.save(update_fields=["cancelled_at", "cancelled_by"])
    record(stamp.organization, user, "update", stamp, diff(before, snapshot(stamp)))


# --- Übersicht und Mitgliederbereich ----------------------------------------------------


def overview(org) -> dict:
    on = today()
    cards = list(
        with_used(PunchCard.objects.filter(organization=org)).select_related(
            "card_type", "card_type__group", "membership__person", "invoice"
        )
    )
    active = [c for c in cards if state(c, on) == "active"]
    open_value = sum(
        (c.price * (c.units - c.used) / c.units for c in active if c.units), Decimal("0")
    )
    soon = on + datetime.timedelta(days=SOON_DAYS)
    year_start = datetime.date(on.year, 1, 1)
    revenue = (
        PunchCard.objects.filter(organization=org, sold_on__gte=year_start)
        .values("card_type_id", "card_type__name")
        .annotate(count=Count("id"), total=Sum("price"))
        .order_by("card_type__name")
    )
    return {
        "active": len(active),
        "open_units": sum(c.units - c.used for c in active),
        "open_value": f"{open_value.quantize(Decimal('0.01')):.2f}",
        "expiring": [card_data(c) for c in active if c.valid_until and on <= c.valid_until <= soon],
        "revenue": [
            {
                "type": r["card_type_id"],
                "name": r["card_type__name"],
                "count": r["count"],
                "total": f"{r['total']:.2f}",
            }
            for r in revenue
        ],
        "year": on.year,
    }


def member_cards(membership) -> list[dict]:
    """Eigene Karten für den Mitgliederbereich und die App (mit Verlauf)."""
    if not enabled(membership.organization):
        return []
    cards = with_used(PunchCard.objects.filter(membership=membership)).select_related(
        "card_type", "card_type__group", "membership__person", "invoice"
    )
    out = []
    for card in cards[:50]:
        data = card_data(card, stamps=True)
        data["stamps"] = [s for s in data["stamps"] if not s["cancelled"]]
        out.append(data)
    return out


def forget_membership(membership) -> None:
    """Mitgliedsdaten gelöscht: Karten und Stempel entfallen (Rechnung und Buchung bleiben)."""
    PunchCard.objects.filter(membership=membership).delete()
