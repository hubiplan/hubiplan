"""Antworten, die die Apps lesen (``/api/app/v1/…`` und ``/api/portal/<Zugang>/…``).

Die Apps für Android und iOS (eigene Repositories) schreiben die Typen dieser Antworten von
Hand. Damit sie zum Server passen, hält der Server zwei Dateien fest:

- ``config/app_schnittstelle.json``: die „Form“ jeder Antwort (Feldnamen und Arten der Werte,
  keine Inhalte).
- ``config/app_antworten.json``: die echten Antworten für die Demovereine. Die Apps lesen
  daraus in ihren Tests jede Antwort mit ihren Typen.

Beispiele sind die beiden Zugänge des Demovereins (``seed_demoverein``): ein Funktionsträger
einer Untereinheit und ein einfaches Mitglied. ``app_pruefmitglied`` füllt den Verein vorher.
Dazu kommt die Verwaltung in der App (``/api/app/v1/admin/…``) für den Vorstand des Demovereins
und für den Major des Jägerkorps, der nur in seiner Untereinheit eine Rolle hat
(``/api/app/v1/admin/d/<Untereinheit>/…``).
"""

from __future__ import annotations

import datetime
import io
import re
from pathlib import Path

from django.core.management import call_command
from django.test import Client
from django.utils import timezone

from .webseite_form import form, text, vereinen

CONFIG = Path(__file__).resolve().parent.parent / "config"
DATEI = CONFIG / "app_schnittstelle.json"
ANTWORTEN = CONFIG / "app_antworten.json"

__all__ = ["ANTWORTEN", "DATEI", "alle_abrufe", "aufzeichnung", "formen", "text"]

# Adressen ohne Zugang im Pfad
ALLGEMEIN = (
    "/api/app/v1/instance/",
    "/api/app/v1/me/",
    "/api/app/v1/me/language/",
    "/api/app/v1/send/",
)

# Listen des Mitgliederbereichs: Adresse hinter ``/api/portal/<Zugang>/``
LISTEN = (
    "",
    "start/",
    "home-tiles/",
    "todos/",
    "card/",
    "photo/",
    "invoices/",
    "mandate/",
    "meetings/",
    "documents/",
    "company/",
    "entries/",
    "results/",
    "rankings/",
    "expenses/",
    "fee-proofs/",
    "training/",
    "training/manage/",
    "pinboard/",
    "orders/",
    "tabs/",
    "teams/",
    "surveys/",
    "helpers/",
    "circulars/",
    "music/absences/",
    "music/folders/",
)
# Listen, die die Apps lesen, für die der Demoverein aber noch keinen passenden Zugang hat
# (Firmenmitglied mit Ansprechpartner). Bis dahin ohne aufgezeichnete Antwort.
OHNE_ZUGANG = ("company/",)
# Einzelansichten: Liste, Schlüssel der Einträge in der Antwort (leer: die Antwort ist die
# Liste), Adresse der Einzelansicht
EINZELN = (
    ("todos/", "", "todos/<id>/"),
    ("events/", "items", "events/<id>/"),
    ("events/", "items", "events/<id>/registration/"),
    ("meetings/", "", "meetings/<id>/live/"),
    ("rankings/", "", "rankings/<id>/"),
    ("expenses/", "", "expenses/<id>/"),
    ("training/manage/", "", "training/manage/<id>/"),
    ("orders/", "", "orders/<id>/"),
    ("circulars/", "", "circulars/<id>/"),
)


