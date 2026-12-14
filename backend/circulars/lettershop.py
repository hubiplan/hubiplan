"""Briefe eines Rundschreibens über einen Dienstleister drucken und verschicken (Lettershop).

Angebunden ist LetterXpress (Schnittstelle v3, https://api.letterxpress.de/v3). Jede Einheit
hinterlegt ihren eigenen Zugang (Benutzername und API-Schlüssel aus dem Kundenbereich) und
zahlt direkt beim Anbieter. Im Testbetrieb landen die Aufträge dort im Warenkorb und werden
nicht gedruckt.

Je Empfänger mit Brief geht ein eigener Auftrag hinaus (ein PDF mit genau diesem Brief); der
Anbieter liest die Anschrift aus dem Fenster. Eingereichte Briefe stehen als ``LetterJob`` am
Empfänger, ein zweites Einreichen schickt nur die fehlenden. Fehlermeldungen enthalten nie
Zugangsdaten.
"""

from __future__ import annotations

import base64
import hashlib
import io
import json
import urllib.error
import urllib.request
from decimal import Decimal

from django.db import transaction
from django.utils.translation import gettext

from members.personsearch import ordered

from .lettershop_models import LetterJob, LetterService
from .models import Circular, CircularRecipient

BASE = "https://api.letterxpress.de/v3"
TIMEOUT = 30
MAX_LETTERS = 500


class LetterError(Exception):
    """Fehler beim Dienstleister; ``message`` ist für die Oberfläche bestimmt."""

    def __init__(self, message: str):
        super().__init__(message)
        self.message = message


def service_of(org) -> LetterService | None:
    service = LetterService.objects.filter(organization=org).first()
    if service is None or not service.username or not service.api_key:
        return None
    return service


def _auth(service: LetterService) -> dict:
    return {
        "username": service.username,
        "apikey": service.api_key,
        "mode": "live" if service.live else "test",
    }


def _call(service: LetterService, method: str, path: str, payload: dict) -> dict:
    body = json.dumps({"auth": _auth(service), **payload}).encode()
    req = urllib.request.Request(  # noqa: S310 - feste Adresse des Anbieters
        BASE + path,
        data=body,
        method=method,
        headers={"Content-Type": "application/json", "Accept": "application/json"},
    )
    try:
        with urllib.request.urlopen(req, timeout=TIMEOUT) as resp:  # noqa: S310
            raw = resp.read()
    except urllib.error.HTTPError as err:
        if err.code in (401, 403):
            raise LetterError(gettext("Der Briefdienst lehnt die Zugangsdaten ab.")) from None
        try:
            detail = str(json.loads(err.read() or b"{}").get("message") or "")[:200]
        except (ValueError, AttributeError):
            detail = ""
        raise LetterError(
            gettext("Der Briefdienst meldet einen Fehler ({status}).").format(status=err.code)
            + (f" {detail}" if detail else "")
        ) from None
    except (urllib.error.URLError, TimeoutError, OSError):
        raise LetterError(gettext("Der Briefdienst ist gerade nicht erreichbar.")) from None
    try:
        data = json.loads(raw or b"{}")
    except ValueError:
        raise LetterError(gettext("Unerwartete Antwort des Briefdienstes.")) from None
    return data if isinstance(data, dict) else {}


def _specification(service: LetterService, international: bool) -> dict:
    return {
        "color": "4" if service.color else "1",
        "mode": "duplex" if service.duplex else "simplex",
        "shipping": "international" if international else "national",
    }


def _international(address: str) -> bool:
    """Letzte Zeile der Anschrift ist ein Land außer Deutschland."""
    lines = [line.strip() for line in address.splitlines() if line.strip()]
    last = lines[-1].casefold() if lines else ""
    return bool(last) and not last[:1].isdigit() and last not in ("deutschland", "germany")


def pages_of(pdf: bytes) -> int:
    from pypdf import PdfReader

    return len(PdfReader(io.BytesIO(pdf)).pages)


def open_letters(circular: Circular) -> list[CircularRecipient]:
    """Briefempfänger ohne eingereichten Auftrag."""
    rows = circular.recipients.filter(
        channel=CircularRecipient.Channel.LETTER, letter_job__isnull=True
    )
    return list(ordered(rows, "last_name", "first_name", "pk"))


def _letter_pdf(circular: Circular, row: CircularRecipient) -> bytes:
    from .services import render_letters

    return render_letters(circular, [(row.address, row.values)])


def quote(circular: Circular) -> dict:
    """Was ein Einreichen kosten würde: Briefe, Seiten des ersten Briefs, Preis je Brief."""
    service = service_of(circular.organization)
    rows = open_letters(circular)
    out = {
        "configured": service is not None,
        "live": bool(service and service.live),
        "open": len(rows),
        "sent": circular.letter_jobs.count(),
        "price_each": None,
    }
    if service is None or not rows:
        return out
    pages = pages_of(_letter_pdf(circular, rows[0]))
    data = _call(
        service,
        "GET",
        "/price",
        {"letter": {"specification": {**_specification(service, False), "pages": pages}}},
    )
    price = (data.get("data") or {}).get("price")
    out["price_each"] = str(Decimal(str(price))) if price is not None else None
    out["pages"] = pages
    return out


def submit(circular: Circular, user) -> dict:
    """Alle noch offenen Briefe einreichen; liefert eingereichte und fehlgeschlagene."""
    service = service_of(circular.organization)
    if service is None:
        raise LetterError(gettext("Für den Briefversand ist kein Zugang hinterlegt."))
    if circular.is_draft:
        raise LetterError(gettext("Erst versenden, dann die Briefe einreichen."))
    rows = open_letters(circular)
    if len(rows) > MAX_LETTERS:
        raise LetterError(gettext("Höchstens {n} Briefe auf einmal.").format(n=MAX_LETTERS))
    done, failed = 0, []
    for row in rows:
        pdf = _letter_pdf(circular, row)
        encoded = base64.b64encode(pdf).decode()
        letter = {
            "base64_file": encoded,
            "base64_file_checksum": hashlib.md5(encoded.encode()).hexdigest(),  # noqa: S324
            "specification": _specification(service, _international(row.address)),
            "filename_original": f"rundschreiben-{circular.pk}-{row.pk}.pdf",
            "notice": f"HUBIplan Rundschreiben {circular.pk}"[:255],
        }
        try:
            data = _call(service, "POST", "/printjobs", {"letter": letter}).get("data") or {}
        except LetterError as exc:
            failed.append({"recipient": row.pk, "error": exc.message})
            if not done and not failed[:-1]:
                # Gleich der erste scheitert (Zugang, Guthaben): nicht weiter versuchen
                raise
            continue
        items = data.get("items") or []
        amount = items[0].get("amount") if items and isinstance(items[0], dict) else None
        with transaction.atomic():
            LetterJob.objects.create(
                organization=circular.organization,
                circular=circular,
                recipient=row,
                job_id=str(data.get("id") or "")[:50],
                price=Decimal(str(amount)) if amount is not None else None,
                live=service.live,
                created_by=user,
            )
        done += 1
    return {"submitted": done, "failed": failed, "live": service.live}
