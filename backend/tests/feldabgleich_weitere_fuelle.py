"""Füllt den Demoverein für die weiteren Bereiche des Feldabgleichs
(tests/feldabgleich_weitere.py).

Je Bereich kommt dazu, was der Demoverein und ``app_pruefmitglied`` nicht zeigen. Alles geht
über die Schnittstelle, wie es der Vorstand täte.
"""

from __future__ import annotations

import datetime
import uuid

from django.test import Client
from django.utils import timezone

from .feldabgleich_mitglieder import _foto

JSON = "application/json"


class Sender:
    """Schickt Anfragen des Vorstands und sammelt, was nicht wie erwartet antwortet."""

    def __init__(self, vorstand: Client, club):
        self.vorstand = vorstand
        self.b = f"/api/orgs/{club.pk}/"
        self.fehler: list[str] = []

    def __call__(self, methode, pfad, daten=None, erwartet=(200, 201, 204), multipart=False):
        art = {} if multipart or methode == "get" else {"content_type": JSON}
        kopf = {"HTTP_IDEMPOTENCY_KEY": str(uuid.uuid4())} if methode == "post" else {}
        ziel = pfad if pfad.startswith("/") else self.b + pfad
        antwort = getattr(self.vorstand, methode)(ziel, daten, **art, **kopf)
        if antwort.status_code not in erwartet:
            self.fehler.append(f"{methode} {ziel}: {antwort.status_code} {antwort.content[:300]!r}")
            return None
        return antwort.json() if antwort.content else None

    def fertig(self) -> None:
        assert not self.fehler, "\n".join(self.fehler)


def aufgaben(vorstand: Client, club) -> None:
    """Aufgabe mit Freigaben an eine Person und an ein Amt einer Untereinheit, Serien mit Anzahl
    und mit Enddatum und eine Serie im Papierkorb."""
    sende = Sender(vorstand, club)
    heute = timezone.localdate()
    auswahl = sende("get", "todos/choices/") or {"units": [], "users": []}
    einheiten = [e for e in auswahl["units"] if e["department"]]
    person = auswahl["users"][0]["id"] if auswahl["users"] else None
    freigaben = [{"user": person, "level": "edit"}] if person else []
    mit_rolle = next((e for e in einheiten if e["roles"]), None)
    if mit_rolle:
        freigaben.append(
            {"target_department": mit_rolle["department"], "role": mit_rolle["roles"][0]["id"]}
        )
    geteilt = sende(
        "post",
        "todos/",
        {
            "title": "Kranz für das Ehrenmal bestellen",
            "due_date": (heute + datetime.timedelta(days=20)).isoformat(),
            "shares": freigaben,
        },
    )
    if geteilt:
        sende(
            "patch",
            f"todos/{geteilt['id']}/series/",
            {"version": geteilt["version"], "repeat": "yearly", "interval": 1, "count": 5},
        )
    # Serie mit Enddatum, danach beendet
    monatlich = sende("post", "todos/", {"title": "Kasse zählen", "due_date": heute.isoformat()})
    if monatlich:
        sende(
            "patch",
            f"todos/{monatlich['id']}/series/",
            {
                "version": monatlich["version"],
                "repeat": "monthly",
                "interval": 1,
                "ends_on": (heute + datetime.timedelta(days=200)).isoformat(),
            },
        )
    # Serie im Papierkorb: Ihre offene Aufgabe liegt mit darin
    weg = sende("post", "todos/", {"title": "Alte Aufgabe", "due_date": heute.isoformat()})
    alt = weg and sende(
        "patch",
        f"todos/{weg['id']}/series/",
        {"version": weg["version"], "repeat": "weekly", "interval": 2},
    )
    if alt:
        sende(
            "patch",
            f"todos/{weg['id']}/series/",
            {"version": alt["series"]["version"], "deleted": True},
        )
    sende.fertig()


