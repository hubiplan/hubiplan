"""Herkunft einer eingegangenen Mail: DMARC-Ergebnis des eigenen Mailservers und eindeutiger
Absender.

Gemeinsam genutzt vom Verteiler (``circulars``) und vom Rechnungspostfach (``billing``); liegt
deshalb im Kern statt in einem der beiden Fachmodule (Sicherheitsprüfung 04.12.2026, BE-H1).
"""

from __future__ import annotations

import re
from email.message import EmailMessage
from email.utils import getaddresses


def dmarc_failed(msg: EmailMessage) -> bool:
    """Hat der eigene Mailserver die Herkunft geprüft und abgelehnt (DMARC)?"""
    results = " ".join(str(v) for v in msg.get_all("Authentication-Results") or [])
    return bool(re.search(r"\bdmarc=fail\b", results, re.IGNORECASE))


def _without_comments(value: str) -> str:
    """Kommentare in Klammern (RFC 5322, auch verschachtelt) und Zeichen in Anführung
    entfernen, damit Text wie ``(dmarc=pass)`` nicht als Ergebnis zählt."""
    out, depth, quoted, escaped = [], 0, False, False
    for char in value:
        if escaped:
            escaped = False
            continue
        if char == "\\" and (depth or quoted):
            escaped = True
            continue
        if quoted:
            quoted = char != '"'
            continue
        if char == '"' and not depth:
            quoted = True
            out.append(" ")
        elif char == "(":
            depth += 1
        elif char == ")" and depth:
            depth -= 1
            if not depth:
                out.append(" ")
        elif not depth:
            out.append(char)
    return "".join(out)


def _authserv_of(header: str) -> str:
    """Kennung des prüfenden Servers (vor dem ersten ``;``, ohne Versionsnummer)."""
    head = _without_comments(header).split(";", 1)[0].split()
    return head[0].lower() if head else ""


def dmarc_results(header: str) -> list[str]:
    """Die DMARC-Ergebnisse eines ``Authentication-Results``-Kopfs (RFC 8601), klein.

    Gezählt wird nur ein Methodeneintrag ``dmarc=…`` am Anfang eines mit ``;`` getrennten
    Abschnitts, nicht Text in Kommentaren oder Eigenschaften anderer Methoden
    (Gesamtaudit 10.11. V01)."""
    sections = _without_comments(header).split(";")[1:]
    results = []
    for section in sections:
        found = re.match(r"\s*dmarc\s*=\s*([a-z]+)(?:\s|$)", section, re.IGNORECASE)
        if found:
            results.append(found.group(1).lower())
    return results


def from_address(msg: EmailMessage) -> str:
    """Absender, wenn er eindeutig ist: genau eine „Von“-Zeile mit genau einer Adresse.

    Bei mehreren kann der Mailserver eine andere geprüft haben, als hier gelesen wird; dann
    gilt die Mail als ohne Absender."""
    lines = msg.get_all("From") or []
    if len(lines) != 1:
        return ""
    found = [a.strip().lower() for _, a in getaddresses([str(lines[0])]) if a]
    return found[0] if len(found) == 1 else ""


def dmarc_passed(msg: EmailMessage) -> bool:
    """Hat der eigene Mailserver die Herkunft positiv bestätigt (``dmarc=pass``)?

    Zählt nur das oberste Ergebnis genau des eigenen Servers (``MAIL_AUTHSERV_ID``). Ohne
    diese Einstellung gilt nichts als bestätigt: Den obersten Eintrag kann sonst auch der
    Absender selbst mitschicken (Gesamtaudit 03.11., GA-V05). Fehlt das Ergebnis oder ist
    es none/temperror/permerror, gilt die Herkunft ebenfalls als unbestätigt (Gesamtaudit
    01.11., GA-S03).
    """
    from django.conf import settings

    authserv = (getattr(settings, "MAIL_AUTHSERV_ID", "") or "").strip().lower()
    if not authserv:
        return False
    headers = [str(v) for v in msg.get_all("Authentication-Results") or []]
    headers = [h for h in headers if _authserv_of(h) == authserv]
    if not headers:
        return False
    # Genau ein DMARC-Ergebnis, und das lautet „pass“; mehrere widersprüchliche gelten nicht
    if dmarc_results(headers[0]) != ["pass"]:
        return False
    # Das Ergebnis muss für genau die Domain gelten, die hier als Absender gelesen wird
    named = re.search(
        r"\bheader\.from\s*=\s*([a-z0-9.-]+)", _without_comments(headers[0]), re.IGNORECASE
    )
    if not msg.get_all("From"):
        return named is None
    sender = from_address(msg)
    if "@" not in sender:
        return False
    return named is None or named.group(1).lower().rstrip(".") == sender.rsplit("@", 1)[1]
