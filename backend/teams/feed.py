"""Verbandsabgleich: Spielplan einer Mannschaft aus dem Kalender des Verbands übernehmen.

Viele Portale bieten je Mannschaft einen Kalenderlink (iCal) an, etwa fussball.de/DFBnet,
handball.net oder nuLiga. Der Abruf läuft über ``events.external.fetch_ical`` (``core.safehttp``,
keine internen Adressen, Größengrenze). Ablauf je Mannschaft (``sync``):

1. Termine holen. Fehler stehen an der Mannschaft; die Spiele bleiben dann, wie sie sind.
2. Je Termin über ``Match.remote_key`` das Spiel finden. Neue künftige Termine werden Spiele;
   Gegner, Heim/Auswärts, Spielart und Spielnummer liest ``read_item`` aus Titel und Text.
3. Bei vorhandenen Spielen übernimmt der Abruf nur, was der Verband festlegt: Anpfiff, Ort und
   Absage. Gegner, Treffpunkt und Hinweise aus HUBIplan bleiben. Jede Änderung steht im Verlauf
   (``MatchChange``); läuft die Abfrage schon, bekommt der Kader eine Nachricht.
4. Künftige Spiele, die der Kalender nicht mehr enthält, werden nicht gelöscht; sie bekommen
   einen Eintrag „nicht mehr im Spielplan“, damit der Trainer nachsieht.

Die Kalenderformate der Portale sind nicht dokumentiert. Der Leser arbeitet deshalb mit
Regeln, die für alle Portale gelten (Heim – Gast, Vorsilben wie „Herren: “, Ergebnisse,
Spielnummer im Text). Erkennt er den eigenen Verein nicht, bleibt der Titel als Gegner stehen
und das Spiel gilt als neutral; der Trainer korrigiert es einmal von Hand.
"""

from __future__ import annotations

import datetime
import logging
import re
import unicodedata
from dataclasses import dataclass

from django.db import transaction
from django.utils import timezone
from django.utils.translation import gettext
from rest_framework.exceptions import ValidationError

from access.modules import module_on
from accounts.mfa import decrypt, encrypt
from core.tenancy import rls_bypass, unit_context
from events import aenderung, external

from . import home_games, matches, notify
from .models import Match, MatchChange, Team

log = logging.getLogger(__name__)

# Höchstens so viele neue Spiele je Abruf (ein Vereinskalender statt Mannschaftskalender)
MAX_NEW = 120

# Trenner zwischen Heim und Gast: „A - B“, „A – B“, „A : B“, „A vs. B“, „A gegen B“
_SEPARATOR = re.compile(r"\s+(?:-|–|—|:|vs\.?|gegen)\s+", re.IGNORECASE)
# Ergebnis am Ende („2:1“, „25:23 (12:10)“) und Klammerzusätze („(Kreisliga A)“)
_RESULT = re.compile(r"\s*\d{1,3}\s*:\s*\d{1,3}(?:\s*\([^)]*\))?\s*$")
_BRACKETS = re.compile(r"\s*[\(\[][^)\]]*[\)\]]\s*")
_NUMBER = re.compile(
    r"(?:spielnummer|spiel-?nr\.?|sp\.?-?nr\.?|match\s*no\.?|spiel\s*nr\.?)\s*:?\s*([A-Za-z0-9/\-]{1,30})",
    re.IGNORECASE,
)
# Füllwörter in Vereinsnamen, die beim Vergleich nicht zählen
_FILLER = {
    "ev",
    "e",
    "v",
    "von",
    "der",
    "die",
    "das",
    "und",
    "1",
    "2",
    "3",
    "i",
    "ii",
    "iii",
}
_KINDS = (
    (("pokal", "cup"), Match.Kind.CUP),
    (("freundschaft", "testspiel"), Match.Kind.FRIENDLY),
    (("turnier", "tournament"), Match.Kind.TOURNAMENT),
)


@dataclass
class Read:
    opponent: str
    venue: str
    kind: str
    number: str


def _words(text: str) -> set[str]:
    text = unicodedata.normalize("NFKD", text.lower())
    text = "".join(c for c in text if not unicodedata.combining(c))
    return {w for w in re.split(r"[^a-z0-9]+", text) if w and w not in _FILLER}


def own_names(team: Team) -> list[str]:
    org = team.organization
    names = [team.name, team.short_name, org.name, getattr(org, "display_name", "") or ""]
    return [n for n in names if n and n.strip()]


