"""Scanpersonal mit Link (Anmeldung A6, Konzept 3.11): Wer den Link auf dem Handy öffnet,
bekommt nur den Kartenscanner, ohne Konto und ohne Liste.

Ein Link gilt für eine Station: den Einlass (hakt die Person ab) oder eine Zusatzleistung
(löst sie ein, z. B. Essen ausgegeben). Der Scan zeigt, ob die Karte gilt, wofür (Termin,
Tarif, gebuchte Leistungen mit Zeitpunkt der Einlösung), ob sie schon gescannt wurde und wer
sie besitzt (Name und Geburtsdatum zum Abgleich mit dem Ausweis). Der Link läuft ab und lässt
sich jederzeit sperren.
"""

from __future__ import annotations

import datetime
import hashlib
import secrets
from decimal import Decimal

from django.core import signing
from django.db.models import F
from django.utils import timezone
from django.utils.translation import gettext as _

from core.tenancy import rls_bypass

from . import materials, services, tickets
from .models import Booking, CashTake, Participant, Redemption, Registration, ScanLink

MAX_LINKS = 20
# So lange gilt der Verweis auf eine Person, den Suche und Scan der Seite mitgeben
REF_HOURS = 12


def hash_token(token: str) -> str:
    return hashlib.sha256(token.encode()).hexdigest()


def default_expiry(setup) -> datetime.datetime:
    """Bis zum Ende des Tags nach der Veranstaltung."""
    event = setup.event
    end = timezone.localtime(event.ends_at or event.starts_at)
    day = end.date() + datetime.timedelta(days=1)
    return timezone.make_aware(datetime.datetime.combine(day, datetime.time(23, 59)))


def clamp_expiry(setup, expires_at=None) -> datetime.datetime:
    """Ablauf eines Links: höchstens bis zum Ende des Tags nach der Veranstaltung."""
    latest = default_expiry(setup)
    return min(expires_at, latest) if expires_at else latest


def ref(link: ScanLink, participant_id: int) -> str:
    """Verweis auf eine Person für die Scan-Seite: nur an diesem Link und nur einige Stunden
    gültig. Die Seite bekommt ihn aus der Namenssuche oder nach dem Scan einer Karte; mit
    fortlaufenden Nummern ließen sich Angemeldete durchzählen und einbuchen."""
    return signing.TimestampSigner(salt=f"registrations.scanref.{link.pk}").sign(
        str(participant_id)
    )


def participant_of_ref(link: ScanLink, value) -> int | None:
    if not isinstance(value, str) or not value or len(value) > 200:
        return None
    try:
        raw = signing.TimestampSigner(salt=f"registrations.scanref.{link.pk}").unsign(
            value, max_age=REF_HOURS * 3600
        )
    except signing.BadSignature:
        return None
    return int(raw) if raw.isdigit() else None


def create(
    setup,
    *,
    label: str,
    addon=None,
    material=None,
    material_return=False,
    expires_at=None,
    allow_search=False,
    cash_account=None,
    cashier: str = "",
    user=None,
) -> ScanLink:
    token = secrets.token_urlsafe(24)
    return ScanLink.objects.create(
        setup=setup,
        label=label.strip()[:100],
        addon=addon,
        material=material,
        material_return=bool(material) and material_return,
        token=token,
        token_hash=hash_token(token),
        expires_at=clamp_expiry(setup, expires_at),
        allow_search=allow_search,
        cash_account=cash_account,
        cashier=cashier.strip()[:100] if cash_account else "",
        created_by=user,
    )


def url(link: ScanLink) -> str:
    from organizations.addresses import base_url

    return f"{base_url(link.setup.organization)}/kartenscan/{link.token}"


def creator_entitled(link: ScanLink) -> bool:
    """Darf die Person, die den Link angelegt hat, das heute noch? Der Link handelt in ihrem
    Namen (Einlass, bei Kassen-Links Barzahlungen); verliert sie die Rolle oder das Konto,
    erlischt er. Ein abgelaufener zweiter Faktor allein sperrt den Link nicht, damit der
    Einlass nicht mitten in der Veranstaltung ausfällt."""
    from access.catalog import BILLING_EDIT, REGISTRATIONS_EDIT
    from access.permissions import assigned_permissions

    user = link.created_by
    if user is None or not user.is_active:
        return False
    with rls_bypass():
        perms = assigned_permissions(user, link.setup.organization)
    if REGISTRATIONS_EDIT not in perms:
        return False
    return not link.cash_account_id or BILLING_EDIT in perms


