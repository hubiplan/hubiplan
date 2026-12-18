"""Messwerte zur Architektur (docs/architektur.md), ohne Django lauffähig.

``rueckwaerts()`` nennt Importe gegen die Schichtrichtung (untere Schicht importiert obere),
``aus_view_dateien()`` Importe eines Fachmoduls aus einer Datei mit Views. Es gibt beides nicht
mehr, und ``test_architektur.py`` hält das fest. ``fachmodul_rueckwaerts()`` nennt Importe
gegen die Reihenfolge der Fachmodule (``FACHMODULE``); auch die gibt es nicht mehr. Die Zahl der
Importe zwischen Bereichen in Funktionen steht in ``tests/data/importe_in_funktionen.txt`` und
darf nur schrumpfen. Zum Nachsehen::

    python tests/architektur.py
"""

from __future__ import annotations

import ast
import json
import re
from pathlib import Path

BACKEND = Path(__file__).resolve().parent.parent

# Schichten von unten nach oben. Eine Schicht darf nur gleiche und tiefere importieren.
# Alles, was hier nicht steht, ist ein Fachmodul (Schicht 2).
KERN = {"core"}
GRUNDLAGEN = {"access", "accounts", "audit", "organizations", "outbox"}
# Führen Fachmodule zusammen (Adressen, Schnittstellen nach außen, Datenübernahme)
ZUSAMMENFUEHRUNG = {"config", "datakeys", "datatransfer", "demodaten", "mcpserver", "partnerapi"}


def bereiche() -> list[str]:
    """Alle Django-Apps im Backend (Ordner mit ``__init__.py``), ohne Tests."""
    return sorted(
        p.name
        for p in BACKEND.iterdir()
        if p.is_dir() and (p / "__init__.py").exists() and p.name != "tests"
    )


def schicht(bereich: str) -> int:
    if bereich in KERN:
        return 0
    if bereich in GRUNDLAGEN:
        return 1
    if bereich in ZUSAMMENFUEHRUNG:
        return 3
    return 2


def _dateien(bereich: str):
    for datei in sorted((BACKEND / bereich).rglob("*.py")):
        if "migrations" not in datei.parts:
            yield datei


def importe(bereich: str, alle: set[str]) -> set[str]:
    """Andere Bereiche, die ``bereich`` importiert (auch innerhalb von Funktionen)."""
    ziele: set[str] = set()
    for datei in _dateien(bereich):
        for knoten in ast.walk(ast.parse(datei.read_text(encoding="utf-8"))):
            if isinstance(knoten, ast.ImportFrom):
                namen = [knoten.module] if knoten.level == 0 and knoten.module else []
            elif isinstance(knoten, ast.Import):
                namen = [n.name for n in knoten.names]
            else:
                continue
            ziele.update(n.split(".")[0] for n in namen)
    return (ziele & alle) - {bereich}


def rueckwaerts() -> list[str]:
    """Importe gegen die Schichtrichtung, als sortierte Liste ``"von -> nach"``."""
    alle = set(bereiche())
    return sorted(
        f"{von} -> {nach}"
        for von in alle
        for nach in importe(von, alle)
        if schicht(von) < schicht(nach)
    )


