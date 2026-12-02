"""Spam-Schutz für öffentliche Formulare ohne Drittanbieter.

Zeitprüfung (signierter Zeitstempel: nicht schneller als 3 Sekunden, höchstens 2 Stunden) und
Rechenaufgabe im Browser (Proof of Work, jede Aufgabe nur einmal). Genutzt vom Kontaktformular
der Webseite (``website/contact.py``), vom Online-Mitgliedsantrag und von Anmeldungen.
"""

from __future__ import annotations

import hashlib
import secrets
import time

from django.core import signing
from django.core.cache import cache

SALT = "website.contact"


DIFFICULTY = 17  # führende Null-Bits; etwa 130 000 Versuche, im Browser ein bis zwei Sekunden


MIN_SECONDS = 3


MAX_SECONDS = 2 * 60 * 60


def challenge(website) -> dict:
    salt = secrets.token_hex(12)
    token = signing.dumps(
        {"w": website.public_key, "s": salt, "t": int(time.time())}, salt=SALT, compress=True
    )
    return {"token": token, "salt": salt, "difficulty": DIFFICULTY, "algorithm": "SHA-256"}


def _leading_zero_bits(digest: bytes) -> int:
    bits = 0
    for byte in digest:
        if byte == 0:
            bits += 8
            continue
        return bits + (8 - byte.bit_length())
    return bits


def solve(salt: str, difficulty: int = DIFFICULTY) -> int:
    """Löst die Aufgabe (für Tests und als Vorlage für die Webseite)."""
    nonce = 0
    while _leading_zero_bits(hashlib.sha256(f"{salt}{nonce}".encode()).digest()) < difficulty:
        nonce += 1
    return nonce


class Rejected(Exception):
    """Formular abgelehnt; ``status`` ist der HTTP-Status für die Webseite."""

    def __init__(self, message: str, status: int = 400, code: str = ""):
        super().__init__(message)
        self.message = message
        self.status = status
        # Für die Webseite: „expired“ = neue Aufgabe holen und erneut senden,
        # „used“ = diese Nachricht ist schon angekommen (UX-Audit 31.10. S03)
        self.code = code


EXPIRED = "Das Formular ist abgelaufen. Bitte die Seite neu laden."


USED = "Dieses Formular wurde schon abgeschickt. Bitte die Seite neu laden."


BUSY = "Die Nachricht wird gerade verarbeitet. Bitte in zwei Minuten noch einmal absenden."


# Solange gilt eine Aufgabe als „in Arbeit“; bricht die Verarbeitung ab, ist sie danach
# wieder frei (Audit 31.10. R-CL-02: „used“ erst nach haltbarer Annahme)
PENDING_SECONDS = 120


DONE = "done"


def check_challenge(
    website, token: str, nonce, now: float | None = None, consume: bool = True
) -> str:
    """Prüft die Aufgabe; gibt ihr Salz zurück. consume=False: noch nicht verbrauchen."""
    now = now or time.time()
    try:
        data = signing.loads(token or "", salt=SALT, max_age=MAX_SECONDS)
    except signing.BadSignature as exc:
        raise Rejected(EXPIRED, code="expired") from exc
    if data.get("w") != website.public_key:
        raise Rejected("Das Formular gehört zu einer anderen Webseite.")
    if now - data.get("t", 0) > MAX_SECONDS:
        raise Rejected(EXPIRED, code="expired")
    if now - data.get("t", 0) < MIN_SECONDS:
        raise Rejected("Das ging zu schnell. Bitte noch einmal absenden.", code="too_fast")
    digest = hashlib.sha256(f"{data['s']}{nonce}".encode()).digest()
    if _leading_zero_bits(digest) < DIFFICULTY:
        raise Rejected(
            "Die Sicherheitsprüfung ist fehlgeschlagen. Bitte die Seite neu laden.", code="expired"
        )
    _raise_if_taken(cache.get(f"website:pow:{data['s']}"))
    if consume:
        consume_challenge(data["s"])
    return data["s"]


def _raise_if_taken(state) -> None:
    if state == "pending":
        raise Rejected(BUSY, 409, code="busy")
    if state:
        raise Rejected(USED, code="used")


def consume_challenge(salt: str) -> None:
    """Aufgabe vorläufig belegen; als verbraucht gilt sie erst nach ``finish_challenge``."""
    if not cache.add(f"website:pow:{salt}", "pending", PENDING_SECONDS):
        _raise_if_taken(cache.get(f"website:pow:{salt}") or "pending")


def finish_challenge(salt: str) -> None:
    cache.set(f"website:pow:{salt}", DONE, MAX_SECONDS)


def release_challenge(salt: str) -> None:
    cache.delete(f"website:pow:{salt}")