def usable(link: ScanLink, now: datetime.datetime | None = None) -> bool:
    now = now or timezone.now()
    org = link.setup.organization
    return (
        link.revoked_at is None
        and link.expires_at > now
        and org.is_active
        and services.module_on(org)
        and not link.setup.event.is_cancelled
        and creator_entitled(link)
    )


def link_by_token(token: str) -> ScanLink | None:
    """Gültiger Link zum Schlüssel, sonst None (auch abgelaufen oder gesperrt)."""
    if not token or len(token) > 100:
        return None
    with rls_bypass():
        link = (
            ScanLink.objects.select_related(
                "setup__organization", "setup__event", "addon", "material", "cash_account"
            )
            .filter(token_hash=hash_token(token))
            .first()
        )
    if link is None or not usable(link):
        return None
    return link


def kind(link: ScanLink) -> str:
    """entry | addon | material_out | material_return"""
    if link.material_id:
        return "material_return" if link.material_return else "material_out"
    return "addon" if link.addon_id else "entry"


def station(link: ScanLink) -> str:
    if link.material_id:
        return materials.station(link.material, link.material_return)
    return link.addon.name if link.addon_id else _("Einlass")


def link_data(link: ScanLink, *, with_url: bool = False) -> dict:
    data = {
        "id": link.pk,
        "label": link.label,
        "addon_id": link.addon_id,
        "material_id": link.material_id,
        "material_return": link.material_return,
        "kind": kind(link),
        "station": station(link),
        "expires_at": link.expires_at,
        "allow_search": link.allow_search,
        "cash": bool(link.cash_account_id),
        "cashier": link.cashier,
        "revoked": link.revoked_at is not None,
        "active": usable(link),
        "created_at": link.created_at,
        "last_used_at": link.last_used_at,
        "scans": link.scans,
    }
    if with_url:
        data["url"] = url(link)
    if link.cash_account_id:
        data["cash_account"] = link.cash_account.name
        data["cash_takes"] = cash_takes(link)
        data["cash_total"] = str(sum((t["amount"] for t in data["cash_takes"]), Decimal("0.00")))
    return data


def cash_takes(link: ScanLink) -> list[dict]:
    """Kassenabschluss je Link: alle Barzahlungen, die noch bestehen."""
    rows = []
    for take in link.cash_takes.filter(payment__isnull=False).select_related("participant"):
        rows.append(
            {
                "at": take.at,
                "amount": take.amount,
                "invoice_number": take.invoice_number,
                "name": take.participant.name if take.participant_id else "",
            }
        )
    return rows


def page_data(link: ScanLink) -> dict:
    """Was die Scan-Seite oben zeigt."""
    event = link.setup.event
    return {
        "organization": link.setup.organization.name,
        "event": event.title,
        "starts_at": event.starts_at,
        "label": link.label,
        "station": station(link),
        "kind": kind(link),
        "expires_at": link.expires_at,
        "allow_search": link.allow_search,
        "cash": bool(link.cash_account_id),
        "cashier": link.cashier,
    }


SEARCH_MIN = 3
SEARCH_MAX = 10


def search(link: ScanLink, term: str) -> list[dict]:
    """Angemeldete zum Namen (ohne Karte, nur bei ``allow_search``): höchstens zehn Treffer,
    erst ab drei Zeichen, damit niemand die ganze Liste abrufen kann. Namen sind
    verschlüsselt, daher wird in Python verglichen."""
    term = term.strip().casefold()
    if not link.allow_search or len(term) < SEARCH_MIN:
        return []
    rows = Participant.objects.filter(
        registration__setup_id=link.setup_id,
        registration__status=Registration.Status.REGISTERED,
        status=Participant.Status.ACTIVE,
    ).select_related("registration")
    hits = sorted(
        (p for p in rows if term in p.name.casefold()), key=lambda p: (p.name.casefold(), p.pk)
    )
    return [
        {
            "id": ref(link, p.pk),
            "name": p.name,
            "birth_date": p.birth_date,
            "price_name": p.price_name,
            "number": p.registration.display_number,
            "checked_in_at": p.checked_in_at,
        }
        for p in hits[:SEARCH_MAX]
    ]


