#!/usr/bin/env bash
# Prüft deploy/aktualisierer/aktualisierer.sh (Selbstupdate) mit einem Wegwerf-Repository:
# Signatur, Rückschritt, Sperre, ungültige Aufträge, Ergebnis und Protokoll, Sicherung nach
# Wunsch mit Untergrenze, „Von Hand nötig“, Rückweg und abgebrochene Läufe. Docker, systemd
# und das echte Ausrollen ersetzt ein Platzhalter (HUBIPLAN_SETUP). Aufruf aus scripts/test.sh:
#   scripts/pruefe-aktualisierer.sh <Ordner mit deploy/aktualisierer>
set -euo pipefail

QUELLE_SKRIPT="$(cd "${1:-$(dirname "$0")/..}" && pwd)/deploy/aktualisierer/aktualisierer.sh"
T="$(mktemp -d)"
trap 'rm -rf "$T"' EXIT
FEHLER=0
pruefe() {
    if [ "$2" = "$3" ]; then echo "  ok: $1"; else echo "  FEHLER: $1 (erwartet „$3“, war „$2“)"; FEHLER=1; fi
}

# Resource policy is part of the deployed unit, independent of fake update jobs.
# This is a configuration regression, not proof of live cgroup enforcement.
UNIT="$(dirname "$QUELLE_SKRIPT")/hubiplan-aktualisierer@.service"
for setting in CPUQuota=100% MemoryHigh=512M MemoryMax=1G TasksMax=128; do
    pruefe "Helperbudget $setting" "$(grep -Fx "$setting" "$UNIT" || true)" "$setting"
done

ssh-keygen -q -t ed25519 -N "" -C release -f "$T/schluessel"
ssh-keygen -q -t ed25519 -N "" -C fremd -f "$T/fremd"
# Eigene Git-Einstellungen des Rechners (Signierprogramm, gpgsign) gelten hier nicht
export GIT_CONFIG_GLOBAL=/dev/null GIT_CONFIG_NOSYSTEM=1
G=(git -c user.email=t@example.org -c user.name=Test -c gpg.format=ssh -c init.defaultBranch=main)

# Repository mit drei Releases: v2026.11.0, v2026.12.0 (signiert), v2026.12.1 (fremder Schlüssel)
"${G[@]}" init -q "$T/repo"
mkdir -p "$T/repo/deploy"
echo "releases@hubiplan namespaces=\"git\" $(cat "$T/schluessel.pub")" > "$T/repo/deploy/release-schluessel"
echo 1 > "$T/repo/inhalt"
"${G[@]}" -C "$T/repo" add -A
"${G[@]}" -C "$T/repo" commit -q -m eins
"${G[@]}" -C "$T/repo" -c user.signingkey="$T/schluessel.pub" tag -s -m eins v2026.11.0
echo 2 > "$T/repo/inhalt"
"${G[@]}" -C "$T/repo" commit -q -am zwei
"${G[@]}" -C "$T/repo" -c user.signingkey="$T/schluessel.pub" tag -s -m zwei v2026.12.0
"${G[@]}" -C "$T/repo" tag -a -m unsigniert v2026.12.2
# Echtes signiertes Tag unter fremdem Namen (Gesamtaudit 19.11.2026, S-12)
"${G[@]}" -C "$T/repo" update-ref refs/tags/v2026.12.3 "$("${G[@]}" -C "$T/repo" rev-parse refs/tags/v2026.12.0)"
echo 3 > "$T/repo/inhalt"
"${G[@]}" -C "$T/repo" commit -q -am drei
"${G[@]}" -C "$T/repo" -c user.signingkey="$T/fremd.pub" tag -s -m drei v2026.12.1