def _in_tagen(tage: int, stunde: int) -> str:
    tag = timezone.localdate() + datetime.timedelta(days=tage)
    return timezone.make_aware(datetime.datetime.combine(tag, datetime.time(stunde))).isoformat()


def _frei(sende, item: int, ab_tag: int, von: int, bis: int, wochen: int = 0) -> int:
    """Erster Tag ab heute + ``ab_tag``, an dem der Gegenstand von ``von`` bis ``bis`` Uhr frei
    ist, bei ``wochen`` > 0 auch in so vielen Folgewochen. Die Termine und Belegungen des
    Demovereins liegen an festen Tagen im Jahr; so stößt keine Buchung des Abgleichs je nach
    Tag des Laufs mit ihnen zusammen."""
    heute = timezone.localdate()
    von_tag = heute + datetime.timedelta(days=ab_tag)
    bis_tag = von_tag + datetime.timedelta(days=60 + 7 * wochen)
    kalender = sende("get", f"bookings/?start={von_tag.isoformat()}&end={bis_tag.isoformat()}")
    zeit = datetime.datetime.fromisoformat
    belegt = [
        (zeit(o["starts_at"]), zeit(o["ends_at"]))
        for o in (kalender or {"occurrences": []})["occurrences"]
        if o.get("item") == item
    ]
    for tag in range(ab_tag, ab_tag + 60):
        zeiten = [
            (zeit(_in_tagen(tag + 7 * w, von)), zeit(_in_tagen(tag + 7 * w, bis)))
            for w in range(wochen + 1)
        ]
        if not any(a < e and s < b for a, b in zeiten for s, e in belegt):
            return tag
    return ab_tag


def belegung(vorstand: Client, mitglied: Client, club, access) -> None:
    """Gegenstand, der in einem Raum liegt; Serie für einen Termin mit abgesagtem Vorkommen;
    einmalige Buchung für ein Mitglied, ausgegeben, zurückgenommen und abgerechnet; offene
    Anfrage des Mitglieds."""
    sende = Sender(vorstand, club)
    raeume = (sende("get", "bookings/items/") or {"items": []})["items"]
    raum = next((r for r in raeume if r.get("kind") == "facility"), raeume[0] if raeume else None)
    if not raum:
        sende.fehler.append("Belegung: kein Raum")
        return sende.fertig()
    zelt = sende(
        "post",
        "materials/",
        {
            "title": "Bierzeltgarnitur",
            "description": "Zehn Tische und zwanzig Bänke",
            "purpose": "Feste im Vereinsheim",
            "location_kind": "facility",
            "facility": raum["id"],
            "booking_rules": {"enabled": True, "portal": True, "horizon_days": 90},
        },
    )
    heute = timezone.localdate()
    termine = sende(
        "get",
        f"events/?from={heute.isoformat()}&to={(heute + datetime.timedelta(days=300)).isoformat()}",
    ) or {"items": []}
    termin = termine["items"][0]["event_id"] if termine["items"] else None
    # Zuerst die Belegung zum Termin: Ihre Zeit gibt der Termin vor, die übrigen weichen aus
    if termin:
        sende("post", "bookings/", {"item": raum["id"], "event": termin})
    probe = _frei(sende, raum["id"], 5, 6, 8, wochen=5)
    serie = sende(
        "post",
        "bookings/",
        {
            "item": raum["id"],
            "title": "Probe",
            "starts_at": _in_tagen(probe, 6),
            "ends_at": _in_tagen(probe, 8),
            "repeat": "weekly",
            "repeat_until": (heute + datetime.timedelta(days=probe + 35)).isoformat(),
        },
    )
    if serie:
        von, bis = heute.isoformat(), (heute + datetime.timedelta(days=probe + 60)).isoformat()
        kalender = sende("get", f"bookings/?start={von}&end={bis}") or {"occurrences": []}
        vorkommen = [o for o in kalender["occurrences"] if o.get("booking") == serie["id"]]
        if len(vorkommen) > 1:
            sende(
                "post",
                f"bookings/{serie['id']}/skip/",
                {"version": serie["version"], "original_start": vorkommen[1]["original_start"]},
            )
        else:
            sende.fehler.append("Belegung: Serie ohne Vorkommen im Kalender")
    wettbewerbe = sende("get", "competitions/") or []
    if wettbewerbe:
        # der jüngste: Die Belegung übernimmt die Zeit des Wettbewerbs
        letzter = max(wettbewerbe, key=lambda w: w.get("date") or "")
        aufbau = _frei(sende, raum["id"], 50, 8, 12)
        sende(
            "post",
            "bookings/",
            {
                "item": raum["id"],
                "title": "Aufbau",
                "starts_at": _in_tagen(aufbau, 8),
                "ends_at": _in_tagen(aufbau, 12),
                "competition": letzter["id"],
            },
        )
    else:
        sende.fehler.append("Belegung: kein Wettbewerb")
    if zelt:
        miete = sende(
            "post",
            "bookings/",
            {
                "item": zelt["id"],
                "title": "Gartenfest",
                "starts_at": _in_tagen(3, 9),
                "ends_at": _in_tagen(3, 20),
                "member": access.membership_id,
            },
        )
        for schritt in ("out", "return"):
            miete = miete and sende(
                "post",
                f"bookings/{miete['id']}/handover/",
                {"version": miete["version"], "action": schritt},
            )
        if miete:
            sende(
                "post",
                f"bookings/{miete['id']}/invoice/",
                {"version": miete["version"], "amount": "25.00"},
            )
    p = f"/api/portal/{access.pk}/"
    skat = _frei(sende, raum["id"], 30, 18, 22)
    offen = mitglied.post(
        f"{p}bookings/",
        {
            "item": raum["id"],
            "title": "Skatabend",
            "starts_at": _in_tagen(skat, 18),
            "ends_at": _in_tagen(skat, 22),
        },
        content_type=JSON,
        HTTP_IDEMPOTENCY_KEY=str(uuid.uuid4()),
    )
    if offen.status_code not in (200, 201):
        sende.fehler.append(f"Anfrage des Mitglieds: {offen.status_code} {offen.content[:200]!r}")
    sende.fertig()


