"""Rechte-Codes vor den Bereichen (bis 2026.11.0) für alte Exportdateien.

Rollen speichern seit 2026.11.0 nur noch Bereiche mit Stufen (``access/catalog.py``).
Exportdateien aus der Zeit davor (Rechteformat 1) und unmarkierte Dateien mit früheren
Codes übersetzt das Einspielen mit diesen eingefrorenen Tabellen.
"""

from __future__ import annotations

from access.catalog import ALL_CODES, DEPARTMENT_CODES, normalize

# Einheiten: früherer Code → neue Codes
LEGACY_TO_NEW: dict[str, tuple[str, ...]] = {
    "members.view": ("members.view", "photos.view", "cards.view", "logins.view"),
    "members.edit": ("members.edit", "logins.edit"),
    "photos.manage": ("photos.edit",),
    "cards.manage": ("cards.edit",),
    "org.edit": ("settings.edit",),
    "audit.view": ("audit.view",),
    "roles.manage": ("roles.edit",),
    "roles.preview": ("roles.preview", "roles.view"),
    "theme.edit": ("theme.edit",),
    "export.run": ("export.lists",),
    "data.export": ("export.full",),
    "finance.view": ("finance.view",),
    "finance.edit": ("finance.edit",),
    "billing.view": ("billing.view",),
    "billing.edit": ("billing.edit",),
    "events.manage": ("events.edit",),
    "docs.view": ("docs.view",),
    "docs.manage": ("docs.edit",),
    "circulars.send": ("circulars.edit",),
    "website.content": ("webcontent.edit", "chronicle.edit"),
    "website.manage": ("webcontent.edit", "website.edit", "chronicle.edit"),
    "competitions.manage": ("competitions.edit", "results.edit"),
    "competitions.results": ("competitions.view", "results.edit"),
    "entries.submit": ("entries.edit",),
    "entries.manage": ("calls.edit",),
    "peering.manage": ("peering.edit",),
    "clubs.manage": ("units.edit",),
    "platform.manage": ("platform.edit",),
}

# Untereinheiten: früherer Code → neue Codes
DEPT_LEGACY_TO_NEW: dict[str, tuple[str, ...]] = {
    "dept.members.view": ("members.view",),
    "dept.members.edit": ("members.edit",),
    "dept.roles.manage": ("roles.edit",),
    "dept.access.manage": ("logins.edit",),
    "dept.export": ("export.lists",),
    "dept.invoices.view": ("billing.view",),
    "dept.cards.manage": ("cards.edit",),
    "dept.events.manage": ("events.edit",),
    "dept.docs.manage": ("docs.edit",),
    "dept.circulars.send": ("circulars.edit",),
    "dept.entries.submit": ("entries.edit",),
}


def _translate(codes, table, keep) -> list[str]:
    result: set[str] = set()
    for code in codes or []:
        if not isinstance(code, str):
            continue
        if code in table and code not in keep:
            result.update(table[code])
        else:
            result.add(code)
    return normalize(result)


def from_legacy(codes, *, dept: bool = False) -> list[str]:
    """Rechte einer Rolle aus der Zeit vor den Bereichen vollständig übersetzen.

    Hier bekommt auch ``members.view`` Fotos und Ausweise dazu (so las die Rolle früher).
    """
    table = DEPT_LEGACY_TO_NEW if dept else LEGACY_TO_NEW
    return _translate(codes, table, frozenset())


def from_file(codes, *, dept: bool = False) -> list[str]:
    """Rechte im heutigen Format; nur Codes, die es allein früher gab, werden übersetzt.

    Codes, die alt und neu gleich heißen (z. B. ``members.view``), gelten als neu.
    """
    table = DEPT_LEGACY_TO_NEW if dept else LEGACY_TO_NEW
    return _translate(codes, table, DEPARTMENT_CODES if dept else ALL_CODES)
