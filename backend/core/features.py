"""Funktionen der Schnittstellen für Webseite und App (konzepte/releases.md, R7).

Webseite und App fragen ``features`` in der Selbstauskunft ab und schalten danach frei,
statt eine bestimmte HUBIplan-Version vorauszusetzen. Innerhalb von ``v1`` kommen nur Namen
hinzu, keiner verschwindet. Wer der Schnittstelle etwas hinzufügt, das Webseite oder App
nutzen sollen, trägt hier einen Namen ein und in docs/versionen.md, seit wann es ihn gibt.
"""

# /api/app/v1/instance/
APP_FEATURES: dict[str, str] = {
    "rechte-stufen": "Rechte je Bereich als „lesen“ (….view) und „bearbeiten“ (….edit)",
    "app-verwaltung": "Verwaltung in der App (admin/)",
    "app-senden": "Senden aus der App (send/)",
    "app-sprache": "Sprache je Konto (me/language/)",
    "app-passkey": "Anmelden mit Passkey (passkey/begin/, passkey/; nutzbar laut passkey)",
    "app-nur-verwaltung": "App für Konten ohne Mitgliederbereich, die etwas verwalten (me/ admin)",
    "app-leitung": "Eigene Leitungen, auch für Mitarbeitende (me/ leading, /api/leading/)",
    "app-push-verwaltung": "Push für die Verwaltung (t = admin, devices/current/push/admin/)",
    "app-pruefwert": "Verbindungscode mit Prüfwert der App (anmelden?challenge=, pair/ verifier)",
}

# /api/public/site/v1/instance/
SITE_FEATURES: dict[str, str] = {
    "designpakete": "Designpakete (<key>/design/<paket>/)",
    "chronik-zeitleiste": "Chronik als Zeitleiste (timeline, timeline_newest_first)",
    "bildunterschriften": "Bildunterschriften je Text (show_captions)",
    "ergebnisse": "Wettbewerbsergebnisse (<key>/results/)",
}


def app_features() -> list[str]:
    return sorted(APP_FEATURES)


def site_features() -> list[str]:
    return sorted(SITE_FEATURES)
