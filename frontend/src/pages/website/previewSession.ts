// Merker „Vorschau der Webseite ist verbunden“ je Tab. Der Schlüssel enthält den öffentlichen
// Schlüssel der Webseite; beim Abmelden fällt er weg (Sicherheitsprüfung 13.12., niedrig 10).
const PREFIX = 'hubiplan.webseite.vorschau.'

export function previewKey(publicKey: string): string {
  return PREFIX + publicKey
}

export function forgetPreviewSessions(): void {
  try {
    for (const key of Object.keys(sessionStorage)) {
      if (key.startsWith(PREFIX)) sessionStorage.removeItem(key)
    }
  } catch {
    // ohne Speicher gibt es nichts zu vergessen
  }
}
