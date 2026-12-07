"""Verzehrkonto: Artikel, Striche, Konten, Abrechnung per Rechnung (docs/verzehrkonto.md).

Ein Strich hält Bezeichnung, Preis und Steuersatz des Artikels fest. Offen ist ein Strich, solange
er weder zurückgenommen noch abgerechnet ist. Abgerechnet wird je Mitglied mit einer Rechnung
über alle offenen Striche bis zu einem Stichtag, gleiche Artikel zu einer Position
zusammengefasst; Mitglieder mit Lastschriftmandat erscheinen damit im nächsten Lastschriftlauf.
"""

from __future__ import annotations

import datetime
from collections import OrderedDict
from decimal import Decimal, InvalidOperation

from django.db.models import Count, F, Max, Q, Sum
from django.utils import timezone
from django.utils.dateparse import parse_date
from django.utils.formats import date_format
from django.utils.translation import gettext
from rest_framework.exceptions import ValidationError

from audit.log import diff, record, snapshot
from billing import services as billing
from billing.models import Invoice, InvoiceLine
from circulars.recipients import club_base
from events.models import Event
from finance.models import Category, VatRate
from members.models import Membership

from .models import MAX_QUANTITY, TabEntry, TabItem, TabSettings

ZERO = Decimal("0.00")
MAX_PRICE = Decimal("1000")
MAX_LIMIT = Decimal("10000")
MAX_ITEMS = 200
# So lange darf ein Strich in der Vergangenheit liegen (Nachtragen nach dem Fest)
BACKDATE = datetime.timedelta(days=31)
VAT = {VatRate.STANDARD: Decimal("19"), VatRate.REDUCED: Decimal("7")}


def today() -> datetime.date:
    return timezone.localdate()


def money(value) -> str:
    return str((value or ZERO).quantize(Decimal("0.01")))


def _text(data, key: str, limit: int) -> str:
    return " ".join(str(data.get(key) or "").split())[:limit]


def _amount(raw, key: str, high: Decimal, message: str, *, empty_ok: bool = False):
    text = str(raw if raw is not None else "").replace(",", ".").strip()
    if not text and empty_ok:
        return None
    try:
        value = Decimal(text).quantize(Decimal("0.01"))
    except (InvalidOperation, ValueError):
        raise ValidationError({key: message}) from None
    if value < 0 or value > high:
        raise ValidationError({key: message})
    return value


# --- Einstellungen ----------------------------------------------------------------------


def settings_for(org) -> TabSettings:
    found = TabSettings.objects.filter(organization=org).select_related("category").first()
    return found or TabSettings(organization=org)


def _income_category(org, raw) -> Category | None:
    if raw in (None, ""):
        return None
    category = Category.objects.filter(
        pk=raw if str(raw).isdigit() else 0,
        organization=org,
        is_active=True,
        kind__in=(Category.Kind.INCOME, Category.Kind.BOTH),
    ).first()
    if category is None:
        raise ValidationError({"category": gettext("Bitte eine Einnahme-Kategorie wählen.")})
    return category


def settings_data(cfg: TabSettings) -> dict:
    return {
        "limit": money(cfg.limit) if cfg.limit is not None else None,
        "category": cfg.category_id,
        "category_name": cfg.category.name if cfg.category_id else "",
    }


def save_settings(org, user, data) -> TabSettings:
    cfg = settings_for(org)
    before = snapshot(cfg) if cfg.pk else {}
    if "limit" in data:
        cfg.limit = _amount(
            data.get("limit"),
            "limit",
            MAX_LIMIT,
            gettext("Bitte eine Obergrenze bis 10.000 € angeben oder das Feld leer lassen."),
            empty_ok=True,
        )
    if "category" in data:
        cfg.category = _income_category(org, data.get("category"))
    cfg.save()
    record(org, user, "update" if before else "create", cfg, diff(before, snapshot(cfg)))
    return cfg


# --- Artikel ----------------------------------------------------------------------------


def item_data(item: TabItem) -> dict:
    return {
        "id": item.pk,
        "name": item.name,
        "price": money(item.price),
        "vat_rate": item.vat_rate,
        "vat_label": str(VatRate(item.vat_rate).label),
        "position": item.position,
        "active": item.active,
        "used": getattr(item, "used", None),
    }


