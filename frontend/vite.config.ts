/// <reference types="vitest/config" />
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import type { Plugin } from 'vite'
import { enCatalog } from './katalog/plugin.ts'
import { thirdPartyNotices } from './lizenzen/plugin.ts'

// Im Entwicklungsmodus leitet Vite API-Aufrufe ans Django-Backend weiter.
// So laufen Frontend und Backend für den Browser unter derselben Adresse
// (wichtig für Session-Cookie und CSRF-Schutz).
const backend = process.env.BACKEND_URL ?? 'http://localhost:8000'
const proxy = Object.fromEntries(
  ['/api', '/_allauth', '/admin', '/static', '/media'].map((path) => [path, { target: backend }]),
)

/** Startpaket gleich mit index.html anfordern (Leistung 14.12.2026): main.tsx lädt boot.tsx erst
 * nach dem Sprachkatalog per import(); ohne Vorladen stellt der Browser die Anfrage erst, wenn
 * index.js gelaufen ist. ``modulepreload`` lädt nur, ausgeführt wird weiter in derselben Reihenfolge. */
function preloadBoot(): Plugin {
  return {
    name: 'hubiplan-boot-vorladen',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(_html, ctx) {
        const chunks = Object.values(ctx.bundle ?? {}).filter((c) => c.type === 'chunk')
        const boot = chunks.find((c) => c.name === 'boot' && c.isDynamicEntry)
        if (!boot) return []
        const entries = new Set(chunks.filter((c) => c.isEntry).map((c) => c.fileName))
        const files = [boot.fileName, ...boot.imports.filter((f) => !entries.has(f))]
        return files.map((file) => ({
          tag: 'link',
          attrs: { rel: 'modulepreload', crossorigin: true, href: `/${file}` },
          injectTo: 'head' as const,
        }))
      },
    },
  }
}

export default defineConfig({
  plugins: [react(), thirdPartyNotices(), preloadBoot(), enCatalog()],
  server: {
    host: true,
    port: 5173,
    proxy,
  },
  test: {
    environment: 'jsdom',
    // jsdom nur einmal je Worker statt je Testdatei (jede Datei bleibt trotzdem für sich);
    // halbiert die Laufzeit. Folge: window.location lässt sich nicht ersetzen, Weiterleitungen
    // laufen deshalb über leaveTo.go (api/peering.ts).
    pool: 'vmThreads',
    setupFiles: ['./src/test/setup.ts'],
    css: true,
    // Das Vorladen aller Seiten (setup.ts) braucht bei voller Last mehr als die üblichen 10 s
    hookTimeout: 60_000,
    // Platz für die längeren Wartezeiten von findBy… (setup.ts) unter Last
    testTimeout: 30_000,
    // Nur mit --coverage (scripts/test.sh mit TEST_ABDECKUNG=1). istanbul statt v8, weil v8 die
    // Module in vmThreads nicht zuordnen kann.
    coverage: {
      provider: 'istanbul',
      include: ['src/**/*.{ts,tsx}'],
      exclude: ['src/test/**', 'src/**/*.test.{ts,tsx}'],
      reporter: ['json-summary', 'json'],
      reportsDirectory: './abdeckung',
    },
  },
})