def zugaenge() -> list[tuple[str, object, Client]]:
    """(Beispiel, Zugang, Client der App) für die Zugänge des Demovereins. Vorher füllt
    ``app_pruefmitglied`` den Verein, damit die Antworten möglichst jedes Feld zeigen."""
    from accounts.models import User
    from demodaten import korps
    from memberaccess.models import PortalAccess
    from tests.vorrat.app_devices import app, pair, pairing_code

    from . import app_pruefmitglied

    call_command("seed_demoverein", password="Test-Passwort-123", stdout=io.StringIO())
    out = []
    for nr, access in enumerate(
        PortalAccess.objects.filter(organization__name=korps.CLUB_NAME)
        .select_related("user", "organization")
        .order_by("user__email"),
        start=1,
    ):
        browser = Client()
        browser.force_login(access.user)
        gekoppelt = pair(pairing_code(browser))
        assert gekoppelt.status_code == 201, gekoppelt.content
        out.append((f"demoverein-{nr}", access, app(gekoppelt.json()["token"])))
    vorstand = Client()
    vorstand.force_login(User.objects.get(email=korps.USERS[0][0]))
    _name, access, mitglied = out[0]
    app_pruefmitglied.fuelle(access.organization, vorstand, mitglied, access)
    app_pruefmitglied.fuelle_untereinheit(access.organization, vorstand, access)
    return out


def _nummern(antwort, schluessel: str) -> list:
    """Nummern der Einträge einer Liste (Termine nennen sie ``event_id``), ohne Doppelte."""
    if schluessel:
        antwort = antwort.get(schluessel) if isinstance(antwort, dict) else None
    if isinstance(antwort, dict):
        antwort = next((v for v in antwort.values() if isinstance(v, list)), [])
    gefunden = []
    for eintrag in antwort or []:
        nummer = eintrag.get("event_id", eintrag.get("id")) if isinstance(eintrag, dict) else None
        if nummer is not None and nummer not in gefunden:
            gefunden.append(nummer)
    return gefunden


def abrufe(access, client: Client) -> list[tuple[str, str, object]]:
    """(Adresse mit Platzhaltern, echter Pfad, Antwort) für einen Zugang."""
    out: list[tuple[str, str, object]] = []

    def hole(name: str, pfad: str):
        antwort = client.get(pfad, HTTP_ACCEPT="application/json")
        # 403/404: Das Modul oder die Ansicht gibt es für diesen Zugang nicht
        assert antwort.status_code in (200, 403, 404), f"{pfad}: {antwort.status_code}"
        if antwort.status_code != 200:
            return None
        daten = antwort.json()
        out.append((name, pfad, daten))
        return daten

    for pfad in ALLGEMEIN:
        hole(pfad, pfad)
    basis = f"/api/portal/{access.pk}/"
    muster = "/api/portal/<zugang>/"
    heute = timezone.localdate()
    bis = heute + datetime.timedelta(days=365)
    listen = {pfad: hole(muster + pfad, basis + pfad) for pfad in LISTEN}
    listen["events/"] = hole(muster + "events/", f"{basis}events/?from={heute}&to={bis}")
    # Woche mit der Belegung des Prüfmitglieds (heute + 2 Tage, app_pruefmitglied.py): sonst
    # hinge die Form vom Wochentag ab (am Wochenende läge sie in der nächsten Woche)
    belegt = heute + datetime.timedelta(days=2)
    montag = belegt - datetime.timedelta(days=belegt.weekday())
    hole(muster + "bookings/", f"{basis}bookings/?start={montag}")
    for liste, schluessel, einzeln in EINZELN:
        for nummer in _nummern(listen.get(liste), schluessel):
            hole(muster + einzeln, basis + einzeln.replace("<id>", str(nummer)))
    # Fahrgemeinschaften je Termin und Tag (Modul „rides“, sonst 404)
    for termin in (listen.get("events/") or {}).get("items", []):
        tag = str(termin.get("starts_at", ""))[:10]
        hole(
            muster + "events/<id>/rides/",
            f"{basis}events/{termin['event_id']}/rides/?date={tag}",
        )
    # Spiele je Mannschaft und ein Spiel einzeln (Modul „teams“)
    for team in (listen.get("teams/") or {}).get("teams", [])[:JE_LISTE]:
        spiele = hole(muster + "teams/<id>/matches/", f"{basis}teams/{team['id']}/matches/") or {
            "matches": []
        }
        # Auch gespielte Spiele (Ergebnis der Abstimmung „Spieler des Spiels“)
        vorbei = hole(
            muster + "teams/<id>/matches/", f"{basis}teams/{team['id']}/matches/?vergangen=1"
        ) or {"matches": []}
        for spiel in spiele["matches"][:2] + vorbei["matches"][:1]:
            hole(muster + "teams/matches/<id>/", f"{basis}teams/matches/{spiel['id']}/")
        abfragen = hole(muster + "teams/<id>/polls/", f"{basis}teams/{team['id']}/polls/") or {
            "polls": []
        }
        for abfrage in abfragen["polls"][:1]:
            hole(muster + "teams/polls/<id>/", f"{basis}teams/polls/{abfrage['id']}/")
    # Stand des Notenpults je Mappe und Termin (Ziel wie ``folder-3``)
    mappen = listen.get("music/folders/") or {}
    for ziel in [m["key"] for m in mappen.get("folders", [])] + [
        t["live_key"] for t in mappen.get("events", [])
    ]:
        hole(muster + "music/live/<ziel>/", f"{basis}music/live/{ziel}/")
    return out


