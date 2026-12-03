// Bildschirmfotos der Hilfe (src/help/bilder.json) mit Playwright, je Sprache einmal.
// Aufruf nur über scripts/hilfe-bilder.sh (startet Backend und Oberfläche mit Demodaten).
//
//   BASE_URL=http://web:5173 DEMO_PASSWORD=… OUT=/out node scripts/hilfe-bilder.mjs [name …]
import { mkdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'

const base = process.env.BASE_URL ?? 'http://localhost:5173'
const password = process.env.DEMO_PASSWORD
const out = process.env.OUT ?? new URL('../public/hilfe-bilder', import.meta.url).pathname
// Zugnamen aus seed_testdata (von scripts/hilfe-bilder.sh): dürfen in keinem Bild stehen
const echteZugnamen = JSON.parse(process.env.ECHTE_ZUGNAMEN || '[]')
if (!password) throw new Error('DEMO_PASSWORD fehlt')
const spec = JSON.parse(readFileSync(new URL('../src/help/bilder.json', import.meta.url), 'utf8'))
const only = new Set(process.argv.slice(2))
const images = spec.bilder.filter((b) => !only.size || only.has(b.name))

const MAX_HOEHE = 900
// axe aus den Abhängigkeiten der Oberfläche (frontend/node_modules)
const AXE = readFileSync(
  fileURLToPath(new URL('../node_modules/axe-core/axe.min.js', import.meta.url)),
  'utf8',
)

/** axe-Regel link-in-text-block auf der Seite; Ergebnis: betroffene Linktexte. */
async function linkInTextBlock(page) {
  if (!(await page.evaluate(() => 'axe' in window))) await page.evaluate(AXE)
  return page.evaluate(async () => {
    const result = await window.axe.run(document, { runOnly: ['link-in-text-block'] })
    return result.violations.flatMap((v) =>
      v.nodes.map((n) => {
        const text = document.querySelector(n.target[0])?.textContent?.trim()
        return `„${text ?? n.target[0]}“`
      }),
    )
  })
}
/** axe-Regel color-contrast (Prüflauf im Dunkelmodus); Ergebnis: Text, Farben und Verhältnis. */
async function lowContrast(page) {
  if (!(await page.evaluate(() => 'axe' in window))) await page.evaluate(AXE)
  return page.evaluate(async () => {
    const result = await window.axe.run(document, { runOnly: ['color-contrast'] })
    return result.violations.flatMap((v) =>
      v.nodes.map((n) => {
        const d = n.any[0]?.data ?? {}
        const text = document.querySelector(n.target[0])?.textContent?.trim().slice(0, 40)
        return `${n.target[0]} „${text ?? ''}“ ${d.fgColor} auf ${d.bgColor} = ${d.contrastRatio}`
      }),
    )
  })
}
// Prüflauf im Dunkelmodus (HILFE_DUNKEL in scripts/hilfe-bilder.sh): nur Deutsch, mit Kontrastprüfung
const dark = !!process.env.DUNKEL
let failed = 0
for (const language of dark ? ['de'] : ['de', 'en']) {
  // Eigener Browser je Sprache: Datumsfelder zeigen das Format der Sprache nur im vollen
  // Chromium (neuer Headless-Modus) mit --lang und LANGUAGE, nicht in der Headless-Shell
  const locale = language === 'en' ? 'en-GB' : 'de-DE'
  const browser = await chromium.launch({
    channel: 'chromium',
    args: [`--lang=${locale}`],
    env: { ...process.env, LANGUAGE: locale.replace('-', '_') },
  })
  mkdirSync(join(out, language), { recursive: true })
  const byUser = Map.groupBy(images, (b) => b.zugang)
  for (const [user, list] of byUser) {
    const context = await browser.newContext({
      viewport: { width: 1280, height: 860 },
      deviceScaleFactor: 1,
      colorScheme: dark ? 'dark' : 'light',
      reducedMotion: 'reduce',
      locale,
    })
    const page = await context.newPage()
    // Formulare mit ungesicherten Eingaben fragen vor dem Verlassen nach („Seite verlassen?“);
    // ohne Antwort bliebe der Browser dort stehen und alle folgenden Bilder schlügen fehl
    page.on('dialog', (dialog) =>
      (dialog.type() === 'beforeunload' ? dialog.accept() : dialog.dismiss()).catch(() => {}),
    )
    await page.goto(`${base}/anmelden`)
    await page.locator('input[autocomplete^="username"]').fill(user)
    await page.locator('input[autocomplete="current-password"]').fill(password)
    await page.locator('button[type="submit"]').first().click()
    await page.waitForURL((u) => !u.pathname.startsWith('/anmelden'))
    // Sprache am Konto setzen; der Server stellt das Cookie passend ein
    const status = await page.evaluate(async (code) => {
      const csrf = document.cookie.match(/csrftoken=([^;]+)/)?.[1] ?? ''
      const r = await fetch('/api/me/language/', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', 'X-CSRFToken': csrf },
        body: JSON.stringify({ language: code }),
      })
      return r.status
    }, language)
    if (status !== 200) throw new Error(`Sprache ${language} nicht wählbar (HTTP ${status})`)
    if (dark) {
      // Vorgabe der Konten ist „Hell“: für den Prüflauf am Wegwerf-Konto „Dunkel“ wählen
      const ok = await page.evaluate(async () => {
        const csrf = document.cookie.match(/csrftoken=([^;]+)/)?.[1] ?? ''
        const r = await fetch('/api/me/appearance/', {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json', 'X-CSRFToken': csrf },
          body: JSON.stringify({ color_scheme: 'dark' }),
        })
        return r.ok
      })
      if (!ok) throw new Error('Darstellung „Dunkel“ nicht wählbar')
    }
    for (const b of list) {
      const file = join(out, language, `${b.name}.png`)
      try {
        await page.goto(`${base}${b.seite}`)
        await page.waitForLoadState('networkidle')
        // Die Startseite führt ein Konto mit Frist einmal zur Zwei-Faktor-Einrichtung; dann
        // die Seite ein zweites Mal öffnen
        if (b.seite === '/' && new URL(page.url()).pathname !== '/') {
          await page.goto(`${base}${b.seite}`)
          await page.waitForLoadState('networkidle')
        }
        if (b.name === 'mitteilungen-lesen') {
          await page
            .getByRole('button', { name: 'Einladung zur Mitgliederversammlung', exact: true })
            .click()
          const heading = page.getByRole('heading', {
            name: 'Einladung zur Mitgliederversammlung',
            exact: true,
          })
          await heading.waitFor()
          const initial = new URL(page.url())
          const contexts = await (await page.request.get(`${base}/api/me/contexts/`)).json()
          const access = contexts.portal[0].id
          initial.searchParams.set('zugang', String(access))
          const target = initial.pathname + initial.search
          // Neue Browsersitzung: normale Anmeldung muss beide Zielparameter erhalten.
          await context.clearCookies()
          await page.goto(`${base}${target}`)
          await page.locator('input[autocomplete^="username"]').fill(user)
          await page.locator('input[autocomplete="current-password"]').fill(password)
          await page.locator('button[type="submit"]').first().click()
          await heading.waitFor()
          await page.waitForLoadState('networkidle')
          if (new URL(page.url()).search !== initial.search)
            throw new Error('Rundschreibenziel nach Anmeldung verloren')
          if (!(await heading.evaluate((el) => document.activeElement === el)))
            throw new Error('Schreiben erhält keinen Fokus')
          const attachment = page.getByRole('link', { name: 'Einladung.pdf', exact: true })
          const response = await page.request.get(
            new URL(await attachment.getAttribute('href'), base).href,
          )
          if (
            response.status() !== 200 ||
            !(await response.body()).toString('ascii').startsWith('%PDF-')
          )
            throw new Error('Gewählter Anhang nicht erreichbar')
          await page.setViewportSize({ width: 320, height: 720 })
          if (
            !(await page
              .locator('main .card-wide')
              .evaluate((el) => el.scrollWidth <= el.clientWidth))
          )
            throw new Error('Schreiben läuft bei 320px über')
          await page.setViewportSize({ width: 1280, height: 860 })
          console.log(
            `${language}: App-Ziel → Browseranmeldung → richtiges Schreiben → PDF; Fokus und 320px geprüft`,
          )
        }
        if (b.name === 'beitragslauf' || b.name === 'rolle-anlegen') {
          if (b.name === 'beitragslauf')
            await page
              .getByRole('button', {
                name: language === 'en' ? 'New fee run' : 'Neuer Beitragslauf',
                exact: true,
              })
              .waitFor()
          else
            await page
              .getByRole('heading', { name: language === 'en' ? 'Roles' : 'Rollen', exact: true })
              .first()
              .waitFor()
          console.log(
            `${language}: Verwaltungsansicht ${b.name} mit übersetzter Systemüberschrift geladen`,
          )
          if (b.name === 'beitragslauf' && language === 'en') {
            const text = await page.locator('main').innerText()
            if (text.includes('Züge') || !/\bplatoons\b/i.test(text))
              throw new Error(`Englische Bezeichnung der Untereinheiten fehlt: ${text}`)
          }
        }
        if (b.name === 'kalender-kontext') {
          await page
            .getByRole('button', { name: language === 'en' ? 'Month' : 'Monat', exact: true })
            .click()
          const continuation = page.getByRole('button', {
            name:
              language === 'en'
                ? /Nachtwanderung.*Continued until 01:05/
                : /Nachtwanderung.*Fortsetzung bis 01:05/,
          })
          await continuation.waitFor()
          const names = await page
            .locator('.calendar-day .event-item')
            .filter({ hasText: 'Übungsabend' })
            .allTextContents()
          if (names.length < 2 || new Set(names).size < 2)
            throw new Error('Kalenderkontext der gleichnamigen Termine fehlt')
          await continuation.focus()
          await page.keyboard.press('Enter')
          const dialog = page.getByRole('dialog')
          await dialog.waitFor()
          await page.keyboard.press('Escape')
          await dialog.waitFor({ state: 'detached' })
          if (!(await continuation.evaluate((el) => document.activeElement === el)))
            throw new Error('Kalender verliert Rückfokus')
          await page.setViewportSize({ width: 320, height: 720 })
          await page
            .getByRole('button', { name: language === 'en' ? 'List' : 'Liste', exact: true })
            .click()
          await page
            .locator('.calendar-list .event-item')
            .filter({ hasText: 'Nachtwanderung' })
            .waitFor()
          const fits = await page.locator('.calendar-list').evaluate(
            (el) =>
              el.scrollWidth <= el.clientWidth &&
              [...el.querySelectorAll('.event-item')].every((item) => {
                const box = item.getBoundingClientRect()
                return box.left >= 0 && box.right <= document.documentElement.clientWidth
              }),
          )
          if (!fits) throw new Error('Kalenderliste läuft bei 320 CSS-Pixeln über')
          // Bild der ganzen Seite: die feste Schnellwahl unten läge sonst mitten im Bild und
          // schöbe die feste Hauptaktion über den Termin
          const ohneLeiste = await page.addStyleTag({
            content:
              '.bottom-nav { display: none !important; } .app-shell { --bottom-nav-height: 0rem !important; }',
          })
          await page.screenshot({
            path: join(out, language, 'kalender-kontext-mobil.png'),
            fullPage: true,
          })
          await ohneLeiste.evaluate((el) => el.remove())
          await page.setViewportSize({ width: 1280, height: 860 })
          await page
            .getByRole('button', { name: language === 'en' ? 'Month' : 'Monat', exact: true })
            .click()
          await continuation.waitFor()
        }
        // Firmen stehen auf dem zweiten Reiter der Haushaltsseite
        if (b.name === 'firmen-liste') {
          await page
            .getByRole('button', { name: language === 'en' ? 'Companies' : 'Firmen', exact: true })
            .click()
          await page.locator('section.card-wide[aria-label="Musterbau GmbH"]').waitFor()
        }
        // „Ansicht als Rolle“ steht im Menü „Mein Konto“ oben rechts
        if (b.name === 'ansicht-als-rolle') {
          // Neben „Mein Konto“ stehen „Neu“ und „Zu erledigen“ als gleich gebaute Menüs
          await page.locator('header.topbar button[aria-controls="konto-menue"]').click()
          await page.locator('#konto-menue').waitFor()
        }
        if (b.name === 'mitgliedsakte') {
          // Erste Akte aus der Liste der erfundenen Demodaten (Kopf, „Auf einen Blick“, Reiter)
          const href = await page
            .locator('main a[href^="/mitglieder/"]')
            .evaluateAll((links) =>
              links.map((a) => a.getAttribute('href')).find((h) => /^\/mitglieder\/\d+$/.test(h)),
            )
          if (!href) throw new Error('Keine Mitgliedsakte in der Liste gefunden')
          await page.goto(`${base}${href}`)
          await page.waitForLoadState('networkidle')
          await page.locator('main h1').waitFor()
        }
        if (b.name === 'mitglieder-aufnehmen-details') {
          await page.getByLabel('Name', { exact: true }).fill('Muster')
          await page
            .getByLabel(language === 'en' ? 'First name' : 'Vorname', { exact: true })
            .fill('Erika')
          await page
            .getByLabel(language === 'en' ? 'Date of birth' : 'Geburtsdatum', { exact: true })
            .fill('1980-05-17')
          await page
            .getByRole('button', { name: language === 'en' ? 'Next' : 'Weiter', exact: true })
            .click()
          const heading = page.getByRole('heading', {
            name: language === 'en' ? '2. Membership and contact' : '2. Mitgliedschaft und Kontakt',
            exact: true,
          })
          await heading.waitFor()
          if (!(await heading.evaluate((el) => document.activeElement === el)))
            throw new Error('Die zweite Aufnahmestufe erhält keinen Tastaturfokus')
        }
        await page
          .locator('main [role="status"]', { hasText: /Lädt|Loading/ })
          .waitFor({ state: 'detached' })
          .catch(() => {})
        // wurzel: Bereich außerhalb des Inhalts, etwa die Kopfleiste (Standard: main)
        const root = b.wurzel ?? 'main'
        const target = page.locator(b.ausschnitt ? `${root} ${b.ausschnitt}` : root).first()
        await target.waitFor({ state: 'visible', timeout: 15000 })
        // Organisationsanzeigen dieser Bilder müssen aus dem erfundenen Screenshot-Bestand stammen.
        const requiredNames =
          b.name === 'modul-einschalten'
            ? ['Dachverband Musterstadt', 'Schützenverein Beispieldorf']
            : b.name === 'dokument-hochladen'
              ? ['Schützenverein Beispieldorf']
              : []
        // Der Name der Einheit steht seit dem einheitlichen Seitenkopf (S-05) in der Kopfleiste,
        // nicht mehr im Inhalt: deshalb die ganze Seite prüfen
        // Listen laden nach dem Inhalt nach: erst auf die Namen warten, dann prüfen
        for (const name of requiredNames)
          await page
            .getByText(name)
            .first()
            .waitFor({ timeout: 15000 })
            .catch(() => {})
        const visibleText = await page.locator('body').innerText()
        for (const name of requiredNames) {
          if (!visibleText.includes(name)) throw new Error('Erfundene Organisationsanzeige fehlt')
        }
        // Die Züge der Testdaten tragen Namen eines echten Vereins; im Bild nur erfundene
        for (const name of echteZugnamen) {
          if (visibleText.includes(name))
            throw new Error(`Zugname aus den Testdaten im Bild: ${name}`)
        }
        // Hinweise mit Datum (z. B. Frist für die Zwei-Faktor-Anmeldung) veralten im Bild
        await page.addStyleTag({
          content:
            'main.content > .alert[role="status"], main.content > .mfa-hint { display: none !important; }',
        })
        // Ausschnitt aus der ganzen Seite: so liegt die feste Kopfleiste nicht über dem
        // Bild, lange Seiten werden nach MAX_HOEHE abgeschnitten, leerer Rand unten fehlt
        const clip = await target.evaluate((el, maxHeight) => {
          window.scrollTo(0, 0)
          const box = el.getBoundingClientRect()
          let bottom = box.top
          for (const child of el.children) {
            const r = child.getBoundingClientRect()
            if (r.height) bottom = Math.max(bottom, r.bottom)
          }
          const padding = el.tagName === 'MAIN' ? 24 : 0
          bottom = el.tagName === 'MAIN' ? bottom + padding : box.bottom
          return {
            x: Math.max(0, box.left),
            y: Math.max(0, box.top),
            width: box.width,
            height: Math.min(bottom - box.top, maxHeight),
          }
        }, MAX_HOEHE)
        await page.screenshot({
          path: file,
          clip,
          fullPage: true,
          animations: 'disabled',
          caret: 'hide',
        })
        console.log(`${language}/${b.name}.png`)
        // W-16 (B4): Links ohne Unterstreichung müssen sich vom Text abheben. Die Regel
        // braucht echte Darstellung, deshalb prüft sie dieser Rundgang statt Vitest.
        const links = await linkInTextBlock(page)
        if (links.length) {
          failed++
          console.error(`FEHLER ${language}/${b.name}: link-in-text-block ${links.join(', ')}`)
        }
        if (dark) {
          for (const line of await lowContrast(page)) {
            failed++
            console.error(`KONTRAST ${b.name}: ${line}`)
          }
        }
      } catch (err) {
        failed++
        console.error(`FEHLER ${language}/${b.name}: ${err.message.split('\n')[0]}`)
      }
    }
    // Sprache zurück auf Deutsch, damit der Demozugang so bleibt wie vorher
    await page.evaluate(async () => {
      const csrf = document.cookie.match(/csrftoken=([^;]+)/)?.[1] ?? ''
      await fetch('/api/me/language/', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', 'X-CSRFToken': csrf },
        body: JSON.stringify({ language: 'de' }),
      })
    })
    await context.close()
  }
  await browser.close()
}
if (failed) {
  console.error(`${failed} Bild(er) fehlgeschlagen`)
  process.exit(1)
}
