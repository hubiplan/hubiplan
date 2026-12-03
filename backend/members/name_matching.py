"""Namen aus eingelesenen Listen Mitgliedern zuordnen (Königsliste, Ämter, Chronik …).

Vergleicht ohne Groß-/Kleinschreibung, Satzzeichen und Akzente und schlägt bei ähnlichen
Schreibweisen Mitglieder vor. Liegt bei den Mitgliedern, damit Importe anderer Bereiche
(``honors``) und der Ämterimport (``members/office_import.py``) dieselbe Zuordnung nutzen.
"""

from __future__ import annotations

import difflib
import re
import unicodedata

from .models import Membership


def plain(text: str) -> str:
    """Kleinbuchstaben ohne Satzzeichen; Umlaute und ß wie ae/oe/ue/ss."""
    text = str(text or "").lower().strip()
    for a, b in (("ä", "ae"), ("ö", "oe"), ("ü", "ue"), ("ß", "ss")):
        text = text.replace(a, b)
    # Akzente entfernen, andere Schriften (z. B. 李明) aber behalten (Audit 29.10. H-F01)
    text = "".join(c for c in unicodedata.normalize("NFKD", text) if not unicodedata.combining(c))
    return re.sub(r"\s+", " ", re.sub(r"[\W_]", " ", text)).strip()


def name_keys(text: str) -> set[str]:
    """Schreibweisen eines Namens: „Vorname Name“ und „Name, Vorname“."""
    raw = str(text or "").strip()
    keys = {plain(raw)}
    if "," in raw:
        last, first = raw.split(",", 1)
        keys.add(plain(f"{first} {last}"))
    return {k for k in keys if k}


class Matcher:
    """Mitglieder der Einheit (auch ehemalige) nach Namen."""

    def __init__(self, org):
        self.people: dict[int, dict] = {}
        rows = (
            Membership.objects.filter(organization=org, purged_at__isnull=True)
            .select_related("person")
            .order_by("person_id")
        )
        for m in rows:
            p = m.person
            if p.pk in self.people:
                continue
            self.people[p.pk] = {
                "id": p.pk,
                "name": f"{p.first_name} {p.last_name}".strip(),
                "birth_year": p.birth_date.year if p.birth_date else None,
                "key": plain(f"{p.first_name} {p.last_name}"),
            }
        self.by_key: dict[str, list[int]] = {}
        for pid, info in self.people.items():
            self.by_key.setdefault(info["key"], []).append(pid)

    def candidates(self, name: str) -> tuple[int | None, list[dict]]:
        """Vorschlag (bei genau einem Treffer) und Liste möglicher Mitglieder."""
        keys = name_keys(name)
        if not keys:  # nur Satzzeichen o. Ä.: nichts zuzuordnen
            return None, []
        exact = sorted({pid for k in keys for pid in self.by_key.get(k, [])})
        if exact:
            found = [self._public(pid) for pid in exact]
            return (exact[0] if len(exact) == 1 else None), found
        close = []
        for pid, info in self.people.items():
            ratio = max(difflib.SequenceMatcher(None, k, info["key"]).ratio() for k in keys)
            if ratio >= 0.85:
                close.append((ratio, pid))
        close.sort(reverse=True)
        return None, [self._public(pid) for _, pid in close[:5]]

    def _public(self, pid: int) -> dict:
        info = self.people[pid]
        return {"id": pid, "name": info["name"], "birth_year": info["birth_year"]}


def too_long(value: str, limit: int, label: str) -> str:
    if len(value) <= limit:
        return ""
    return f"{label} ist zu lang ({len(value)} Zeichen, höchstens {limit})."


def year_of(value) -> int | None:
    if value in (None, ""):
        return None
    if hasattr(value, "year"):
        return value.year
    match = re.fullmatch(r"\s*(\d{4})(?:\s*/\s*\d{2,4})?\s*", str(value))
    return int(match.group(1)) if match else None
