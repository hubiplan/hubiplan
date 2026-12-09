"""Weitere Bereiche des Feldabgleichs (tests/feldabgleich.py): Name → (Typ, Antworten).

Alle Bereiche hier lesen den Demoverein, gefüllt wie für die Apps (``_mit_mitglied``).
"""

from __future__ import annotations

import datetime

from django.utils import timezone

from . import feldabgleich as fa
from . import feldabgleich_weitere_fuelle as fuelle


def _lesen(bereich: str = ""):
    club, client, mitglied, access = fa._mit_mitglied()

    def hole(pfad: str = ""):
        return fa._hole(client, club, f"{bereich}{pfad}")

    return club, client, mitglied, access, hole


def ehrungen() -> dict[str, tuple[str, list]]:
    club, client, _mitglied, _access, hole = _lesen("honors/")
    fuelle.ehrungen(client, club)
    return {
        "wuerden": ("Dignity[]", [hole("dignities/")]),
        "regentschaften": ("Reign[]", [hole("reigns/")]),
        "herkunft": ("Origin[]", [hole("origins/")]),
        "geteilt": ("SharedDignity[]", [hole("shared/")]),
        "personen": ("HonorsPerson[]", [hole("people/?suche=er")]),
    }


def umfragen() -> dict[str, tuple[str, list]]:
    club, client, _mitglied, _access, hole = _lesen("surveys/")
    fuelle.umfragen(client, club)
    liste = hole()
    return {
        "liste": ("Survey[]", [liste]),
        "umfrage": ("Survey", fa._auswahl([hole(f"{s['id']}/") for s in liste])),
        "auswahl": ("SurveyChoices", [hole("options/")]),
        "mitglieder": ("SurveyMember[]", [hole("members/?suche=er")]),
    }


def bestellungen() -> dict[str, tuple[str, list]]:
    club, client, _mitglied, _access, hole = _lesen("orders/")
    fuelle.bestellungen(client, club)
    liste = hole()
    return {
        "liste": ("CampaignList", [liste]),
        "aktion": (
            "CampaignDetail",
            fa._auswahl([hole(f"{c['id']}/") for c in liste["campaigns"]]),
        ),
    }


def belegung() -> dict[str, tuple[str, list]]:
    club, client, mitglied, access, hole = _lesen("bookings/")
    fuelle.belegung(client, mitglied, club, access)
    heute = timezone.localdate()
    von = (heute - datetime.timedelta(days=150)).isoformat()
    bis = (heute + datetime.timedelta(days=250)).isoformat()
    kalender = hole(f"?start={von}&end={bis}")
    ids = list(
        dict.fromkeys(
            [o["booking"] for o in kalender["occurrences"] if o.get("booking")]
            + [b["id"] for b in kalender["requests"]]
        )
    )
    return {
        "gegenstaende": ("BookableItems", [hole("items/")]),
        "kalender": (
            "BookingCalendar",
            [{**kalender, "occurrences": fa._auswahl(kalender["occurrences"])}],
        ),
        "belegungen": ("Booking", fa._auswahl([hole(f"{pk}/") for pk in ids])),
    }


def training() -> dict[str, tuple[str, list]]:
    club, client, mitglied, access, hole = _lesen("training/")
    fuelle.training(client, mitglied, club, access)
    heute = timezone.localdate()
    von = (heute - datetime.timedelta(days=200)).isoformat()
    bis = (heute + datetime.timedelta(days=200)).isoformat()
    liste = hole(f"?von={von}&bis={bis}")
    ids = [s["id"] for s in liste["sessions"]]
    schiessen = fa._hole(client, club, "shooting-log/")
    return {
        "liste": ("SessionList", [{**liste, "sessions": fa._auswahl(liste["sessions"])}]),
        "auswahl": ("TrainingOptions", [hole("options/")]),
        "einheit": ("SessionDetail", fa._auswahl([hole(f"{pk}/") for pk in ids])),
        "bericht": ("TrainingReport", [hole(f"report/?von={von}&bis={bis}")]),
        "schiessnachweise": ("ShootingOverview", [schiessen]),
        "schiessnachweis": (
            "MemberLog",
            fa._auswahl(
                [
                    fa._hole(client, club, f"members/{m['membership']}/shooting-log/")
                    for m in schiessen["members"]
                ]
            ),
        ),
    }


