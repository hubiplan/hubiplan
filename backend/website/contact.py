"""Kontaktformular der Webseite mit Spam-Schutz in Schichten, ohne Drittanbieter.

1. Honigtopf-Feld (für Menschen unsichtbar)
2. Zeitprüfung (signierter Zeitstempel: nicht schneller als 3 Sekunden, höchstens 2 Stunden)
3. Rechenaufgabe im Browser (Proof of Work, jede Aufgabe nur einmal)
4. Drosselung je IP und je Webseite (harte Obergrenze je Stunde)
5. Inhaltsprüfung (Links, Spamwörter deutsch und englisch, fremde Schrift, Doppelte):
   Auffälliges wird zurückgehalten statt verschickt
"""

from __future__ import annotations

import datetime
import hashlib
import re

from django.core.cache import cache
from django.db import transaction
from django.utils import timezone

from core.formschutz import (
    Rejected,
    check_challenge,
    consume_challenge,
    finish_challenge,
    release_challenge,
)
from core.ratelimit import too_many
from outbox.mail import send

from .contact_models import HELD_DAYS, HeldMessage

IP_LIMIT = 5  # Nachrichten je Stunde und IP
MAX_LINKS = 3
# Wörter und Wendungen, die in Vereinspost praktisch nie vorkommen. Verglichen wird ab
# Wortanfang („betting“ trifft nicht „abetting“, „kryptowährung“ trifft „Kryptowährungen“).
SPAM_WORDS = (
    # englisch
    "viagra",
    "cialis",
    "casino",
    "crypto",
    "bitcoin",
    "forex",
    "seo service",
    "seo agency",
    "backlink",
    "guest post",
    "loan offer",
    "porn",
    "betting",
    "investment opportunity",
    # deutsch
    "potenzmittel",
    "online-casino",
    "online casino",
    "sportwetten",
    "kryptowährung",
    "kredit ohne schufa",
    "sofortkredit",
    "schnell geld",
    "geld verdienen von zu hause",
    "passives einkommen",
    "nebenverdienst",
    "suchmaschinenoptimierung",
    "seo-agentur",
    "seo agentur",
    "erotik",
    "sexkontakt",
    "abnehmen ohne",
)
SPAM_PATTERN = re.compile(r"\b(" + "|".join(re.escape(w) for w in SPAM_WORDS) + ")")
FOREIGN_SHARE = 0.3  # ab diesem Anteil kyrillischer oder ostasiatischer Buchstaben
FOREIGN = re.compile(r"[\u0400-\u04ff\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]")
KIND = "website-contact"


def suspicious(subject: str, body: str, email: str) -> str:
    """Grund, warum eine Nachricht zurückgehalten wird (leer = unauffällig)."""
    text = f"{subject}\n{body}".lower()
    links = len(re.findall(r"https?://|www\.", text))
    if links > MAX_LINKS:
        return f"enthält {links} Links"
    found = SPAM_PATTERN.search(text)
    if found:
        return f"enthält „{found.group(1)}“"
    letters = [c for c in text if c.isalpha()]
    if letters and sum(1 for c in letters if FOREIGN.match(c)) >= FOREIGN_SHARE * len(letters):
        return "überwiegend kyrillische oder ostasiatische Schrift"
    if re.search(r"<a\s|\[url=", text):
        return "enthält HTML- oder Forenlinks"
    fingerprint = hashlib.sha256(re.sub(r"\s+", " ", body.strip().lower()).encode()).hexdigest()
    if not cache.add(f"website:msg:{fingerprint}", 1, 24 * 60 * 60):
        return "gleiche Nachricht wurde schon einmal geschickt"
    return ""


def deliver(website, recipient_name: str, emails: list[str], data: dict) -> bool:
    org = website.organization
    body = (
        f"Nachricht über das Kontaktformular der Webseite von {org.name}\n"
        f"An: {recipient_name}\n"
        f"Von: {data['name']} <{data['email']}>\n\n"
        f"{data['message']}\n\n"
        "Antworten geht direkt an den Absender (Antwort-an)."
    )
    return send(
        emails,
        f"Webseite: {data['subject']}",
        body,
        organization=org,
        kind=KIND,
        reply_to=[data["email"]],
        fail_silently=True,
    )


