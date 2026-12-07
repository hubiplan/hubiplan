"""Spenden über die Webseite: öffentliche Spendenseite des Vereins mit Online-Bezahlung.

Die Webseite nimmt selbst keine Angaben an; ihr Spendenaufruf verlinkt auf die Spendenseite in
HUBIplan (``/spenden/<Kennung>``). Dort gibt die Spenderin oder der Spender Betrag, Name und auf
Wunsch die Anschrift für die Zuwendungsbestätigung an und bezahlt beim Anbieter des Vereins.
Ist die Zahlung angekommen, entsteht eine Einnahme in der Spenden-Kategorie auf dem Konto des
Anbieters und, mit dem Modul „Zuwendungsbestätigungen“, eine Zuwendung zum Bestätigen.
"""

from __future__ import annotations

import datetime
import json
import secrets
from decimal import Decimal, InvalidOperation

from django.conf import settings
from django.core.exceptions import ValidationError
from django.db import transaction
from django.utils.translation import gettext

from finance import donations as finance_donations
from finance import services as finance_services
from finance.models import Booking, Donation
from organizations.imprint import ensure as ensure_imprint

from . import providers
from .common import credentials, hook_url
from .models import OnlinePayment, ProviderConfig
from .providers import ProviderError

MIN_AMOUNT = Decimal("1.00")
MAX_AMOUNT = Decimal("10000.00")
PRESETS = ("10", "25", "50", "100")
MAX_NAME = 200
MAX_ADDRESS = 500
MAX_NOTE = 200


def ready(cfg: ProviderConfig | None) -> bool:
    return bool(
        cfg
        and cfg.active
        and cfg.check_ok
        and cfg.account_id
        and cfg.donations
        and cfg.donation_category_id
    )


def page_url(cfg: ProviderConfig) -> str:
    return f"{settings.FRONTEND_URL.rstrip('/')}/spenden/{cfg.donation_key}"


def public_info(cfg: ProviderConfig) -> dict:
    org = cfg.organization
    return {
        "club": org.display_name,
        "imprint_key": ensure_imprint(org).public_key,
        "provider_label": providers.PROVIDERS[cfg.provider].label,
        "test_mode": not cfg.live,
        "min": f"{MIN_AMOUNT:.2f}",
        "max": f"{MAX_AMOUNT:.2f}",
        "presets": list(PRESETS),
        # Zuwendungsbestätigung nur, wenn der Verein sie ausstellen kann
        "receipt": finance_donations.is_enabled(org),
    }


def _amount(raw) -> Decimal:
    try:
        value = Decimal(str(raw).replace(",", ".").strip()).quantize(Decimal("0.01"))
    except (InvalidOperation, ValueError):
        raise ValidationError({"amount": gettext("Bitte einen Betrag angeben.")}) from None
    if value < MIN_AMOUNT or value > MAX_AMOUNT:
        raise ValidationError(
            {
                "amount": gettext("Bitte einen Betrag zwischen {min} und {max} angeben.").format(
                    min="1 €", max="10.000 €"
                )
            }
        )
    return value


def clean(cfg: ProviderConfig, data: dict) -> dict:
    """Angaben der Spendenseite prüfen."""
    amount = _amount(data.get("amount"))
    name = " ".join(str(data.get("name") or "").split())[:MAX_NAME]
    if not name:
        raise ValidationError({"name": gettext("Bitte den Namen angeben.")})
    address = str(data.get("address") or "").strip()[:MAX_ADDRESS]
    receipt = bool(data.get("receipt")) and finance_donations.is_enabled(cfg.organization)
    if receipt and not address:
        raise ValidationError(
            {"address": gettext("Für die Zuwendungsbestätigung bitte die Anschrift angeben.")}
        )
    note = " ".join(str(data.get("note") or "").split())[:MAX_NOTE]
    return {
        "amount": amount,
        "donor": {"name": name, "address": address, "receipt": receipt, "note": note},
    }


def start(cfg: ProviderConfig, data: dict) -> OnlinePayment:
    """Spendenvorgang beim Anbieter anlegen; Antwort mit der Bezahlseite."""
    if not ready(cfg):
        raise ValidationError(gettext("Spenden sind hier gerade nicht möglich."))
    cleaned = clean(cfg, data)
    token = secrets.token_urlsafe(16)
    org = cfg.organization
    provider = providers.get(cfg.provider, credentials(cfg))
    try:
        checkout = provider.create(
            amount=cleaned["amount"],
            description=gettext("Spende an {org}").format(org=org.display_name)[:120],
            reference=gettext("Spende"),
            return_url=f"{page_url(cfg)}?vorgang={token}",
            hook_url=hook_url(cfg),
        )
    except ProviderError as err:
        raise ValidationError(err.message) from None
    return OnlinePayment.objects.create(
        organization=org,
        kind=OnlinePayment.Kind.DONATION,
        provider=cfg.provider,
        external_id=checkout.external_id,
        checkout_url=checkout.url,
        amount=cleaned["amount"],
        live=checkout.live,
        donor=json.dumps(cleaned["donor"]),
        public_token=token,
    )


def donor(op: OnlinePayment) -> dict:
    try:
        data = json.loads(op.donor or "{}")
    except ValueError:
        return {}
    return data if isinstance(data, dict) else {}


def record_paid(op: OnlinePayment, cfg: ProviderConfig, received: Decimal, today) -> list[str]:
    """Bezahlte Spende buchen und als Zuwendung erfassen; Rückgabe: Hinweise."""
    notes = []
    data = donor(op)
    try:
        with transaction.atomic():
            op.booking = _book(op, cfg, received, today, data)
    except ValidationError as err:
        notes.append(
            gettext("Spende nicht gebucht: {reason}").format(reason=" ".join(err.messages))
        )
        return notes
    if finance_donations.available(op.organization):
        op.donation = Donation.objects.create(
            organization=op.organization,
            date=today,
            kind=Donation.Kind.MONEY,
            amount=received,
            donor_name=(data.get("name") or gettext("Unbekannt"))[:200],
            donor_address=(data.get("address") or "")[:500],
            booking=op.booking,
            note=_note(op, data)[:300],
        )
    return notes


def _note(op: OnlinePayment, data: dict) -> str:
    label = providers.PROVIDERS[op.provider].label
    parts = [gettext("Online-Spende über {provider}").format(provider=label)]
    if data.get("receipt"):
        parts.append(gettext("Zuwendungsbestätigung gewünscht"))
    if data.get("note"):
        parts.append(data["note"])
    return " · ".join(parts)


def _book(op, cfg, amount: Decimal, date: datetime.date, data: dict) -> Booking:
    org = op.organization
    finance_services.ensure_bookable(org, date)
    year = org.fiscal_year_of(date)
    booking = Booking(
        organization=org,
        year=year,
        number=finance_services.next_number(org.pk, year),
        date=date,
        kind=Booking.Kind.INCOME,
        amount=amount,
        account=cfg.account,
        category=cfg.donation_category,
        text=_note(op, data)[:200],
        reference=op.external_id[:100],
        counterparty=(data.get("name") or "")[:200],
    )
    booking.full_clean(exclude=["organization", "created_by"])
    booking.save()
    finance_services.ensure_cash_ok([cfg.account], date)
    return booking