# Verwaltung in der App (``/api/app/v1/admin/u/<Einheit>/…``): Listen, die die Apps lesen.
# Hinter „?“ steht die Abfrage, wie die Apps sie senden; zur Adresse gehört sie nicht.
VERWALTUNG = "/api/app/v1/admin/"
VERWALTUNG_LISTEN = (
    "tasks/",
    "home-tiles/",
    "todos/",
    "members/?status=aktiv&page=1&page_size=50",
    "member-types/",
    "departments/",
    "change-requests/",
    "birthdays/?von={von}&bis={bis}",
    # Jubiläen über ein Jahr: Die Demodaten haben feste Eintrittstage, in 45 Tagen liegt nicht
    # immer eines (die Form hinge sonst vom Datum ab)
    "jubilees/?von={von}&bis={jahr}",
    "honorary-titles/",
    "qualifications/",
    "obligations/",
    "events/?from={von}&to={jahr}",
    "finance/accounts/",
    "finance/categories/",
    "finance/bookings/?page=1&page_size=30",
    "finance/cash-receipts/?page=1&page_size=30",
    "billing/invoices/?page=1",
    "billing/settings/",
    "billing/partners/",
    "staff/",
    "competitions/",
    "admission/?status=offen",
    "bookings/?start={von}",
    "meetings/",
    "members/duplicates/?name=Muster&vorname=Erika&geburtsdatum=1980-01-01",
)
# Einzelansichten: Liste, Schlüssel der Einträge, Adressen je Eintrag (höchstens zwei Einträge)
VERWALTUNG_EINZELN = (
    ("todos/", "", ("todos/<id>/",)),
    (
        "members/",
        "results",
        (
            "members/<id>/",
            "members/<id>/fields/",
            "members/<id>/honorary-titles/",
            "members/<id>/qualifications/",
            "billing/mandates/?mitglied=<id>",
        ),
    ),
    (
        "events/",
        "items",
        ("events/<id>/", "events/<id>/responses/"),
    ),
    ("finance/bookings/", "results", ("finance/bookings/<id>/",)),
    ("finance/cash-receipts/", "results", ("finance/cash-receipts/<id>/",)),
    ("billing/invoices/", "results", ("billing/invoices/<id>/",)),
    ("competitions/", "", ("competitions/<id>/", "competitions/<id>/stand-access/")),
    ("admission/", "results", ("admission/<id>/",)),
    (
        "meetings/",
        "",
        ("meetings/<id>/", "meetings/<id>/attendance/", "meetings/<id>/live/"),
    ),
)
JE_LISTE = 2


