// Zuletzt gewählte Einheit im Browser. Beim Abmelden fällt sie weg (Sicherheitsprüfung 13.12.,
// niedrig 10).
export const STORAGE_KEY = 'hubiplan.aktiveOrganisation'

export function forgetStoredOrg(): void {
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch {
    // ohne Speicher gibt es nichts zu vergessen
  }
}