# Reihenfolge der Fachmodule (Schicht 2), je Stufe von unten nach oben. Ein Fachmodul baut auf
# allen Modulen auf, die vor ihm stehen, und importiert nur diese; braucht ein tieferes Modul
# etwas von einem höheren, meldet sich das höhere an (wie zwischen den Schichten). Innerhalb
# einer Stufe ist die Reihenfolge so gewählt, dass die heutigen Importe möglichst oft in diese
# Richtung zeigen; die fachlich festen Paare stehen in FACHMODULE_BAUT_AUF. Ein neues Fachmodul
# bekommt hier seinen Platz. Konzept: Fachmodule entflechten (Stufen 0 bis 4).
FACHMODULE: tuple[tuple[str, tuple[str, ...]], ...] = (
    # Personen, Mitgliedschaften und ihre Merkmale
    (
        "Stammdaten",
        (
            "statutes",
            "customfields",
            "members",
            "memberaccess",
            # gehören zu einer Person; Auskunft, Löschen und Aufgaben melden sie bei ``members`` an
            "qualifications",
            "honors",
            "documents",
            "letterhead",
        ),
    ),
    # Was ein Verein tut
    (
        "Vorgänge",
        (
            # Orte sind Grundlage: Termine, Anlagen, Heimspielstätten und Wettbewerbe zeigen
            # darauf; was eingetippt wurde, melden diese Bereiche an (places/usage.py)
            "places",
            "exchange",
            "events",
            "finance",
            "changes",
            "todos",
            # Stammdaten wie Orte, ohne eigenes Modul; Kasse, Rechnungen und Musik verweisen darauf
            "partners",
            # Rechnungseingang: Kreditorenseite der Kasse, Partner als Rechnungssteller
            "incoming",
            "cards",
            "billing",
            # bezahlt Rechnungen beim Anbieter des Vereins und bucht die Zahlung
            "onlinepay",
            "feeproofs",
            "admission",
            "obligations",
            "registrations",
            "materials",
            "competitions",
            "circulars",
            "helpers",
            "meetings",
            "pinboard",
            "greetings",
            "music",
            "expenses",
            "entries",
            "orders",
            # Striche im Vereinsheim, abgerechnet per Rechnung
            "tabs",
            "bookings",
            "training",
            # Mannschaften trainieren in Trainingsgruppen und spielen an Terminen
            "teams",
            "surveys",
        ),
    ),
    # Sichten über viele Bereiche: Startseite, Webseite, Mitgliederbereich, Verbund, App,
    # Anmeldung für andere Dienste, Datenschutz
    (
        "Zugänge",
        (
            "hometiles",
            "website",
            "portal",
            "peering",
            "devices",
            "oidc",
            "pushgateway",
            "privacy",
        ),
    ),
)

# Paare, deren Richtung fachlich feststeht („baut auf“), mit Grund. Die Reihenfolge in
# FACHMODULE muss sie einhalten.
FACHMODULE_BAUT_AUF = {
    ("billing", "finance"): "Rechnungen buchen in die Kasse",
    ("registrations", "billing"): "eine Anmeldung mit Gebühr erzeugt eine Rechnung",
    ("feeproofs", "billing"): "Nachweise ermäßigen Beiträge auf Rechnungen",
    ("expenses", "billing"): "Auslagen werden wie Rechnungen erstattet und gebucht",
    ("onlinepay", "billing"): "Online-Bezahlung begleicht Rechnungen",
    ("tabs", "billing"): "das Verzehrkonto wird per Rechnung abgerechnet",
    ("teams", "training"): "eine Mannschaft trainiert in Trainingsgruppen",
    ("teams", "events"): "ein Spiel ist ein Termin",
    ("circulars", "events"): "Rundschreiben laden zu Terminen ein",
    ("meetings", "events"): "eine Versammlung ist ein Termin",
    ("memberaccess", "members"): "ein Zugang gehört zu einer Mitgliedschaft",
    ("portal", "members"): "der Mitgliederbereich zeigt die eigene Mitgliedschaft",
    ("peering", "members"): "der Verbund gleicht Mitglieder zwischen Vereinen ab",
}

RUECKWAERTS_DATEI = BACKEND / "tests" / "data" / "importe_in_funktionen.txt"


def fachmodul_rang() -> dict[str, int]:
    """Platz jedes Fachmoduls in der Reihenfolge (0 = ganz unten)."""
    reihe = [modul for _, module in FACHMODULE for modul in module]
    return {modul: platz for platz, modul in enumerate(reihe)}


def _import_knoten(bereich: str, alle: set[str]):
    """``(Zielbereich, in_funktion)`` für jede Import-Anweisung in einen anderen Bereich."""
    for datei in _dateien(bereich):
        baum = ast.parse(datei.read_text(encoding="utf-8"))
        in_funktionen = {
            id(knoten)
            for funktion in ast.walk(baum)
            if isinstance(funktion, (ast.FunctionDef, ast.AsyncFunctionDef))
            for knoten in ast.walk(funktion)
        }
        for knoten in ast.walk(baum):
            if isinstance(knoten, ast.ImportFrom):
                namen = [knoten.module] if knoten.level == 0 and knoten.module else []
            elif isinstance(knoten, ast.Import):
                namen = [n.name for n in knoten.names]
            else:
                continue
            for ziel in {n.split(".")[0] for n in namen} & alle - {bereich}:
                yield ziel, id(knoten) in in_funktionen