def vorstand_app(email: str) -> tuple[Client, Client]:
    """Clients der App für ein Konto des Demovereins: mit Geräteschlüssel und mit
    freigeschalteter Verwaltung (Vorstandsschlüssel)."""
    from allauth.mfa.totp.internal.auth import TOTP, generate_totp_secret
    from django.core.cache import cache

    from accounts.models import User
    from tests.vorrat.app_devices import APP, app, pair, pairing_code
    from tests.vorrat.app_verwaltung import fresh_code

    cache.clear()
    user = User.objects.get(email=email)
    secret = generate_totp_secret()
    TOTP.activate(user, secret)
    browser = Client()
    browser.force_login(user)
    gekoppelt = pair(pairing_code(browser))
    assert gekoppelt.status_code == 201, gekoppelt.content
    geraet = app(gekoppelt.json()["token"])
    frei = geraet.post(
        f"{APP}admin/unlock/",
        {"password": "Test-Passwort-123", "code": fresh_code(secret)},
        content_type="application/json",
    )
    assert frei.status_code == 201, frei.content
    return geraet, app(frei.json()["token"])


def _holer(out: list, client: Client):
    """Ruft ab und merkt sich (Adresse ohne Abfrage, echter Pfad, Antwort)."""

    def hole(name: str, pfad: str, wer: Client = client):
        antwort = wer.get(pfad, HTTP_ACCEPT="application/json")
        assert antwort.status_code in (200, 403, 404), f"{pfad}: {antwort.status_code}"
        if antwort.status_code != 200:
            return None
        daten = antwort.json()
        out.append((name.split("?")[0], pfad, daten))
        return daten

    return hole


def verwaltung(club, mitglied: int) -> list[tuple[str, str, object]]:
    """(Adresse mit Platzhaltern, echter Pfad, Antwort) für die Verwaltung des Vorstands.
    ``mitglied``: das Prüfmitglied; seine Akte zeigt Mandat und Foto."""
    from demodaten import korps

    geraet, client = vorstand_app(korps.USERS[0][0])
    out: list[tuple[str, str, object]] = []
    hole = _holer(out, client)

    # Der Überblick gehört zum Gerät: Er zeigt, ob die Verwaltung freigeschaltet ist
    hole(VERWALTUNG, VERWALTUNG, geraet)
    hole(VERWALTUNG + "send/", VERWALTUNG + "send/")
    basis = f"{VERWALTUNG}u/{club.pk}/"
    muster = f"{VERWALTUNG}u/<einheit>/"
    heute = timezone.localdate()
    zeit = {
        "von": heute.isoformat(),
        "bis": (heute + datetime.timedelta(days=45)).isoformat(),
        "jahr": (heute + datetime.timedelta(days=365)).isoformat(),
    }
    listen = {}
    for pfad in VERWALTUNG_LISTEN:
        listen[pfad.split("?")[0]] = hole(muster + pfad, basis + pfad.format(**zeit))
    for liste, schluessel, adressen in VERWALTUNG_EINZELN:
        nummern = _nummern(listen.get(liste), schluessel)
        if liste == "members/":
            nummern = [mitglied, *nummern]
        elif liste == "events/":
            # Termine mit Rückmeldung zuerst: Ihre Einzelansicht zeigt die meisten Felder
            mit = _nummern(
                {"items": [t for t in listen[liste]["items"] if t.get("rsvp_enabled")]}, "items"
            )
            nummern = [*mit, *(n for n in nummern if n not in mit)]
        for nummer in nummern[:JE_LISTE]:
            for einzeln in adressen:
                hole(muster + einzeln, basis + einzeln.replace("<id>", str(nummer)))
    return out


