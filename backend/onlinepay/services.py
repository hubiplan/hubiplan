"""Online-Bezahlung: Einrichtung, Bezahlvorgang anlegen, Stand abgleichen, buchen.

Ablauf: Das Mitglied startet die Zahlung einer offenen Rechnung, HUBIplan legt beim Anbieter
des ausstellenden Vereins einen Bezahlvorgang an und leitet auf dessen Bezahlseite weiter.
Nach der Rückkehr, auf einen Anstoß des Anbieters (Webhook) oder in der regelmäßigen Aufgabe
fragt HUBIplan den Stand beim Anbieter ab (``sync``). Ist der Vorgang bezahlt, entsteht eine
Zahlung zur Rechnung mit Buchung auf dem Konto des Anbieters, die Gebühr als eigene Ausgabe,
wenn der Anbieter sie nennt.
"""

from __future__ import annotations

import datetime
import json
from decimal import Decimal

from django.core.exceptions import ValidationError
from django.db import transaction
from django.utils import timezone
from django.utils.translation import gettext
from rest_framework import serializers

from billing import services as billing_services
from billing.models import Invoice, Payment
from finance import services as finance_services
from finance.models import Account, Booking, Category

from . import donations, providers
from .common import credentials, hook_url
from .models import OnlinePayment, ProviderConfig
from .providers import ProviderError

ZERO = Decimal("0")
# Offene Vorgänge so lange abgleichen, danach als abgelaufen führen
OPEN_DAYS = 7
# Anstöße des Anbieters gleichen höchstens so viele offene Vorgänge ab
HOOK_LIMIT = 20


def as_drf(exc: ValidationError) -> serializers.ValidationError:
    """Fehler der Dienste als Antwort 400."""
    if hasattr(exc, "message_dict"):
        return serializers.ValidationError(exc.message_dict)
    return serializers.ValidationError({"detail": " ".join(exc.messages)})


def config_for(org) -> ProviderConfig | None:
    return ProviderConfig.objects.filter(organization=org).first()


def config_data(org, cfg: ProviderConfig | None) -> dict:
    """Einstellungen für die Oberfläche. Geheime Felder nur als „hinterlegt“."""
    if cfg is None:
        return {
            "provider": "",
            "active": False,
            "account": None,
            "fee_category": None,
            "live": False,
            "checked_at": None,
            "check_ok": False,
            "check_message": "",
            "stored": {},
            "values": {},
            "hook_url": "",
            "donations": False,
            "donation_category": None,
            "donation_url": "",
        }
    creds = credentials(cfg)
    kind = providers.PROVIDERS.get(cfg.provider)
    fields = kind.fields if kind else ()
    return {
        "provider": cfg.provider,
        "active": cfg.active,
        "account": cfg.account_id,
        "fee_category": cfg.fee_category_id,
        "live": cfg.live,
        "checked_at": cfg.checked_at,
        "check_ok": cfg.check_ok,
        "check_message": cfg.check_message,
        "stored": {f.name: bool(creds.get(f.name)) for f in fields},
        "values": {f.name: creds.get(f.name, "") for f in fields if not f.secret},
        "hook_url": hook_url(cfg),
        "donations": cfg.donations,
        "donation_category": cfg.donation_category_id,
        "donation_url": donations.page_url(cfg) if donations.ready(cfg) else "",
    }


def choices(org) -> dict:
    return {
        "providers": providers.catalog(),
        "accounts": [
            {"id": a.pk, "name": a.name}
            for a in Account.objects.filter(organization=org, is_active=True)
        ],
        "fee_categories": [
            {"id": c.pk, "name": c.name}
            for c in Category.objects.filter(organization=org, is_active=True)
            if c.allows("expense")
        ],
        # Spenden: Einnahme-Kategorien, Spenden-Kategorien zuerst
        "donation_categories": [
            {"id": c.pk, "name": c.name, "donations": c.donations}
            for c in sorted(
                (
                    c
                    for c in Category.objects.filter(organization=org, is_active=True)
                    if c.allows("income")
                ),
                key=lambda c: (not c.donations, c.name),
            )
        ],
    }


def _clean_account(org, value):
    if value in (None, ""):
        return None
    account = Account.objects.filter(organization=org, is_active=True, pk=value).first()
    if account is None:
        raise ValidationError({"account": gettext("Bitte ein Konto der Kasse wählen.")})
    return account


