"""Hinweis auf ein neueres Release für Betreiber (konzepte/releases.md, E9).

Einmal am Tag fragt HUBIplan den Releases-Feed auf GitHub ab, ob es ein neueres Release gibt
als das laufende. Dabei wird nichts über die Instanz gesendet; GitHub sieht nur die
IP-Adresse des Servers. Plattformverwalter sehen dann in der Oberfläche einen Hinweis.
Abschalten mit ``HUBIPLAN_UPDATE_CHECK=0`` in der .env (docs/betrieb.md, „Updates“).

Ein Stand ohne Release-Nummer (nur Commit) bekommt keinen Hinweis; ein Stand nach einem Release
(``2026.11.0+3.0a5d21e``) zählt wie dessen Release.
"""

from __future__ import annotations

import hashlib
import json
import logging
import os
import re
from datetime import UTC, datetime, timedelta
from pathlib import Path

from celery import shared_task
from django.conf import settings
from django.core.cache import cache

from . import safehttp
from .version import running_version

log = logging.getLogger(__name__)

CACHE_KEY = "hubiplan:neuestes-release"
# Alle Releases mit Changelog-Text (für die Anzeige vor dem Knopf und die Marken „Kein Rückweg“
# und „Von Hand nötig“; konzepte/update-ueber-weboberflaeche.md, U1)
RELEASES_KEY = "hubiplan:releases"
MAX_LIST_BODY = 2 * 1024 * 1024
MAX_NOTES = 20_000
LATEST_SUFFIX = "/releases/latest"
# Hält länger als ein Tag, damit ein einzelner Ausfall von GitHub den Hinweis nicht löscht
CACHE_SECONDS = 3 * 24 * 60 * 60
MAX_BODY = 512 * 1024
TIMEOUT = 10
HEADERS = {"Accept": "application/vnd.github+json", "User-Agent": "HUBIplan-Update-Pruefung"}
RELEASE = re.compile(r"^v?(\d{4})\.(\d{1,2})\.(\d+)$")
RELEASE_PAGE = re.compile(r"^https://github\.com/[\w.-]+/[\w.-]+/releases/tag/[\w.+-]+$")


def release_tuple(text: str) -> tuple[int, int, int] | None:
    m = RELEASE.match(text or "")
    return (int(m[1]), int(m[2]), int(m[3])) if m else None


def running_release(text: str) -> tuple[int, int, int] | None:
    """Release, auf dem die laufende Fassung beruht („2026.11.0+3.0a5d21e“ → 2026.11.0)."""
    return release_tuple((text or "").split("+", 1)[0])


def parse_latest(body: bytes) -> dict | None:
    """Antwort von ``/releases/latest`` lesen; None bei Entwürfen, Vorabversionen, Unsinn."""
    try:
        data = json.loads(body)
    except ValueError:
        return None
    if not isinstance(data, dict) or data.get("draft") or data.get("prerelease"):
        return None
    tag = str(data.get("tag_name") or "")
    if release_tuple(tag) is None:
        return None
    version = tag.removeprefix("v")
    url = str(data.get("html_url") or "")
    return {"version": version, "url": url if RELEASE_PAGE.match(url) else ""}


def releases_url() -> str | None:
    """Liste der Releases neben ``…/releases/latest`` (GitHub-Schnittstelle), sonst None."""
    url = settings.UPDATE_CHECK_URL
    if not url.endswith(LATEST_SUFFIX):
        return None
    return url[: -len("/latest")] + "?per_page=30"


# Marken, die scripts/release.py in den Changelog schreibt. Der Aktualisierer prüft dieselben
# Marken im signierten Tag; hier dienen sie nur der Anzeige vor dem Knopf.
NO_WAY_BACK = re.compile(r"^>\s*\*\*Kein Rückweg", re.M)
MANUAL = re.compile(r"^>\s*\*\*Von Hand nötig:?\*\*:?\s*(.+)$", re.M)