def fachmodul_rueckwaerts() -> list[str]:
    """Importe eines Fachmoduls in ein höheres (Reihenfolge ``FACHMODULE``), als sortierte
    Liste ``"von -> nach"``."""
    rang = fachmodul_rang()
    alle = set(rang)
    return sorted(
        {
            f"{von} -> {nach}"
            for von in alle
            for nach, _ in _import_knoten(von, alle)
            if rang[von] < rang[nach]
        }
    )


def importe_in_funktionen() -> int:
    """Import-Anweisungen innerhalb von Funktionen, die einen anderen Bereich holen. Meist
    umgehen sie einen Kreis und verstecken eine Abhängigkeit vor Leser und Werkzeugen."""
    alle = set(bereiche())
    return sum(in_funktion for bereich in alle for _, in_funktion in _import_knoten(bereich, alle))


def funktionsimporte_bestand() -> int:
    """Eingefrorene Zahl der Importe zwischen Bereichen innerhalb von Funktionen."""
    for zeile in RUECKWAERTS_DATEI.read_text(encoding="utf-8").splitlines():
        if zeile.strip().startswith("Importe in Funktionen:"):
            return int(zeile.split(":")[1])
    return -1


# Wer von einer dieser Klassen erbt, ist eine View (auch über eigene Basisklassen hinweg).
VIEW_BASEN = {
    "APIView",
    "GenericAPIView",
    "GenericViewSet",
    "ModelViewSet",
    "ReadOnlyModelViewSet",
    "TemplateView",
    "View",
    "ViewSet",
}
# Die KI-Schnittstelle ruft Views auf wie eine Anfrage von außen, damit dieselben Rechte und
# Prüfungen gelten (``mcpserver/club.py``, ``ClubContext.call``).
RUFT_VIEWS_AUF = {"mcpserver"}


def _module() -> dict[str, tuple[Path, ast.Module]]:
    module = {}
    for bereich in bereiche():
        for datei in _dateien(bereich):
            teile = datei.relative_to(BACKEND).with_suffix("").parts
            if teile[-1] == "__init__":
                teile = teile[:-1]
            module[".".join(teile)] = (datei, ast.parse(datei.read_text(encoding="utf-8")))
    return module


def _basen(klasse: ast.ClassDef) -> set[str]:
    return {ast.unparse(b).split(".")[-1] for b in klasse.bases}


def view_dateien(module: dict | None = None) -> set[str]:
    """Module, die mindestens eine View-Klasse enthalten, gleich wie die Datei heißt."""
    module = module or _module()
    klassen = [k for _, baum in module.values() for k in baum.body if isinstance(k, ast.ClassDef)]
    views = set(VIEW_BASEN)
    while True:
        neu = {k.name for k in klassen if _basen(k) & views} - views
        if not neu:
            break
        views |= neu
    return {
        name
        for name, (_, baum) in module.items()
        if any(isinstance(k, ast.ClassDef) and _basen(k) & views for k in baum.body)
    }


def _adressdatei(name: str) -> bool:
    letzter = name.split(".")[-1]
    return letzter == "urls" or letzter.startswith("urls_") or letzter.endswith("_urls")


def aus_view_dateien() -> list[str]:
    """Importe aus einer Datei mit Views in eine Datei ohne, als ``"von -> nach"``.

    Fachlogik hängt sonst an der HTTP-Schicht. Adressdateien binden Views ein, das ist ihre
    Aufgabe; die KI-Schnittstelle ruft Views auf (``RUFT_VIEWS_AUF``)."""
    module = _module()
    views = view_dateien(module)
    gefunden = set()
    for name, (datei, baum) in module.items():
        if name in views or _adressdatei(name) or name.split(".")[0] in RUFT_VIEWS_AUF:
            continue
        paket = name.split(".") if datei.name == "__init__.py" else name.split(".")[:-1]
        for knoten in ast.walk(baum):
            if isinstance(knoten, ast.Import):
                ziele = [n.name for n in knoten.names]
            elif isinstance(knoten, ast.ImportFrom):
                if knoten.level:
                    basis = paket[: len(paket) - (knoten.level - 1)]
                    ziel = ".".join(basis + ([knoten.module] if knoten.module else []))
                else:
                    ziel = knoten.module or ""
                ziele = [ziel] + [f"{ziel}.{n.name}" for n in knoten.names]
            else:
                continue
            gefunden.update(f"{name} -> {z}" for z in ziele if z in views)
    return sorted(gefunden)