# Server: läuft v2026.11.0
ZIEL="$T/opt/hubiplan"
mkdir -p "$ZIEL/deploy" "$T/auftrag"
cp "$T/repo/deploy/release-schluessel" "$ZIEL/deploy/"
git -C "$T/repo" rev-parse v2026.11.0^{commit} > "$ZIEL/.fassung"
cat > "$ZIEL/.env" << ENV
HUBIPLAN_SELBSTUPDATE=1
AKTUALISIERUNG_DIR=$T/auftrag
HUBIPLAN_UPDATE_REPO=$T/repo
ENV
export HUBIPLAN_SETUP="cat inhalt > '$T/setup.lauf'; cut -d ' ' -f 1 '$ZIEL.sperre/lauf' > '$T/setup.sperre'" HUBIPLAN_OHNE_SICHERUNG=1 \
    HUBIPLAN_MIN_FREI_MB=0 HUBIPLAN_DOCKER_DIR=/
lauf() {
    rm -f "$T/auftrag/ergebnis" "$T/setup.lauf"
    [ -z "$1" ] || echo "version=$1" > "$T/auftrag/auftrag"
    bash "$QUELLE_SKRIPT" "$ZIEL" > /dev/null 2>&1 || true
}
status() { sed -n 's/^status=//p' "$T/auftrag/ergebnis" 2> /dev/null || echo keins; }

echo "Aktualisierer:"
lauf ""
pruefe "ohne Auftrag nichts" "$(status)" keins
lauf "2026.12.1"
pruefe "fremder Schlüssel abgelehnt" "$(status)" fehler
pruefe "  dabei nichts ausgerollt" "$([ -f "$T/setup.lauf" ] && echo ja || echo nein)" nein
lauf "2026.12.2"
pruefe "unsignierter Tag abgelehnt" "$(status)" fehler
lauf "2026.12.3"
pruefe "signiertes Tag unter fremdem Namen abgelehnt" "$(status)" fehler
pruefe "  dabei nichts ausgerollt" "$([ -f "$T/setup.lauf" ] && echo ja || echo nein)" nein
lauf "2026.13.0"
pruefe "unbekannte Version abgelehnt" "$(status)" fehler
lauf "../x"
pruefe "ungültiger Auftrag abgelehnt" "$(status)" fehler
mkdir "$ZIEL.sperre"
lauf "2026.12.0"
pruefe "Sperre beachtet" "$(status)" fehler
rmdir "$ZIEL.sperre"
lauf "2026.12.0"
pruefe "signiertes Release ausgerollt" "$(status)" ok
pruefe "  Inhalt der neuen Fassung" "$(cat "$T/setup.lauf" 2> /dev/null)" 2
# D-M01: In der Sperre steht der Commit des Zielstands; nur den übernimmt server-setup.sh
pruefe "  Sperre nennt den Commit" "$(cat "$T/setup.sperre" 2> /dev/null)" "$(git -C "$T/repo" rev-parse 'v2026.12.0^{commit}')"
pruefe "  Auftrag erledigt" "$([ -e "$T/auftrag/auftrag" ] || [ -e "$T/auftrag/auftrag.laeuft" ] && echo offen || echo erledigt)" erledigt
pruefe "  Protokoll" "$(awk '{print $3, $4, $5}' "$ZIEL.protokoll" | tail -n1)" "2026.12.0 selbstupdate ausgerollt"
pruefe "  Sperre wieder frei" "$([ -d "$ZIEL.sperre" ] && echo belegt || echo frei)" frei
# Der Platzhalter tauscht nicht: Server meldet jetzt v2026.12.0 als laufend
git -C "$T/repo" rev-parse v2026.12.0^{commit} > "$ZIEL/.fassung"
lauf "2026.11.0"
pruefe "Rückschritt abgelehnt" "$(status)" fehler
sed -i 's/^HUBIPLAN_SELBSTUPDATE=1/HUBIPLAN_SELBSTUPDATE=0/' "$ZIEL/.env"
echo "version=2026.12.0" > "$T/auftrag/auftrag"
bash "$QUELLE_SKRIPT" "$ZIEL" > /dev/null 2>&1 || true
pruefe "ausgeschaltet: Auftrag bleibt liegen" "$([ -f "$T/auftrag/auftrag" ] && echo liegt || echo weg)" liegt