def meldungen() -> dict[str, tuple[str, list]]:
    club, client, _mitglied, _access, hole = _lesen("entries/")
    fuelle.meldungen(client, club)
    liste = hole("calls/")
    ids = [c["id"] for c in liste]
    return {
        "auswahl": ("EntryOptions", [hole("options/")]),
        "liste": ("Call[]", [liste]),
        "ausschreibung": ("CallDetail", fa._auswahl([hole(f"calls/{pk}/") for pk in ids])),
        "interessierte": (
            "CallResponses",
            fa._auswahl([hole(f"calls/{pk}/responses/") for pk in ids]),
        ),
        # die Übersicht je Untereinheit gibt es nur für interne Ausschreibungen
        "einheiten": (
            "UnitRow[]",
            fa._auswahl([hole(f"calls/{c['id']}/units/") for c in liste if c["internal"]]),
        ),
    }


def rundschreiben() -> dict[str, tuple[str, list]]:
    club, client, _mitglied, _access, hole = _lesen("circulars/")
    fuelle.rundschreiben(client, club)
    liste = hole()
    ids = [c["id"] for c in liste]
    listen = hole("lists/")
    return {
        "auswahl": ("CircularOptions", [hole("options/")]),
        "liste": ("CircularSummary[]", [liste]),
        "rundschreiben": ("Circular", fa._auswahl([hole(f"{pk}/") for pk in ids])),
        "empfaenger": ("Recipients", fa._auswahl([hole(f"{pk}/recipients/") for pk in ids])),
        "vorlagen": ("CircularTemplate[]", [hole("templates/")]),
        "verteiler": ("MailingLists", [listen]),
        "verteiler_einzeln": (
            "MailingList",
            fa._auswahl([hole(f"lists/{v['id']}/") for v in listen["items"]]),
        ),
        "eingang": (
            "InboundEntry[]",
            fa._auswahl([hole(f"lists/{v['id']}/inbound/") for v in listen["items"]]),
        ),
    }


def aufgaben() -> dict[str, tuple[str, list]]:
    club, client, _mitglied, _access, hole = _lesen("todos/")
    fuelle.aufgaben(client, club)
    liste, papierkorb = hole(), hole("?trash=1")
    alle = liste["items"] + papierkorb["items"]
    return {
        "liste": (
            "TodoList",
            [{**liste, "items": fa._auswahl(alle)}, {**papierkorb, "items": []}],
        ),
        "aufgabe": (
            "Todo",
            fa._auswahl([hole(f"{t['id']}/") for t in liste["items"]]),
        ),
    }


def dokumente() -> dict[str, tuple[str, list]]:
    club, client, _mitglied, _access, hole = _lesen("documents/")
    fuelle.dokumente(client, club)
    return {
        "ueberblick": ("DocOverview", [hole()]),
        "papierkorb": ("DocItem[]", [hole("trash/")]),
    }


def material() -> dict[str, tuple[str, list]]:
    club, client, _mitglied, _access, hole = _lesen("materials/")
    fuelle.material(client, club)
    liste, papierkorb = hole(), hole("?trash=1")
    return {
        "liste": (
            "MaterialPage",
            [
                {**liste, "items": fa._auswahl(liste["items"] + papierkorb["items"])},
                {**papierkorb, "items": []},
            ],
        ),
        "gegenstand": (
            "Material",
            fa._auswahl(
                [hole(f"{m['id']}/") for m in liste["items"]]
                + [hole(f"{m['id']}/?trash=1") for m in papierkorb["items"]]
            ),
        ),
    }


def orte() -> dict[str, tuple[str, list]]:
    club, client, _mitglied, _access, hole = _lesen("places/")
    fuelle.orte(client, club)
    return {
        "liste": ("PlaceList", [hole("?alle=1")]),
        "vorschlaege": ("PlaceSuggestion[]", [hole("suggestions/")]),
    }


def pflichten() -> dict[str, tuple[str, list]]:
    club, client, _mitglied, _access, hole = _lesen("obligations/")
    fuelle.pflichten(client, club)
    return {"liste": ("ObligationList", [hole()])}


def pinnwand() -> dict[str, tuple[str, list]]:
    _club, _client, _mitglied, _access, hole = _lesen("pinboard/")
    return {"liste": ("NoticeList", [hole()])}


def satzung() -> dict[str, tuple[str, list]]:
    _club, _client, _mitglied, _access, hole = _lesen("statutes/")
    return {"satzung": ("StatuteData", [hole()])}


def glueckwuensche() -> dict[str, tuple[str, list]]:
    club, client, _mitglied, _access, hole = _lesen("greetings/")
    fuelle.glueckwuensche(client, club)
    return {"ueberblick": ("GreetingOverview", [hole()])}