def parse_releases(body: bytes) -> list[dict]:
    """Antwort von ``/releases`` lesen: nur echte Releases, mit gekürztem Changelog-Text."""
    try:
        data = json.loads(body)
    except ValueError:
        return []
    if not isinstance(data, list):
        return []
    result = []
    for item in data:
        if not isinstance(item, dict) or item.get("draft") or item.get("prerelease"):
            continue
        tag = str(item.get("tag_name") or "")
        if release_tuple(tag) is None:
            continue
        url = str(item.get("html_url") or "")
        notes = str(item.get("body") or "")[:MAX_NOTES]
        result.append(
            {
                "version": tag.removeprefix("v"),
                "url": url if RELEASE_PAGE.match(url) else "",
                "notes": notes,
                "no_way_back": bool(NO_WAY_BACK.search(notes)),
                "manual": [m.strip()[:500] for m in MANUAL.findall(notes)][:10],
            }
        )
    return result


def _fetch_releases() -> None:
    url = releases_url()
    if not url:
        return
    try:
        resp = safehttp.request(
            "GET", url, headers=HEADERS, timeout=TIMEOUT, max_body=MAX_LIST_BODY
        )
    except safehttp.SafeHTTPError as exc:
        log.info("Update-Prüfung (Liste): %s", exc)
        return
    if resp.status == 200:
        cache.set(RELEASES_KEY, parse_releases(resp.body), CACHE_SECONDS)


@shared_task
def check_latest() -> str | None:
    """Neuestes Release abfragen und merken (täglich, CELERY_BEAT_SCHEDULE)."""
    if not settings.UPDATE_CHECK:
        cache.delete(CACHE_KEY)
        cache.delete(RELEASES_KEY)
        return None
    try:
        resp = safehttp.request(
            "GET", settings.UPDATE_CHECK_URL, headers=HEADERS, timeout=TIMEOUT, max_body=MAX_BODY
        )
    except safehttp.SafeHTTPError as exc:
        log.info("Update-Prüfung: %s", exc)
        return None
    if resp.status != 200:
        log.info("Update-Prüfung: HTTP %s", resp.status)
        return None
    latest = parse_latest(resp.body)
    if latest:
        cache.set(CACHE_KEY, latest, CACHE_SECONDS)
        _fetch_releases()
        return latest["version"]
    return None


def available() -> dict | None:
    """Neueres Release als das laufende, sonst None."""
    if not settings.UPDATE_CHECK:
        return None
    latest = cache.get(CACHE_KEY)
    running = running_release(running_version())
    if not latest or running is None:
        return None
    newest = release_tuple(latest.get("version", ""))
    if newest is None or newest <= running:
        return None
    return {
        "version": latest["version"],
        "url": latest.get("url", ""),
        "running": running_version(),
    }


def pending_releases(update: dict) -> dict:
    """Changelog und Marken der Releases zwischen laufendem und angebotenem Release.

    ``complete`` ist False, wenn die Liste fehlt oder das angebotene Release nicht enthält;
    dann gilt der Sprung als unbekannt (die Oberfläche verlangt dann eine Sicherung).
    """
    running = running_release(update.get("running", ""))
    newest = release_tuple(update.get("version", ""))
    alle = cache.get(RELEASES_KEY) or []
    neu = sorted(
        (
            r
            for r in alle
            if running is not None
            and newest is not None
            and running < (release_tuple(r["version"]) or (0, 0, 0)) <= newest
        ),
        key=lambda r: release_tuple(r["version"]),
    )
    return {
        "releases": neu,
        "complete": any(r["version"] == update.get("version") for r in neu),
        "no_way_back": any(r["no_way_back"] for r in neu),
        "manual": [m for r in neu for m in r["manual"]],
    }


# --- Selbstupdate (konzepte/selbstupdate.md, 7b) -------------------------------------------
# Das Backend schreibt nur die Datei „auftrag“ mit der gewünschten Version. Prüfen, sichern und
# ausrollen macht der Aktualisierer auf dem Server (deploy/aktualisierer/aktualisierer.sh); er
# schreibt das Ergebnis nach „ergebnis“ (status=laeuft|ok|fehler, version, zeit, text).

ERGEBNIS_FELDER = ("status", "version", "zeit", "text")
RUECKWEG_FELDER = ("version", "bis")


def _ordner() -> Path | None:
    if not settings.SELBSTUPDATE:
        return None
    pfad = Path(settings.AKTUALISIERUNG_DIR)
    return pfad if pfad.is_dir() else None


