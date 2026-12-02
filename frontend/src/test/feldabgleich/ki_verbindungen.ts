// Erzeugt von scripts/feldabgleich.mjs aus backend/config/feldabgleich, nicht von Hand ändern.
// Echte Antworten des Servers (Demoverein, erfundene Daten). Meldet die Typprüfung
// hier einen Fehler, passen Server und Typ nicht zusammen: den Typ in
// src/api/mcp.ts anpassen (oder den Server).
import type { McpConnections } from '../../api/mcp.ts'

export const verbindungen: (McpConnections)[] = [
 {
  "address": "http://localhost:5173/api/mcp/verein/",
  "connections": [],
  "enabled": true
 }
]
