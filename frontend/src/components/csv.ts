// CSV-Dateien im Browser erzeugen.

/** Text, den ein Tabellenprogramm als Formel läse (=, +, -, @, Tab, Wagenrücklauf am Anfang,
 *  auch hinter Leerzeichen), bekommt ein Hochkomma davor; Zahlen bleiben Zahlen (wie
 *  `safe_csv_cell` am Server; Sicherheitsprüfung 01.12.2026, FE-M3). */
export function safeCsvCell(value: string | number): string {
  const text = String(value)
  if (typeof value === 'number') return text
  if (/^\s*[=+\-@\t\r]/.test(text) && !/^\s*-?\d[\d.]*(,\d+)?\s*$/.test(text)) return "'" + text
  return text
}

/** Lädt eine CSV-Datei (Semikolon, mit BOM für Excel) im Browser herunter. */
export function downloadCsv(fileName: string, rows: (string | number)[][]) {
  const text = rows
    .map((r) => r.map((c) => `"${safeCsvCell(c).replace(/"/g, '""')}"`).join(';'))
    .join('\r\n')
  const blob = new Blob(['﻿' + text], { type: 'text/csv;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = fileName
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