def bestellungen(vorstand: Client, club) -> None:
    """Sammelbestellung einer Untereinheit mit Höchstmengen und Kategorie; eine Bestellung
    darin ist ausgegeben und abgerechnet."""
    sende = Sender(vorstand, club)
    liste = sende("get", "orders/") or {"departments": [], "categories": []}
    heute = timezone.localdate()
    aktion = sende(
        "post",
        "orders/",
        {
            "title": "Festschrift zum Jubiläum",
            "text": "Die Festschrift erscheint zum Schützenfest.",
            "deadline": (heute + datetime.timedelta(days=14)).isoformat(),
            "department": liste["departments"][0]["id"] if liste["departments"] else None,
            "payment_category": liste["categories"][0]["id"] if liste["categories"] else None,
            "articles": [
                {"name": "Festschrift", "price": "10.00", "max_total": 50, "max_per_member": 3}
            ],
        },
    )
    if aktion:
        nr = aktion["id"]
        sende("post", f"orders/{nr}/publish/", {"action": "publish"})
        wer = (sende("get", f"orders/{nr}/members/?q=er") or {"members": []})["members"]
        mit = wer and sende(
            "put",
            f"orders/{nr}/orders/",
            {
                "membership": wer[0]["id"],
                "lines": [{"article": aktion["articles"][0]["id"], "quantity": 2}],
            },
        )
        bestellung = (mit or {}).get("orders") or []
        if bestellung:
            sende("patch", f"orders/{nr}/orders/{bestellung[0]['id']}/", {"handed_out": True})
        sende("post", f"orders/{nr}/publish/", {"action": "close"})
        sende("post", f"orders/{nr}/invoices/", {})
    sende.fertig()