BEREICHE = {
    "ehrungen": ("../../api/honors.ts", ehrungen),
    "umfragen": ("../../api/surveys.ts", umfragen),
    "bestellungen": ("../../api/orders.ts", bestellungen),
    "belegung": ("../../api/bookings.ts", belegung),
    "training": ("../../api/training.ts", training),
    "meldungen": ("../../api/entries.ts", meldungen),
    "rundschreiben": ("../../api/circulars.ts", rundschreiben),
    "aufgaben": ("../../api/todos.ts", aufgaben),
    "dokumente": ("../../api/documents.ts", dokumente),
    "material": ("../../api/materials.ts", material),
    "orte": ("../../api/places.ts", orte),
    "pflichten": ("../../api/obligations.ts", pflichten),
    "pinnwand": ("../../api/pinboard.ts", pinnwand),
    "satzung": ("../../api/statutes.ts", satzung),
    "glueckwuensche": ("../../api/greetings.ts", glueckwuensche),
}


UNTEREINHEIT = "Eintrag einer Untereinheit (Adressen unter /api/depts/)"
ANFRAGE = "an einer offenen Anfrage noch leer; belegt unter belegungen"
EINLADUNG = "Termineinladung aus dem Mailprogramm"

# Felder ohne Beispiel, mit Grund (siehe OHNE_BEISPIEL in tests/feldabgleich.py)
OHNE_BEISPIEL = {
    "ehrungen": {
        # Würden, die ein übergeordneter Verband an seine Vereine weitergibt
        "geteilt[]": "Dachverband",
    },
    "umfragen": {
        # setzt der Aufräumlauf nach der Aufbewahrungsfrist einer geschlossenen Umfrage
        "liste[][].purged_at": "Aufräumlauf",
        "umfrage[].purged_at": "Aufräumlauf",
    },
    "bestellungen": {},
    "belegung": {
        "kalender[].requests[].competition": ANFRAGE,
        "kalender[].requests[].event": ANFRAGE,
        "kalender[].requests[].exceptions": ANFRAGE,
        "kalender[].requests[].handed_out_at": ANFRAGE,
        "kalender[].requests[].invoice": ANFRAGE,
        "kalender[].requests[].member": ANFRAGE,
        "kalender[].requests[].repeat_until": ANFRAGE,
        "kalender[].requests[].returned_at": ANFRAGE,
    },
    "training": {
        "bericht[].sessions[].department": UNTEREINHEIT,
        "einheit[].department": UNTEREINHEIT,
        "liste[].sessions[].department": UNTEREINHEIT,
        # ein gemeldeter Eintrag ist noch nicht bestätigt; belegt unter schiessnachweis
        "schiessnachweise[].reported[].confirmed_at": "gemeldet, noch nicht bestätigt",
    },
    "meldungen": {
        # Termin mit verbindlicher Anmeldung (Bereich Anmeldungen)
        "ausschreibung[].event.registered_count": "Anmeldungen",
    },
    "rundschreiben": {
        "auswahl[].department": UNTEREINHEIT,
        "liste[][].department": UNTEREINHEIT,
        "rundschreiben[].department": UNTEREINHEIT,
        "verteiler[].items[].department": UNTEREINHEIT,
        "verteiler_einzeln[].department": UNTEREINHEIT,
        "eingang[][].event_id": EINLADUNG,
        "verteiler[].items[].last_inbound.event_id": EINLADUNG,
        "verteiler_einzeln[].last_inbound.event_id": EINLADUNG,
        # setzt erst die Zustellung durch den Postausgang, nicht schon das Absenden
        "empfaenger[].items[].sent_at": "erst nach der Zustellung",
    },
    "aufgaben": {
        "aufgabe[].department": UNTEREINHEIT,
        "liste[].items[].department": UNTEREINHEIT,
        # Aufgaben im Papierkorb gibt es nur in der Liste, nicht einzeln
        "aufgabe[].deleted_at": "nur in der Liste des Papierkorbs",
        "aufgabe[].series.deleted_at": "nur in der Liste des Papierkorbs",
    },
    "dokumente": {
        # Freigaben zwischen den Ebenen: nach oben an einen Verband, von unten aus einer
        # Untereinheit
        "ueberblick[].from_below": "Freigabe aus einer Untereinheit",
        "ueberblick[].share_up_label": "Dachverband",
        "ueberblick[].shared": "Dachverband",
    },
    "material": {
        # Instrument, das im Musikbereich gerade verliehen ist
        "gegenstand[].music_equipment.due_date": "Leihe im Musikbereich",
        # Nächste Wartung: im Demoverein ist an keinem Material eine fällig eingetragen
        "gegenstand[].maintenance_due": "keine Wartung eingetragen",
        "liste[].items[].maintenance_due": "keine Wartung eingetragen",
    },
    "orte": {
        # Ort, den ein übergeordneter Verband führt
        "liste[].places[].owner": "Dachverband",
    },
    "pflichten": {},
    "pinnwand": {
        "liste[].notices[].department": UNTEREINHEIT,
    },
    "satzung": {},
    "glueckwuensche": {},
}