def clean_item(data, *, partial: bool = False) -> dict:
    out: dict = {}
    if not partial or "name" in data:
        name = _text(data, "name", 100)
        if not name:
            raise ValidationError({"name": gettext("Bitte eine Bezeichnung angeben.")})
        out["name"] = name
    if not partial or "price" in data:
        out["price"] = _amount(
            data.get("price"), "price", MAX_PRICE, gettext("Bitte einen Preis bis 1.000 € angeben.")
        )
    if not partial or "vat_rate" in data:
        rate = str(data.get("vat_rate") if data.get("vat_rate") is not None else "19")
        if rate not in VatRate.values:
            raise ValidationError({"vat_rate": gettext("Bitte einen Steuersatz wählen.")})
        out["vat_rate"] = rate
    if "position" in data:
        try:
            out["position"] = max(0, min(int(data.get("position")), 999))
        except (TypeError, ValueError):
            raise ValidationError({"position": gettext("Bitte eine Zahl angeben.")}) from None
    if "active" in data:
        out["active"] = data.get("active") in (True, "true", "1", 1)
    return out


def save_item(org, user, data, item: TabItem | None = None) -> TabItem:
    values = clean_item(data, partial=item is not None)
    if item is None:
        if TabItem.objects.filter(organization=org).count() >= MAX_ITEMS:
            raise ValidationError({"name": gettext("Höchstens 200 Artikel.")})
        item = TabItem.objects.create(organization=org, **values)
        record(org, user, "create", item, diff({}, snapshot(item)))
        return item
    before = snapshot(item)
    for key, value in values.items():
        setattr(item, key, value)
    item.save()
    record(org, user, "update", item, diff(before, snapshot(item)))
    return item


def delete_item(item: TabItem, user) -> None:
    """Artikel ohne Striche löschen; mit Strichen nur aus dem Angebot nehmen."""
    if TabEntry.objects.filter(item=item).exists():
        raise ValidationError(
            {
                "detail": gettext(
                    "Auf diesen Artikel gibt es schon Striche. Nimm ihn stattdessen aus dem "
                    "Angebot."
                )
            }
        )
    record(item.organization, user, "delete", item, diff(snapshot(item), {}))
    item.delete()


def with_used(qs):
    return qs.annotate(used=Count("entries", filter=Q(entries__cancelled_at__isnull=True)))


# --- Striche ----------------------------------------------------------------------------


def open_entries(org):
    return TabEntry.objects.filter(
        organization=org, cancelled_at__isnull=True, invoice__isnull=True
    )


def balance(org, membership_id: int) -> Decimal:
    total = (
        open_entries(org)
        .filter(membership_id=membership_id)
        .aggregate(s=Sum(F("price") * F("quantity")))["s"]
    )
    return (total or ZERO).quantize(Decimal("0.01"))


def entry_data(e: TabEntry, *, member: bool = False) -> dict:
    data = {
        "id": e.pk,
        "day": e.day,
        "name": e.name,
        "price": money(e.price),
        "quantity": e.quantity,
        "total": money(e.total),
        "event": e.event_id,
        "event_title": e.event.title if e.event_id else "",
        "state": "cancelled" if e.cancelled_at else ("billed" if e.invoice_id else "open"),
        "invoice": e.invoice_id,
        "invoice_number": e.invoice.display_number if e.invoice_id else "",
        "created_at": e.created_at,
    }
    if not member:
        person = e.membership.person
        data.update(
            {
                "membership": e.membership_id,
                "member_name": person.display_name,
                "cancelled_at": e.cancelled_at,
            }
        )
    return data


def members(org):
    """Wer ein Verzehrkonto haben kann: aktuelle Mitglieder des Vereins."""
    return club_base(org)


def find_members(org, term: str, limit: int = 20) -> list[dict]:
    term = term.strip().lower()
    if len(term) < 2:
        return []
    rows = []
    for m in members(org).select_related("person"):
        name = m.person.display_name
        if term in name.lower() or (m.club_number and term == m.club_number.lower()):
            rows.append({"id": m.pk, "name": name, "number": m.club_number})
        if len(rows) >= limit:
            break
    for row in rows:
        row["balance"] = money(balance(org, row["id"]))
    rows.sort(key=lambda r: r["name"].lower())
    return rows


def _membership(org, raw) -> Membership:
    m = members(org).filter(pk=raw if str(raw).isdigit() else 0).select_related("person").first()
    if m is None:
        raise ValidationError({"membership": gettext("Bitte ein Mitglied wählen.")})
    return m


def _day(raw) -> datetime.date:
    if raw in (None, ""):
        return today()
    day = parse_date(str(raw)) if isinstance(raw, str) else raw
    if not isinstance(day, datetime.date) or day > today() or day < today() - BACKDATE:
        raise ValidationError(
            {"day": gettext("Bitte einen Tag aus den letzten vier Wochen angeben.")}
        )
    return day


