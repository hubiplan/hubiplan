"""Bereiche melden sich bei tieferen Schichten an, statt von ihnen importiert zu werden
(docs/architektur.md). Fehlt eine Anmeldung, fiele eine Prüfung still weg; das hält dieser
Test fest."""

from access import elsewhere, member_lookup, module_gate, modules
from accounts import member_access
from audit import undo
from core import alarm, orgtree
from members import auskunft
from organizations import facts, setup_status, steps
from outbox import rate
from peering import spinoff
from website import upload_grants


def test_zugaenge_ausserhalb_der_rollen_sind_angemeldet():
    assert elsewhere.registered() == ("mcpserver", "oidc", "portal")


def test_auskunft_kennt_die_ki_assistenten():
    assert "ki_assistenten" in auskunft._account_parts


def test_jeder_teil_der_auskunft_ist_angemeldet():
    # Fehlte ein Teil, fehlten der Person still Daten in der Auskunft (Art. 15 DSGVO)
    assert set(auskunft._parts) == {
        "admission",
        "billing",
        "bookings",
        "cards",
        "circulars",
        "competitions",
        "devices",
        "entries",
        "events",
        "expenses",
        "feeproofs",
        "finance",
        "helpers",
        "honors",
        "materials",
        "meetings",
        "music",
        "orders",
        "peering",
        "pinboard",
        "portal",
        "qualifications",
        "registrations",
        "surveys",
        "tabs",
        "teams",
        "training",
        "website",
    }
    assert set(auskunft._account_parts) == {
        "aufgaben",
        "andere_instanzen",
        "beschaeftigung",
        "briefbogen",
        "geräte",
        "ki_assistenten",
        "musik_erinnerungen",
        "nextcloud",
        "vertraulichkeit",
    }
    assert set(auskunft._logins) == {"own", "others"}


def test_hochladelinks_der_assistenten_werden_geprueft():
    assert upload_grants._grant_checks


def test_hochladelink_ohne_pruefung_gilt_nicht(monkeypatch):
    monkeypatch.setattr(upload_grants, "_grant_checks", [])
    assert upload_grants._grant_ok(object()) is False


def test_einrichtungspunkte_und_stundengrenze_sind_angemeldet():
    assert set(setup_status._parts) == set(setup_status.ORDER)
    assert rate._pending


def test_mitgliederzugaenge_sind_bei_den_konten_angemeldet():
    # sonst gälten Konten, die nur einen Mitgliederzugang haben, als verwaist
    assert member_access.registered()


def test_export_fuer_die_ausgliederung_ist_angemeldet():
    assert spinoff._exporter is not None


def test_fachmodule_melden_schalter_und_anbindungen_an():
    assert set(modules._services) == {e.needs_service for e in modules.EXTRAS if e.needs_service}
    assert set(modules._stores) == {e.store for e in modules.EXTRAS if e.store != "org"}
    assert set(modules._org_flags) == {
        "donations_enabled",
        "fee_proofs_enabled",
        "transfers_enabled",
    }


def test_jede_auskunft_an_die_einheiten_ist_angemeldet():
    assert facts.registered() == set(facts.NAMES)


def test_versand_der_alarm_mails_ist_angemeldet():
    assert alarm._sender is not None


def test_modulsperre_und_rueckgaengig_im_protokoll_sind_angemeldet():
    assert module_gate._access_unit is not None
    assert undo._lookup is not None


def test_jeder_ablauf_fuer_die_einheiten_ist_angemeldet():
    assert steps.registered() == set(steps.NAMES)


def test_aemter_in_untereinheiten_und_mitgliedsakten_sind_angemeldet():
    assert elsewhere._office_clubs is not None
    assert member_lookup._person is not None
    assert member_lookup._record is not None


def test_baum_der_einheiten_ist_beim_kern_angemeldet():
    assert orgtree._node is not None
    assert orgtree._scope is not None
    assert orgtree._platform_id is not None


def test_push_der_fachmodule_ist_beim_postausgang_angemeldet():
    # sonst gingen Hinweise an die App still verloren
    from outbox import push

    assert push.registered()


def test_sperren_fuer_rueckgaengig_sind_angemeldet():
    # sonst ließen sich festgeschriebene Rechnungen und Abrechnungen still zurückdrehen
    from changes import tracking

    assert set(tracking._locks) == {"billing.invoice", "billing.invoiceline"}
    assert {f.__module__ for f in tracking._booking_owners} == {"billing.locks", "music.locks"}


def test_ruecknahme_von_aufgaben_prueft_der_aufgabenbereich():
    # sonst dürfte jemand mit Bereichsrechten fremde Aufgabenänderungen zurücknehmen
    from changes import tracking
    from todos.access import undo_problem

    assert tracking._undo_checks == {"todos": undo_problem}


def test_jeder_loeschschritt_der_fachmodule_ist_angemeldet():
    # Fehlte ein Schritt, blieben beim Löschen einer Mitgliedschaft still Daten stehen
    from members import loeschung

    assert set(loeschung._purge_steps) == {
        "billing",
        "feeproofs",
        "orders",
        "registrations",
        "surveys",
        "tabs",
        "teams",
        "training",
    }
    assert set(loeschung._trace_steps) == {
        "admission",
        "bookings",
        "changes",
        "circulars",
        "events",
        "expenses",
        "helpers",
        "music",
        "pinboard",
        "portal",
        "qualifications",
    }
    assert set(loeschung._history_steps) == {
        "competitions",
        "entries",
        "honors",
        "qualifications",
        "website",
    }
    assert set(loeschung._history_left) == {"competitions", "honors", "qualifications"}