# Eine Methode einer View-Klasse hat höchstens so viele Zeilen. Längere Abläufe gehören in ein
# Fachmodul; die View liest die Eingabe, prüft Rechte und Sperren und baut die Antwort.
VIEW_METHODE_MAX = 60
# Begründete Ausnahmen: Sie schreiben keinen Fachablauf, sondern bereiten eine Ausgabe auf,
# prüfen eine Eingabe, sprechen ein Anmelde- oder Signaturprotokoll oder verteilen nur an
# vorhandene Fachfunktionen. Neue Einträge brauchen einen solchen Grund.
LANGE_VIEW_METHODEN = {
    # Ausgabe aufbereiten (lesen, nichts schreiben)
    "website.public_views.SiteInfoView.get": "Ausgabe: Angaben der öffentlichen Webseite",
    "website.views.WebsiteView.payload": "Ausgabe: Einstellungen der Webseite",
    "materials.views.ListView.get": "Ausgabe: Materialliste mit Filtern und CSV",
    "bookings.views.ListView.get": "Ausgabe: Belegungen mit Filtern",
    "registrations.views.RegistrationExportView.get": "Ausgabe: Teilnehmerliste als Excel",
    "music.score_views.ProgramView.get": "Ausgabe: Programm als CSV oder PDF",
    "circulars.views._Options.get": "Ausgabe: Auswahlmöglichkeiten für Rundschreiben",
    "partnerapi.views.EventsView.get": "Ausgabe: Termine der Partnerschnittstelle",
    "feeproofs.views.OverviewView.get": "Ausgabe: Übersicht der Nachweise",
    "finance.views.BookingViewSet.get_queryset": "Ausgabe: Filter der Buchungsliste",
    # Eingabe prüfen und auflösen
    "billing.views.InvoiceViewSet._recipient": "Eingabe: Empfänger der Rechnung auflösen",
    "billing.sepa_views.MandateViewSet.create": "Eingabe: Zahler auflösen, dann create_mandate",
    # Anmelde- und Signaturprotokoll
    "devices.admin_api_views.AdminUnlockView.post": "Protokoll: Verwaltung in der App freischalten",
    "devices.views.PairView.post": "Protokoll: Gerät mit Code oder Anmeldelink verbinden",
    "peering.server._Signed.post": "Protokoll: Unterschrift und Paket einer Partnerinstanz",
    # Verteilt nur an vorhandene Fachfunktionen
    "finance.bank_views.BankLineViewSet.assign": "verteilt an bank_import",
}


def lange_view_methoden() -> dict[str, int]:
    """Methoden von View-Klassen über ``VIEW_METHODE_MAX`` Zeilen, mit Zeilenzahl."""
    module = _module()
    klassen = [k for _, baum in module.values() for k in baum.body if isinstance(k, ast.ClassDef)]
    views = set(VIEW_BASEN)
    while True:
        neu = {k.name for k in klassen if _basen(k) & views} - views
        if not neu:
            break
        views |= neu
    gefunden = {}
    for name, (_, baum) in module.items():
        for klasse in baum.body:
            if not (isinstance(klasse, ast.ClassDef) and _basen(klasse) & views):
                continue
            for methode in klasse.body:
                if isinstance(methode, (ast.FunctionDef, ast.AsyncFunctionDef)):
                    zeilen = methode.end_lineno - methode.lineno + 1
                    if zeilen > VIEW_METHODE_MAX:
                        gefunden[f"{name}.{klasse.name}.{methode.name}"] = zeilen
    return gefunden


# Eine View-Methode schreibt höchstens eine Sorte von Objekten selbst. Wer mehrere schreibt,
# führt einen Fachablauf aus, und der gehört ins Fachmodul (dort ist er ohne HTTP prüfbar und
# für App, Portal und KI-Schnittstelle derselbe). Dateien und Zwischenspeicher zählen nicht.
_SCHREIBT = {
    "save",
    "delete",
    "create",
    "bulk_create",
    "bulk_update",
    "get_or_create",
    "update_or_create",
    "update",
}
_KEIN_OBJEKT = re.compile(
    r"\.(file|image|logo|logo_dark|background|small|photo|website_image|icon|storage)(\.|$)"
    r"|^storage$|^cache$|session|serializer"
)
_ABFRAGE = re.compile(r"objects|filter|exclude|qs|queryset|all\(\)")
_MODELL = re.compile(r"([A-Z]\w+)\.objects")
# Begründete Ausnahmen; neue Einträge brauchen einen Grund.
MEHRERE_SCHREIBZIELE: dict[str, str] = {}


