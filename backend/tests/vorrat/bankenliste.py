"""Erfundene Bankenliste im Aufbau der Liste der DK (nur Musterbanken und Beispieladressen)."""

KOPF = (
    "Nr.;BLZ;BIC;Institut;Ort;RZ;Organisation;HBCI-Zugang DNS;HBCI- Zugang     IP-Adresse;"
    "HBCI-Version;PIN/TAN-Zugang URL;Version;Datum letzte Änderung"
)
MUSTER = "https://fints.musterbank.example/pintan"
ZEILEN = [
    f"1;99000001;MUSTDEXXXXX;Musterbank;Musterstadt;RZ;X;;;;{MUSTER};FinTS V3.0;",
    f"2;99000001;MUSTDEXXXXX;Musterbank Filiale;Musterdorf;RZ;X;;;;{MUSTER};FinTS V3.0;",
    ";;;;;;;;;;;;",
    "3;99000002;;Bank ohne PIN/TAN;Beispielort;RZ;X;;;;;;",
    "4;;;Ohne Bankleitzahl;Nirgendwo;RZ;X;;;;https://ohne.example/fints;;",
    "5;99000003;;Unsichere Bank;Beispielort;RZ;X;;;;http://unsicher.example/fints;;",
    "6;99000004;;Sparkasse Ödland;Größenstadt;RZ;X;;;;https://fints.oedland.example/;;",
]