# GA-S10: Symlinks im Auftragsordner (gehört dem Backend) lenken root nicht auf fremde Dateien
sed -i 's/^HUBIPLAN_SELBSTUPDATE=0/HUBIPLAN_SELBSTUPDATE=1/' "$ZIEL/.env"
git -C "$T/repo" rev-parse v2026.11.0^{commit} > "$ZIEL/.fassung"
echo geheim > "$T/opfer"
rm -f "$T/auftrag/ergebnis"
for name in ergebnis ergebnis.neu sicherung.log ausrollen.log; do
    ln -sf "$T/opfer" "$T/auftrag/$name"
done
echo "version=2026.12.0" > "$T/auftrag/auftrag"
bash "$QUELLE_SKRIPT" "$ZIEL" > /dev/null 2>&1 || true
pruefe "Symlink: fremde Datei unverändert" "$(cat "$T/opfer")" geheim
pruefe "  Ergebnis ist eigene Datei" "$([ -f "$T/auftrag/ergebnis" ] && [ ! -L "$T/auftrag/ergebnis" ] && echo ja || echo nein)" ja
pruefe "  trotzdem ausgerollt" "$(status)" ok
pruefe "  Ausgaben nur im root-Ordner" "$([ -f "$T/auftrag.root/ausrollen.log" ] && echo ja || echo nein)" ja
rm -f "$T/auftrag/"*.log "$T/auftrag/ergebnis.neu"
ln -sf "$T/opfer" "$T/auftrag/auftrag"
bash "$QUELLE_SKRIPT" "$ZIEL" > /dev/null 2>&1 || true
pruefe "Auftrag als Symlink abgelehnt" "$(status)" fehler
pruefe "  fremde Datei unverändert" "$(cat "$T/opfer")" geheim

# D-M01: Eine Pipe als Auftrag hält den Lauf nicht auf (gelesen wird nur im root-Ordner)
rm -f "$T/auftrag/auftrag" "$T/auftrag/ergebnis"
mkfifo "$T/auftrag/auftrag"
timeout 20 bash "$QUELLE_SKRIPT" "$ZIEL" > /dev/null 2>&1 || true
pruefe "Auftrag als Pipe abgelehnt" "$(status)" fehler
rm -f "$T/auftrag/auftrag"
pruefe "  kein Auftrag im root-Ordner übrig" "$([ -e "$T/auftrag.root/auftrag.laeuft" ] && echo ja || echo nein)" nein

# GA-F11: unvollständige Sicherung verhindert das Ausrollen
git -C "$T/repo" rev-parse v2026.11.0^{commit} > "$ZIEL/.fassung"
cat > "$T/compose" << 'SH'
#!/usr/bin/env bash
# Platzhalter für „docker compose“: backup.sh gelingt (und wird vermerkt), Marker nach Wunsch,
# Statusdatei des Backups nur mit STATUS_ALTER (Sekunden seit der letzten vollständigen)
case "$*" in
    *backup.sh*) echo backup >> "$COMPOSE_LOG" ;;
    *unvollstaendig*) [ ! -e "$MARKER" ] ;;
    *status*) [ -z "${STATUS_ALTER:-}" ] || printf 'state=ok\nlast_ok=%s\n' "$(($(date +%s) - STATUS_ALTER))" ;;
    *) exit 0 ;;
esac
SH
chmod +x "$T/compose"
export HUBIPLAN_COMPOSE="$T/compose" MARKER="$T/unvollstaendig" COMPOSE_LOG="$T/compose.log"
unset HUBIPLAN_OHNE_SICHERUNG
touch "$T/unvollstaendig"
lauf "2026.12.0"
pruefe "unvollständige Sicherung: abgelehnt" "$(status)" fehler
pruefe "  dabei nichts ausgerollt" "$([ -f "$T/setup.lauf" ] && echo ja || echo nein)" nein
rm -f "$T/unvollstaendig"
lauf "2026.12.0"
pruefe "vollständige Sicherung: ausgerollt" "$(status)" ok

