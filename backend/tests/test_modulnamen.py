"""Jede im Code abgefragte Modulkennung muss es im Katalog geben.

Fragt eine Stelle ein Modul ab, das die Plattform gar nicht freischalten kann (z. B. früher
„documents“, „docs“ oder „todos“), läuft die Funktion im Betrieb nie. Konzept:
konzepte/module-neustruktur.md, Schritt M0.
"""

import re
from pathlib import Path

from access.catalog import SWITCHABLE_MODULES

BACKEND = Path(__file__).resolve().parents[1]
FRONTEND = BACKEND.parent / "frontend" / "src"

# "x" in (org.enabled_modules …), "x" not in org.enabled_modules
PY_SINGLE = re.compile(r"""["']([a-z_]+)["']\s+(?:not\s+)?in\s+\(?[\w.]*enabled_modules""")
# {"a", "b"} <= set(org.enabled_modules)
PY_SET = re.compile(r"""\{([^{}]*)\}\s*<=\s*set\(\s*[\w.]*enabled_modules""")
# MODULE = "x" in Modulen, die sich darüber freischalten
PY_CONST = re.compile(r"""^MODULE\s*=\s*["']([a-z_]+)["']""", re.M)
# module_on(org, "x"), gate("x", …), needs_module("x", …)
PY_MODULE_ON = re.compile(r"""\b(?:module_on|modul_an)\(\s*[\w.()\[\]"']+,\s*["']([a-z_]+)["']""")
# modules_on(org, "a", "b")
PY_MODULES_ON = re.compile(r"""\bmodules_on\(\s*[\w.()]+,\s*((?:["'][a-z_]+["'],?\s*)+)\)""")
PY_GATE = re.compile(r"""\b(?:gate|gate_names|needs_module)\(\s*["']([a-z_]+)["']""")
# Hilfe: „modul: x“ im Kopf (außer „platform“, das ist kein Modul)
HELP_MODULE = re.compile(r"^modul:\s*([a-z_]+)\s*$", re.M)
# org.modules.includes('x')
TS_INCLUDES = re.compile(r"""modules\.includes\(\s*['"]([a-z_]+)['"]\s*\)""")


def _files(root: Path, suffixes: tuple[str, ...]):
    for path in root.rglob("*"):
        if path.suffix not in suffixes or not path.is_file():
            continue
        parts = set(path.parts)
        if parts & {"tests", "test", "migrations", "node_modules", "__pycache__"}:
            continue
        yield path


def _used_modules() -> dict[str, set[str]]:
    found: dict[str, set[str]] = {}

    def add(name: str, path: Path) -> None:
        found.setdefault(name, set()).add(str(path.relative_to(BACKEND.parent)))

    for path in _files(BACKEND, (".py",)):
        text = path.read_text(encoding="utf-8")
        names = PY_SINGLE.findall(text) + PY_CONST.findall(text)
        for name in names + PY_MODULE_ON.findall(text) + PY_GATE.findall(text):
            add(name, path)
        for group in PY_SET.findall(text) + PY_MODULES_ON.findall(text):
            for name in re.findall(r"""["']([a-z_]+)["']""", group):
                add(name, path)
    if FRONTEND.is_dir():
        for path in _files(FRONTEND, (".ts", ".tsx")):
            for name in TS_INCLUDES.findall(path.read_text(encoding="utf-8")):
                add(name, path)
        for path in (FRONTEND / "help").rglob("*.md"):
            for name in HELP_MODULE.findall(path.read_text(encoding="utf-8")):
                if name != "platform":
                    add(name, path)
    return found


def test_abgefragte_module_gibt_es():
    used = _used_modules()
    assert used, "Suchmuster finden keine Modulabfragen mehr"
    unknown = {n: sorted(p) for n, p in used.items() if n not in SWITCHABLE_MODULES}
    assert not unknown, f"Module, die es nicht gibt: {unknown}"


# Wer ``enabled_modules`` selbst lesen oder schreiben darf. Alle anderen fragen ``module_on`` oder
# ``active_modules`` (access/modules.py); nur dort gelten Vererbung an Untereinheiten und das
# Ausblenden für eine Untereinheit (Prüfung der Modularisierung 08.12.2026, T1).
DARF_ENABLED_MODULES = {
    # Modulverzeichnis, Freigabe und Einschalten
    "access/modules.py": "einzige Quelle für „Modul an?“",
    "access/module_views.py": "Einstellungen › Module und Plattform › Module schalten",
    "access/views.py": "Liste der Module im Kopf der Einheit (eigene Kasse/Webseite)",
    "access/catalog.py": "nur im Kommentar",
    # Speichern und Übernehmen der Einheit selbst
    "organizations/models/organization.py": "Feld der Einheit",
    "organizations/serializers.py": "Plattform legt Einheiten an und ändert sie",
    "organizations/platform_views.py": "Plattform legt Einheiten an",
    "datatransfer/dump.py": "Export der Einheit",
    "datatransfer/load.py": "Import der Einheit",
    "datatransfer/services.py": "neue Einheit beim Import",
    "peering/services.py": "Gegenstück im Verbund ohne Module",
    # Demo- und Startdaten schalten Module ein
    "demodaten/kapelle.py": "Demodaten",
    "demodaten/korps.py": "Demodaten",
    "demodaten/management/commands/seed_testdata.py": "Testdaten",
    "finance/seed.py": "Startdaten der Kasse",
    "website/seed.py": "Startdaten der Webseite",
}


def test_enabled_modules_nur_im_modulverzeichnis():
    fremd = []
    for path in _files(BACKEND, (".py",)):
        rel = str(path.relative_to(BACKEND))
        if rel in DARF_ENABLED_MODULES:
            continue
        if "enabled_modules" in path.read_text(encoding="utf-8"):
            fremd.append(rel)
    assert not fremd, (
        "Diese Dateien lesen enabled_modules selbst; bitte module_on/active_modules nutzen: "
        f"{sorted(fremd)}"
    )
    fehlt = [rel for rel in DARF_ENABLED_MODULES if not (BACKEND / rel).is_file()]
    assert not fehlt, f"Ausnahmen ohne Datei: {fehlt}"


# Der Mitgliederbereich hat nur einen Schalter: das Modul „portal“. Das Feld
# member_portal_enabled ist ein Spiegel (Organization.save hält es gleich) für Exportdateien,
# ältere Stände und den Rückweg; gelesen wird es nur hier.
DARF_PORTAL_FELD = {
    "organizations/models/organization.py": "Spiegel des Moduls „portal“",
    "organizations/serializers.py": "Einstellungsformular schreibt über den Spiegel",
    "datatransfer/dump.py": "Exportdateien",
    "demodaten/kapelle.py": "Demodaten",
    "demodaten/korps.py": "Demodaten",
}


def test_mitgliederbereich_nur_ueber_das_modul():
    fremd = []
    for path in _files(BACKEND, (".py",)):
        rel = str(path.relative_to(BACKEND))
        if rel in DARF_PORTAL_FELD or rel.startswith("tests/") or "/migrations/" in rel:
            continue
        if "member_portal_enabled" in path.read_text(encoding="utf-8"):
            fremd.append(rel)
    assert not fremd, (
        'Diese Dateien lesen member_portal_enabled; bitte module_on(org, "portal"): '
        f"{sorted(fremd)}"
    )
