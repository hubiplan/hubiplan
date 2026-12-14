"""Abfrage-Wächter (Leistung 14.12.2026): Häufig geladene Listen dürfen nicht je Eintrag neue
Datenbankabfragen stellen. Jede Prüfung zählt die Abfragen einer Anfrage mit wenigen und mit
vielen Einträgen; wächst die Zahl mit den Einträgen, ist eine Einzelabfrage zurückgekehrt."""

import datetime

import pytest
from django.db import connection
from django.test.utils import CaptureQueriesContext
from django.utils import timezone

from access.models import Role
from core.tenancy import rls_bypass, tenant_context
from events.models import Event
from finance.models import Account, Booking
from members.models import MemberType
from organizations.models import Department
from tests.vorrat.todos import create, url
from tests.vorrat.todos import patch as change

from .factories import give_role, make_user

pytestmark = pytest.mark.django_db

WENIGE, VIELE = 2, 8


def abfragen(client, adresse) -> int:
    client.get(adresse)  # Sitzung und einmalige Vorbereitungen nicht mitzählen
    with CaptureQueriesContext(connection) as q:
        antwort = client.get(adresse)
    assert antwort.status_code == 200, antwort.content
    return len(q)


def untereinheiten(org, bis, vorne):
    """Legt Untereinheiten an, bis ``org`` ``bis`` Stück hat."""
    da = Department.objects.filter(organization=org).count()
    return [
        Department.objects.create(organization=org, name=f"{vorne} {i}") for i in range(da, bis)
    ]


def termin(org):
    org.enabled_modules = [*org.enabled_modules, "events"]
    org.save(update_fields=["enabled_modules"])
    with tenant_context(org.pk):
        return Event.objects.create(
            organization=org,
            title="Versammlung",
            starts_at=timezone.now(),
            ends_at=timezone.now() + datetime.timedelta(hours=1),
            visibility="members",
        )


def waechst_nicht(messen, toleranz=0):
    """``messen(n)`` legt bis zu ``n`` Einträge an und zählt die Abfragen."""
    wenige = messen(WENIGE)
    viele = messen(VIELE)
    assert viele - wenige <= toleranz, f"{wenige} Abfragen bei {WENIGE}, {viele} bei {VIELE}"


class TestAbfrageWaechter:
    def test_untereinheiten(self, api, orgs, board_a):
        org, c = orgs["a"], api(board_a)

        def messen(n):
            untereinheiten(org, n, "Zug")
            return abfragen(c, f"/api/orgs/{org.pk}/departments/")

        # Früher je Untereinheit die ganze Kette nach oben; erlaubt bleibt höchstens eine
        # Abfrage je Untereinheit.
        waechst_nicht(messen, toleranz=VIELE - WENIGE)

    def test_briefboegen(self, api, orgs, board_a):
        org, c = orgs["a"], api(board_a)

        def messen(n):
            for d in untereinheiten(org, n, "Zug"):
                give_role(board_a, org, name=f"Leitung {d.name}")
            return abfragen(c, "/api/me/letterheads/")

        waechst_nicht(messen)

    def test_aufgaben_empfaengerauswahl(self, api, orgs, board_a):
        org, c = orgs["a"], api(board_a)

        def messen(n):
            for d in untereinheiten(org, n, "Abteilung"):
                with rls_bypass():
                    Role.all_objects.create(organization=org, department=d, name="Leitung")
            return abfragen(c, url(org) + "choices/")

        # Früher je Untereinheit Rollen, Kandidaten und Sitzungsvariablen einzeln. Je Konto,
        # das Aufgaben sehen darf, bleibt bewusst eine eigene Rechteprüfung.
        waechst_nicht(messen)

    def test_aufgabenliste(self, api, orgs, board_a):
        org, c = orgs["a"], api(board_a)
        leser = make_user("aufgaben-lesen@example.org")
        give_role(leser, org, permissions=["todos.view"], name="Aufgaben lesen")
        angelegter_termin = termin(org)
        angelegt = []

        def messen(n):
            while len(angelegt) < n:
                todo = create(api, board_a, org, event=angelegter_termin.pk)
                shares = [{"user": leser.pk, "level": "view"}]
                assert change(api, board_a, org, todo, shares=shares).status_code == 200
                angelegt.append(todo)
            return abfragen(c, url(org))

        # Je geteilter Aufgabe bleibt die Abfrage ihrer Freigabeliste. Früher kamen je Aufgabe
        # Termin, Kontenprüfung und Freigaben jedes Kontos dazu.
        waechst_nicht(messen, toleranz=VIELE - WENIGE)

    def test_offene_aufgaben(self, api, orgs, board_a):
        org, c = orgs["a"], api(board_a)

        def messen(n):
            untereinheiten(org, n, "Gruppe")
            return abfragen(c, f"/api/orgs/{org.pk}/open-tasks/")

        waechst_nicht(messen)

    def test_mitgliedsarten(self, api, orgs, board_a):
        org, c = orgs["a"], api(board_a)

        def messen(n):
            with tenant_context(org.pk):
                da = MemberType.objects.filter(organization=org).count()
                for i in range(da, n):
                    MemberType.objects.create(organization=org, name=f"Art {i}")
            return abfragen(c, f"/api/orgs/{org.pk}/member-types/")

        # Früher je Art eine Zählung für jeden Verweis auf Mitgliedsarten (über 30 Abfragen je
        # Art im Demoverein), jetzt eine Abfrage je Verweis für alle Arten.
        waechst_nicht(messen)

    def test_kassenbuch_seiten(self, api, orgs, board_a):
        """Das Kassenbuch blättert erst über die Nummern und lädt dann nur die Seite: Reihenfolge,
        Seiten und Filter bleiben, die Abfragen wachsen nicht mit den Buchungen."""
        org, c = orgs["a"], api(board_a)
        org.enabled_modules = sorted({*(org.enabled_modules or []), "finance"})
        org.save(update_fields=["enabled_modules"])
        tag = datetime.date(2025, 3, 1)
        with tenant_context(org.pk):
            konto = Account.objects.create(organization=org, name="Bank", opening_date=tag)

        def messen(n):
            with tenant_context(org.pk):
                da = Booking.objects.filter(organization=org).count()
                for i in range(da, n):
                    Booking.objects.create(
                        organization=org,
                        account=konto,
                        year=2025,
                        number=i + 1,
                        date=tag + datetime.timedelta(days=i % 3),
                        kind="income",
                        amount="1.00",
                        text=f"Spende {i + 1}",
                    )
            return abfragen(c, f"/api/orgs/{org.pk}/finance/bookings/")

        waechst_nicht(messen)
        adresse = f"/api/orgs/{org.pk}/finance/bookings/?page_size=3"
        seiten = [c.get(f"{adresse}&page={s}").json() for s in (1, 2, 3)]
        nummern = [b["number"] for seite in seiten for b in seite["results"]]
        # Neueste zuerst, bei gleichem Tag die höhere Nummer zuerst
        assert nummern == [6, 3, 8, 5, 2, 7, 4, 1]
        assert seiten[0]["count"] == VIELE and seiten[2]["next"] is None
        art = c.get(f"/api/orgs/{org.pk}/finance/bookings/?art=expense").json()
        assert art["count"] == 0 and art["results"] == []
