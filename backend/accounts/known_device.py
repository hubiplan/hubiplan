"""Bekannte Geräte: Die Kontosperre nach Fehlversuchen trifft nur fremde Geräte.

Fünf falsche Passwörter in fünf Minuten sperren die Passwort-Anmeldung eines Kontos
(allauth, ``login_failed``). Wer die E-Mail-Adresse kennt, konnte den Inhaber so von außen
aussperren (Gesamtaudit 11.11. S-03). Nach einer erfolgreichen Anmeldung bekommt der Browser
deshalb ein signiertes Cookie; Anmeldungen mit diesem Cookie zählen in einem eigenen Zähler
je Gerät (Muster „Device Cookies“ von OWASP). Die Sperre gegen verteiltes Durchprobieren
bleibt für alle anderen bestehen, und auch ein gestohlenes Cookie erlaubt nicht mehr Versuche
als bisher.

Dasselbe Cookie zeigt, ob sich ein Konto auf diesem Gerät zum ersten Mal anmeldet. Dann geht
ein Hinweis an die Anmelde-E-Mail (``notify_new_device``, Härtung 22.11.): Wer ein fremdes
Passwort benutzt, fällt so dem Inhaber auf.
"""

from __future__ import annotations

import logging
import secrets

from django.conf import settings
from django.core import signing
from django.core.cache import cache
from django.utils.crypto import salted_hmac

COOKIE = "hp_geraet"
MAX_AGE = 180 * 24 * 60 * 60
MAX_ACCOUNTS = 8
MAIL_PAUSE = 6 * 60 * 60
NEW_DEVICE_PAUSE = 24 * 60 * 60
# Setzt, wer vor der Anmeldung schon weiß, dass kein Hinweis nötig ist (siehe ``skip_notice``)
_SKIP = "_known_device_skip_notice"
_SALT = "accounts.known-device"
_ATTR = "_known_device_email"

log = logging.getLogger(__name__)


def _account(email: str) -> str:
    return salted_hmac(_SALT, (email or "").strip().lower()).hexdigest()[:32]


def _read(request) -> dict:
    raw = request.COOKIES.get(COOKIE)
    if not raw:
        return {}
    try:
        data = signing.loads(raw, salt=_SALT, max_age=MAX_AGE)
    except signing.BadSignature:
        return {}
    if not isinstance(data, dict) or not isinstance(data.get("a"), list) or not data.get("i"):
        return {}
    return data


def _versioned(user) -> str:
    """Konto samt Fassung der Anmeldedaten: Nach Passwort-Reset oder „Konto absichern“
    (``auth_version``) gilt jedes Gerät wieder als neu (Sicherheitsprüfung 29.11.2026, L-05)."""
    return _account(f"{getattr(user, 'email', '')}\x00{getattr(user, 'auth_version', 0) or 0}")


def known_for_notice(request, user) -> bool:
    """Hat sich dieses Konto mit seinen jetzigen Anmeldedaten hier schon angemeldet?"""
    data = _read(request)
    if not data:
        return False
    if "v" in data:
        return _versioned(user) in (data.get("v") or [])
    # Cookie von vor L-05: gilt nur, solange das Konto nie abgesichert oder zurückgesetzt wurde
    return not getattr(user, "auth_version", 0) and device_for(request, user.email) is not None


def device_for(request, email: str) -> str | None:
    """Kennung des Geräts, wenn sich dieses Konto hier schon erfolgreich angemeldet hat."""
    data = _read(request)
    if email and _account(email) in data.get("a", []):
        return str(data["i"])
    return None


def skip_notice(request) -> None:
    """Für diese Anmeldung keinen Hinweis „neues Gerät“ senden.

    Gedacht für die allererste Anmeldung eines Kontos (nach der Einladung) und für die
    Anmeldung über einen Link aus einer Mail an dieselbe Adresse: Beides kennt der Inhaber."""
    setattr(request, _SKIP, True)


def remember(sender=None, request=None, user=None, **kwargs) -> None:
    """Nach erfolgreicher Anmeldung (auch mit zweitem Faktor): Gerät für das Konto merken."""
    email = getattr(user, "email", "")
    if request is not None and email:
        if not getattr(request, _SKIP, False) and not known_for_notice(request, user):
            notify_new_device(request, user)
        setattr(request, _ATTR, (email, _versioned(user)))