def _score(side: str, names: list[str]) -> float:
    words = _words(side)
    if not words:
        return 0.0
    best = 0.0
    for name in names:
        own = _words(name)
        if own:
            best = max(best, len(words & own) / len(words | own))
    return best


def _strip_prefix(title: str) -> str:
    """„Herren 1: TSV A - SC B“ → „TSV A - SC B“ (nur wenn danach noch Heim – Gast folgt)."""
    if ": " in title:
        head, rest = title.split(": ", 1)
        if len(_SEPARATOR.split(rest)) == 2 and len(head) <= 60:
            return rest
    return title


def read_item(title: str, description: str, names: list[str]) -> Read:
    """Gegner, Heim/Auswärts, Spielart und Spielnummer aus einem Kalendereintrag."""
    text = f"{title}\n{description}".lower()
    kind = Match.Kind.LEAGUE
    for words, value in _KINDS:
        if any(w in text for w in words):
            kind = value
            break
    found = _NUMBER.search(f"{title}\n{description}")
    number = found.group(1)[:30] if found else ""
    clean = _RESULT.sub("", _strip_prefix(title.strip()))
    clean = _BRACKETS.sub(" ", clean).strip()
    parts = [p.strip() for p in _SEPARATOR.split(clean, maxsplit=1)]
    if len(parts) == 2 and all(parts):
        home, guest = parts
        h, g = _score(home, names), _score(guest, names)
        if h > g and h > 0:
            return Read(guest[:100], Match.Venue.HOME, kind, number)
        if g > h and g > 0:
            return Read(home[:100], Match.Venue.AWAY, kind, number)
    return Read((clean or title or gettext("Spiel"))[:100], Match.Venue.NEUTRAL, kind, number)


# --- Kalenderlink ---


def check_url(raw) -> str:
    """Leer oder ein https-/webcal-Link; „webcal://“ wird zu „https://“."""
    url = str(raw or "").strip()
    if not url:
        return ""
    if url.lower().startswith("webcal://"):
        url = "https://" + url[len("webcal://") :]
    if not url.lower().startswith("https://") or len(url) > 1000 or any(c.isspace() for c in url):
        raise ValidationError(
            {"feed_url": gettext("Bitte einen Kalenderlink mit https:// angeben.")}
        )
    return url


def set_url(team: Team, url: str) -> None:
    url = (url or "").strip()
    team.feed_url = encrypt(url, purpose="kalender") if url else ""
    team.feed_error = ""
    team.feed_synced_at = None


def url_of(team: Team) -> str:
    return decrypt(team.feed_url, purpose="kalender") if team.feed_url else ""


# --- Abgleich ---


def _when(moment: datetime.datetime | None) -> str:
    if moment is None:
        return ""
    return timezone.localtime(moment).strftime("%d.%m.%Y %H:%M")


def _note(match: Match, kind: str, before: str = "", after: str = "") -> None:
    MatchChange.objects.create(
        organization=match.organization,
        match=match,
        kind=kind,
        before=before[:200],
        after=after[:200],
    )


def _create(team: Team, item: external.Item, names: list[str]) -> Match:
    read = read_item(item.title, item.description, names)
    match = matches.create_match(
        team,
        None,
        {
            "opponent": read.opponent,
            "venue": read.venue,
            "kind": read.kind,
            "number": read.number,
            "starts_at": item.starts_at.isoformat(),
            "location": item.location,
            "status": Match.Status.CANCELLED if item.is_cancelled else Match.Status.SCHEDULED,
        },
    )
    match.remote_key = item.key
    match.save(update_fields=["remote_key"])
    _note(match, MatchChange.Kind.NEW, after=_when(item.starts_at))
    return match


