"""Bausteine des Datenschutzkonzepts (Datenschutzkonzept Stufe 3): gemessene technische und
organisatorische Maßnahmen, Löschkonzept mit dem letzten Lauf der Löschjobs und eine Übersicht,
welche Rolle welche Bereiche sehen oder bearbeiten darf.

Die Maßnahmen zeigen, was HUBIplan selbst feststellen kann; was sich nicht messen lässt
(Rechenzentrum, Zutritt, Umgang mit Ausdrucken), ergänzt der Verein im Freitext der Maßnahmen.
Hinweise (``state == "hint"``) zeigen Schwächen ohne Wertung (Fachfrage F8 im Konzept). Ein
Vorschlag, keine Rechtsberatung.
"""

from __future__ import annotations

import datetime

from django.conf import settings
from django.utils import timezone
from django.utils.translation import gettext

from access import catalog as rights
from access.models import Role, RoleAssignment
from accounts.mfa_policy import has_mfa
from core import backup_status, joblauf, virenscan
from core.i18n import datetime_text

from . import vertraulichkeit
from .catalog import retention_facts

OK = "ok"
HINT = "hint"
INFO = "info"


def _item(label: str, value: str, state: str = OK) -> dict:
    return {"label": label, "value": value, "state": state}


def jobs_status() -> dict[str, joblauf.Status]:
    return {s.name: s for s in joblauf.status()}


def operator_measures(jobs: dict[str, joblauf.Status] | None = None) -> list[dict]:
    """Maßnahmen des Betreibers der Instanz, soweit HUBIplan sie selbst kennt."""

    jobs = jobs_status() if jobs is None else jobs
    items = []
    https = settings.FRONTEND_URL.startswith("https://")
    items.append(
        _item(
            gettext("Verschlüsselte Übertragung"),
            gettext("HTTPS") if https else gettext("Adresse ohne HTTPS"),
            OK if https else HINT,
        )
    )
    items.append(
        _item(
            gettext("Trennung der Vereine"),
            gettext("Zeilenschutz in der Datenbank (jede Abfrage nur für den eigenen Verein)"),
        )
    )
    providers = list(getattr(settings, "DATA_KEY_PROVIDERS", ["file"]))
    external = any(p != "file" for p in providers)
    items.append(
        _item(
            gettext("Verschlüsselte Speicherung"),
            gettext(
                "Besonders schützenswerte Felder und Dateien verschlüsselt; Schlüssel {where}"
            ).format(
                where=gettext("in einem externen Schlüsselspeicher")
                if external
                else gettext("als Datei auf demselben Server")
            ),
            OK if external else HINT,
        )
    )
    if virenscan.enabled():
        scan = gettext("Hochgeladene Dateien werden auf Schadsoftware geprüft")
        items.append(_item(gettext("Virenprüfung"), scan))
    else:
        items.append(_item(gettext("Virenprüfung"), gettext("nicht eingerichtet"), HINT))
    last = backup_status.last_backup()
    keep = retention_facts()["backup_days"]
    if last and last.get("last_ok"):
        value = gettext("Letzte vollständige Sicherung {date}; aufbewahrt {days} Tage").format(
            date=datetime_text(
                timezone.localtime(datetime.datetime.fromisoformat(last["last_ok"]))
            ),
            days=keep,
        )
        items.append(_item(gettext("Sicherung"), value, OK if last.get("fresh") else HINT))
    else:
        items.append(
            _item(
                gettext("Sicherung"),
                gettext("Kein Stand der Sicherung gemeldet; aufbewahrt {days} Tage").format(
                    days=keep
                ),
                HINT,
            )
        )
    overdue = sorted(s.name for s in jobs.values() if s.overdue)
    items.append(
        _item(
            gettext("Hintergrundaufgaben (Löschläufe, Prüfungen)"),
            gettext("alle laufen nach Plan")
            if not overdue
            else gettext("überfällig: {names}").format(names=", ".join(overdue)),
            OK if not overdue else HINT,
        )
    )
    items.append(
        _item(
            gettext("Änderungsprotokoll"),
            gettext("Änderungen mit Bearbeiter und Zeitpunkt, als prüfbare Kette gespeichert"),
        )
    )
    return items


