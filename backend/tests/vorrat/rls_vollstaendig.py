"""Gemeinsame Testvoraussetzungen, vorher in test_rls_vollstaendig.py."""

# Tabellen mit organization_id ohne Zeilenschutz, je mit Grund. Nur mit Begründung erweitern.
OHNE_RLS = {
    "organizations_organization": "die Einheiten selbst (Spalte der übergeordneten Einheit); "
    "Zugriff über die Rechteprüfung",
    "organizations_instanceaddress": "Adresse → Verein wird vor jeder Anmeldung aufgelöst",
    "organizations_imprint": "Impressum, öffentlich und vor der Anmeldung lesbar",
    "organizations_sociallink": "öffentliche Links der Vereinswebseite",
    "portal_loginlink": "Anmeldelink wird ohne Sitzung über seinen Schlüssel gefunden",
    "core_datakey": "Schlüsselverwaltung der Feldverschlüsselung, unterhalb des Zeilenschutzes",
    "core_datakeyrotation": "Schlüsselwechsel, Systemaufgabe über alle Vereine",
    "finance_gobd_freigabe": "Freigaben der Festschreibung; die Rolle der Anwendung hat darauf "
    "keinerlei Rechte (finance 0032), nur die Funktionen der Datenbank",
}
