"""Wächter: Der Demoverein „Schützenverein Musterstadt“ zeigt jedes Modul mit Daten.

Auf dem Testserver soll sich jedes Modul mit Inhalt prüfen lassen (Ralf 09.12.2026). Module mit
eigenem Code-Bereich zählt ``module_counts`` (wie die Vorschau beim Ausschalten); für Module
ohne eigenen Bereich steht hier, woran man ihre Daten erkennt. Kommt ein Modul dazu, schlägt
der Test fehl, bis ``demodaten/module.py`` Daten dafür anlegt und hier eine Prüfung steht.
"""

import io

import pytest
from django.core.management import call_command

from access.models import Employment
from access.modules import MODULES, module_counts
from billing.models import Invoice, WorkHourRule
from competitions.models import Competition
from demodaten import korps as demo_korps
from entries.models import Entry
from events.models import Ride
from finance.models import Donation, Grant, Reserve
from materials.models import MaterialItem
from memberaccess.models import PortalAccess
from members.models import HonoraryTitleAward
from music.models import Musician, Performance, Piece
from organizations.models import Organization
from teams.models import Match
from training.models import PunchCard, ShootingEntry, TrainingSession
from website.content_models import TIMELINE_SLUG, WebsiteText
from website.models import SocialPost, Website

pytestmark = [pytest.mark.django_db, pytest.mark.langsam]

# Module ohne eigenen Code-Bereich: woran man ihre Daten im Demoverein erkennt
PROBES = {
    "awards": lambda c: HonoraryTitleAward.objects.filter(organization=c).count(),
    "workhours": lambda c: WorkHourRule.objects.filter(organization=c).count(),
    "rides": lambda c: Ride.objects.filter(organization=c).count(),
    "punchcards": lambda c: PunchCard.objects.filter(organization=c).count(),
    "material": lambda c: MaterialItem.objects.filter(organization=c, kind="material").count(),
    "infrastructure": lambda c: MaterialItem.objects.filter(
        organization=c, kind="facility"
    ).count(),
    "shooting": lambda c: ShootingEntry.objects.filter(organization=c).count(),
    "scores": lambda c: Piece.objects.filter(organization=c).count(),
    "performances": lambda c: Performance.objects.filter(organization=c).count(),
    "music": lambda c: Musician.objects.filter(organization=c).count(),
    "entries": lambda c: Entry.objects.filter(organization=c).count(),
    "chronicle": lambda c: sum(
        1
        for t in WebsiteText.objects.filter(organization=c).exclude(timeline=[])
        if t.timeline or t.slug == TIMELINE_SLUG
    ),
    "website": lambda c: Website.objects.filter(organization=c).count(),
    "social": lambda c: SocialPost.objects.filter(organization=c).count(),
    "tax": lambda c: Reserve.objects.filter(organization=c).count(),
    "donations": lambda c: Donation.objects.filter(organization=c).count(),
    "grants": lambda c: Grant.objects.filter(organization=c).count(),
    "billing": lambda c: Invoice.objects.filter(organization=c).count(),
    "portal": lambda c: PortalAccess.objects.filter(organization=c).count(),
    "staff": lambda c: Employment.objects.filter(organization=c).count(),
}
# Anbindungen: Zugangsschlüssel für KI und fremde Programme legt der Demoverein bewusst nicht an
OHNE_DEMODATEN = {"mcp", "api"}


def _seed() -> Organization:
    call_command("seed_demoverein", password="Test-Passwort-123", stdout=io.StringIO())
    return Organization.objects.get(name=demo_korps.CLUB_NAME)


def _leer(club) -> list[str]:
    ids = [m.id for m in MODULES if "club" in m.org_types and m.id not in OHNE_DEMODATEN]
    counts = module_counts(club, ids)
    leer = []
    for module_id in ids:
        if module_id in counts:
            n = counts[module_id]
        elif module_id in PROBES:
            n = PROBES[module_id](club)
        else:
            leer.append(f"{module_id}: keine Prüfung in PROBES")
            continue
        if not n:
            leer.append(f"{module_id}: keine Daten")
    return leer


def test_jedes_modul_ist_an_und_hat_daten():
    club = _seed()
    aus = [m.id for m in MODULES if "club" in m.org_types and m.id not in club.enabled_modules]
    assert not aus, f"Module im Demoverein aus: {aus}"
    leer = _leer(club)
    assert not leer, f"Demodaten fehlen (demodaten/module.py ergänzen): {leer}"


@pytest.mark.django_db(False)
def test_ausnahmen_und_pruefungen_passen_zum_modulverzeichnis():
    ids = {m.id for m in MODULES}
    assert OHNE_DEMODATEN <= ids
    assert set(PROBES) <= ids
    # Eine Prüfung nur für Module ohne eigenen Bereich (sonst zählt module_counts)
    assert not [m.id for m in MODULES if m.apps and m.id in PROBES]


def test_wiederholbar_ohne_doppelte_daten():
    club = _seed()
    before = {
        "spiele": Match.objects.filter(organization=club).count(),
        "proben": TrainingSession.objects.filter(organization=club, kind="rehearsal").count(),
        "wettbewerbe": Competition.objects.filter(organization=club).count(),
        "spenden": Donation.objects.filter(organization=club).count(),
    }
    call_command("seed_demoverein", password="Test-Passwort-123", stdout=io.StringIO())
    after = {
        "spiele": Match.objects.filter(organization=club).count(),
        "proben": TrainingSession.objects.filter(organization=club, kind="rehearsal").count(),
        "wettbewerbe": Competition.objects.filter(organization=club).count(),
        "spenden": Donation.objects.filter(organization=club).count(),
    }
    assert after == before
