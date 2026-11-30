"""Sicherheitsprüfung 29.11.2026, Paket 2: Exporte und Schutz in der Datenbank."""

from __future__ import annotations

import datetime

import pytest
from django.db import DatabaseError, IntegrityError, connection, transaction

from core.csvsafe import safe_csv_cell
from core.tenancy import get_rls, rls_bypass, set_rls, tenant_context
from organizations.models import Organization

from .factories import make_website
from .verbund_netz import app_role

pytestmark = pytest.mark.django_db
postgres = pytest.mark.skipif(
    connection.vendor != "postgresql", reason="Auslöser gibt es nur unter PostgreSQL"
)


def _fails(fn, exc=DatabaseError) -> bool:
    try:
        with transaction.atomic():
            fn()
    except exc:
        return True
    return False


def _refill(pk) -> None:
    """Inhalt direkt in der Datenbank wieder einsetzen (am verschlüsselten Feld vorbei)."""
    with connection.cursor() as cur:
        cur.execute(
            "UPDATE audit_auditentry SET changes = '{\"Name\": 1}'::jsonb WHERE id = %s", [pk]
        )


# --- H-12: Formeln in CSV-Dateien ---


@pytest.mark.parametrize(
    "value",
    ["=1+1", " =1+1", "\t=1+1", "\r=1", "+49 Anruf", "-Rabatt", "@SUMME(A1)", "\n=1"],
)
def test_csv_formeln_werden_entschaerft(value):
    assert safe_csv_cell(value) == "'" + value


@pytest.mark.parametrize("value", ["-12,50", "+3", "1.234,56", "Erika", "", 7, None])
def test_csv_zahlen_und_text_bleiben(value):
    assert safe_csv_cell(value) == value


def test_listen_csv_ohne_formel():
    from entries.documents import rows_csv

    data = rows_csv([["Name"], ['=HYPERLINK("http://example.org")'], ["-5"]]).decode("utf-8-sig")
    assert "'=HYPERLINK" in data
    assert "\n-5" in data.replace("\r", "")


# --- H-10: versiegelte Protokolleinträge ---


def _versiegelt(club, user):
    from audit.chain import seal
    from audit.log import record
    from audit.models import AuditEntry

    with tenant_context(club.pk):
        record(club, user, "update", club, {"Name": ["Alt", "Neu"]})
    seal(club.pk)
    with rls_bypass():
        return AuditEntry.objects.filter(organization=club).order_by("-seq").first()


@postgres
def test_versiegelt_nur_leeren_wie_die_loeschfristen(orgs, board_a):
    from audit.chain import verify
    from audit.models import AuditEntry

    club = orgs["a"]
    entry = _versiegelt(club, board_a)
    rows = AuditEntry.objects.filter(pk=entry.pk)
    with rls_bypass():
        # Umbenennen ohne Leeren, Leeren mit Inhalt, Umbenennen in etwas Beliebiges: nein
        assert _fails(lambda: rows.update(object_repr="Unauffällig"), IntegrityError)
        assert _fails(lambda: rows.update(cleared=True), IntegrityError)
        assert _fails(
            lambda: rows.update(changes={}, cleared=True, object_repr="Unauffällig"),
            IntegrityError,
        )
        # Wie die Löschfristen: ja, und danach bleibt der Eintrag leer
        rows.update(changes={}, cleared=True, object_repr="anonymisiert")
        assert _fails(lambda: _refill(entry.pk), IntegrityError)
        assert _fails(lambda: rows.update(cleared=False), IntegrityError)
    assert verify(club.pk)["ok"]


@postgres
def test_versiegelt_loeschen_nur_mit_der_einheit(orgs, board_a):
    from audit.models import AuditEntry
    from finance import gobd

    club = orgs["a"]
    entry = _versiegelt(club, board_a)
    rows = AuditEntry.objects.filter(pk=entry.pk)
    with rls_bypass():
        assert _fails(rows.delete, IntegrityError)
        assert rows.exists()

        def mit_freigabe():
            gobd.release_unit(club.pk)
            rows.delete()

        assert not _fails(mit_freigabe)
        assert not rows.exists()


# --- H-11: Festschreibung nur vorwärts ---


@postgres
def test_festschreibung_laesst_sich_nicht_zuruecknehmen(orgs):
    club = orgs["a"]
    rows = Organization.objects.filter(pk=club.pk)
    rows.update(finance_locked_until=datetime.date(2025, 6, 30))
    assert _fails(lambda: rows.update(finance_locked_until=None), IntegrityError)
    assert _fails(
        lambda: rows.update(finance_locked_until=datetime.date(2025, 1, 31)), IntegrityError
    )
    rows.update(finance_locked_until=datetime.date(2025, 12, 31))
    assert rows.get().finance_locked_until == datetime.date(2025, 12, 31)
    # Andere Felder bleiben änderbar
    rows.update(name="Schützenverein Musterstadt")


# --- M-10: Designpakete der Installation und Freigaben ---


@postgres
def test_einheit_schreibt_keine_designpakete_der_installation(orgs):
    from website.models import DesignPackage

    club, fremd = orgs["a"], orgs["b"]
    own_site = make_website(club, public_key="eigen-1129")
    other_site = make_website(fremd, public_key="fremd-1129")
    with rls_bypass():
        pkg = DesignPackage.objects.create(key="gemeinsam", label="Gemeinsam")
        pkg.websites.add(other_site)

    def anlegen():
        DesignPackage.objects.create(key="eingeschleust", label="X")

    def aendern():
        DesignPackage.objects.filter(pk=pkg.pk).update(label="Geändert")

    with app_role(), tenant_context(club.pk):
        assert DesignPackage.objects.filter(pk=pkg.pk).exists()  # lesen ja
        assert _fails(anlegen)
        assert _fails(aendern)
        # Freigaben fremder Webseiten weder sehen noch löschen
        assert list(pkg.websites.all()) == []
        pkg.websites.remove(other_site)
        own = DesignPackage.objects.create(key="eigen", label="Eigen", organization=club)
        own.websites.add(own_site)
        assert list(own.websites.all()) == [own_site]
    with rls_bypass():
        assert list(pkg.websites.all()) == [other_site]
        assert DesignPackage.objects.get(pk=pkg.pk).label == "Gemeinsam"


# --- M-11: Bankzugänge nicht im Änderungsverlauf ---


def test_bankzugang_nicht_im_aenderungsverlauf():
    from changes.tracking import IGNORE, classify
    from finance.models import BankAccess, BankTask

    assert classify(BankAccess)[0] == IGNORE
    assert classify(BankTask)[0] == IGNORE


# --- H-07: Jobs beginnen ohne Kontext einer Einheit ---


def test_job_beginnt_ohne_kontext(orgs):
    from types import SimpleNamespace

    from config.celery import _clean_rls

    set_rls(org_id=orgs["a"].pk)
    _clean_rls(task=SimpleNamespace(request=SimpleNamespace(is_eager=True)))
    assert get_rls().org_id == orgs["a"].pk  # sofort ausgeführt: Kontext des Aufrufers
    _clean_rls(task=SimpleNamespace(request=SimpleNamespace(is_eager=False)))
    assert get_rls().org_id is None and not get_rls().bypass
