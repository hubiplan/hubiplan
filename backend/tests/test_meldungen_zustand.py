"""Zustandswechsel einer Meldung an einer Stelle (entries/zustand.py): erlaubte Wechsel als
Tabelle, frisch gelesen unter Zeilensperre (Bericht Entwurfsmuster M-4; alles erfunden)."""

import pytest
from rest_framework.exceptions import ValidationError

from audit.models import AuditEntry
from entries import zustand
from entries.models import Call, Entry

pytestmark = pytest.mark.django_db
S = Entry.Status


@pytest.fixture
def meldung(orgs):
    org = orgs["a"]
    call = Call.objects.create(organization=org, title="Pokal", organizer="Bezirk")
    return Entry.objects.create(organization=org, call=call, status=S.SUBMITTED)


@pytest.mark.parametrize(
    ("art", "von", "nach"),
    [
        ("bestaetigen", S.SUBMITTED, S.CONFIRMED),
        ("bestaetigung_zuruecknehmen", S.CONFIRMED, S.SUBMITTED),
        ("zurueckgeben", S.SUBMITTED, S.RETURNED),
        ("zurueckgeben", S.CONFIRMED, S.RETURNED),
        ("rueckfrage_beantwortet", S.RETURNED, S.SUBMITTED),
        ("wieder_oeffnen", S.WITHDRAWN, S.DRAFT),
    ],
)
def test_erlaubte_wechsel(orgs, meldung, art, von, nach):
    Entry.objects.filter(pk=meldung.pk).update(status=von)
    entry = zustand.wechsle(orgs["a"], None, meldung, art)
    assert entry.status == nach
    assert Entry.objects.get(pk=meldung.pk).status == nach


def test_jeder_wechsel_lehnt_alle_anderen_ausgangszustaende_ab(orgs, meldung):
    for art, w in zustand.WECHSEL.items():
        for von in set(S.values) - w.von:
            Entry.objects.filter(pk=meldung.pk).update(status=von)
            with pytest.raises(ValidationError):
                zustand.wechsle(orgs["a"], None, meldung, art)
            assert Entry.objects.get(pk=meldung.pk).status == von, art


def test_veralteter_stand_wird_frisch_gelesen(orgs, meldung):
    """Zwei Personen haben dieselbe abgegebene Meldung offen: Die erste bestätigt, die zweite
    zieht mit ihrem alten Stand nach. Die zweite wird abgewiesen, statt still zu überschreiben."""
    alt = Entry.objects.get(pk=meldung.pk)
    zustand.wechsle(orgs["a"], None, meldung, "bestaetigen", confirmed_note="passt")
    assert alt.status == S.SUBMITTED
    with pytest.raises(ValidationError):
        zustand.wechsle(orgs["a"], None, alt, "bestaetigen")
    frisch = Entry.objects.get(pk=meldung.pk)
    assert (frisch.status, frisch.confirmed_note) == (S.CONFIRMED, "passt")


def test_wechsel_wird_protokolliert(orgs, meldung):
    zustand.wechsle(orgs["a"], None, meldung, "zurueckgeben", question="Geburtsdatum fehlt")
    eintrag = AuditEntry.objects.filter(object_id=str(meldung.pk)).latest("pk")
    assert eintrag.changes["Zustand"] == ["abgegeben", "Rückfrage"]
    assert eintrag.changes["Rückfrage des Veranstalters"] == [None, "Geburtsdatum fehlt"]
