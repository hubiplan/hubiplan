// Farben vor dem ersten Zeichnen (Ralf 10.12.2026: beim Neuladen blitzten kurz die Farben der
// Instanz auf, bis die Vereinsfarben nachgeladen waren). Die Oberfläche merkt sich die zuletzt
// gültigen Farben im Browser (src/theme/theme.ts, rememberTheme); dieses kleine Skript steht
// in index.html vor der Oberfläche und setzt sie sofort. Die Oberfläche ersetzt sie, sobald
// Instanz und Einheit geladen sind.
// Eigene Datei statt Inline-Skript: die Inhaltsrichtlinie erlaubt nur Skripte von hier.
;(function () {
  try {
    var root = document.documentElement
    // Darstellung wie src/theme/colorScheme.ts (Vorgabe: wie das Gerät)
    var choice = localStorage.getItem('hubiplan.darstellung')
    var dark =
      choice === 'dark' ||
      (choice !== 'light' &&
        !!window.matchMedia &&
        window.matchMedia('(prefers-color-scheme: dark)').matches)
    if (dark) root.setAttribute('data-theme', 'dark')
    var stored = JSON.parse(localStorage.getItem('hubiplan.farbenVorab') || 'null')
    if (!stored || stored.v !== 1) return
    if (typeof stored.plattform === 'string' && !document.getElementById('plattform-farben')) {
      var style = document.createElement('style')
      style.id = 'plattform-farben'
      // theme.css kommt erst mit der Oberfläche und stünde dann hinter dieser Regel; html:root
      // wiegt ein Element mehr und gewinnt trotzdem. Die Oberfläche ersetzt die Regel später.
      style.textContent = stored.plattform.replace(/:root/g, 'html:root')
      document.head.appendChild(style)
    }
    var vars = stored.einheit && stored.einheit[dark ? 'dark' : 'light']
    if (vars) {
      // Merkmal für die Oberfläche: diese Farben stammen nur aus dem Speicher
      root.setAttribute('data-farben-vorab', '')
      for (var name in vars) {
        if (/^--[a-z-]+$/.test(name) && typeof vars[name] === 'string') {
          root.style.setProperty(name, vars[name])
        }
      }
    }
  } catch {
    // Ohne Speicher oder mit unlesbaren Daten: Standardfarben, wie bisher
  }
})()
