// Node-Lader für Skripte außerhalb von Vite (z. B. scripts/mcp-hilfe.mjs): Das Modul
// `virtual:hubiplan-en` (katalog/plugin.ts) gibt es nur beim Bauen und in Tests. Hier liefert
// es wie im Entwicklungsmodus den ganzen englischen Katalog als Kern.
import { readFileSync } from 'node:fs'

const MODULE = 'virtual:hubiplan-en'
const URL_ = 'hubiplan-en:katalog'
const EN = new URL('../src/i18n/en.json', import.meta.url)

export async function resolve(specifier, context, next) {
  if (specifier === MODULE) return { url: URL_, shortCircuit: true }
  return next(specifier, context)
}

export async function load(url, context, next) {
  if (url === URL_) {
    const kern = readFileSync(EN, 'utf-8')
    return {
      format: 'module',
      source: `export const kern = ${kern};\nexport const teile = {};\n`,
      shortCircuit: true,
    }
  }
  return next(url, context)
}
