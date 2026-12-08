"""Ist ein Modul aus, antwortet keiner seiner Pfade (Prüfung der Modularisierung 08.12.2026, T4).

Ein Modul nennt die Django-Bereiche, die ganz zu ihm gehören (``Module.apps``). Für jedes
solche Modul ruft ein Vorstand mit allen Rechten im Demoverein jeden GET-Pfad dieser Bereiche
auf, der die Einheit (``org_id``) oder den eigenen Zugang zum Mitgliederbereich
(``access_id``) braucht: einmal mit eingeschaltetem Modul, einmal ausgeschaltet. Was mit Modul
2xx liefert, muss ohne Modul mit 401/403/404 antworten. So fällt ein neuer Pfad auf, der das
Modul vergisst (wie M-06 der Sicherheitsprüfung vom 29.11.2026: Buchungen im
Mitgliederbereich). Begründete Ausnahmen stehen in ``AUSNAHMEN``.
"""

import io
import re

import pytest
from django.core.management import call_command
from django.test import Client
from django.urls import URLPattern, URLResolver, get_resolver

from access.modules import MODULE_IDS, MODULES, without_dependents
from core.tenancy import rls_bypass
from organizations.models import Organization

from .factories import give_portal_access, give_role, make_user

ABGELEHNT = {401, 403, 404, 405}
# Muster der Route → Grund, warum sie ohne das Modul antworten darf. Nur mit Grund ergänzen.
AUSNAHMEN: dict[str, str] = {
    "api/orgs/<int:org_id>/open-tasks/": (
        "offene Aufgaben aller Bereiche der Einheit; jeder Bereich meldet nur mit seinem Modul"
    ),
    "api/portal/<int:access_id>/results/": (
        "„Meine Ergebnisse“ antwortet ohne Modul bewusst leer, App-Stände fragen immer"
    ),
}

_PARAM = re.compile(r"<(?:\w+:)?(\w+)>|\(\?P<(\w+)>[^)]*\)")


def _walk(resolver, prefix=""):
    for p in resolver.url_patterns:
        if isinstance(p, URLResolver):
            yield from _walk(p, prefix + str(p.pattern))
        elif isinstance(p, URLPattern):
            yield prefix + str(p.pattern), p


def _bereich(p: URLPattern) -> str:
    cb = p.callback
    cls = getattr(cb, "cls", None) or getattr(cb, "view_class", None) or cb
    return (getattr(cls, "__module__", "") or "").split(".")[0]


def _routen(apps: tuple[str, ...]):
    for pattern, p in _walk(get_resolver()):
        if not pattern.startswith("api/") or "(?P<format>" in pattern:
            continue
        if _bereich(p) not in apps:
            continue
        names = {a or b for a, b in _PARAM.findall(pattern)}
        # Pfade ohne Einheit (``api/me/…``, Anmeldung der KI, Beschreibung der API) gehören
        # keiner Einheit und damit keinem Modul
        if not names or not names <= {"org_id", "access_id"}:
            continue
        if any(ch in _PARAM.sub("", pattern) for ch in "()[]*+?|{}$^\\"):
            continue
        yield pattern


def _url(pattern: str, org_id: int, access_id: int) -> str:
    values = {"org_id": org_id, "access_id": access_id}
    return "/" + _PARAM.sub(lambda m: str(values[m.group(1) or m.group(2)]), pattern)


@pytest.fixture
def verein(db, settings, tmp_path):
    from memberaccess.models import PortalAccess
    from members.models import Membership

    settings.PRIVATE_ROOT = tmp_path / "private"
    settings.CELERY_TASK_ALWAYS_EAGER = True
    call_command("seed_demoverein", password="Erfunden-Passwort-1", stdout=io.StringIO())
    club = Organization.objects.filter(type="club").order_by("-pk").first()
    with rls_bypass():
        club.enabled_modules = sorted(MODULE_IDS)
        club.released_modules = sorted(MODULE_IDS)
        club.save()
        user = make_user("modul-aus@example.org")
        give_role(user, club)
        membership = Membership.objects.filter(organization=club).first()
        PortalAccess.objects.filter(membership=membership).delete()
    access = give_portal_access(club, membership, user)
    return club, user, access


@pytest.mark.django_db(transaction=True)
def test_pfade_eines_ausgeschalteten_moduls_antworten_nicht(verein):
    club, user, access = verein
    client = Client()
    client.force_login(user)
    alle = set(MODULE_IDS)
    offen = []
    geprueft = 0
    for modul in MODULES:
        if not modul.apps:
            continue
        routen = [r for r in _routen(modul.apps) if r not in AUSNAHMEN]
        with rls_bypass():
            club.enabled_modules = sorted(alle)
            club.save(update_fields=["enabled_modules"])
        an = {r for r in routen if 200 <= client.get(_url(r, club.pk, access.pk)).status_code < 300}
        with rls_bypass():
            club.enabled_modules = sorted(without_dependents(alle - {modul.id}))
            club.save(update_fields=["enabled_modules"])
        for r in sorted(an):
            geprueft += 1
            status = client.get(_url(r, club.pk, access.pk)).status_code
            if status not in ABGELEHNT:
                offen.append(f"{modul.id}: {r} → {status}")
    assert geprueft > 50, f"zu wenige Pfade geprüft ({geprueft})"
    assert not offen, "Pfade antworten ohne ihr Modul:\n" + "\n".join(offen)


def test_ausnahmen_gibt_es_noch():
    alle = {r for m in MODULES if m.apps for r in _routen(m.apps)}
    assert set(AUSNAHMEN) <= alle, set(AUSNAHMEN) - alle