def _schreibziele(methode: ast.AST, eingebunden: frozenset[str] = frozenset()) -> set[str]:
    """Worauf die Methode selbst schreibt: Modellname, sonst der Name der Variablen."""
    herkunft = {}
    eingaben = set()
    for knoten in ast.walk(methode):
        if isinstance(knoten, ast.Assign) and isinstance(knoten.value, ast.Call):
            aufruf = ast.unparse(knoten.value.func)
            if aufruf.endswith(("Serializer", "Input", "get_serializer")):
                # Eingabe über einen Serializer: dessen ``save`` ist das eine Speichern
                eingaben.update(z.id for z in knoten.targets if isinstance(z, ast.Name))
            treffer = _MODELL.match(aufruf)
            if not treffer:
                continue
            for ziel in knoten.targets:
                namen = [ziel] if isinstance(ziel, ast.Name) else getattr(ziel, "elts", [])
                herkunft.update({n.id: treffer.group(1) for n in namen if isinstance(n, ast.Name)})
    ziele = set()
    for knoten in ast.walk(methode):
        if not (
            isinstance(knoten, ast.Call)
            and isinstance(knoten.func, ast.Attribute)
            and knoten.func.attr in _SCHREIBT
        ):
            continue
        wer = ast.unparse(knoten.func.value)
        if knoten.func.attr == "update" and not _ABFRAGE.search(wer):
            continue  # dict.update und Ähnliches
        if _KEIN_OBJEKT.search(wer) or wer in eingaben or wer in eingebunden:
            continue  # Datei, Eingabe über einen Serializer oder Funktion eines Moduls
        treffer = _MODELL.match(wer)
        wurzel = treffer.group(1) if treffer else re.split(r"[.(\[]", wer)[0]
        if wurzel == "self" and "." in wer:
            wurzel = wer.split(".")[1].split("(")[0]
        ziele.add(herkunft.get(wurzel, wurzel))
    return ziele


def mehrere_schreibziele() -> dict[str, list[str]]:
    """Methoden von View-Klassen, die mehr als eine Sorte von Objekten selbst schreiben."""
    module = _module()
    views = _view_klassen(module)
    gefunden = {}
    for name, (_, baum) in module.items():
        eingebunden = frozenset(
            n.asname or n.name
            for knoten in ast.walk(baum)
            if isinstance(knoten, (ast.Import, ast.ImportFrom))
            for n in knoten.names
            if (n.asname or n.name).islower()
        )
        for klasse in baum.body:
            if not (isinstance(klasse, ast.ClassDef) and _basen(klasse) & views):
                continue
            for methode in klasse.body:
                if isinstance(methode, (ast.FunctionDef, ast.AsyncFunctionDef)):
                    ziele = _schreibziele(methode, eingebunden)
                    if len(ziele) > 1:
                        gefunden[f"{name}.{klasse.name}.{methode.name}"] = sorted(ziele)
    return gefunden


def _view_klassen(module: dict) -> set[str]:
    klassen = [k for _, baum in module.values() for k in baum.body if isinstance(k, ast.ClassDef)]
    views = set(VIEW_BASEN)
    while True:
        neu = {k.name for k in klassen if _basen(k) & views} - views
        if not neu:
            return views
        views |= neu


def messen() -> dict:
    return {
        "rueckwaerts": rueckwaerts(),
        "fachmodul_rueckwaerts": fachmodul_rueckwaerts(),
        "importe_in_funktionen": importe_in_funktionen(),
        "aus_view_dateien": aus_view_dateien(),
        "lange_view_methoden": sorted(set(lange_view_methoden()) - set(LANGE_VIEW_METHODEN)),
        "mehrere_schreibziele": {
            k: v for k, v in mehrere_schreibziele().items() if k not in MEHRERE_SCHREIBZIELE
        },
    }


if __name__ == "__main__":
    print(json.dumps(messen(), indent=2, ensure_ascii=False))