# --- Etappe 1 (konzepte/update-ueber-weboberflaeche.md): Marken im Changelog, Sicherung nach
# Wunsch mit Untergrenze, Rückweg, abgebrochene Läufe ---
# Weitere Releases mit Changelog: 2027.1.0 (Von Hand nötig), 2027.1.1, 2027.1.2 (Kein Rückweg)
changelog() {
    printf '%s\n\n' "$1" | cat - "$T/repo/CHANGELOG.md" 2> /dev/null > "$T/cl.neu" || true
    mv "$T/cl.neu" "$T/repo/CHANGELOG.md"
    "${G[@]}" -C "$T/repo" add CHANGELOG.md
    "${G[@]}" -C "$T/repo" commit -q -m "$2"
    "${G[@]}" -C "$T/repo" -c user.signingkey="$T/schluessel.pub" tag -s -m "$2" "v$2"
}
changelog "## 2027.1.0 (2027-01-05)

> **Von Hand nötig:** neuer Eintrag in der .env" 2027.1.0
changelog "## 2027.1.1 (2027-01-12)

- Kleinigkeit" 2027.1.1
changelog "## 2027.1.2 (2027-01-19)

> **Kein Rückweg über deploy/zurueck.sh – vorher eine Sicherung anlegen.**" 2027.1.2
sha() { git -C "$T/repo" rev-parse "v$1^{commit}"; }
auftrag() {
    rm -f "$T/auftrag/ergebnis" "$T/setup.lauf" "$COMPOSE_LOG"
    printf '%s\n' "$@" > "$T/auftrag/auftrag"
    bash "$QUELLE_SKRIPT" "$ZIEL" > /dev/null 2>&1 || true
}
gesichert() { [ -s "$COMPOSE_LOG" ] && echo ja || echo nein; }
text() { sed -n 's/^text=//p' "$T/auftrag/ergebnis" 2> /dev/null; }

echo "Etappe 1:"
sha 2026.12.0 > "$ZIEL/.fassung"
auftrag version=2027.1.0
pruefe "Von Hand nötig: abgelehnt" "$(status)" fehler
pruefe "  dabei nichts ausgerollt" "$([ -f "$T/setup.lauf" ] && echo ja || echo nein)" nein
echo "HUBIPLAN_VON_HAND_ERLEDIGT=2027.1.0" >> "$ZIEL/.env"
auftrag version=2027.1.0 sicherung=nein
pruefe "Von Hand bestätigt: ausgerollt" "$(status)" ok
pruefe "  Wunsch ohne Sicherung, aber kein Backup-Stand: gesichert" "$(gesichert)" ja

# Ein Release weiter, frische Sicherung: Wunsch „ohne“ gilt
sha 2027.1.0 > "$ZIEL/.fassung"
echo 2027.1.0 > "$ZIEL/.version"
export STATUS_ALTER=3600
auftrag version=2027.1.1 sicherung=nein
pruefe "ohne Sicherung erlaubt: ausgerollt" "$(status)" ok
pruefe "  nicht gesichert" "$(gesichert)" nein
pruefe "  im Ergebnis vermerkt" "$(text)" "v2027.1.1 läuft. (ohne Sicherung)"
pruefe "  im Protokoll vermerkt" "$(tail -n1 "$ZIEL.protokoll" | cut -d ' ' -f 4-)" "selbstupdate ausgerollt (ohne Sicherung)"
pruefe "  Rückweg angeboten" "$(sed -n 's/^version=//p' "$T/auftrag/rueckweg" 2> /dev/null)" 2027.1.0
pruefe "  Rückweg-Vermerk nur für root" "$([ -f "$T/auftrag.root/rueckweg" ] && echo ja || echo nein)" ja
auftrag version=2027.1.1 sicherung=ja
pruefe "Wunsch mit Sicherung: gesichert" "$(gesichert)" ja