def selbstupdate_status() -> dict:
    ordner = _ordner()
    if ordner is None:
        return {"enabled": False, "pending": False, "result": None, "rollback": None}
    result = None
    try:
        text = (ordner / "ergebnis").read_text(encoding="utf-8")[:4096]
    except OSError:
        text = ""
    if text:
        werte = {}
        for zeile in text.splitlines():
            name, sep, wert = zeile.partition("=")
            if sep and name in ERGEBNIS_FELDER:
                werte[name] = wert.strip()[:500]
        result = werte or None
    pending = (ordner / "auftrag").exists() or (ordner / "auftrag.laeuft").exists()
    return {
        "enabled": True,
        "pending": pending,
        "result": result,
        "rollback": _rueckweg(ordner),
    }


def _felder(text: str, namen: tuple[str, ...]) -> dict:
    werte = {}
    for zeile in text.splitlines():
        name, sep, wert = zeile.partition("=")
        if sep and name in namen:
            werte[name] = wert.strip()[:500]
    return werte


def _rueckweg(ordner: Path) -> dict | None:
    """Rückweg zur Fassung vor dem letzten Selbstupdate, solange die Frist läuft.

    Die Datei schreibt nur der Aktualisierer; ob der Rückweg wirklich geht, prüft er beim
    Auftrag noch einmal selbst (Frist, laufende Fassung, Sperre).
    """
    try:
        werte = _felder((ordner / "rueckweg").read_text(encoding="utf-8")[:1024], RUECKWEG_FELDER)
    except OSError:
        return None
    try:
        bis = datetime.fromisoformat(werte.get("bis", "").replace("Z", "+00:00"))
    except ValueError:
        return None
    if bis.tzinfo is None or bis <= datetime.now(UTC):
        return None
    return {"version": werte.get("version", ""), "until": werte["bis"]}


def auftrag_anlegen(version: str, wer: str, *, sicherung: bool = True) -> None:
    """Auftrag für den Aktualisierer ablegen (atomar, damit er nie eine halbe Datei liest)."""
    ordner = _ordner()
    if ordner is None or release_tuple(version) is None:
        raise ValueError(version)
    _ablegen(
        ordner,
        f"version={version}\nsicherung={'ja' if sicherung else 'nein'}\nwer={wer}\n",
    )


def rueckweg_anlegen(wer: str) -> None:
    """Auftrag „zurück zur vorigen Fassung“ (konzepte/update-ueber-weboberflaeche.md, §7)."""
    ordner = _ordner()
    if ordner is None:
        raise ValueError("aus")
    _ablegen(ordner, f"aktion=zurueck\nwer={wer}\n")


def _ablegen(ordner: Path, text: str) -> None:
    neu = ordner / "auftrag.neu"
    neu.write_text(text, encoding="utf-8")
    os.replace(neu, ordner / "auftrag")


# Ergebnis melden: Eine Mail an den Betreiber, sobald der Aktualisierer fertig ist (U3). Läuft
# in worker-zeitplan, dem docker-compose.selbstupdate.yml den Auftragsordner lesbar einbindet.
MELDEN_MAX_ALTER = timedelta(days=1)


@shared_task
def selbstupdate_melden() -> str | None:
    status_now = selbstupdate_status()
    result = status_now.get("result") or {}
    if result.get("status") not in {"ok", "fehler"}:
        return None
    try:
        zeit = datetime.fromisoformat(result.get("zeit", "").replace("Z", "+00:00"))
    except ValueError:
        return None
    if zeit.tzinfo is None or datetime.now(UTC) - zeit > MELDEN_MAX_ALTER:
        return None
    schluessel = hashlib.sha256(f"{result.get('zeit')}|{result.get('status')}".encode()).hexdigest()
    if not cache.add(f"selbstupdate-gemeldet:{schluessel[:32]}", 1, 60 * 24 * 60 * 60):
        return None
    from . import alarm

    ok = result["status"] == "ok"
    alarm.send_alert(
        "Selbstupdate erfolgreich" if ok else "Selbstupdate fehlgeschlagen",
        [
            result.get("text") or "",
            f"Version: {result.get('version') or '?'}, Zeit (UTC): {result.get('zeit')}",
            "Details: Plattform › Version in HUBIplan; Protokolle im Ordner "
            "AKTUALISIERUNG_DIR.root auf dem Server (nur root).",
        ],
    )
    return result["status"]