def copy_to_sender(website, recipient_name: str, data: dict) -> None:
    """Bestätigung an die angegebene Adresse, ohne Namen und ohne den Text der Nachricht.

    Die Adresse ist ungeprüft: Mit dem Text darin ließe sich über das Formular im Namen des
    Vereins beliebiger Inhalt an Fremde schicken (Gesamtaudit 13.11. H-06).
    """
    org = website.organization
    body = (
        f"Guten Tag,\n\nüber das Kontaktformular von {org.name} ist eine Nachricht an "
        f"{recipient_name} mit dieser Adresse als Absender eingegangen. Den Text schicken "
        "wir aus Sicherheitsgründen nicht mit.\n\nWar das nicht von dir, musst du nichts "
        "tun.\n"
    )
    send(
        [data["email"]],
        f"Deine Nachricht an {org.name}",
        body,
        organization=org,
        kind=KIND,
        fail_silently=True,
    )


def submit(view, ip: str, data: dict) -> str:
    """Nimmt eine Formularnachricht an. Gibt „sent“, „held“ oder „dropped“ zurück."""
    website = view.site
    if data.get("homepage"):
        return "dropped"  # Honigtopf: still verwerfen, der Bot erfährt nichts
    # Erst verbrauchen, wenn die Nachricht angenommen wird: Nach einem Fehler davor
    # (z. B. Empfänger fehlt) sendet das Formular mit derselben Aufgabe erneut (W-V01)
    salt = check_challenge(website, data.get("challenge", ""), data.get("nonce"), consume=False)
    if too_many(f"website:contact:ip:{ip}", IP_LIMIT, 60 * 60):
        raise Rejected("Zu viele Nachrichten. Bitte später noch einmal versuchen.", 429)
    target = view.resolve_recipient(data.get("recipient", ""))
    if target is None:
        raise Rejected("Bitte einen Empfänger wählen.")
    consume_challenge(salt)
    try:
        result = _accept(website, target, data)
    except BaseException:
        release_challenge(salt)
        raise
    # „Schon abgeschickt“ erst, wenn die Nachricht gespeichert bzw. übergeben ist
    transaction.on_commit(lambda: finish_challenge(salt))
    return result


def _accept(website, target, data: dict) -> str:
    recipient_name, emails = target
    reason = suspicious(data["subject"], data["message"], data["email"])
    if not reason and too_many(
        f"website:contact:site:{website.pk}", website.contact_limit_per_hour, 60 * 60
    ):
        reason = "Obergrenze an Formularmails je Stunde erreicht"
    if reason:
        hold(website, recipient_name, data, reason)
        return "held"
    if not deliver(website, recipient_name, emails, data):
        # Versand gescheitert: nichts bestätigen, die Nachricht bleibt zur Freigabe liegen
        hold(website, recipient_name, data, HOLD_FAILED)
        return "held"
    if data.get("copy"):
        copy_to_sender(website, recipient_name, data)
    return "sent"


HOLD_FAILED = "Zustellung gescheitert, bitte erneut freigeben"


# So viele angehaltene Nachrichten hebt eine Webseite höchstens auf (Gesamtaudit 13.11. H-05)
HELD_MAX = 500


def hold(website, recipient_name: str, data: dict, reason: str) -> None:
    if HeldMessage.objects.filter(website=website).count() >= HELD_MAX:
        raise Rejected("Zu viele Nachrichten. Bitte später noch einmal versuchen.", 429)
    HeldMessage.objects.create(
        organization=website.organization,
        website=website,
        recipient=data["recipient"],
        recipient_name=recipient_name,
        sender_name=data["name"],
        sender_email=data["email"],
        subject=data["subject"],
        body=data["message"],
        reason=reason,
    )


def purge_held(now: datetime.datetime | None = None) -> int:
    from core.tenancy import rls_bypass

    cutoff = (now or timezone.now()) - datetime.timedelta(days=HELD_DAYS)
    with rls_bypass():
        count, _ = HeldMessage.objects.filter(created_at__lt=cutoff).delete()
    return count
