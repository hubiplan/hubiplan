"""Messwerte zur Architektur (docs/architektur.md), ohne Django lauffähig.

``rueckwaerts()`` nennt Importe gegen die Schichtrichtung (untere Schicht importiert obere),
``aus_view_dateien()`` Importe eines Fachmoduls aus einer Datei mit Views. Es gibt beides nicht
mehr, und ``test_architektur.py`` hält das fest. Zum Nachsehen::

    python tests/architektur.py
"""

from __future__ import annotations

import ast
import json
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


def messen() -> dict:
    return {"rueckwaerts": rueckwaerts(), "aus_view_dateien": aus_view_dateien()}


if __name__ == "__main__":
    print(json.dumps(messen(), indent=2, ensure_ascii=False))
