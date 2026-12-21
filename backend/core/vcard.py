"""Visitenkarten im vCard-Format 3.0 (RFC 2426) zum Speichern im Adressbuch.

Fassung 3.0, weil sie iPhone, Android, Outlook und Thunderbird gleich gut lesen; 4.0 kennt
Outlook bis heute nur teilweise. HUBIplan liefert nur einzelne Karten auf Wunsch der Person
(„Kontakt speichern“), nie ein abonnierbares Adressbuch (Konzept CardDAV/CalDAV, 21.12.2026).
"""

from __future__ import annotations

import re
from dataclasses import dataclass, field

from django.http import HttpResponse


def _escape(text: str) -> str:
    """Text eines Werts: Backslash, Komma, Semikolon und Zeilenumbrüche maskieren."""
    return (
        (text or "")
        .strip()
        .replace("\\", "\\\\")
        .replace(",", "\\,")
        .replace(";", "\\;")
        .replace("\r\n", "\\n")
        .replace("\n", "\\n")
        .replace("\r", "\\n")
    )


def fold(line: str) -> list[str]:
    """Zeilen nach höchstens 75 Bytes umbrechen (Folgezeilen beginnen mit Leerzeichen).

    Gleiche Regel für vCard (RFC 2426) und iCalendar (RFC 5545).
    """
    out, current = [], ""
    for char in line:
        limit = 75 if not out else 74
        if len((current + char).encode()) > limit:
            out.append(current)
            current = char
        else:
            current += char
    out.append(current)
    return [out[0], *(" " + part for part in out[1:])]


@dataclass
class Address:
    street: str = ""
    postal_code: str = ""
    city: str = ""
    country: str = ""
    extra: str = ""

    def __bool__(self) -> bool:
        return any((self.street, self.postal_code, self.city, self.country, self.extra))


@dataclass
class Card:
    """Eine Visitenkarte. ``company``: Karte einer Firma oder eines Vereins statt einer Person."""

    name: str
    first_name: str = ""
    last_name: str = ""
    organization: str = ""
    title: str = ""
    emails: list[str] = field(default_factory=list)
    phones: list[str] = field(default_factory=list)
    address: Address | None = None
    url: str = ""
    note: str = ""
    company: bool = False

    def lines(self) -> list[str]:
        lines = ["BEGIN:VCARD", "VERSION:3.0", f"FN:{_escape(self.name)}"]
        if self.company:
            # N ist in 3.0 Pflicht; leer lassen, damit das Telefonbuch die Firma zeigt
            lines.append("N:;;;;")
            lines.append(f"ORG:{_escape(self.organization or self.name)}")
            lines.append("X-ABShowAs:COMPANY")
        else:
            last, first = self.last_name, self.first_name
            if not (last or first):
                last = self.name
            lines.append(f"N:{_escape(last)};{_escape(first)};;;")
            if self.organization:
                lines.append(f"ORG:{_escape(self.organization)}")
        if self.title:
            lines.append(f"TITLE:{_escape(self.title)}")
        for email in dict.fromkeys(e.strip() for e in self.emails if e and e.strip()):
            lines.append(f"EMAIL;TYPE=INTERNET:{_escape(email)}")
        for phone in dict.fromkeys(p.strip() for p in self.phones if p and p.strip()):
            lines.append(f"TEL;TYPE=VOICE:{_escape(phone)}")
        if self.address:
            a = self.address
            parts = ["", a.extra, a.street, a.city, "", a.postal_code, a.country]
            lines.append("ADR;TYPE=WORK:" + ";".join(_escape(p) for p in parts))
        if self.url:
            lines.append(f"URL:{_escape(self.url)}")
        if self.note:
            lines.append(f"NOTE:{_escape(self.note)}")
        lines.append("END:VCARD")
        return lines


def render(cards: list[Card]) -> bytes:
    """Eine oder mehrere Karten in einer Datei, Zeilen nach 75 Bytes gefaltet, CRLF."""
    folded: list[str] = []
    for card in cards:
        for line in card.lines():
            folded.extend(fold(line))
    return ("\r\n".join(folded) + "\r\n").encode()


def filename(name: str) -> str:
    """Dateiname aus dem Namen: nur Buchstaben, Ziffern und Bindestriche."""
    base = re.sub(r"[^\w-]+", "-", name or "", flags=re.ASCII).strip("-").lower()
    return f"{base or 'kontakt'}.vcf"


def response(cards: list[Card], name: str) -> HttpResponse:
    response = HttpResponse(render(cards), content_type="text/vcard; charset=utf-8")
    response["Content-Disposition"] = f'attachment; filename="{filename(name)}"'
    response["Cache-Control"] = "private, no-store"
    return response