def _bookings(p: Participant) -> list[Booking]:
    reg = p.registration
    return [
        b
        for b in Booking.objects.filter(registration=reg)
        .select_related("choice__addon", "redemption")
        .order_by("pk")
        if b.participant_id in (None, p.pk)
    ]


def _redeemed_at(b: Booking):
    try:
        return b.redemption.at
    except Redemption.DoesNotExist:
        return None


def _card(p: Participant, now: datetime.datetime, link: ScanLink | None = None) -> dict:
    """Wer die Karte besitzt und wofür sie gilt."""
    reg = p.registration
    start = services.first_day(reg.setup)
    birth = p.birth_date
    inv = reg.invoice if reg.invoice_id else None
    return {
        # Verweis für die Kasse (nur an Links; die Verwaltung arbeitet mit der Nummer)
        "id": ref(link, p.pk) if link is not None else p.pk,
        "name": p.name,
        # Kassen-Link: offener Betrag der Rechnung, bar anzunehmen
        "open_amount": str(inv.outstanding)
        if link is not None and link.cash_account_id and inv and cashable(inv, link)
        else None,
        "birth_date": birth,
        "minor": bool(birth) and services.age_on(birth, start) < 18,
        "price_name": p.price_name,
        "number": reg.display_number,
        "paid_state": services.paid_state(reg),
        "checked_in_at": p.checked_in_at,
        "bookings": [
            {
                "id": b.pk,
                "addon_id": b.choice.addon_id,
                "name": b.name,
                "per_registration": b.participant_id is None,
                "redeemed_at": _redeemed_at(b),
            }
            for b in _bookings(p)
        ],
        "materials": materials.card_items(p),
    }


def message(result: str, link: ScanLink) -> str:
    k = kind(link)
    if result == "ok":
        return {
            "entry": _("Eingelassen."),
            "addon": _("Gültig, eingelöst."),
            "material_out": _("Ausgegeben."),
            "material_return": _("Zurückgenommen."),
        }[k]
    if result == "already":
        return {
            "entry": _("Schon eingelassen."),
            "addon": _("Schon eingelöst."),
            "material_out": _("Schon ausgegeben."),
            "material_return": _("Schon zurückgegeben."),
        }[k]
    return {
        "not_out": _("Dieses Material wurde nicht ausgegeben."),
        "unknown": _("Ungültige Karte."),
        "other": _("Diese Karte gilt für einen anderen Termin."),
        "cancelled": _("Diese Person ist abgemeldet."),
        "waiting": _("Diese Person steht auf der Warteliste."),
        "not_booked": _("Diese Leistung ist auf der Karte nicht gebucht."),
    }[result]


def scan(link: ScanLink, scanned: str = "", participant: str | None = None) -> dict:
    """Karte an der Station des Links prüfen und abhaken bzw. einlösen. Läuft im Bereich
    der Einheit (``tenant_context``) und in einer Transaktion. ``participant``: Verweis aus
    der Namenssuche (``ref``), keine Nummer."""
    now = timezone.now()
    ScanLink.objects.filter(pk=link.pk).update(scans=F("scans") + 1, last_used_at=now)
    # Ohne Karte nur mit Namenssuche (Ausweisabgleich durch das Personal)
    pk = participant_of_ref(link, participant) if participant and link.allow_search else None
    if pk is None:
        pk = tickets.participant_of(scanned)
    p = None
    if pk is not None:
        p = (
            Participant.objects.select_for_update(of=("self",))
            .select_related("registration__invoice", "registration__setup__event")
            .filter(pk=pk)
            .first()
        )
    if p is None:
        result, card, when = "unknown", None, None
    elif p.registration.setup_id != link.setup_id:
        result, card, when = "other", None, None
    else:
        reg = p.registration
        when = None
        if p.status != Participant.Status.ACTIVE or reg.status == Registration.Status.CANCELLED:
            result = "cancelled"
        elif reg.status == Registration.Status.WAITING:
            result = "waiting"
        elif link.material_id:
            action = "return" if link.material_return else "out"
            result, h = materials.apply(link.material, p, action, via=link.label)
            if h is not None:
                when = h.returned_at if link.material_return else h.handed_out_at
        elif not link.addon_id:
            if p.checked_in_at is not None:
                result, when = "already", p.checked_in_at
            else:
                p.checked_in_at = now
                p.checked_in_by = None
                p.checked_in_via = link.label
                p.save(update_fields=["checked_in_at", "checked_in_by", "checked_in_via"])
                result, when = "ok", now
        else:
            # Zusatzleistungen der ganzen Anmeldung lösen mehrere Teilnehmer ein: Anmeldung
            # sperren, sonst scheitert ein gleichzeitiger zweiter Scan mit Fehler 500
            # (Sicherheitsprüfung 29.11.2026, M-15)
            Registration.objects.select_for_update().filter(pk=reg.pk).first()
            mine = [b for b in _bookings(p) if b.choice.addon_id == link.addon_id]
            if not mine:
                result = "not_booked"
            else:
                open_ = [b for b in mine if _redeemed_at(b) is None]
                if not open_:
                    result, when = "already", max(_redeemed_at(b) for b in mine)
                else:
                    Redemption.objects.create(booking=open_[0], participant=p, at=now, link=link)
                    result, when = "ok", now
        card = _card(p, now, link)
    return {
        "result": result,
        "valid": result == "ok",
        "message": message(result, link),
        "at": when,
        "card": card,
    }