# Alte Sicherung: Pflicht
STATUS_ALTER=$((30 * 3600))
sha 2027.1.0 > "$ZIEL/.fassung"
auftrag version=2027.1.1 sicherung=nein
pruefe "Sicherung älter als 24 h: trotzdem gesichert" "$(gesichert)" ja
STATUS_ALTER=3600
# Zwei Releases Sprung: Pflicht, kein Rückweg
sha 2026.12.0 > "$ZIEL/.fassung"
echo "HUBIPLAN_VON_HAND_ERLEDIGT=2027.1.1" >> "$ZIEL/.env"
auftrag version=2027.1.1 sicherung=nein
pruefe "mehr als ein Release: ausgerollt" "$(status)" ok
pruefe "  trotzdem gesichert" "$(gesichert)" ja
pruefe "  kein Rückweg angeboten" "$([ -e "$T/auftrag/rueckweg" ] && echo ja || echo nein)" nein
# Kein Rückweg: Pflicht
sha 2027.1.1 > "$ZIEL/.fassung"
auftrag version=2027.1.2 sicherung=nein
pruefe "Kein Rückweg: ausgerollt" "$(status)" ok
pruefe "  trotzdem gesichert" "$(gesichert)" ja
pruefe "  kein Rückweg angeboten" "$([ -e "$T/auftrag/rueckweg" ] && echo ja || echo nein)" nein

# Ungültige Felder
auftrag version=2027.1.2 sicherung=vielleicht
pruefe "ungültiger Sicherungswunsch abgelehnt" "$(status)" fehler
auftrag aktion=loeschen
pruefe "ungültige Aktion abgelehnt" "$(status)" fehler

# Rückweg: nach einem Update um ein Release (Platzhalter tauscht nicht, also von Hand)
sha 2027.1.0 > "$ZIEL/.fassung"
echo 2027.1.0 > "$ZIEL/.version"
auftrag version=2027.1.1 sicherung=nein
mkdir -p "$ZIEL.vorher"
sha 2027.1.0 > "$ZIEL.vorher/.fassung"
sha 2027.1.1 > "$ZIEL/.fassung"
export HUBIPLAN_ZURUECK="echo zurueck > '$T/zurueck.lauf'"
cp "$T/auftrag.root/rueckweg" "$T/rueckweg.kopie"
sha 2027.1.2 > "$ZIEL/.fassung"
auftrag aktion=zurueck
pruefe "Rückweg nach anderem Ausrollen abgelehnt" "$(status)" fehler
pruefe "  nicht zurückgegangen" "$([ -f "$T/zurueck.lauf" ] && echo ja || echo nein)" nein
pruefe "  Rückweg nicht mehr angeboten" "$([ -e "$T/auftrag/rueckweg" ] && echo ja || echo nein)" nein
cp "$T/rueckweg.kopie" "$T/auftrag.root/rueckweg"
sha 2027.1.1 > "$ZIEL/.fassung"
mkdir "$ZIEL.sperre"
auftrag aktion=zurueck
pruefe "Rückweg beachtet die Sperre" "$(status)" fehler
rmdir "$ZIEL.sperre"
auftrag aktion=zurueck
pruefe "Rückweg ausgeführt" "$(status)" ok
pruefe "  zurueck.sh gelaufen" "$(cat "$T/zurueck.lauf" 2> /dev/null)" zurueck
pruefe "  Ergebnis nennt die Version" "$(text)" "Zurück auf 2027.1.0."
auftrag aktion=zurueck
pruefe "zweiter Rückweg abgelehnt" "$(status)" fehler
# Abgelaufene Frist
sed 's/^zeit=.*/zeit=1000/' "$T/rueckweg.kopie" > "$T/auftrag.root/rueckweg"
rm -f "$T/zurueck.lauf"
auftrag aktion=zurueck
pruefe "Rückweg nach 7 Tagen abgelehnt" "$(status)" fehler
pruefe "  nicht zurückgegangen" "$([ -f "$T/zurueck.lauf" ] && echo ja || echo nein)" nein