def _officers(org) -> list:
    """Konten mit einer gültigen Rolle in der Einheit (ohne frühere Inhaber ohne Konto)."""

    rows = (
        RoleAssignment.objects.active()
        .filter(organization=org, user__isnull=False, user__is_active=True)
        .select_related("user")
    )
    return list({r.user_id: r.user for r in rows}.values())


def club_measures(org) -> list[dict]:
    """Maßnahmen des Vereins, gemessen an seinen Rollen und Einstellungen."""

    users = _officers(org)
    with_mfa = sum(1 for u in users if has_mfa(u))
    items = [
        _item(
            gettext("Zugang nur mit persönlichem Konto"),
            gettext("{n} Konten mit einer Rolle").format(n=len(users)),
            INFO,
        ),
        _item(
            gettext("Zwei-Faktor-Anmeldung"),
            gettext("Pflicht für jede Rolle; eingerichtet bei {m} von {n}").format(
                m=with_mfa, n=len(users)
            ),
            OK if with_mfa == len(users) else HINT,
        ),
        _item(
            gettext("Rechte je Rolle"),
            gettext("{n} Rollen, Rechte je Bereich (kein Zugriff, lesen, bearbeiten)").format(
                n=Role.objects.filter(organization=org).count()
            ),
            INFO,
        ),
        _item(
            gettext("Löschfrist für ehemalige Mitglieder"),
            gettext("{months} Monate nach dem Ende der Mitgliedschaft").format(
                months=retention_facts()["months"]
            ),
        ),
    ]
    confirmed, required = vertraulichkeit.counts(org)
    items.append(
        _item(
            gettext("Verpflichtung auf Vertraulichkeit"),
            gettext("bestätigt von {m} von {n}").format(m=confirmed, n=required)
            if required
            else gettext("für keine Rolle verlangt"),
            OK if confirmed == required and required else HINT if required else INFO,
        )
    )
    photo = getattr(org, "photo_approval_required", None)
    if photo is not None:
        items.append(
            _item(
                gettext("Freigabe hochgeladener Mitgliederfotos"),
                gettext("eingeschaltet") if photo else gettext("ausgeschaltet"),
                INFO,
            )
        )
    return items


def deletion_plan(rows: list[dict], activities_by_key: dict, jobs=None) -> list[dict]:
    """Löschkonzept: je Tätigkeit des Verzeichnisses die Frist und der letzte Lauf der Jobs,
    die diese Daten löschen. ``rows`` sind die Zeilen aus ``services.activities``."""

    jobs = jobs_status() if jobs is None else jobs
    out = []
    for row in rows:
        a = activities_by_key.get(row.get("key") or "")
        runs = []
        for name in a.jobs if a else ():
            s = jobs.get(name)
            if s is None:
                continue
            runs.append(
                {
                    "name": name,
                    "last_success_at": s.last_success_at.isoformat() if s.last_success_at else None,
                    "overdue": s.overdue,
                }
            )
        out.append(
            {
                "key": row.get("key") or "",
                "id": row.get("id"),
                "title": row["title"],
                "retention": row["retention"],
                "automatic": bool(runs),
                "jobs": runs,
            }
        )
    return out


def rights_matrix(org) -> dict:
    """Rollen × Bereiche mit „lesen“ oder „bearbeiten“ und der Zahl der Inhaber je Rolle.
    Ohne Namen (für das interne Exemplar sieht man sie unter Einstellungen › Rollen)."""

    areas = [a for a in rights.catalog_for(org.type, org) if a.get("kind") == "area"]
    roles = []
    for role in Role.objects.filter(organization=org, department__isnull=True).order_by(
        "position", "name"
    ):
        codes = rights.effective(role.permissions or [])
        levels = {}
        for area in areas:
            if f"{area['id']}.{rights.EDIT}" in codes:
                levels[area["id"]] = rights.EDIT
            elif f"{area['id']}.{rights.VIEW}" in codes:
                levels[area["id"]] = rights.VIEW
        holders = (
            RoleAssignment.objects.active()
            .filter(role=role, organization=org)
            .exclude(user__isnull=True, person__isnull=True)
            .count()
        )
        roles.append({"id": role.pk, "name": role.name, "holders": holders, "levels": levels})
    return {
        "areas": [{"id": a["id"], "label": a["label"]} for a in areas],
        "roles": roles,
    }