# Verwaltung einer Untereinheit (``/api/app/v1/admin/d/<Untereinheit>/…``) für Rollen nur dort
# (Zugführung). Die Apps lesen dort dieselben Listen wie in der Einheit, soweit es sie gibt;
# die Übersicht der Untereinheit (Adresse ohne Pfad) lesen sie nicht.
UNTEREINHEIT_LISTEN = (
    "todos/",
    "members/?suche=&status=aktiv&page=1&page_size=50",
    "events/?from={von}&to={jahr}",
    "bookings/?start={von}",
    "meetings/",
)
UNTEREINHEIT_EINZELN = (
    ("todos/", "", ("todos/<id>/",)),
    ("members/", "results", ("members/<id>/",)),
    ("events/", "items", ("events/<id>/", "events/<id>/responses/")),
    (
        "meetings/",
        "",
        ("meetings/<id>/", "meetings/<id>/attendance/", "meetings/<id>/live/"),
    ),
)


def untereinheit() -> list[tuple[str, str, object]]:
    """(Adresse mit Platzhaltern, echter Pfad, Antwort) für die Verwaltung einer Untereinheit:
    der Major des Jägerkorps im Demoverein, der nur dort eine Rolle hat."""
    from demodaten import korps

    geraet, client = vorstand_app(korps.MAJOR_EMAIL)
    out: list[tuple[str, str, object]] = []
    hole = _holer(out, client)
    ueberblick = hole(VERWALTUNG, VERWALTUNG, geraet)
    assert ueberblick["departments"], "Der Major verwaltet keine Untereinheit"
    nummer = ueberblick["departments"][0]["id"]
    basis = f"{VERWALTUNG}d/{nummer}/"
    muster = f"{VERWALTUNG}d/<untereinheit>/"
    heute = timezone.localdate()
    zeit = {
        "von": heute.isoformat(),
        "jahr": (heute + datetime.timedelta(days=365)).isoformat(),
    }
    listen = {}
    for pfad in UNTEREINHEIT_LISTEN:
        listen[pfad.split("?")[0]] = hole(muster + pfad, basis + pfad.format(**zeit))
    for liste, schluessel, adressen in UNTEREINHEIT_EINZELN:
        nummern = _nummern(listen.get(liste), schluessel)
        if liste == "events/" and listen.get(liste):
            # Wie in der Einheit Termine mit Rückmeldung zuerst; sonst hängt die Auswahl vom
            # Datum ab (der monatliche Zugabend am 20. liegt mal vor, mal nach dem Korpsabend)
            mit = _nummern(
                {"items": [t for t in listen[liste]["items"] if t.get("rsvp_enabled")]}, "items"
            )
            nummern = [*mit, *(n for n in nummern if n not in mit)]
        for nummer_ in nummern[:JE_LISTE]:
            for einzeln in adressen:
                hole(muster + einzeln, basis + einzeln.replace("<id>", str(nummer_)))
    return out


def leitung(club) -> list[tuple[str, str, object]]:
    """„Meine Leitung“ einer Honorarkraft ohne Mitgliedschaft (``/api/leading/…``)."""
    from tests.vorrat.app_devices import app, pair, pairing_code

    from . import app_pruefmitglied

    petra = app_pruefmitglied.fuelle_leitung(club)
    browser = Client()
    browser.force_login(petra.user)
    gekoppelt = pair(pairing_code(browser))
    assert gekoppelt.status_code == 201, gekoppelt.content
    out: list[tuple[str, str, object]] = []
    hole = _holer(out, app(gekoppelt.json()["token"]))

    hole("/api/app/v1/me/", "/api/app/v1/me/")
    basis, muster = f"/api/leading/{petra.pk}/", "/api/leading/<beschaeftigung>/"
    trainings = hole(muster + "training/manage/", basis + "training/manage/")
    for t in trainings["sessions"][:JE_LISTE]:
        hole(muster + "training/manage/<id>/", f"{basis}training/manage/{t['id']}/")
    kurse = hole(muster + "courses/", basis + "courses/")
    for k in kurse["courses"][:JE_LISTE]:
        hole(muster + "courses/<id>/", f"{basis}courses/{k['event']}/")
    teams = hole(muster + "teams/", basis + "teams/")
    for team in teams["teams"][:1]:
        spiele = hole(muster + "teams/<id>/matches/", f"{basis}teams/{team['id']}/matches/")
        for spiel in spiele["matches"][:1]:
            hole(muster + "teams/matches/<id>/", f"{basis}teams/matches/{spiel['id']}/")
        hole(muster + "teams/<id>/polls/", f"{basis}teams/{team['id']}/polls/")
    hole(muster + "helpers/", basis + "helpers/")
    return out