def _clean_category(org, value):
    if value in (None, ""):
        return None
    category = Category.objects.filter(organization=org, is_active=True, pk=value).first()
    if category is None or not category.allows("expense"):
        raise ValidationError(
            {"fee_category": gettext("Bitte eine Kategorie für Ausgaben wählen.")}
        )
    return category


def _clean_income_category(org, value):
    if value in (None, ""):
        return None
    category = Category.objects.filter(organization=org, is_active=True, pk=value).first()
    if category is None or not category.allows("income"):
        raise ValidationError(
            {"donation_category": gettext("Bitte eine Kategorie für Einnahmen wählen.")}
        )
    return category


@transaction.atomic
def save_config(org, user, data: dict) -> ProviderConfig:
    """Anbieter, Zugangsdaten, Konto und Schalter speichern. Leere geheime Felder behalten den
    hinterlegten Wert; ein anderer Anbieter verwirft die alten Zugangsdaten. Neue Zugangsdaten
    gelten erst nach erfolgreicher Prüfung."""
    cfg = ProviderConfig.objects.select_for_update().filter(organization=org).first()
    provider = data.get("provider", cfg.provider if cfg else "")
    kind = providers.PROVIDERS.get(provider)
    if kind is None:
        raise ValidationError({"provider": gettext("Bitte einen Anbieter wählen.")})
    if cfg is None:
        cfg = ProviderConfig(organization=org, provider=provider)
    old = credentials(cfg) if cfg.provider == provider else {}
    changed = cfg.provider != provider
    creds = dict(old)
    for f in kind.fields:
        raw = (data.get("credentials") or {}).get(f.name)
        if raw is None:
            continue
        value = str(raw).strip()
        if f.secret and not value:
            continue
        if f.choices and value and value not in {v for v, _ in f.choices}:
            raise ValidationError({f.name: gettext("Bitte einen gültigen Wert wählen.")})
        if len(value) > 500:
            raise ValidationError({f.name: gettext("Der Wert ist zu lang.")})
        if creds.get(f.name, "") != value:
            creds[f.name] = value
            changed = True
    cfg.provider = provider
    cfg.credentials = json.dumps({k: v for k, v in creds.items() if v})
    if "account" in data:
        cfg.account = _clean_account(org, data["account"])
    if "fee_category" in data:
        cfg.fee_category = _clean_category(org, data["fee_category"])
    if changed:
        cfg.check_ok = False
        cfg.check_message = ""
        cfg.checked_at = None
    if "donation_category" in data:
        cfg.donation_category = _clean_income_category(org, data["donation_category"])
    if "donations" in data:
        cfg.donations = bool(data["donations"])
    if cfg.donations and cfg.donation_category_id is None:
        raise ValidationError(
            {"donation_category": gettext("Bitte die Kategorie für Spenden wählen.")}
        )
    if "active" in data:
        cfg.active = bool(data["active"])
    if cfg.active:
        _ensure_ready(cfg, ignore_check=changed)
    cfg.updated_by = user
    cfg.save()
    return cfg


def _ensure_ready(cfg: ProviderConfig, *, ignore_check: bool = False) -> None:
    if cfg.account_id is None:
        raise ValidationError(
            {
                "account": gettext(
                    "Bitte zuerst das Konto in der Kasse wählen, auf dem die Zahlungen eingehen."
                )
            }
        )
    if not ignore_check and not cfg.check_ok:
        raise ValidationError(
            gettext(
                "Bitte zuerst die Verbindung prüfen. Eingeschaltet wird erst, wenn die "
                "Zugangsdaten stimmen."
            )
        )


def run_check(cfg: ProviderConfig) -> ProviderConfig:
    """Zugangsdaten beim Anbieter prüfen; schaltet bei Fehlern aus."""
    provider = providers.get(cfg.provider, credentials(cfg))
    cfg.checked_at = timezone.now()
    if provider.missing():
        cfg.check_ok = False
        cfg.check_message = gettext("Es fehlen noch Zugangsdaten.")
    else:
        try:
            result = provider.check()
        except ProviderError as err:
            cfg.check_ok = False
            cfg.check_message = err.message[:300]
        else:
            cfg.check_ok = True
            cfg.live = result.live
            cfg.check_message = result.message[:300]
    if not cfg.check_ok:
        cfg.active = False
    cfg.save(update_fields=["checked_at", "check_ok", "check_message", "live", "active"])
    return cfg


# --- Bezahlen ---


def ready_config(org) -> ProviderConfig | None:
    cfg = config_for(org)
    if cfg and cfg.active and cfg.check_ok and cfg.account_id:
        return cfg
    return None


