// Teilt beim Bauen den englischen Katalog (src/i18n/en.json) auf (Leistung 14.12.2026):
// Das Startpaket lädt nur die Texte, die außerhalb der Seiten gebraucht werden können
// („Kern“); jede Seite aus App.tsx (lazyPage) bringt ihre übrigen Texte selbst mit.
//
// Sicher statt knapp: Ein Text kommt nur dann in den Teil einer Seite, wenn er als
// Zeichenkette ausschließlich in Dateien vorkommt, die allein über diese Seite (oder andere
// Seiten) geladen werden. Alles andere bleibt im Kern: Texte aus Startpaket und gemeinsamen
// Bausteinen, aus anderen nachgeladenen Teilen (Hilfe, Lernhilfen …), Texte mit Zusammenhang
// („social|Beitrag“), zusammengesetzte und unbekannte Texte. Fehlt trotzdem einmal ein Text,
// erscheint wie bei jeder Lücke der deutsche Text.
//
// Im Entwicklungsmodus und in Tests liefert das Modul den ganzen Katalog.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { parseAst } from 'rolldown/parseAst'
import type { Plugin } from 'vite'

export const MODULE = 'virtual:hubiplan-en'
type Catalog = Record<string, unknown>
export interface Split {
  kern: Catalog
  teile: Record<string, Catalog>
}

const PAGE = /lazyPage(?:<[^>]*>)?\(\s*\(\)\s*=>\s*import\(\s*'([^']+)'\s*\)\s*,\s*'([^']+)'/g

function sourceFiles(dir: string, out: string[] = []): string[] {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name)
    if (entry.isDirectory()) {
      if (entry.name !== 'test') sourceFiles(path, out)
    } else if (/\.(tsx?|jsx?)$/.test(entry.name) && !/\.test\./.test(entry.name)) {
      out.push(path)
    }
  }
  return out
}

function resolveImport(from: string, spec: string): string | null {
  if (!spec.startsWith('.')) return null
  const base = resolve(dirname(from), spec)
  for (const candidate of [base, `${base}.ts`, `${base}.tsx`, join(base, 'index.ts')]) {
    if (existsSync(candidate) && statSync(candidate).isFile()) return candidate
  }
  return null
}

interface Source {
  imports: Set<string>
  dynamic: Set<string>
  strings: Set<string>
}

interface Node {
  type: string
  [key: string]: unknown
}

/** Importe, nachgeladene Module und alle festen Zeichenketten einer Datei (über den Parser,
 * damit Kommentare und Vorlagen nichts verschieben). */
function scan(file: string): Source {
  const lang = file.endsWith('x')
    ? file.endsWith('.tsx')
      ? 'tsx'
      : 'jsx'
    : file.endsWith('.ts')
      ? 'ts'
      : 'js'
  const ast = parseAst(readFileSync(file, 'utf8'), { lang }, file) as unknown as Node
  const source: Source = { imports: new Set(), dynamic: new Set(), strings: new Set() }
  const target = (node: unknown) => {
    const value = (node as Node | null)?.value
    return typeof value === 'string' ? resolveImport(file, value) : null
  }
  const visit = (node: unknown): void => {
    if (Array.isArray(node)) return node.forEach(visit)
    if (!node || typeof node !== 'object' || typeof (node as Node).type !== 'string') return
    const n = node as Node
    if (
      (n.type === 'ImportDeclaration' && n.importKind !== 'type') ||
      (n.type === 'ExportAllDeclaration' && n.exportKind !== 'type') ||
      (n.type === 'ExportNamedDeclaration' && n.source && n.exportKind !== 'type')
    ) {
      const file_ = target(n.source)
      if (file_) source.imports.add(file_)
    } else if (n.type === 'ImportExpression') {
      const file_ = target(n.source)
      if (file_) source.dynamic.add(file_)
    } else if (n.type === 'Literal' && typeof n.value === 'string') {
      source.strings.add(n.value)
    } else if (n.type === 'TemplateLiteral' && (n.expressions as unknown[]).length === 0) {
      const quasi = (n.quasis as { value: { cooked: string | null } }[])[0]
      if (quasi?.value.cooked != null) source.strings.add(quasi.value.cooked)
    } else if (n.type === 'JSXText') {
      source.strings.add(String(n.value).trim())
    }
    for (const [key, value] of Object.entries(n)) {
      if (key !== 'type' && value && typeof value === 'object') visit(value)
    }
  }
  visit(ast)
  return source
}

