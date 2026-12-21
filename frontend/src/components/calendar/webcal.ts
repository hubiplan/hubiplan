/** Abo-Link für Kalender-Apps: „webcal://“ öffnet direkt den Abo-Dialog (iPhone, Mac, Outlook). */
export function webcalUrl(url: string): string {
  return url.replace(/^https?:\/\//, 'webcal://')
}