def alle_abrufe() -> list[tuple[str, str, str, object]]:
    beispiele = zugaenge()
    out = [
        (beispiel, name, re.sub(r"/portal/\d+/", "/portal/<zugang>/", pfad), antwort)
        for beispiel, access, client in beispiele
        for name, pfad, antwort in abrufe(access, client)
    ]
    club = beispiele[0][1].organization
    # Vor der Verwaltung: legt die Honorarkraft an, die der Vorstand unter „Mitarbeitende“ sieht
    geleitet = leitung(club)
    out += [
        (
            "demoverein-vorstand",
            name,
            re.sub(r"/admin/u/\d+/", "/admin/u/<einheit>/", pfad),
            antwort,
        )
        for name, pfad, antwort in verwaltung(club, beispiele[0][1].membership_id)
    ]
    out += [
        (
            "demoverein-untereinheit",
            name,
            re.sub(r"/admin/d/\d+/", "/admin/d/<untereinheit>/", pfad),
            antwort,
        )
        for name, pfad, antwort in untereinheit()
    ]
    out += [
        (
            "demoverein-leitung",
            name,
            re.sub(r"/leading/\d+/", "/leading/<beschaeftigung>/", pfad),
            antwort,
        )
        for name, pfad, antwort in geleitet
    ]
    return out


def _ohne_nummern(f):
    """Karten, deren Schlüssel Nummern sind (Antwort je Auswahl): Die Nummern wechseln von
    Lauf zu Lauf und gehören nicht zur Form. Sie stehen gemeinsam unter ``<id>``."""
    if isinstance(f, list):
        return [_ohne_nummern(v) for v in f]
    if not isinstance(f, dict):
        return f
    out: dict[str, object] = {}
    for k, v in f.items():
        v = _ohne_nummern(v)
        k = "<id>" if k.isdigit() else k
        out[k] = vereinen(out[k], v) if k in out else v
    return out


def formen(abrufe_: list[tuple[str, str, str, object]]) -> dict[str, object]:
    out: dict[str, object] = {}
    for _beispiel, name, _pfad, antwort in abrufe_:
        neu = _ohne_nummern(form(antwort))
        out[name] = vereinen(out[name], neu) if name in out else neu
    return dict(sorted(out.items()))


def aufzeichnung(abrufe_: list[tuple[str, str, str, object]]) -> dict:
    return {
        "stand": timezone.now().isoformat(timespec="seconds"),
        "antworten": [
            {"beispiel": beispiel, "adresse": name, "pfad": pfad, "antwort": antwort}
            for beispiel, name, pfad, antwort in abrufe_
        ],
    }


def unbelegt(daten: dict[str, object]) -> list[str]:
    """Felder, die kein Beispiel belegt: leere Listen und Werte, die immer ``null`` sind.
    Die Apps können ihre Typen dafür nicht an einer echten Antwort prüfen."""
    out: list[str] = []

    def lauf(f, weg: str):
        if isinstance(f, dict):
            for k, v in f.items():
                # „?“: Das Objekt darf auch ``null`` sein; belegt ist es trotzdem
                if k == "?liste":
                    lauf(v, weg)
                elif k != "?":
                    lauf(v, f"{weg}.{k}")
        elif isinstance(f, list):
            if f:
                lauf(f[0], f"{weg}[]")
            else:
                out.append(f"{weg}[]")
        elif f == "null":
            out.append(weg)

    for name, f in daten.items():
        lauf(f, name)
    return sorted(out)