def _event(org, raw) -> Event | None:
    if raw in (None, ""):
        return None
    event = Event.objects.filter(pk=raw if str(raw).isdigit() else 0, organization=org).first()
    if event is None:
        raise ValidationError({"event": gettext("Diesen Termin gibt es nicht.")})
    return event


def add(org, user, data) -> list[TabEntry]:
    """Striche eintragen: ``membership``, ``lines`` (je ``item`` und ``quantity``), optional
    ``day`` und ``event``. Die Obergrenze gilt für alles Offene samt den neuen Strichen."""
    membership = _membership(org, data.get("membership"))
    raw_lines = data.get("lines")
    if not isinstance(raw_lines, list) or not raw_lines:
        raise ValidationError({"lines": gettext("Bitte mindestens einen Artikel antippen.")})
    if len(raw_lines) > 30:
        raise ValidationError({"lines": gettext("Höchstens 30 Artikel auf einmal.")})
    items = {i.pk: i for i in TabItem.objects.filter(organization=org, active=True)}
    lines = []
    for row in raw_lines:
        row = row if isinstance(row, dict) else {}
        item = items.get(int(row["item"])) if str(row.get("item")).isdigit() else None
        if item is None:
            raise ValidationError({"lines": gettext("Diesen Artikel gibt es nicht mehr.")})
        try:
            quantity = int(row.get("quantity") or 1)
        except (TypeError, ValueError):
            quantity = 0
        if quantity < 1 or quantity > MAX_QUANTITY:
            raise ValidationError({"lines": gettext("Bitte eine Menge von 1 bis 50 angeben.")})
        lines.append((item, quantity))
    day = _day(data.get("day"))
    event = _event(org, data.get("event"))
    # Gleichzeitiges Eintragen für dasselbe Mitglied: die Mitgliedschaft sperren, damit die
    # Obergrenze nicht zweimal knapp unterschritten wird
    Membership.objects.select_for_update().filter(pk=membership.pk).exists()
    limit = settings_for(org).limit
    if limit is not None:
        new = sum((item.price * quantity for item, quantity in lines), ZERO)
        if balance(org, membership.pk) + new > limit:
            raise ValidationError(
                {
                    "lines": gettext(
                        "Damit wäre die Obergrenze von {limit} € überschritten. Offen sind "
                        "{open} €."
                    ).format(limit=money(limit), open=money(balance(org, membership.pk)))
                }
            )
    created = []
    for item, quantity in lines:
        entry = TabEntry.objects.create(
            organization=org,
            membership=membership,
            item=item,
            name=item.name,
            price=item.price,
            vat_rate=item.vat_rate,
            quantity=quantity,
            day=day,
            event=event,
            created_by=user,
        )
        record(org, user, "create", entry, diff({}, snapshot(entry)))
        created.append(entry)
    return created


def cancel(entry: TabEntry, user) -> None:
    if entry.cancelled_at:
        raise ValidationError({"detail": gettext("Dieser Strich ist schon zurückgenommen.")})
    if entry.invoice_id:
        raise ValidationError(
            {
                "detail": gettext(
                    "Dieser Strich ist schon abgerechnet. Bitte die Rechnung stornieren."
                )
            }
        )
    before = snapshot(entry)
    entry.cancelled_at = timezone.now()
    entry.cancelled_by = user
    entry.save(update_fields=["cancelled_at", "cancelled_by"])
    record(entry.organization, user, "update", entry, diff(before, snapshot(entry)))


# --- Konten -----------------------------------------------------------------------------


def accounts(org) -> list[dict]:
    """Offene Konten: je Mitglied Summe, Zahl der Striche und letzter Tag."""
    rows = (
        open_entries(org)
        .values("membership_id")
        .annotate(
            total=Sum(F("price") * F("quantity")),
            count=Sum("quantity"),
            last=Max("day"),
        )
        .order_by()
    )
    people = {
        m.pk: m
        for m in Membership.objects.filter(
            organization=org, pk__in=[r["membership_id"] for r in rows]
        ).select_related("person")
    }
    limit = settings_for(org).limit
    out = []
    for r in rows:
        m = people.get(r["membership_id"])
        if m is None:
            continue
        out.append(
            {
                "membership": m.pk,
                "name": m.person.display_name,
                "number": m.club_number,
                "total": money(r["total"]),
                "count": r["count"],
                "last": r["last"],
                "over_limit": limit is not None and r["total"] > limit,
            }
        )
    out.sort(key=lambda r: r["name"].lower())
    return out


def summary(org) -> dict:
    agg = open_entries(org).aggregate(
        total=Sum(F("price") * F("quantity")), members=Count("membership", distinct=True)
    )
    return {"open_total": money(agg["total"]), "open_members": agg["members"] or 0}