def orte(vorstand: Client, club) -> None:
    """Ort mit Anfahrt und Lage, ein Raum darin und ein nicht mehr genutzter Ort."""
    sende = Sender(vorstand, club)
    haus = sende(
        "post",
        "places/",
        {
            "name": "Bürgerhaus",
            "address": "Am Markt 3, 12345 Musterstadt",
            "directions": "Parkplätze hinter dem Haus",
            "latitude": "51.20000",
            "longitude": "6.70000",
        },
    )
    if haus:
        sende("post", "places/", {"name": "Schießstand", "parent": haus["id"]})
    alt = sende("post", "places/", {"name": "Alte Turnhalle"})
    if alt:
        sende("patch", f"places/{alt['id']}/", {"version": alt["version"], "is_active": False})
    sende.fertig()


def pflichten(vorstand: Client, club) -> None:
    """Eine Pflicht aus den Vorschlägen, erledigt, und eine eigene für ein Amt."""
    sende = Sender(vorstand, club)
    liste = sende("get", "obligations/") or {"suggestions": [], "roles": []}
    heute = timezone.localdate()
    if liste["suggestions"]:
        pflicht = sende("post", "obligations/", {"key": liste["suggestions"][0]["key"]})
        if pflicht:
            sende(
                "post",
                f"obligations/{pflicht['id']}/done/",
                {"done_on": heute.isoformat(), "note": "Bescheid liegt vor"},
            )
    sende(
        "post",
        "obligations/",
        {
            "title": "Feuerlöscher prüfen lassen",
            "note": "Wartungsfirma beauftragen",
            "trigger": "date",
            "due_date": (heute + datetime.timedelta(days=90)).isoformat(),
            "interval_months": 24,
            "remind_days": 30,
            "role": liste["roles"][0]["id"] if liste["roles"] else None,
        },
    )
    sende.fertig()


def glueckwuensche(vorstand: Client, club) -> None:
    """Glückwünsche eingeschaltet; ein Mitglied hat heute Geburtstag, damit ein Entwurf
    entsteht, ein zweites in den nächsten Tagen."""
    sende = Sender(vorstand, club)
    heute = timezone.localdate()
    seite = sende("get", "members/?page=1") or {"results": []}
    ids = [zeile["id"] for zeile in seite["results"][:2]]
    for nr, tage in zip(ids, (0, 3), strict=False):
        tag = heute + datetime.timedelta(days=tage)
        sende("patch", f"members/{nr}/", {"birth_date": tag.replace(year=1960).isoformat()})
    # Jubiläum in drei Tagen (25 Jahre) und eines heute
    arten = sende("get", "member-types/") or []
    for vorname, tage in (("Jubilar", 3), ("Jubilarin", 0)):
        if arten:
            eintritt = (heute + datetime.timedelta(days=tage)).replace(year=heute.year - 25)
            sende(
                "post",
                "members/admit/",
                {
                    "kind": "person",
                    "last_name": "Musterfrau",
                    "first_name": vorname,
                    "birth_date": "1950-03-04",
                    "entry_date": eintritt.isoformat(),
                    "member_type": arten[0]["id"],
                    "street": "Musterweg 3",
                    "postal_code": "12345",
                    "city": "Musterstadt",
                    "email": f"{vorname.lower()}@muster.example",
                },
            )
    sende(
        "put",
        "greetings/settings/",
        {"birthdays": "all", "jubilees": True, "approval": True, "also_mail": True},
    )
    # Der Abruf legt die Entwürfe für heute an; der zum Geburtstag geht hinaus
    entwuerfe = (sende("get", "greetings/") or {"batches": []})["batches"]
    geburtstag = next((b for b in entwuerfe if b.get("kind") == "birthday"), None)
    if geburtstag:
        sende("post", f"greetings/{geburtstag['id']}/send/", {})
    sende.fertig()