def _update(match: Match, item: external.Item) -> bool:
    """Anpfiff, Ort und Absage vom Verband übernehmen; zurück: ob sich etwas geändert hat."""
    event = match.event
    vorher = aenderung.merke(event)
    kinds: list[str] = []
    if item.starts_at != event.starts_at:
        _note(match, MatchChange.Kind.TIME, _when(event.starts_at), _when(item.starts_at))
        shift = item.starts_at - event.starts_at
        event.starts_at = item.starts_at
        event.ends_at = item.starts_at + datetime.timedelta(minutes=match.team.match_minutes)
        if match.meeting_at:
            match.meeting_at += shift
        kinds.append("change")
    if item.location and item.location != event.location:
        _note(match, MatchChange.Kind.PLACE, event.location, item.location)
        event.location = item.location[:200]
        kinds.append("change")
    if item.is_cancelled and match.status != Match.Status.CANCELLED:
        _note(match, MatchChange.Kind.CANCEL)
        match.status = Match.Status.CANCELLED
        event.is_cancelled = True
        kinds.append("cancel")
    elif not item.is_cancelled and match.status == Match.Status.CANCELLED:
        _note(match, MatchChange.Kind.RESTORE, after=_when(item.starts_at))
        match.status = Match.Status.SCHEDULED
        event.is_cancelled = False
        kinds.append("change")
    if not kinds:
        return False
    event.changed_at = timezone.now()
    event.version += 1
    event.save()
    aenderung.geaendert(event, vorher, None)
    match.version += 1
    match.save()
    home_games.sync(match)
    if match.asked_at and event.starts_at > timezone.now():
        notify.later(match, "cancel" if "cancel" in kinds else "change")
    return True


def apply(team: Team, items: list[external.Item]) -> dict:
    """Spiele anlegen und ändern; zurück: Zahlen für die Rückmeldung."""
    now = timezone.now()
    names = own_names(team)
    existing = {
        m.remote_key: m
        for m in Match.objects.select_related("event", "team")
        .filter(team=team)
        .exclude(remote_key="")
    }
    seen: set[str] = set()
    created = changed = 0
    for item in items:
        if item.all_day:
            continue  # Spieltage ohne Uhrzeit sind keine Spiele (z. B. Spielfrei, Ferien)
        seen.add(item.key)
        match = existing.get(item.key)
        if match is None:
            if item.starts_at < now or created >= MAX_NEW:
                continue
            _create(team, item, names)
            created += 1
        elif _update(match, item):
            changed += 1
    gone = 0
    for key, match in existing.items():
        if key in seen or match.event.starts_at < now:
            continue
        if match.status == Match.Status.CANCELLED:
            continue
        if not match.changes.filter(kind=MatchChange.Kind.GONE).exists():
            _note(match, MatchChange.Kind.GONE)
            gone += 1
    return {"created": created, "changed": changed, "gone": gone}


def sync(team: Team) -> dict:
    """Eine Mannschaft abrufen; Fehler stehen danach an der Mannschaft."""
    with unit_context(team.organization_id):
        url = url_of(team)
        if not url:
            return {"created": 0, "changed": 0, "gone": 0}
        try:
            items = external.fetch_ical(url)
        except external.ExternalError as exc:
            Team.objects.filter(pk=team.pk).update(
                feed_error=str(exc)[:300], feed_synced_at=timezone.now()
            )
            raise
        with transaction.atomic():
            current = Team.objects.select_for_update().filter(pk=team.pk).first()
            if current is None or url_of(current) != url:
                return {"created": 0, "changed": 0, "gone": 0}
            result = apply(current, items)
            current.feed_error = ""
            current.feed_synced_at = timezone.now()
            current.save(update_fields=["feed_error", "feed_synced_at"])
        return result


def sync_now(team: Team) -> dict:
    """Abruf auf Knopfdruck: höchstens einmal je Minute, Fehler als Rückmeldung."""
    if not team.feed_url:
        raise ValidationError({"feed_url": gettext("Es ist kein Kalenderlink hinterlegt.")})
    if team.feed_synced_at and timezone.now() - team.feed_synced_at < datetime.timedelta(minutes=1):
        raise ValidationError({"feed_url": gettext("Bitte einen Moment warten.")})
    try:
        return sync(team)
    except external.ExternalError as exc:
        raise ValidationError({"feed_url": str(exc)}) from None


def sync_all() -> int:
    """Alle Mannschaften mit Kalenderlink, deren Saison noch läuft (regelmäßiger Lauf)."""
    from .services import today

    with rls_bypass():
        teams = list(
            Team.objects.select_related("organization")
            .exclude(feed_url="")
            .filter(season_end__gte=today())
        )
    total = 0
    for team in teams:
        if not module_on(team.organization, "teams"):
            continue
        try:
            result = sync(team)
            total += result["created"] + result["changed"]
        except external.ExternalError:
            continue
        except Exception:  # noqa: BLE001 – eine Mannschaft darf die anderen nicht aufhalten
            log.exception("Abruf des Spielplans der Mannschaft %s fehlgeschlagen", team.pk)
    return total