# --- Abrechnen --------------------------------------------------------------------------


def _period(entries: list[TabEntry]) -> str:
    first, last = min(e.day for e in entries), max(e.day for e in entries)
    fmt = "SHORT_DATE_FORMAT"
    if first == last:
        return date_format(first, fmt)
    return f"{date_format(first, fmt)} – {date_format(last, fmt)}"


def _create_invoice(org, membership: Membership, entries: list[TabEntry], user) -> Invoice:
    cfg = settings_for(org)
    bill = billing.settings_for(org)
    on = today()
    period = _period(entries)
    invoice = Invoice.objects.create(
        organization=org,
        recipient_kind=Invoice.Recipient.MEMBER,
        membership=membership,
        payment_category=cfg.category or bill.category,
        date=on,
        due_date=on + datetime.timedelta(days=bill.due_days),
        subject=gettext("Verzehr {period}").format(period=period)[:200],
        note=gettext("Bitte bei der Überweisung die Rechnungsnummer angeben."),
        created_by=user,
        **billing.member_recipient(org, membership),
    )
    grouped: OrderedDict = OrderedDict()
    for e in sorted(entries, key=lambda e: (e.name.lower(), e.price, e.pk)):
        key = (e.name, e.price, e.vat_rate)
        grouped[key] = grouped.get(key, 0) + e.quantity
    for position, ((name, price, rate), quantity) in enumerate(grouped.items(), start=1):
        InvoiceLine.objects.create(
            organization=org,
            invoice=invoice,
            position=position,
            text=f"{quantity} × {name}"[:200],
            detail=gettext("je {price} €").format(price=money(price).replace(".", ","))[:200],
            amount=price * quantity,
            vat_rate=VAT.get(rate),
        )
    billing.finalize(invoice)
    TabEntry.objects.filter(pk__in=[e.pk for e in entries]).update(invoice=invoice)
    return invoice


def settle(org, user, data) -> list[Invoice]:
    """Offene Striche bis ``until`` (Vorgabe: heute) abrechnen, für alle oder die Mitglieder in
    ``members``. Je Mitglied eine festgeschriebene Rechnung; Konten mit 0 € bleiben offen."""
    until = parse_date(str(data.get("until") or "")) or today()
    if until > today():
        raise ValidationError({"until": gettext("Der Stichtag darf nicht in der Zukunft liegen.")})
    qs = open_entries(org).filter(day__lte=until)
    chosen = data.get("members")
    if chosen is not None:
        if not isinstance(chosen, list):
            raise ValidationError({"members": gettext("Bitte Mitglieder auswählen.")})
        qs = qs.filter(membership_id__in=[int(x) for x in chosen if str(x).isdigit()])
    by_member: dict[int, list[TabEntry]] = {}
    for e in qs.select_for_update(of=("self",)).order_by("membership_id", "day", "pk"):
        by_member.setdefault(e.membership_id, []).append(e)
    if not by_member:
        raise ValidationError({"detail": gettext("Bis zu diesem Tag ist nichts offen.")})
    people = Membership.objects.filter(organization=org, pk__in=by_member).select_related("person")
    invoices = []
    for membership in people:
        entries = by_member[membership.pk]
        if sum((e.total for e in entries), ZERO) <= 0:
            continue
        invoices.append(_create_invoice(org, membership, entries, user))
    return invoices


# --- Mitgliederbereich ------------------------------------------------------------------


def member_view(org, membership_id: int) -> dict:
    cfg = settings_for(org)
    entries = (
        TabEntry.objects.filter(organization=org, membership_id=membership_id)
        .filter(Q(cancelled_at__isnull=True))
        .select_related("event", "invoice")
    )
    open_rows = [entry_data(e, member=True) for e in entries.filter(invoice__isnull=True)[:300]]
    invoices = Invoice.objects.filter(
        organization=org,
        pk__in=entries.filter(invoice__isnull=False).values("invoice_id"),
    ).order_by("-date", "-pk")[:24]
    return {
        "balance": money(balance(org, membership_id)),
        "limit": money(cfg.limit) if cfg.limit is not None else None,
        "open": open_rows,
        "invoices": [
            {
                "id": i.pk,
                "number": i.display_number,
                "date": i.date,
                "subject": i.subject,
                "total": money(i.total),
            }
            for i in invoices
        ],
    }


def forget_membership(membership) -> None:
    """Beim Löschen einer Mitgliedschaft: Striche löschen (Rechnungen bleiben in den Finanzen)."""
    TabEntry.objects.filter(membership=membership).delete()
