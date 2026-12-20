#!/bin/sh
# Keine Dienste/Container starten: Den gemeinsamen Rückweg mit Compose-Ersatz ausführen.
set -eu
ROOT="$1"
TEMP_TEST=$(mktemp -d)
trap 'rm -rf "$TEMP_TEST"' EXIT
LOG="$TEMP_TEST/aufrufe"
ZIEL_TEST="$TEMP_TEST/ziel mit Leerzeichen"
mkdir -p "$ZIEL_TEST/backend"
touch "$ZIEL_TEST/backend/manage.py"
COMPOSE=mock_compose
STOP_FAIL=0
RUN_FAIL=0
mock_compose() {
    printf '%s|' "$@" >> "$LOG"
    printf '\n' >> "$LOG"
    case "$1" in
        stop) [ "$STOP_FAIL" = 0 ] ;;
        run) [ "$RUN_FAIL" = 0 ] ;;
        *) return 1 ;;
    esac
}
. "$ROOT/deploy/daten-rueckweg.sh"
for file in daten-rueckweg.sh zurueck.sh server-setup.sh; do
    sh -n "$ROOT/deploy/$file"
done

daten_rueckweg "$ZIEL_TEST" > /dev/null
[ "$(wc -l < "$LOG")" -eq 2 ]
head -n 1 "$LOG" | grep -q '^stop|-t|60|backend|worker|worker-zeitplan|beat|backup|$'
tail -n 1 "$LOG" | grep -q -- '--entrypoint|python|'
tail -n 1 "$LOG" | grep -Fq -- "$ZIEL_TEST/backend:/rueckweg-backend:ro|"
tail -n 1 "$LOG" | grep -q -- 'daten_verschluesseln|--rueckweg-zu|/rueckweg-backend|$'

: > "$LOG"
STOP_FAIL=1
if daten_rueckweg "$ZIEL_TEST" > /dev/null; then exit 1; fi
[ "$(wc -l < "$LOG")" -eq 1 ]

: > "$LOG"
STOP_FAIL=0
RUN_FAIL=1
if daten_rueckweg "$ZIEL_TEST" > /dev/null; then exit 1; fi
[ "$(wc -l < "$LOG")" -eq 2 ]

: > "$LOG"
if daten_rueckweg "$TEMP_TEST/fehlt" > /dev/null 2>&1; then exit 1; fi
[ ! -s "$LOG" ]

# Beide Betriebswege müssen denselben geprüften Baustein nutzen; keinen pauschalen
# Datenbank-Entschlüsselungsbefehl als alternativen Fehlerpfad einführen.
for file in "$ROOT/deploy/zurueck.sh" "$ROOT/deploy/server-setup.sh"; do
    grep -q 'daten_rueckweg "\$ZIEL.vorher"' "$file"
    if grep -q 'daten_verschluesseln --entschluesseln' "$file"; then exit 1; fi
done

# Ausrollen mit neuem Abbild für Datenbank oder Redis: den echten Abschnitt aus server-setup.sh
# mit Ersatz für docker ausführen und die Reihenfolge der Aufrufe prüfen.
SETUP="$ROOT/deploy/server-setup.sh"
{
    echo 'set -eu'
    echo 'ANHALTEN="backend worker worker-zeitplan beat backup"; OHNE_ABH=--no-deps'
    echo 'images_zurueck() { echo "images_zurueck" >> "$LOG"; }'
    awk '/^DIENSTE_NEU=""$/{an=1} /^echo "Migrationen \(/{exit} an' "$SETUP"
    echo 'echo "migrieren" >> "$LOG"'
} > "$TEMP_TEST/abschnitt.sh"
grep -q '^wieder_starten() {' "$TEMP_TEST/abschnitt.sh"
mkdir -p "$TEMP_TEST/bin" "$TEMP_TEST/neu" "$TEMP_TEST/alt"
touch "$TEMP_TEST/alt/docker-compose.server.yml"
cat > "$TEMP_TEST/bin/docker" << 'ERSATZ'
#!/bin/sh
ort=$(basename "$(pwd)")
case "$*" in
    "compose ps"*) for d in "$@"; do :; done; echo "c-$d" ;;
    "compose config --images postgres") echo "postgres:$SOLL_PG" ;;
    "compose config --images redis") echo "redis:1" ;;
    "inspect"*"c-postgres") echo "postgres:1" ;;
    "inspect"*"c-redis") echo "redis:1" ;;
    "compose pull"*) echo "pull $ort" >> "$LOG"; [ "$FEHLT" != pull ] ;;
    "compose up"*) for d in "$@"; do :; done; echo "up $ort $d" >> "$LOG"; [ "$FEHLT" != "up" ] || [ "$ort" = alt ] ;;
    "compose run"*) echo "migrate-check" >> "$LOG" ;;
    "stop"*) echo "stop" >> "$LOG" ;;
    "start"*) echo "start" >> "$LOG" ;;
esac
ERSATZ
chmod +x "$TEMP_TEST/bin/docker"
abschnitt() { # $1 Abbild der neuen Fassung, $2 Schritt, der scheitert; Ausgabe: Aufrufe
    : > "$LOG"
    (cd "$TEMP_TEST/neu" && PATH="$TEMP_TEST/bin:$PATH" LOG="$LOG" SOLL_PG="$1" FEHLT="$2" \
        NEU="$TEMP_TEST/neu" ZIEL="$TEMP_TEST/alt" COMPOSE="docker compose" \
        sh "$TEMP_TEST/abschnitt.sh" > /dev/null 2>&1) || echo "abbruch" >> "$LOG"
    paste -sd, "$LOG"
}
gleich() { [ "$1" = "$2" ] || { echo "Datenbanktausch: „$1“ statt „$2“" >&2; exit 1; }; }
gleich "$(abschnitt 1 "")" "migrate-check,migrieren"
gleich "$(abschnitt 2 "")" "pull neu,stop,up neu postgres,migrieren"
gleich "$(abschnitt 2 pull)" "pull neu,images_zurueck,abbruch"
gleich "$(abschnitt 2 up)" "pull neu,stop,up neu postgres,up alt postgres,images_zurueck,start,abbruch"
echo "Daten-Rückweg: Stoppen, Zielfassung, Fehlerpfade, Datenbanktausch und Shellsyntax ok"