function read(files: string[]): Map<string, Source> {
  return new Map(files.map((file) => [file, scan(file)]))
}

function closure(sources: Map<string, Source>, root: string): Set<string> {
  const seen = new Set<string>()
  const todo = [root]
  while (todo.length) {
    const file = todo.pop()!
    if (seen.has(file)) continue
    seen.add(file)
    for (const next of sources.get(file)?.imports ?? []) todo.push(next)
  }
  return seen
}

/** Teilt ``catalog`` für die Quellen unter ``src`` in Kern und Teile je Seite. */
export function split(src: string, catalog: Catalog): Split {
  const sources = read(sourceFiles(src))
  const app = join(src, 'App.tsx')
  const pages = new Map<string, string[]>()
  for (const m of readFileSync(app, 'utf8').matchAll(PAGE)) {
    const file = resolveImport(app, m[1])
    if (file) pages.set(m[2], [...(pages.get(m[2]) ?? []), file])
  }
  const pageFiles = new Set([...pages.values()].flat())
  // Außerhalb der Seiten: Startpaket und jedes andere nachgeladene Modul samt Abhängigkeiten
  const outside = new Set<string>()
  for (const [, source] of sources) {
    for (const target of source.dynamic) {
      if (!pageFiles.has(target)) closure(sources, target).forEach((f) => outside.add(f))
    }
  }
  closure(sources, join(src, 'main.tsx')).forEach((f) => outside.add(f))
  const perPage = new Map<string, string[]>()
  const inPages = new Set<string>()
  for (const [name, files] of pages) {
    const own = new Set<string>()
    for (const file of files) closure(sources, file).forEach((f) => !outside.has(f) && own.add(f))
    perPage.set(name, [...own])
    own.forEach((f) => inPages.add(f))
  }
  // Was keine Seite lädt (oder nicht erkannt wurde), zählt sicherheitshalber zum Kern
  for (const file of sources.keys()) if (!inPages.has(file)) outside.add(file)
  const outsideStrings = new Set<string>()
  for (const file of outside) sources.get(file)?.strings.forEach((s) => outsideStrings.add(s))

  const result: Split = { kern: {}, teile: {} }
  for (const [key, value] of Object.entries(catalog)) {
    const owners = outsideStrings.has(key)
      ? []
      : [...perPage]
          .filter(([, files]) => files.some((f) => sources.get(f)?.strings.has(key)))
          .map(([name]) => name)
    if (owners.length === 0) result.kern[key] = value
    for (const name of owners) (result.teile[name] ??= {})[key] = value
  }
  return result
}

const json = (value: unknown) =>
  `export default JSON.parse(${JSON.stringify(JSON.stringify(value))})`

export function enCatalog(src = resolve('src')): Plugin {
  let building = false
  let parts: Split | null = null
  const computed = () =>
    (parts ??= split(src, JSON.parse(readFileSync(join(src, 'i18n', 'en.json'), 'utf8'))))
  return {
    name: 'hubiplan-en-katalog',
    configResolved(config) {
      building = config.command === 'build' && !process.env.VITEST
    },
    resolveId(id) {
      return id === MODULE || id.startsWith(`${MODULE}/`) ? `\0${id}` : null
    },
    load(id) {
      if (!id.startsWith(`\0${MODULE}`)) return null
      const sub = id.slice(MODULE.length + 2)
      if (!building) {
        return `export const kern = () => import('/src/i18n/en.json')\nexport const teile = {}`
      }
      // Die Namen der Teile werden zu Dateinamen: en-kern-….js, en-MembersPage-….js
      if (sub === 'en-kern') return json(computed().kern)
      if (sub.startsWith('en-')) return json(computed().teile[sub.slice(3)] ?? {})
      const entries = Object.keys(computed().teile).map(
        (name) => `${JSON.stringify(name)}: () => import('${MODULE}/en-${name}')`,
      )
      return `export const kern = () => import('${MODULE}/en-kern')\nexport const teile = {\n${entries.join(',\n')}\n}`
    },
  }
}