# --- Kasse (Barzahlung über den Link) ---


def cashable(invoice, link: ScanLink) -> bool:
    return (
        invoice.organization_id == link.organization_id
        and invoice.status == invoice.Status.OPEN
        and invoice.outstanding > 0
    )


def take_cash(link: ScanLink, participant: str, request_key, amount: Decimal | None = None):
    """Barzahlung zur Rechnung der Anmeldung buchen (in die Barkasse des Links). Liefert die
    Antwort für die Scan-Seite; ``ValidationError`` bei Problemen. ``participant``: Verweis
    aus dem Scan oder der Suche (``ref``). Läuft in einer Transaktion."""
    from django.core.exceptions import ValidationError

    from billing import services as billing_services

    if not link.cash_account_id:
        raise ValidationError(_("Dieser Link nimmt kein Bargeld an."))
    pk = participant_of_ref(link, participant)
    p = (
        Participant.objects.select_related("registration__invoice", "registration__setup")
        .filter(pk=pk, registration__setup_id=link.setup_id)
        .first()
        if pk is not None
        else None
    )
    if p is None:
        raise ValidationError(_("Ungültige Karte."))
    # Die Rechnung sperren: Zwei Geräte (oder ein doppelter Tipp) buchen nacheinander, der
    # zweite Aufruf sieht dann den ersten.
    if p.registration.invoice_id:
        type(p.registration.invoice).objects.select_for_update().filter(
            pk=p.registration.invoice_id
        ).first()
        p.registration.invoice.refresh_from_db()
    done = CashTake.objects.filter(link=link, request_key=request_key).first()
    if done is not None and done.participant_id != p.pk:
        # Derselbe Schlüssel für jemand anderen: nicht als bezahlt melden (M-15)
        raise ValidationError(_("Diese Zahlung gehört zu einer anderen Karte."))
    if done is None:
        inv = p.registration.invoice
        if inv is None or not cashable(inv, link):
            raise ValidationError(_("Hier ist nichts offen."))
        amount = inv.outstanding if amount is None else amount
        payment = billing_services.add_payment(
            inv,
            date=timezone.localdate(),
            amount=amount,
            method="cash",
            account=link.cash_account,
            # Am Link sitzt Personal ohne Konto: Die Zahlung gehört keinem Benutzer; wer
            # kassiert hat, steht im Buchungstext (Bezeichnung des Links und Kassenperson).
            user=None,
        )
        who = f" · {link.cashier}" if link.cashier else ""
        booking = payment.booking
        booking.text = f"{booking.text} · {link.label}{who}"[:200]
        booking.save(update_fields=["text"])
        CashTake.objects.create(
            link=link,
            payment=payment,
            participant=p,
            invoice_number=inv.display_number,
            amount=payment.amount,
            at=timezone.now(),
            request_key=request_key,
        )
        p.registration.refresh_from_db()
        p.registration.invoice.refresh_from_db()
    return {
        "result": "paid",
        "valid": True,
        "message": _("Barzahlung gebucht."),
        "at": timezone.now(),
        "card": _card(p, timezone.now(), link),
    }
