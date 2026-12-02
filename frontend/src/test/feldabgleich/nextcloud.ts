// Erzeugt von scripts/feldabgleich.mjs aus backend/config/feldabgleich, nicht von Hand ändern.
// Echte Antworten des Servers (Demoverein, erfundene Daten). Meldet die Typprüfung
// hier einen Fehler, passen Server und Typ nicht zusammen: den Typ in
// src/api/nextcloud.ts anpassen (oder den Server).
import type { NextcloudClient, NextcloudFilesStatus } from '../../api/nextcloud.ts'

export const clients: (NextcloudClient[])[] = [
 []
]

export const dateien: (NextcloudFilesStatus)[] = [
 {
  "categories": [],
  "name": "",
  "pick": false,
  "store": false,
  "targets": []
 }
]