# Hart abgebrochener Lauf: übernommener Auftrag liegt noch im root-Ordner
rm -f "$T/auftrag/ergebnis"
echo version=2027.1.2 > "$T/auftrag.root/auftrag.laeuft"
: > "$T/auftrag/auftrag.laeuft"
bash "$QUELLE_SKRIPT" "$ZIEL" > /dev/null 2>&1 || true
pruefe "abgebrochener Lauf gemeldet" "$(status)" fehler
pruefe "  Anzeige „läuft“ beendet" "$([ -e "$T/auftrag/auftrag.laeuft" ] && echo ja || echo nein)" nein
pruefe "  im Protokoll" "$(tail -n1 "$ZIEL.protokoll" | cut -d ' ' -f 3-)" "2027.1.2 selbstupdate abgebrochen"
bash "$QUELLE_SKRIPT" "$ZIEL" > /dev/null 2>&1 || true
pruefe "  nur einmal gemeldet" "$(grep -c abgebrochen "$ZIEL.protokoll")" 1
# M-03 (Sicherheitsprüfung 06.12.2026): Ein schon wartender Auftrag läuft nicht im selben Lauf
rm -f "$T/auftrag/ergebnis"
echo version=2027.1.2 > "$T/auftrag.root/auftrag.laeuft"
echo version=2027.1.2 > "$T/auftrag/auftrag"
bash "$QUELLE_SKRIPT" "$ZIEL" > /dev/null 2>&1 || true
pruefe "abgebrochener Lauf mit neuem Auftrag gemeldet" "$(status)" fehler
pruefe "  neuer Auftrag wartet" "$([ -f "$T/auftrag/auftrag" ] && echo ja || echo nein)" ja
rm -f "$T/auftrag/auftrag"

# INFRA-M1 (Sicherheitsprüfung 04.12.2026): Ordner statt Datei im Auftragsordner blockieren
# das Selbstupdate nicht dauerhaft
rm -rf "$T/auftrag/ergebnis" "$T/auftrag.root/auftrag.laeuft" "$T/auftrag/auftrag.laeuft"
mkdir -p "$T/auftrag/ergebnis/tief" "$T/auftrag/rueckweg"
ln -s "$T/opfer" "$T/auftrag/ergebnis/tief/verweis"
echo "version=2027.1.2" > "$T/auftrag/auftrag"
bash "$QUELLE_SKRIPT" "$ZIEL" > /dev/null 2>&1 || true
pruefe "Ordner „ergebnis“: Ergebnis trotzdem abgelegt" "$([ -f "$T/auftrag/ergebnis" ] && echo ja || echo nein)" ja
pruefe "  fremde Datei unverändert" "$(cat "$T/opfer")" geheim
pruefe "  Auftrag erledigt" "$([ -e "$T/auftrag.root/auftrag.laeuft" ] && echo offen || echo erledigt)" erledigt
pruefe "  keine Reste im root-Ordner" "$(find "$T/auftrag.root" -maxdepth 1 -name 'weg.*' -o -maxdepth 1 -name 'ergebnis.*' | wc -l)" 0
ZAHL="$(grep -c abgebrochen "$ZIEL.protokoll")"
bash "$QUELLE_SKRIPT" "$ZIEL" > /dev/null 2>&1 || true
pruefe "  nächster Lauf meldet keinen Abbruch" "$(grep -c abgebrochen "$ZIEL.protokoll")" "$ZAHL"

[ "$FEHLER" = 0 ] || { echo "Aktualisierer: Fehler" >&2; exit 1; }
echo "Aktualisierer: ok"