def test_jede_quelle_der_offenen_aufgaben_ist_angemeldet():
    # Fehlte eine, verschwänden Aufgaben still aus „Zu erledigen“
    from members import open_tasks

    assert set(open_tasks._sources) == {
        "admission",
        "bank",
        "billing",
        "billing.incoming",
        "bookings",
        "circulars",
        "entries",
        "events",
        "expenses",
        "feeproofs",
        "finance",
        "grants",
        "helpers",
        "meetings",
        "obligations",
        "portal.accounts",
        "portal.requests",
        "privacy",
        "privacy-concept",
        "privacy-pledge",
        "qualifications",
        "todos",
        "website",
    }


def test_aufbewahrung_und_pruefexport_kennen_alle_bestaende():
    # Fehlte eine Anmeldung, blieben Belege über die Frist oder fehlten im GoBD-Export
    from finance import gobd_export, retention

    assert set(retention._holdings) == {"billing", "expenses", "music"}
    assert set(gobd_export._table_sources) == {"billing", "billing.einvoices", "music"}


def test_anschluesse_am_termin_sind_angemeldet():
    # Fehlte einer, zeigte der Termin still weniger oder stieße eine Änderung nichts mehr an
    from events import anschluesse, video

    assert set(anschluesse._details) == {"registration"}
    assert set(anschluesse._related) == {"helpers", "meetings", "website"}
    assert set(anschluesse._rsvp_blockers) == {"registrations"}
    assert set(anschluesse._delete_blockers) == {"registrations"}
    assert set(anschluesse._on_moved) == {"competitions"}
    assert set(anschluesse._on_cancelled) == {"registrations"}
    assert set(anschluesse._on_declined) == {"surveys"}
    assert set(anschluesse._editor_parts) == {"circulars"}
    assert anschluesse._remote_parent is not None
    assert video.raeume() is not None


def test_verbund_und_vorlagen_sind_bei_den_mitgliedern_angemeldet():
    from members import type_usage, verbund

    assert verbund.verbund() is not None
    assert len(type_usage._sources) == 1


def test_speicherplatz_der_ablage_kennt_alle_bereiche_mit_dateien():
    # Fehlte einer, zählte das Speicherbudget dessen Dateien nicht mit, oder das Aufräumen
    # löschte Dateien, die Rückgängig noch zurückholen soll
    from documents import speicher

    assert speicher.usage_names() == {"billing", "materials", "pinboard", "todos"}
    assert set(speicher._kept) == {"changes"}


def test_bezuege_der_aufgaben_sind_angemeldet():
    # Fehlte einer, legte die App Aufgaben ohne Material an oder der Link zur Notenausgabe fehlte
    from todos import bezuege

    assert set(bezuege._links) == {"material"}
    assert set(bezuege._fields) == {"music_url"}


def test_anschluesse_am_material_sind_angemeldet():
    # Fehlten die Ausgaben, ließe sich ausgeliehenes Material löschen und endgültig entfernen
    from materials import anschluesse

    assert set(anschluesse._lent) == {"loans"}
    assert anschluesse.belegung() is not None


def test_angaben_zum_wettbewerb_sind_angemeldet():
    # Fehlte die Meldung, sähe der Ausrichter nicht, dass der Wettbewerb aus einer
    # Ausschreibung an Untereinheiten stammt
    from competitions import angaben

    assert set(angaben._details) == {"from_call"}


def test_wettbewerbstitel_der_mitgliederliste_sind_angemeldet():
    from competitions.awards import title_summary
    from exchange import export

    assert export._titles is title_summary


def test_nachzuegler_bekommen_infoschreiben_ueber_anmeldung():
    from registrations import services

    assert set(services._on_registered) == {"circulars"}


def test_finanzdaten_hoeherer_bereiche_sperren_das_loeschen():
    # Fehlte einer, ließe sich eine Einheit mit Rechnungen oder Auslagen löschen (§ 147 AO)
    from finance import services

    assert set(services._records) == {"billing", "expenses"}


def test_verbund_der_aufgaben_ist_angemeldet():
    from core import verbund as fehler
    from peering import services, transport
    from todos import verbund

    assert verbund.verbund() is not None
    # Dieselben Klassen: Ablehnungen der Aufgaben beantwortet der Verbund mit ihrem Status
    assert services.Refused is fehler.Refused
    assert transport.PeerError is fehler.PeerError


def test_antwortdomain_der_termineinladungen_ist_angemeldet():
    # Fehlte sie, bekämen Einladungen keinen Kalenderteil und Antworten kämen nicht an
    from circulars import inbound
    from events import imip

    assert imip._domains is inbound.domains


def test_rechnungen_sind_bei_der_kasse_angemeldet():
    # Fehlte die Anmeldung, scheiterten Bankabgleich und Quittungen zu Rechnungen
    from billing.models import BillingSettings, Invoice, Mandate
    from finance import rechnungen

    assert rechnungen.rechnungen() is not None
    assert rechnungen.invoice_model() is Invoice
    assert rechnungen.settings_model() is BillingSettings
    assert rechnungen.mandate_model() is Mandate
    assert setup_status._parts["billing"] is not None
