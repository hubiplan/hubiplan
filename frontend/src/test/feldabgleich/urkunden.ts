// Erzeugt von scripts/feldabgleich.mjs aus backend/config/feldabgleich, nicht von Hand ändern.
// Echte Antworten des Servers (Demoverein, erfundene Daten). Meldet die Typprüfung
// hier einen Fehler, passen Server und Typ nicht zusammen: den Typ in
// src/api/certificates.ts anpassen (oder den Server).
import type { CertificateTemplate } from '../../api/certificates.ts'

export const vorlagen: (CertificateTemplate[])[] = [
 [
  {
   "has_background": false,
   "heading": "Urkunde",
   "id": 2,
   "landscape": false,
   "name": "Vereinsmeisterschaft",
   "place_line": "",
   "show_logo": true,
   "signers": [
    {
     "function": "1. Vorsitzender",
     "name": "Max Muster"
    }
   ],
   "text": "{verein}\nverleiht\n# {name}\n{einheit}\nbeim {wettbewerb} am {datum}\nin der {wertung}{mit_wert}\nden\n# {platz}. Platz\n{titel}"
  }
 ]
]