def can_pay(invoice: Invoice) -> bool:
    return (
        invoice.status == Invoice.Status.OPEN
        and invoice.outstanding > ZERO
        and not billing_services.in_open_debit_run(invoice)
        and ready_config(invoice.organization) is not None
    )


def pay_info(invoice: Invoice) -> dict:
    cfg = ready_config(invoice.organization)
    available = cfg is not None and can_pay(invoice)
    open_payment = (
        invoice.online_payments.filter(status=OnlinePayment.Status.OPEN).first()
        if available
        else None
    )
    return {
        "available": available,
        "provider": cfg.provider if available else "",
        "provider_label": providers.PROVIDERS[cfg.provider].label if available else "",
        "test_mode": bool(available and not cfg.live),
        "amount": f"{invoice.outstanding:.2f}" if available else "0.00",
        "open": open_payment is not None,
    }


def start(invoice: Invoice, user, return_url: str) -> OnlinePayment:
    """Bezahlvorgang über den offenen Betrag anlegen. Vorher werden offene Vorgänge der
    Rechnung abgeglichen, damit nichts doppelt bezahlt wird. Ein Vorgang, der beim Anbieter
    noch offen ist und über denselben Betrag läuft, wird weiterverwendet.

    Die Rechnung ist dabei gesperrt: Zwei gleichzeitige Aufrufe (zwei Geräte, Doppeltipp)
    legten sonst zwei Bezahlseiten an (Sicherheitsprüfung 15.12.2026, I-3)."""
    with transaction.atomic():
        Invoice.objects.select_for_update().filter(pk=invoice.pk).first()
        return _start(invoice, user, return_url)


def _start(invoice: Invoice, user, return_url: str) -> OnlinePayment:
    for earlier in invoice.online_payments.filter(status=OnlinePayment.Status.OPEN):
        sync(earlier)
    invoice.refresh_from_db()
    if not can_pay(invoice):
        raise ValidationError(gettext("Diese Rechnung lässt sich gerade nicht online bezahlen."))
    still_open = invoice.online_payments.filter(
        status=OnlinePayment.Status.OPEN, amount=invoice.outstanding
    ).first()
    if still_open is not None and still_open.checkout_url:
        return still_open
    cfg = ready_config(invoice.organization)
    provider = providers.get(cfg.provider, credentials(cfg))
    amount = invoice.outstanding
    org_name = invoice.organization.display_name
    description = gettext("Rechnung {number}, {org}").format(
        number=invoice.display_number, org=org_name
    )
    try:
        checkout = provider.create(
            amount=amount,
            description=description,
            reference=invoice.display_number,
            return_url=return_url,
            hook_url=hook_url(cfg),
        )
    except ProviderError as err:
        raise ValidationError(err.message) from None
    return OnlinePayment.objects.create(
        organization=invoice.organization,
        invoice=invoice,
        provider=cfg.provider,
        external_id=checkout.external_id,
        checkout_url=checkout.url,
        amount=amount,
        live=checkout.live,
        created_by=user,
    )


def sync(op: OnlinePayment) -> OnlinePayment:
    """Stand beim Anbieter abfragen und übernehmen. Fehler beim Anbieter lassen den Vorgang
    offen."""
    if op.status != OnlinePayment.Status.OPEN:
        return op
    cfg = config_for(op.organization)
    if cfg is None or cfg.provider != op.provider:
        return op
    try:
        state = providers.get(op.provider, credentials(cfg)).state(op.external_id)
    except ProviderError:
        return op
    if state.status == "open":
        return op
    with transaction.atomic():
        op = OnlinePayment.objects.select_for_update().get(pk=op.pk)
        if op.status != OnlinePayment.Status.OPEN:
            return op
        if state.status == "paid":
            _record_paid(op, cfg, state)
        else:
            op.status = state.status
            op.save(update_fields=["status", "updated_at"])
    return op


def _record_paid(op: OnlinePayment, cfg: ProviderConfig, state: providers.State) -> None:
    received = state.amount if state.amount is not None else op.amount
    op.status = OnlinePayment.Status.PAID
    op.paid_at = timezone.now()
    op.fee = state.fee
    today = timezone.localdate()
    if op.kind == OnlinePayment.Kind.DONATION:
        notes = donations.record_paid(op, cfg, received, today)
    else:
        notes = _record_invoice(op, cfg, received, today)
    booked = op.payment_id or op.booking_id
    if state.fee and booked and cfg.fee_category_id:
        try:
            with transaction.atomic():
                op.fee_booking = _book_fee(op, cfg, today)
        except ValidationError as err:
            notes.append(
                gettext("Gebühr nicht gebucht: {reason}").format(reason=" ".join(err.messages))
            )
    op.note = " ".join(notes)[:300]
    op.save()