def dokumente(vorstand: Client, club) -> None:
    """Ein Dokument liegt im Papierkorb."""
    sende = Sender(vorstand, club)
    ordner = (sende("get", "documents/") or {"folders": []})["folders"]
    dokumente_ = [d for o in ordner for d in o["documents"]]
    if dokumente_:
        sende("delete", f"documents/{dokumente_[-1]['id']}/")
    else:
        sende.fehler.append("Dokumente: kein Dokument im Demoverein")
    sende.fertig()


def material(vorstand: Client, club) -> None:
    """Gegenstand in einem Raum mit Foto, Dokument, Aufgabe und Terminreihe (mit Zeitraum und
    einem einzelnen Vorkommen); ein Gegenstand liegt im Papierkorb."""
    sende = Sender(vorstand, club)
    heute = timezone.localdate()
    raeume = (sende("get", "facilities/") or {"items": []})["items"]
    anlage = sende(
        "post",
        "materials/",
        {
            "title": "Lautsprecheranlage",
            "description": "Zwei Boxen, Mischpult und Funkmikrofon",
            "purpose": "Ansprachen beim Schützenfest",
            "location_kind": "facility" if raeume else "address",
            "facility": raeume[0]["id"] if raeume else None,
        },
    )
    if not anlage:
        return sende.fertig()
    nr = anlage["id"]

    def verknuepfe(daten: dict):
        nonlocal anlage
        neu = sende("post", f"materials/{nr}/links/", {"version": anlage["version"], **daten})
        anlage = neu or anlage

    sende(
        "post",
        f"materials/{nr}/photo/",
        {"file": _foto(), "version": anlage["version"]},
        multipart=True,
    )
    anlage = sende("get", f"materials/{nr}/") or anlage
    ordner = (sende("get", "documents/") or {"folders": []})["folders"]
    dokumente_ = [d for o in ordner for d in o["documents"]]
    if dokumente_:
        verknuepfe({"type": "document", "id": dokumente_[0]["id"]})
    aufgaben_ = (sende("get", "todos/") or {"items": []})["items"]
    if aufgaben_:
        verknuepfe({"type": "todo", "id": aufgaben_[0]["id"]})
    bis = (heute + datetime.timedelta(days=300)).isoformat()
    termine = (sende("get", f"events/?from={heute.isoformat()}&to={bis}") or {"items": []})["items"]
    reihe = [t for t in termine if t.get("is_series")]
    if reihe:
        erster = reihe[0]
        folgende = [t for t in reihe if t["event_id"] == erster["event_id"]]
        verknuepfe(
            {
                "type": "event",
                "event": erster["event_id"],
                "kind": "series",
                "valid_from": heute.isoformat(),
                "valid_until": bis,
            }
        )
        if len(folgende) > 1:
            verknuepfe(
                {
                    "type": "event",
                    "event": erster["event_id"],
                    "kind": "exclude",
                    "original_start": folgende[1]["original_start"],
                }
            )
    else:
        sende.fehler.append("Material: keine Terminreihe im Demoverein")
    alt = sende(
        "post",
        "materials/",
        {
            "title": "Alte Festzeltplane",
            "description": "Plane mit Rissen",
            "purpose": "Ersatz",
            "location_kind": "address",
            "address": {
                "name": "Schuppen",
                "street": "Musterweg 1",
                "postal_code": "12345",
                "city": "Musterstadt",
                "country": "DE",
            },
        },
    )
    if alt:
        sende("delete", f"materials/{alt['id']}/", {"version": alt["version"]})
    sende.fertig()


