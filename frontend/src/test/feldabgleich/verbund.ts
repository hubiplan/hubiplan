// Erzeugt von scripts/feldabgleich.mjs aus backend/config/feldabgleich, nicht von Hand ändern.
// Echte Antworten des Servers (Demoverein, erfundene Daten). Meldet die Typprüfung
// hier einen Fehler, passen Server und Typ nicht zusammen: den Typ in
// src/api/peering.ts anpassen (oder den Server).
import type { PeeringOverview, SpinOffs, SsoAccount } from '../../api/peering.ts'

export const ausgruendungen: (SpinOffs)[] = [
 {
  "checklist": {
   "keep": [
    {
     "key": "privacy",
     "label": "Die Datenschutzhinweise des Vereins nennen die neue Instanz."
    },
    {
     "key": "processing",
     "label": "Die Auftragsverarbeitung mit dem Betreiber der neuen Instanz ist geregelt."
    }
   ],
   "move": [
    {
     "key": "statute",
     "label": "Der Wechsel der Mitglieder ist nach der Satzung beschlossen (z. B. Mitgliederversammlung) und den Mitgliedern mitgeteilt."
    },
    {
     "key": "processing",
     "label": "Die Übergabe der Mitgliederdaten an die neue Einheit ist geregelt."
    }
   ]
  },
  "spin_offs": []
 }
]

export const sso_konto: (SsoAccount)[] = [
 {
  "accounts": [],
  "linkable": [],
  "links": [],
  "login_enabled": false
 }
]

export const ueberblick: (PeeringOverview)[] = [
 {
  "can_join": false,
  "can_offer": false,
  "couplings": [],
  "enabled": false,
  "instance": null
 }
]