def testdateien_aus_testdateien() -> list[str]:
    """Testdateien (und Hilfsdateien in tests/), die aus einer Testdatei ``test_*.py``
    importieren. Gemeinsame Fixtures und Helfer gehören nach ``tests/vorrat/``."""
    tests = BACKEND / "tests"
    gefunden = []
    for datei in sorted([*tests.glob("*.py"), *(tests / "vorrat").glob("*.py")]):
        baum = ast.parse(datei.read_text(encoding="utf-8"))
        for knoten in ast.walk(baum):
            namen = []
            if isinstance(knoten, ast.ImportFrom):
                modul = knoten.module or ""
                if knoten.level or modul.startswith("tests"):
                    namen = [modul.split(".")[-1]] if modul else [a.name for a in knoten.names]
            elif isinstance(knoten, ast.Import):
                namen = [a.name.split(".")[-1] for a in knoten.names if a.name.startswith("tests.")]
            for name in namen:
                if name.startswith("test_"):
                    gefunden.append(f"{datei.relative_to(tests)} -> {name}")
    return gefunden


TESTNAMEN_BESTAND = BACKEND / "tests" / "data" / "testnamen_nach_pruefung.txt"
_PRUEFNAME = re.compile(r"(?i)audit|fachfrage|(?<![0-9])[0-9]{4}(?![0-9])")


def testnamen_nach_pruefung() -> set[str]:
    """Testdateien, deren Name eine Prüfung nennt (Datum wie 0511/1217, Audit, Fachfragen)
    statt eines Themas. Wer die Tests eines Bereichs sucht, findet sie sonst nicht."""
    return {
        str(datei.relative_to(BACKEND))
        for datei in BACKEND.glob("**/test_*.py")
        if "node_modules" not in datei.parts and _PRUEFNAME.search(datei.name)
    }


def testnamen_bestand() -> set[str]:
    zeilen = TESTNAMEN_BESTAND.read_text(encoding="utf-8").splitlines()
    return {z.strip() for z in zeilen if z.strip() and not z.startswith("#")}


MAILVERSAND = {
    "send_mail",
    "send_mass_mail",
    "mail_admins",
    "mail_managers",
    "EmailMessage",
    "EmailMultiAlternatives",
}


def mailversand_am_postausgang_vorbei() -> list[str]:
    """Dateien außerhalb von ``outbox``, die Mails selbst bauen oder senden.

    Nur ``outbox.mail.send`` setzt Einheit, Art, Sprache der Fußzeile und Absendernamen; eine
    Mail daran vorbei fehlt im Postausgang der Einheit (Bericht Entwurfsmuster M-2)."""
    gefunden = []
    for bereich in bereiche():
        if bereich == "outbox":
            continue
        for datei in _dateien(bereich):
            for knoten in ast.walk(ast.parse(datei.read_text(encoding="utf-8"))):
                if (
                    isinstance(knoten, ast.ImportFrom)
                    and knoten.module == "django.core.mail"
                    and {a.name for a in knoten.names} & MAILVERSAND
                ) or (
                    isinstance(knoten, ast.ImportFrom)
                    and knoten.module == "django.core"
                    and any(a.name == "mail" for a in knoten.names)
                ):
                    gefunden.append(str(datei.relative_to(BACKEND)))
    return sorted(set(gefunden))


def _setzt_termin(knoten: ast.AST) -> bool:
    """``event.starts_at = …`` oder ``event.is_cancelled = …`` (auch ``x.event.…``)."""
    if not isinstance(knoten, ast.Assign | ast.AugAssign):
        return False
    ziele = knoten.targets if isinstance(knoten, ast.Assign) else [knoten.target]
    for ziel in ziele:
        if isinstance(ziel, ast.Attribute) and ziel.attr in {"starts_at", "is_cancelled"}:
            obj = ziel.value
            name = obj.id if isinstance(obj, ast.Name) else getattr(obj, "attr", "")
            if name == "event":
                return True
    return False


def terminaenderung_ohne_folgen() -> list[str]:
    """Dateien außerhalb von ``events``, die Beginn oder Absage eines Termins ändern, ohne
    ``events.aenderung.geaendert`` aufzurufen (Bericht Entwurfsmuster M-1). Sonst bekämen
    Wettbewerbe, Anmeldungen und die Erinnerung die Änderung nicht mit."""
    gefunden = []
    for bereich in bereiche():
        if bereich in {"events", "demodaten"}:
            continue
        for datei in _dateien(bereich):
            baum = ast.parse(datei.read_text(encoding="utf-8"))
            if not any(_setzt_termin(k) for k in ast.walk(baum)):
                continue
            ruft = any(
                isinstance(k, ast.Call)
                and isinstance(k.func, ast.Attribute)
                and k.func.attr == "geaendert"
                for k in ast.walk(baum)
            )
            if not ruft:
                gefunden.append(str(datei.relative_to(BACKEND)))
    return sorted(gefunden)