def ehrungen(vorstand: Client, club) -> None:
    """Regentschaft über mehrere Jahre mit Zeitraum, Zählung, Herkunft, Begleitung (Mitglied
    und freier Name) und Foto."""
    sende = Sender(vorstand, club)
    wuerden = sende("get", "honors/dignities/") or []
    personen = sende("get", "honors/people/?suche=er") or []
    herkunft = sende("get", "honors/origins/") or []
    if not wuerden or len(personen) < 2:
        sende.fehler.append("Ehrungen: Würden oder Personen fehlen im Demoverein")
        return sende.fertig()
    wuerde = wuerden[0]
    sende(
        "patch",
        f"honors/dignities/{wuerde['id']}/",
        {"version": wuerde["version"], "numbered": True},
    )
    paar = sende(
        "post",
        "honors/reigns/",
        {
            "dignity": wuerde["id"],
            "year": 2019,
            "end_year": 2021,
            "valid_from": "2019-07-14",
            "valid_until": "2021-07-11",
            "person": personen[0]["id"],
            "ordinal": 7,
            "origin": herkunft[0]["id"] if herkunft else None,
            "note": "Regentschaft über zwei Jahre, weil das Fest ausfiel",
            "companions": [
                {"label": "Königin", "person": personen[1]["id"]},
                {"label": "Minister", "name": "Max Mustermann"},
            ],
        },
    )
    if paar:
        sende(
            "post",
            f"honors/reigns/{paar['id']}/photo/",
            {"file": _foto(), "version": paar["version"]},
            multipart=True,
        )
    sende.fertig()


def umfragen(vorstand: Client, club) -> None:
    """Umfrage an ausgewählte Personen mit Erinnerung und offenen Namen: Der Vorstand trägt
    Antworten ein (Nein, Enthaltung, „vielleicht“), macht aus einem Terminvorschlag einen
    Termin und schließt die Umfrage."""
    sende = Sender(vorstand, club)
    wer = sende("get", "surveys/members/?suche=er") or []
    if len(wer) < 3:
        sende.fehler.append("Umfragen: zu wenige Mitglieder gefunden")
        return sende.fertig()
    jetzt = timezone.now()
    umfrage = sende(
        "post",
        "surveys/",
        {
            "title": "Helferessen",
            "closes_at": (jetzt + datetime.timedelta(days=10)).isoformat(),
            "audience": "persons",
            "persons": [m["id"] for m in wer[:3]],
            "remind_days": 2,
            "results": "always",
            "names": "open",
            "questions": [
                {"kind": "yesno", "text": "Kommst du?"},
                {
                    "kind": "dates",
                    "text": "Welcher Abend passt?",
                    "required": False,
                    "options": [
                        {"starts_at": _in_tagen(20, 18), "ends_at": _in_tagen(20, 22)},
                        {"starts_at": _in_tagen(21, 18), "ends_at": _in_tagen(21, 22)},
                    ],
                },
            ],
        },
    )
    if not umfrage:
        return sende.fertig()
    nr = umfrage["id"]
    sende("post", f"surveys/{nr}/start/")
    stand = sende("get", f"surveys/{nr}/") or umfrage
    fragen = stand["questions"]
    abende = [o["id"] for o in fragen[1]["options"]]
    for mitglied, wert, abend in zip(
        wer[:3], ("no", "abstain", "yes"), ("maybe", "no", "yes"), strict=False
    ):
        sende(
            "post",
            f"surveys/{nr}/answers/",
            {
                "membership": mitglied["id"],
                "answers": [
                    {"question": fragen[0]["id"], "value": wert},
                    {"question": fragen[1]["id"], "dates": {str(abende[0]): abend}},
                ],
            },
        )
    sende("post", f"surveys/{nr}/event/", {"option": abende[0]})
    sende("post", f"surveys/{nr}/close/")
    sende.fertig()