def describe_client(user_agent: str) -> str:
    """Programm und System aus der Kennung des Aufrufers, grob und ohne Fassungen.

    Nur zur Orientierung für den Inhaber („Firefox unter Windows“). Die Kennung kommt vom
    Aufrufer und ist frei wählbar; in die Mail gehen deshalb nur feste Wörter, nie ihr Text."""
    from django.utils.translation import gettext as _

    ua = user_agent or ""
    if "HUBIplan" in ua:
        program = _("HUBIplan-App")
    else:
        program = next(
            (
                name
                for mark, name in (
                    ("Edg", "Edge"),
                    ("OPR", "Opera"),
                    ("Firefox", "Firefox"),
                    ("FxiOS", "Firefox"),
                    ("CriOS", "Chrome"),
                    ("Chrome", "Chrome"),
                    ("Safari", "Safari"),
                )
                if mark in ua
            ),
            "",
        )
    system = next(
        (
            name
            for mark, name in (
                ("Android", "Android"),
                ("iPhone", "iPhone"),
                ("iPad", "iPad"),
                ("Windows", "Windows"),
                ("Mac OS X", "macOS"),
                ("Macintosh", "macOS"),
                ("CrOS", "ChromeOS"),
                ("Linux", "Linux"),
            )
            if mark in ua
        ),
        "",
    )
    if program and system:
        return _("{program} unter {system}").format(program=program, system=system)
    return program or system or _("unbekanntes Programm")


def notify_new_device(request, user) -> None:
    """Hinweis an den Inhaber: Anmeldung auf einem Gerät, das das Konto noch nicht kennt.

    Höchstens einmal am Tag je Konto und Programm: Wer Cookies beim Schließen löschen lässt,
    bekommt so nicht bei jeder Anmeldung Post, ein anderes Programm fällt trotzdem auf."""
    if not getattr(settings, "LOGIN_NOTICE", True):
        return
    try:
        user_agent = str(request.META.get("HTTP_USER_AGENT", ""))[:400]
        mark = salted_hmac(_SALT, user_agent).hexdigest()[:16]
        if not cache.add(f"login-neu-mail:{_account(user.email)}:{mark}", 1, NEW_DEVICE_PAUSE):
            return
        from core.i18n import language_of

        from .hinweismail import NEW_DEVICE, notify

        with language_of(user):
            client = describe_client(user_agent)
        notify(user, NEW_DEVICE, client=client)
    except Exception:  # noqa: BLE001 – ein Hinweis darf die Anmeldung nie verhindern
        log.exception("Hinweis auf Anmeldung mit neuem Gerät nicht gesendet")


class KnownDeviceMiddleware:
    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        response = self.get_response(request)
        remembered = getattr(request, _ATTR, None)
        if remembered:
            email, versioned = remembered
            data = _read(request) or {"i": secrets.token_urlsafe(16), "a": []}
            account = _account(email)
            accounts = [a for a in data["a"] if a != account] + [account]
            data["a"] = accounts[-MAX_ACCOUNTS:]
            marks = data.get("v") if isinstance(data.get("v"), list) else []
            data["v"] = ([m for m in marks if m != versioned] + [versioned])[-MAX_ACCOUNTS:]
            response.set_cookie(
                COOKIE,
                signing.dumps(data, salt=_SALT, compress=True),
                max_age=MAX_AGE,
                httponly=True,
                secure=settings.SESSION_COOKIE_SECURE,
                samesite="Lax",
            )
        return response


def notify_locked(email: str) -> None:
    """Dem Inhaber sagen, dass sein Konto für fremde Geräte gesperrt wurde (selten)."""
    from django.utils.translation import gettext as _

    from core.i18n import language_of, user_language
    from core.tenancy import rls_bypass

    from .models import User

    if not email or not cache.add(f"login-locked-mail:{_account(email)}", 1, MAIL_PAUSE):
        return
    with rls_bypass():
        user = User.objects.filter(email__iexact=email.strip(), is_active=True).first()
    if user is None:
        return
    try:
        from outbox.mail import send

        with language_of(user):
            subject = _("Zu viele Fehlversuche bei der Anmeldung")
            body = _(
                "Hallo {name},\n\nfür dein Konto wurde mehrmals hintereinander ein falsches "
                "Passwort eingegeben. Die Anmeldung mit Passwort ist deshalb für einige "
                "Minuten gesperrt, allerdings nur auf fremden Geräten.\n\n"
                "Auf Geräten, mit denen du dich schon einmal angemeldet hast, und mit einem "
                "Passkey kannst du dich weiter anmelden. Dein Passwort wurde nicht erraten; "
                "du musst nichts tun.\n\n"
                "Warst du das selbst und hast das Passwort vergessen, kannst du auf der "
                "Anmeldeseite ein neues anfordern: {link}\n"
            ).format(
                name=user.get_full_name() or user.email,
                link=f"{settings.FRONTEND_URL}/anmelden",
            )
        send(
            [user.email],
            subject,
            body,
            kind="sicherheit",
            fail_silently=True,
            language=user_language(user),
        )
    except Exception:  # noqa: BLE001 – eine Mail darf die Antwort nie verhindern
        log.exception("Hinweis auf gesperrte Anmeldung nicht gesendet")


def connect() -> None:
    from django.contrib.auth.signals import user_logged_in

    user_logged_in.connect(remember, dispatch_uid="known-device-remember")
