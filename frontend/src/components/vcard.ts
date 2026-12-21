/** Dateiname für „Kontakt speichern“, wie der Server ihn vergibt (core/vcard.py). */
export function vcardName(name: string): string {
  const base = name
    .replace(/[^A-Za-z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .toLowerCase()
  return `${base || 'kontakt'}.vcf`
}