def training(vorstand: Client, mitglied: Client, club, access) -> None:
    """Zwei Termine in den nächsten Tagen: aus dem einen wird eine Übungseinheit, der andere
    bleibt Vorschlag. Dazu ein Schießnachweis mit eigener Waffe und einer, den das Mitglied
    selbst meldet."""
    sende = Sender(vorstand, club)
    heute = timezone.localdate()
    termine = []
    for titel, tage in (("Übungsschießen", 3), ("Vergleichsschießen", 5)):
        termine.append(
            sende(
                "post",
                "events/",
                {
                    "title": titel,
                    "starts_at": _in_tagen(tage, 19),
                    "ends_at": _in_tagen(tage, 21),
                    "location": "Schießstand am Schützenhaus",
                },
            )
        )
    if termine[0]:
        sende(
            "post",
            "training/",
            {
                "event": termine[0].get("event_id") or termine[0].get("id"),
                "date": (heute + datetime.timedelta(days=3)).isoformat(),
                "title": "Übungsschießen",
                "kind": "practice",
                "starts_at": "19:00",
                "ends_at": "21:00",
            },
        )
    # Trainingsgruppe über eine Saison mit Übungsleitung; zwei Termine aus der Gruppe
    gruppe = sende(
        "post",
        "training/groups/",
        {
            "name": "Jugendtraining",
            "kind": "training",
            "weekday": heute.weekday(),
            "starts_at": "18:00",
            "ends_at": "19:30",
            "location": "Halle Musterweg",
            "season_start": heute.isoformat(),
            "season_end": (heute + datetime.timedelta(days=90)).isoformat(),
            "hourly_rate": "15,00",
        },
    )
    if gruppe:
        url = f"training/groups/{gruppe['id']}/"
        sende("post", url + "members/", {"membership": access.membership_id, "role": "leader"})
        # dazu eine Mitarbeitende des Vereins als Übungsleitung (docs/mitarbeitende.md)
        mitarbeitende = (sende("get", "training/options/") or {}).get("staff") or []
        for zeile in mitarbeitende[:1]:
            daten = {"employment": zeile["employment"], "role": "leader"}
            sende("post", url + "members/", daten)
        bis = heute + datetime.timedelta(days=13)
        sende("post", url + "sessions/", {"from": heute.isoformat(), "to": bis.isoformat()})
    eintrag = {
        "date": heute.isoformat(),
        "discipline": "KK-Pistole",
        "weapon_class": "short",
        "caliber": ".22 lfB",
        "place": "Schießstand am Schützenhaus",
        "permit_required": True,
        "own_weapon": True,
    }
    sende("post", f"members/{access.membership_id}/shooting-log/", eintrag)
    gemeldet = mitglied.post(
        f"/api/portal/{access.pk}/training/shooting/",
        {**eintrag, "own_weapon": False, "external": True, "place": "Schießanlage Beispielhausen"},
        content_type=JSON,
        HTTP_IDEMPOTENCY_KEY=str(uuid.uuid4()),
    )
    if gemeldet.status_code not in (200, 201):
        sende.fehler.append(
            f"Meldung des Mitglieds: {gemeldet.status_code} {gemeldet.content[:200]!r}"
        )
    sende.fertig()