def _record_invoice(op, cfg, received: Decimal, today) -> list[str]:
    invoice = op.invoice
    invoice.refresh_from_db()
    pay = min(received, invoice.outstanding)
    notes = []
    if pay > ZERO:
        try:
            with transaction.atomic():
                op.payment = billing_services.add_payment(
                    invoice,
                    date=today,
                    amount=pay,
                    method=Payment.Method.ONLINE,
                    account=cfg.account,
                    user=None,
                )
        except ValidationError as err:
            notes.append(
                gettext("Zahlung nicht gebucht: {reason}").format(reason=" ".join(err.messages))
            )
    if received > pay:
        notes.append(
            gettext(
                "{amount} mehr erhalten als offen war; bitte erstatten oder verrechnen."
            ).format(amount=f"{received - pay:.2f} €".replace(".", ","))
        )
    return notes


def _book_fee(op: OnlinePayment, cfg: ProviderConfig, date: datetime.date) -> Booking:
    org = op.organization
    finance_services.ensure_bookable(org, date)
    year = org.fiscal_year_of(date)
    label = providers.PROVIDERS[op.provider].label
    booking = Booking(
        organization=org,
        year=year,
        number=finance_services.next_number(org.pk, year),
        date=date,
        kind=Booking.Kind.EXPENSE,
        amount=op.fee,
        account=cfg.account,
        category=cfg.fee_category,
        text=gettext("Gebühr {provider} zu {number}").format(provider=label, number=_subject(op))[
            :200
        ],
        reference=op.external_id[:100],
        counterparty=label,
        department=op.invoice.department if op.invoice_id else None,
        project=op.invoice.project if op.invoice_id else None,
    )
    booking.full_clean(exclude=["organization", "created_by"])
    booking.save()
    finance_services.ensure_cash_ok([cfg.account], date)
    return booking


def _subject(op: OnlinePayment) -> str:
    """Rechnungsnummer oder „Spende“ für Texte und Listen."""
    if op.invoice_id:
        return op.invoice.display_number
    return gettext("Spende")


def sync_open(org, *, limit: int = HOOK_LIMIT) -> int:
    """Offene Vorgänge der Einheit abgleichen (Anstoß des Anbieters)."""
    since = timezone.now() - datetime.timedelta(days=OPEN_DAYS)
    rows = list(
        OnlinePayment.objects.filter(
            organization=org, status=OnlinePayment.Status.OPEN, created_at__gte=since
        ).order_by("-created_at")[:limit]
    )
    for op in rows:
        sync(op)
    return len(rows)


def expire_old(org) -> int:
    """Offene Vorgänge älter als ``OPEN_DAYS``: ein letzter Abgleich, dann abgelaufen."""
    before = timezone.now() - datetime.timedelta(days=OPEN_DAYS)
    count = 0
    for op in OnlinePayment.objects.filter(
        organization=org, status=OnlinePayment.Status.OPEN, created_at__lt=before
    ):
        op = sync(op)
        if op.status == OnlinePayment.Status.OPEN:
            op.status = OnlinePayment.Status.EXPIRED
            op.save(update_fields=["status", "updated_at"])
            count += 1
    return count


def payment_rows(org, *, limit: int = 100) -> list[dict]:
    """Letzte Vorgänge für die Verwaltung."""
    rows = OnlinePayment.objects.filter(organization=org).select_related("invoice")[:limit]
    return [
        {
            "id": op.id,
            "kind": op.kind,
            "invoice": op.invoice_id,
            "invoice_number": _subject(op),
            "recipient": _payer(op),
            "provider": op.provider,
            "amount": f"{op.amount:.2f}",
            "fee": f"{op.fee:.2f}" if op.fee is not None else None,
            "status": op.status,
            "status_label": op.get_status_display(),
            "live": op.live,
            "note": op.note,
            "created_at": op.created_at,
            "paid_at": op.paid_at,
        }
        for op in rows
    ]


def _payer(op: OnlinePayment) -> str:
    if op.invoice_id:
        name = op.invoice.recipient_name or ""
        return name.splitlines()[0] if name else ""
    return donations.donor(op).get("name", "")