def meldungen(vorstand: Client, club) -> None:
    """Fremde Ausschreibung mit Startgeld, Angaben zur Person, Stichtag und Wettbewerb, mit
    Termin im Kalender und begonnener Meldung; eine Kopie davon; eine interne Ausschreibung
    an Untereinheiten."""
    sende = Sender(vorstand, club)
    auswahl = sende("get", "entries/options/") or {"units": []}
    fremd = sende(
        "post",
        "entries/calls/",
        {
            "title": "Bezirksvergleichsschießen",
            "organizer": "Bezirksverband Musterland e. V.",
            "organizer_address": "Schützenweg 1\n12345 Musterstadt",
            "organizer_email": "meldung@bezirk-musterland.example",
            "date": (timezone.localdate() + datetime.timedelta(days=120)).isoformat(),
            "deadline": (timezone.localdate() + datetime.timedelta(days=90)).isoformat(),
            "reference_date": (timezone.localdate() + datetime.timedelta(days=120)).isoformat(),
            "location": "Beispielhausen",
            "template": "mannschaften",
            "person_fields": ["birth_year", "member_number"],
            "fee_amount": "15.00",
            "create_competition": True,
        },
    )
    if fremd:
        nr = fremd["id"]
        block = fremd["blocks"][0]["id"]
        sende(
            "patch",
            f"entries/calls/{nr}/blocks/{block}/",
            {
                "settings": {
                    "min_teams": 1,
                    "max_teams": 2,
                    "min_size": 2,
                    "max_size": 5,
                    "substitutes": 1,
                    "positions": ["Mannschaftsführer"],
                }
            },
        )
        # Termin im Kalender mit Rückmeldung; ein Mitglied sagt zu
        mit_termin = sende("post", f"entries/calls/{nr}/event/", {"create": True})
        termin = (mit_termin or {}).get("event_id")
        zusagen = []
        if termin:
            sende(
                "patch",
                f"events/{termin}/",
                {
                    "rsvp_enabled": True,
                    "all_day": False,
                    "starts_at": _in_tagen(120, 9),
                    "ends_at": _in_tagen(120, 17),
                },
            )
            offen = (sende("get", f"events/{termin}/responses/") or {"open": []})["open"]
            for zeile in offen[:2]:
                zusagen.append(zeile["membership_id"])
                sende(
                    "put",
                    f"events/{termin}/responses/",
                    {"membership_id": zeile["membership_id"], "status": "yes"},
                )
        # Meldung mit einer Mannschaft aus den Zusagen, abgegeben: Der Wettbewerb entsteht
        meldung = sende("post", f"entries/calls/{nr}/entry/teams/", {"block": block})
        for mitglied in zusagen:
            meldung = meldung and sende(
                "post",
                f"entries/calls/{nr}/entry/persons/",
                {"block": block, "team": meldung["teams"][0]["id"], "membership": mitglied},
            )
        if meldung and zusagen:
            sende("post", f"entries/calls/{nr}/entry/submit/", {"channel": "brief"})
        sende("post", f"entries/calls/{nr}/copy/", {})
    einheiten = [e["id"] for e in auswahl["units"][:2]]
    eigener = next((w["id"] for w in sende("get", "competitions/") or [] if w.get("own")), None)
    if einheiten:
        sende(
            "post",
            "entries/calls/",
            {
                "title": "Meldung zum Königsschießen",
                "date": (timezone.localdate() + datetime.timedelta(days=200)).isoformat(),
                "deadline": (timezone.localdate() + datetime.timedelta(days=150)).isoformat(),
                "location": "Schützenhaus",
                "template": "mannschaften",
                "internal": True,
                "units": einheiten,
                "competition": eigener,
            },
        )
    else:
        sende.fehler.append("Meldungen: keine Untereinheiten in der Auswahl")
    sende.fertig()


def rundschreiben(vorstand: Client, club) -> None:
    """Ehrung zur Auswahl der Empfänger, ein Verteiler und ein Entwurf, der über den Verteiler
    geht."""
    sende = Sender(vorstand, club)
    ehrung = sende("post", "honorary-titles/", {"name": "Ehrenmitglied"})
    verteiler = sende(
        "post",
        "circulars/lists/",
        {"name": "Festausschuss", "local_part": "festausschuss", "mode": "draft"},
    )
    if verteiler:
        from django.test import override_settings

        nr = verteiler["id"]
        einzeln = sende("get", f"circulars/lists/{nr}/") or {}
        absender = [a["id"] for a in einzeln.get("sender_options", [])[:1]]
        sende(
            "patch",
            f"circulars/lists/{nr}/",
            {
                "version": verteiler["version"],
                "aliases": ["feste"],
                "senders": absender,
                "open_senders": True,
            },
        )
        # Probe-Eingang, wie ihn die Oberfläche zum Ausprobieren anbietet
        with override_settings(INBOUND_SIMULATION=True):
            sende(
                "post",
                f"circulars/lists/{nr}/probe/",
                {"subject": "Zeltaufbau", "body": "Wer hilft am Freitag beim Aufbau?"},
            )
    sende(
        "post",
        "circulars/",
        {
            "subject": "Sitzung des Festausschusses",
            "body": "Hallo {Vorname},\n\nwir treffen uns am Donnerstag.",
            "mailing_list": verteiler["id"] if verteiler else None,
            "honorary_titles": [ehrung["id"]] if ehrung else [],
        },
    )
    sende.fertig()
