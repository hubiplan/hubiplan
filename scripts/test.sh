#!/usr/bin/env bash
# Zentrales Test-Skript: prüft einen Commit lokal in WSL (Docker), bevor er
# ausgerollt wird. Alle Sitzungen nutzen nur dieses Skript.
#
#   scripts/test.sh [Git-Referenz] [pytest-Argumente]
#
# - Backend: ruff und pytest gegen PostgreSQL 18 in Wegwerf-Containern
# - Frontend: Typprüfung, Lint, Formatierung und Tests im Node-Container
# - BACKUP_TEST=1: zusätzlich Backup und Rücksicherung mit Demodaten
# - TEST_ABDECKUNG=1: alles prüfen und dabei die Testabdeckung messen (coverage.py, Vitest);
#   Ergebnis unter ~/.local/state/hubiplan/abdeckung/<Commit>/ (TEST_ABDECKUNG_ZIEL)
#
# Es läuft nur, was eingecheckt ist (git archive). Nach Erfolg wird der Stand
# (Git-Tree) als getestet vermerkt; deploy/deploy.sh rollt nur solche Stände aus.
#
# Die Frontend-Prüfungen ohne Tests (Typen, Lint, Format) laufen gleichzeitig mit dem
# Backend (TEST_PARALLEL=0: alles nacheinander).
#
# Regeln: Tests laufen nie auf dem Testserver. Das Skript holt sich einen Testplatz über
# scripts/testplatz.sh (Plätze und Kerne lokal eingestellt) und bindet alle Container
# an dessen Kerne.
set -euo pipefail
# Abdeckung misst immer alle Teile, auch schon grüne (sonst fehlen sie in der Messung)
if [ "${TEST_ABDECKUNG:-0}" = 1 ]; then export TEST_ALLES=1; fi

# Release-Commit (docs/releases.md): Ändert ein Commit gegenüber seinem schon getesteten
# Vorgänger nur CHANGELOG.md/CHANGELOG.en.md, gilt er ohne neuen Lauf als getestet. Programm
# und Tests sind dann dieselben; so belegt ein Release keinen Testplatz.
STATE="${HUBIPLAN_TESTED_FILE:-$HOME/.local/state/hubiplan/tested-trees}"
ABDECKUNG_ZIEL="${TEST_ABDECKUNG_ZIEL:-$(dirname "$STATE")/abdeckung}"
nur_aenderungshinweise() {
    local c p dateien
    c=$(git rev-parse --verify --quiet "$1^{commit}" 2> /dev/null) || return 1
    p=$(git rev-parse --verify --quiet "$c^1^{commit}" 2> /dev/null) || return 1
    # Merge-Commits nicht (deren zweiter Elternteil ist ungeprüft)
    git rev-parse --verify --quiet "$c^2" > /dev/null 2>&1 && return 1
    grep -q "^$(git rev-parse "$p^{tree}") " "$STATE" 2> /dev/null || return 1
    dateien=$(git diff --name-only "$p" "$c")
    [ -n "$dateien" ] && ! grep -qvxE 'CHANGELOG(\.en)?\.md' <<< "$dateien"
}
if [ "$#" -le 1 ] && nur_aenderungshinweise "${1:-HEAD}"; then
    c=$(git rev-parse "${1:-HEAD}^{commit}")
    echo "$(git rev-parse "$c^{tree}") $(git rev-parse --short "$c") $(date -Iseconds) nur-aenderungshinweise" >> "$STATE"
    echo "Alles grün: $(git rev-parse --short "$c") ändert gegenüber dem getesteten Vorgänger nur die Änderungshinweise und ist als getestet vermerkt."
    exit 0
fi

# Teile (docs/testserver.md, „Nur geänderte Teile“): Backend und Frontend werden je für
# sich als grün vermerkt, mit einem Schlüssel über genau die Dateien, die in ihre Prüfungen
# eingehen. Ein Stand gilt als getestet, wenn jeder Teil mit genau diesem Inhalt schon grün
# war. Die Zuordnung ist bewusst großzügig: Backend ist alles außer frontend/, docs/ und
# den Markdown-Dateien im Hauptverzeichnis; Frontend ist frontend/, dieses Skript und die
# Backend-Dateien, die der Frontend-Code beim Namen nennt (z. B. learning_keys.json).
# TEST_ALLES=1 prüft immer alles (vor einem Release).
PARTS="${HUBIPLAN_TESTED_PARTS_FILE:-$(dirname "$STATE")/tested-parts}"
teil_schluessel() {
    local pfade
    case "$1" in
        backend)
            git ls-tree -r "$2" | awk -F '\t' '$2 !~ /^"?(frontend|docs)\// && $2 !~ /^"?[^\/]+\.md"?$/' ;;
        frontend)
            pfade=$(git grep -ohE 'backend/[A-Za-z0-9_./-]+' "$2" -- frontend | sort -u || true)
            # shellcheck disable=SC2086 # Pfade ohne Leerzeichen
            git ls-tree -r "$2" -- frontend scripts/test.sh $pfade ;;
    esac | sha256sum | cut -c1-16
}
teil_gruen() { grep -q "^$1 $2 " "$PARTS" 2> /dev/null; }
teile_schon_gruen() {
    teil_gruen backend "$(teil_schluessel backend "$1")" && teil_gruen frontend "$(teil_schluessel frontend "$1")"
}
schon_gruen_vermerken() {
    mkdir -p "$(dirname "$STATE")"
    echo "$(git rev-parse "$1^{tree}") $(git rev-parse --short "$1") $(date -Iseconds) teile-schon-gruen" >> "$STATE"
    echo "Alles grün: $(git rev-parse --short "$1") hat Backend und Frontend mit einem Inhalt, der schon grün war, und ist als getestet vermerkt."
    exit 0
}
LAUFEND="$(dirname "$STATE")/laufend"

# Laufende Läufe (docs/testserver.md, „Läufe abbrechen“): Jeder Lauf hat eine ID
# hubiplan-test-<Zeit>-<PID>, steht mit ihr in laufend/lauf-<ID> und versieht alle seine
# Docker-Objekte mit dem Label hubiplan.lauf=<ID>. Abgebrochen wird nur über diese ID, nie
# über eine Mustersuche (pkill -f, docker ps | grep …), die fremde Läufe trifft.
if [ "${1:-}" = "--laeufe" ]; then
    n=0
    for f in "$LAUFEND"/lauf-*; do
        [ -e "$f" ] || continue
        pid=$(sed -n 's/^pid=//p' "$f")
        if ! kill -0 "$pid" 2> /dev/null; then rm -f "$f"; continue; fi
        n=$((n + 1))
        echo "${f##*/lauf-}  $(sed -n 's/^\(ref\|start\|platz\|ordner\)=//p' "$f" | tr '\n' ' ')"
    done
    [ "$n" -gt 0 ] || echo "Keine hubiplan-Testläufe."
    exit 0
fi
if [ "${1:-}" = "--abbrechen" ]; then
    lauf="${2:-}"
    [[ "$lauf" =~ ^hubiplan-test-[0-9]+-[0-9]+$ ]] \
        || { echo "Aufruf: scripts/test.sh --abbrechen hubiplan-test-<Zeit>-<PID> (siehe --laeufe)" >&2; exit 2; }
    pid=$(sed -n 's/^pid=//p' "$LAUFEND/lauf-$lauf" 2> /dev/null || true)
    [ -n "$pid" ] || pid=${lauf##*-}
    # Nur abbrechen, was wirklich dieser Lauf ist: die PID muss test.sh mit dieser ID sein
    if kill -0 "$pid" 2> /dev/null && [ -e "$LAUFEND/lauf-$lauf" ]; then
        kill -TERM "$pid" 2> /dev/null || true
    fi
    # Container dieses Laufs entfernen; dann kehrt der wartende docker-Aufruf zurück und der
    # Lauf räumt den Rest selbst auf
    ids=$(docker ps -aq --filter "label=hubiplan.lauf=$lauf")
    [ -z "$ids" ] || docker rm -f $ids > /dev/null
    for _ in $(seq 1 30); do kill -0 "$pid" 2> /dev/null || break; sleep 1; done
    # Was übrig ist (Lauf schon tot oder hängt): nur Objekte mit genau dieser ID
    ids=$(docker ps -aq --filter "label=hubiplan.lauf=$lauf")
    [ -z "$ids" ] || docker rm -f $ids > /dev/null
    docker network rm "$lauf" > /dev/null 2>&1 || true
    docker volume ls -q --filter "label=hubiplan.lauf=$lauf" | xargs -r docker volume rm > /dev/null 2>&1 || true
    for v in data backups seed-data rotation-data rotation-restore rotation-backups; do
        docker volume rm "$lauf-$v" > /dev/null 2>&1 || true
    done
    docker image rm "hubiplan-test-backend:$lauf" "hubiplan-test-backup:$lauf" > /dev/null 2>&1 || true
    if [ -e "$LAUFEND/lauf-$lauf" ] && kill -0 "$pid" 2> /dev/null; then
        echo "Lauf $lauf (PID $pid) läuft noch." >&2; exit 1
    fi
    rm -f "$LAUFEND/lauf-$lauf"
    echo "Lauf $lauf abgebrochen und aufgeräumt."
    exit 0
fi

# --main (docs/testserver.md, „Merge und main“): den neuesten main testen, gebündelt. Es läuft
# immer nur ein main-Lauf; wer danach kommt, holt main neu. Ist der neueste main dann schon
# getestet (er enthält den eigenen Merge), ist nichts mehr zu tun.
if [ "${1:-}" = "--main" ] && [ -z "${TESTPLATZ:-}" ]; then
    [ "$#" -eq 1 ] || { echo "Abbruch: --main nimmt keine weiteren Argumente." >&2; exit 2; }
    main_holen() {
        local url ref
        url=$(git remote get-url origin 2> /dev/null || true)
        if [ -n "${TEST_MAIN_REF:-}" ]; then
            git fetch --all --quiet || echo "Warnung: git fetch ist fehlgeschlagen." >&2
            ref=$TEST_MAIN_REF
        elif [ -d "$url" ]; then
            # origin ist ein lokaler Klon (WSL-Klon vom Windows-Klon): dort von GitHub holen und
            # dessen origin/main nehmen, nicht seinen lokalen, womöglich veralteten main
            git -C "$url" fetch --quiet origin || echo "Warnung: git fetch in $url ist fehlgeschlagen." >&2
            git fetch --quiet origin "+refs/remotes/origin/main:refs/test-main/main" \
                || { echo "Abbruch: origin/main fehlt in $url." >&2; exit 2; }
            ref=refs/test-main/main
        else
            git fetch --quiet origin || echo "Warnung: git fetch ist fehlgeschlagen." >&2
            ref=origin/main
        fi
        git rev-parse --verify --quiet "$ref^{commit}" || { echo "Abbruch: $ref fehlt." >&2; exit 2; }
    }
    getestet() { grep -q "^$(git rev-parse "$1^{tree}") " "$STATE" 2> /dev/null; }
    m=$(main_holen) || exit 2
    if ! getestet "$m"; then
        mkdir -p "$LAUFEND"
        exec {main_fd}> "$LAUFEND/main.lock"
        if ! flock -n "$main_fd"; then
            echo "Ein anderer Lauf testet gerade main, warte auf ihn und hole main danach neu …"
            flock "$main_fd"
            m=$(main_holen) || exit 2
        fi
    fi
    if getestet "$m"; then
        echo "Alles grün: main $(git rev-parse --short "$m") ist schon getestet."
        exit 0
    fi
    echo "Teste den neuesten main: $(git rev-parse --short "$m")"
    # Die Sperre main.lock bleibt über exec bis zum Ende des Laufs gehalten
    set -- "$m"
fi

if [ "$#" -le 1 ] && [ "${TEST_ALLES:-0}" != 1 ] && [ "${BACKUP_TEST:-0}" != 1 ]; then
    c=$(git rev-parse --verify --quiet "${1:-HEAD}^{commit}" 2> /dev/null || true)
    if [ -n "$c" ] && teile_schon_gruen "$c"; then
        schon_gruen_vermerken "$c"
    fi
    # Kein Doppellauf: Prüft gerade ein anderer Lauf dasselbe Backend, wartet dieser Lauf auf
    # dessen Ergebnis, ohne einen Testplatz zu belegen. Die Sperre laufend/backend-<Schlüssel>.lock
    # bleibt über exec bis zum Ende des Laufs gehalten; ein abgebrochener Lauf gibt sie frei.
    # Das Frontend (~2 min) wartet nur, wenn das Backend nichts zu tun hat.
    if [ -n "$c" ] && [ -z "${TESTPLATZ:-}" ]; then
        mkdir -p "$LAUFEND"
        bk=$(teil_schluessel backend "$c")
        fk=$(teil_schluessel frontend "$c")
        if ! teil_gruen backend "$bk"; then
            exec {teil_b_fd}> "$LAUFEND/backend-$bk.lock"
            if ! flock -n "$teil_b_fd"; then
                echo "Ein anderer Lauf prüft gerade dasselbe Backend, warte auf sein Ergebnis …"
                flock "$teil_b_fd"
                if teile_schon_gruen "$c"; then schon_gruen_vermerken "$c"; fi
                teil_gruen backend "$bk" || echo "Der andere Lauf war nicht grün, prüfe selbst."
            fi
        fi
        if ! teil_gruen frontend "$fk"; then
            exec {teil_f_fd}> "$LAUFEND/frontend-$fk.lock"
            if ! flock -n "$teil_f_fd"; then
                if teil_gruen backend "$bk"; then
                    echo "Ein anderer Lauf prüft gerade dasselbe Frontend, warte auf sein Ergebnis …"
                    flock "$teil_f_fd"
                    if teile_schon_gruen "$c"; then schon_gruen_vermerken "$c"; fi
                else
                    exec {teil_f_fd}>&-
                fi
            fi
        fi
    fi
fi

if [ -z "${TESTPLATZ:-}" ]; then
    # Für das Messprotokoll: seit wann der Lauf auf einen Platz wartet
    export TEST_ANGEFRAGT="${TEST_ANGEFRAGT:-$(date +%s)}"
    # Schnelle Vorprüfung ohne Testplatz (Format, Lint, Typen, erzeugte Hilfe): Sie läuft,
    # während der Lauf auf seinen Platz wartet. Ist sie rot, endet der Lauf sofort, auch wenn er
    # den Platz schon hat, und gibt ihn frei. TEST_VORPRUEFUNG=0: aus.
    if [ "${TEST_VORPRUEFUNG:-1}" = 1 ] && [ -x "$(dirname "$0")/vorpruefung.sh" ]; then
        vp_log=$(mktemp)
        "$(dirname "$0")/vorpruefung.sh" "${1:-HEAD}" > "$vp_log" 2>&1 &
        vp_pid=$!
        "$(dirname "$0")/testplatz.sh" "$0" "$@" &
        tp_pid=$!
        trap 'kill -TERM "$tp_pid" "$vp_pid" 2> /dev/null; wait; rm -f "$vp_log"; exit 143' TERM INT HUP
        vp_rc=""
        while kill -0 "$tp_pid" 2> /dev/null; do
            if [ -z "$vp_rc" ] && ! kill -0 "$vp_pid" 2> /dev/null; then
                vp_rc=0
                wait "$vp_pid" || vp_rc=$?
                cat "$vp_log"
                if [ "$vp_rc" != 0 ]; then
                    kill -TERM "$tp_pid" 2> /dev/null || true
                    wait "$tp_pid" 2> /dev/null || true
                    rm -f "$vp_log"
                    exit "$vp_rc"
                fi
            fi
            sleep 2
        done
        tp_rc=0
        wait "$tp_pid" || tp_rc=$?
        # Lauf vor der Vorprüfung fertig (z. B. schon grüne Teile): Vorprüfung beenden
        if [ -z "$vp_rc" ]; then kill -TERM "$vp_pid" 2> /dev/null || true; wait "$vp_pid" 2> /dev/null || true; fi
        rm -f "$vp_log"
        exit "$tp_rc"
    fi
    exec "$(dirname "$0")/testplatz.sh" "$0" "$@"
fi

REF="${1:-HEAD}"
shift || true
EIGENE_ARGS=$#

# Ergebnis immer eindeutig melden, auch wenn ein Aufrufer den Exit-Code nicht sieht
RESULT_OK=0
WORK=""
ID=""
T_PLATZ=$(date +%s)
T_FE=""; T_VORLAUF=""; T_PYTEST=""; ERGEBNIS=""
on_exit() {
    local rc=$?
    [ -n "$WORK" ] && protokoll "$rc"
    [ -n "$WORK" ] && cleanup
    [ -n "$ID" ] && rm -f "$LAUFEND/lauf-$ID"
    if [ "$RESULT_OK" != 1 ]; then
        [ "$rc" -eq 0 ] && rc=1
        echo "FEHLGESCHLAGEN (Exit $rc): ${SHA:-$REF} ist nicht getestet." >&2
        exit "$rc"
    fi
}
trap on_exit EXIT
# Abbruch von außen (scripts/test.sh --abbrechen): aufräumen wie bei jedem Ende
trap 'exit 143' TERM INT HUP

# Messprotokoll (docs/testserver.md): eine Zeile je Lauf, auch für rote und abgebrochene
if [ -d /mnt/e/tmp ]; then PROTOKOLL_DEFAULT=/mnt/e/tmp/hubiplan-tests/laeufe.csv
else PROTOKOLL_DEFAULT="$(dirname "$STATE")/laeufe.csv"; fi
PROTOKOLL="${TEST_PROTOKOLL:-$PROTOKOLL_DEFAULT}"
protokoll() {
    [ "$PROTOKOLL" != 0 ] || return 0
    local rc=$1 jetzt erg rot=""
    jetzt=$(date +%s)
    if [ "$RESULT_OK" = 1 ]; then erg=${ERGEBNIS:-gruen}
    elif [ "$rc" = 143 ] || [ "$rc" = 130 ] || [ "$rc" = 129 ]; then erg=abgebrochen
    else erg=rot; fi
    if [ "$erg" != gruen-wackelig ] && [ -s "$WORK/berichte/pytest.xml" ]; then
        rot=$(grep -oE '<testcase [^>]*classname="[^"]*" name="[^"]*"[^/]*>[[:space:]]*<(failure|error)' \
            "$WORK/berichte/pytest.xml" 2> /dev/null | head -1 \
            | sed -E 's/.*classname="([^"]*)" name="([^"]*)".*/\1::\2/' || true)
    fi
    [ -n "$rot" ] || rot=${ROT_TEIL:-}
    (
        mkdir -p "$(dirname "$PROTOKOLL")"
        [ -s "$PROTOKOLL" ] || echo "ende,lauf,commit,platz,kerne,warten_s,ruesten_s,frontend_s,vorlauf_s,pytest_s,gesamt_s,ergebnis,erster_fehler,last" > "$PROTOKOLL"
        printf '%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,"%s",%s\n' "$(date -Iseconds)" "$ID" "${SHA:-}" \
            "${TESTPLATZ:-}" "${TEST_KERNE:-}" "$((T_PLATZ - ${TEST_ANGEFRAGT:-$T_PLATZ}))" \
            "${T_RUESTEN:-}" "$T_FE" "$T_VORLAUF" "$T_PYTEST" "$((jetzt - T_PLATZ))" "$erg" \
            "${rot//\"/}" "$(cut -d' ' -f1 /proc/loadavg 2> /dev/null)" >> "$PROTOKOLL"
    ) 2> /dev/null || true
}

# Den Commit sicher auflösen. Eine volle SHA löst git rev-parse auch dann auf,
# wenn der Commit im Klon fehlt; deshalb mit --verify gegen ^{commit} prüfen.
resolve() { git rev-parse --verify --quiet "$REF^{commit}" 2> /dev/null || true; }
COMMIT=$(resolve)
if [ -z "$COMMIT" ]; then
    echo "$REF fehlt im Klon, hole von allen Remotes …"
    git fetch --all --quiet || echo "Warnung: git fetch ist fehlgeschlagen." >&2
    COMMIT=$(resolve)
fi
if [ -z "$COMMIT" ]; then
    echo "Abbruch: $REF ist auch nach git fetch nicht im Klon $(pwd)." >&2
    echo "In WSL holt der Klon vom Windows-Checkout: dort erst git fetch origin, dann erneut testen." >&2
    exit 2
fi
REF="$COMMIT"
SHA=$(git rev-parse --short "$COMMIT")
TREE=$(git rev-parse "$COMMIT^{tree}")

# Kerne vom Testplatz; alle Container laufen nur auf dessen Kernen
WORKERS="$TEST_KERNE"
CPUS="--cpuset-cpus=$TESTPLATZ_CPUS"
# Java-Prüfwerkzeuge (E-Rechnung, PDF/A) starten je Test eine eigene JVM. Ohne Vorgabe richtet
# jede JVM GC- und JIT-Threads für alle Kerne des Platzes ein; mit -n Workern laufen dann
# Worker × Kerne Threads, und die Tests werden mit mehr Kernen langsamer. TEST_JAVA_OPTS=""
# schaltet das ab.
JAVA_ENV=(-e "JAVA_TOOL_OPTIONS=${TEST_JAVA_OPTS--XX:ActiveProcessorCount=1 -XX:+UseSerialGC -XX:TieredStopAtLevel=1}")
# Als Liste, damit Argumente mit Leerzeichen heil bleiben (-m "not migration")
PYTEST_ARGS=("$@")
[ "${#PYTEST_ARGS[@]}" -gt 0 ] || PYTEST_ARGS=(-q)

ID="hubiplan-test-$(date +%s)-$$"
mkdir -p "$LAUFEND"
printf '%s\n' "pid=$$" "ref=$SHA" "start=$(date -Iseconds)" "platz=${TESTPLATZ:-}" "ordner=$(pwd)" \
    > "$LAUFEND/lauf-$ID"
echo "Lauf-ID: $ID (abbrechen nur mit: scripts/test.sh --abbrechen $ID)"
# Jeder Container und jedes Netz dieses Laufs trägt das Label hubiplan.lauf=<ID>
docker() {
    case "${1:-} ${2:-}" in
        "run "*) shift; command docker run --label "hubiplan.lauf=$ID" "$@" ;;
        "network create") shift 2; command docker network create --label "hubiplan.lauf=$ID" "$@" ;;
        "volume create") shift 2; command docker volume create --label "hubiplan.lauf=$ID" "$@" ;;
        *) command docker "$@" ;;
    esac
}
export -f docker
export ID
# Eigene Image-Namen je Lauf: zwei gleichzeitige Läufe dürfen sich nicht überschreiben
BACKEND_IMG="hubiplan-test-backend:$ID"
BACKUP_IMG="hubiplan-test-backup:$ID"
FE_PID=""
WORK=$(mktemp -d)
cleanup() {
    [ -n "$FE_PID" ] && kill "$FE_PID" 2> /dev/null && wait "$FE_PID" 2> /dev/null || true
    docker rm -f "$ID-fe" > /dev/null 2>&1 || true
    docker rm -f "$ID-db" > /dev/null 2>&1 || true
    docker network rm "$ID" > /dev/null 2>&1 || true
    docker volume rm "$ID-backups" > /dev/null 2>&1 || true
    docker volume rm "$ID-data" > /dev/null 2>&1 || true
    docker volume rm "$ID-seed-data" > /dev/null 2>&1 || true
    for suffix in rotation-data rotation-restore rotation-backups; do
        docker volume rm "$ID-$suffix" > /dev/null 2>&1 || true
    done
    # Dateien aus Containern ggf. mit deren Rechten entfernen
    rm -rf "$WORK" 2> /dev/null         || docker run --rm -v "$WORK:/w" node:24-alpine rm -rf /w/backend /w/frontend /w/deploy /w/scripts /w/berichte
    rm -rf "$WORK"
    docker image rm "$BACKEND_IMG" "$BACKUP_IMG" > /dev/null 2>&1 || true
}

B_KEY=$(teil_schluessel backend "$COMMIT")
F_KEY=$(teil_schluessel frontend "$COMMIT")
RUN_BACKEND=1
RUN_FRONTEND=1
if [ "$#" -eq 0 ] && [ "${TEST_ALLES:-0}" != 1 ]; then
    if teil_gruen backend "$B_KEY" && [ "${BACKUP_TEST:-0}" != 1 ]; then RUN_BACKEND=0; fi
    if teil_gruen frontend "$F_KEY"; then RUN_FRONTEND=0; fi
fi

echo "Teste $SHA ($(git log -1 --format=%s "$COMMIT")) lokal mit $WORKERS Kernen …"
[ "$RUN_BACKEND" = 1 ] || echo "Backend: dieser Inhalt war schon grün, wird nicht erneut geprüft"
[ "$RUN_FRONTEND" = 1 ] || echo "Frontend: dieser Inhalt war schon grün, wird nicht erneut geprüft"
# Die Compose-Dateien und zwei Betriebsskripte lesen Tests im Container (F-06, siehe BETRIEBSDATEIEN)
git archive --format=tar "$REF" backend frontend deploy/backup docker-compose.server.yml \
    docker-compose.clamav.yml deploy/server-setup.sh deploy/datenschluessel-wechseln.sh \
    | tar -x -C "$WORK"
start=$(date +%s)

# --- Frontend, Teil 1 (im Hintergrund, während das Backend sich vorbereitet) ---
# Installieren, Typprüfung, Lint und Formatierung hängen nicht an Zeitlimits. Die
# Vitest-Tests laufen danach allein, noch vor pytest: mit dem Backend zusammen auf
# denselben Kernen werden ihre Wartezeiten (findBy…) zu knapp.
fe_run() {
    docker run --rm --name "$ID-fe" "$CPUS" -v "$WORK/frontend:/app" -v "$WORK/backend:/backend:ro" \
        -v hubiplan-npm-cache:/root/.npm -w /app node:24-alpine sh -c "$1"
}
fe_checks() {
    fe_run "npm ci --no-audit --no-fund --loglevel=error > /dev/null \
        && npm run -s typecheck && npm run -s lint > /dev/null && npm run -s format:check > /dev/null \
        && npm run -s i18n:check" || return $?
    echo "Frontend: Typprüfung, Lint, Format ok"
}
if [ "$RUN_FRONTEND" = 1 ] && [ "${TEST_PARALLEL:-1}" = 1 ]; then
    fe_checks > "$WORK/frontend.log" 2>&1 &
    FE_PID=$!
fi

# Teil sofort als grün vermerken (nur volle Läufe ohne eigene pytest-Argumente)
teil_vermerken() {
    [ "$EIGENE_ARGS" -eq 0 ] || return 0
    mkdir -p "$(dirname "$PARTS")"
    echo "$1 $2 $SHA $(date -Iseconds)" >> "$PARTS"
}
# --- Frontend, Teil 2: auf Teil 1 warten, dann Vitest allein ---
FE_FEHLER=0
frontend_teil2() {
    [ "$RUN_FRONTEND" = 1 ] || return 0
    local rc=0 fstart
    fstart=$(date +%s)
    if [ -n "$FE_PID" ]; then
        wait "$FE_PID" || rc=$?
        FE_PID=""
        cat "$WORK/frontend.log"
    else
        fe_checks || rc=$?
    fi
    if [ "$rc" = 0 ]; then
        if [ "${TEST_ABDECKUNG:-0}" = 1 ]; then
            fe_run "npx vitest run --maxWorkers=$WORKERS --reporter=dot --coverage" || rc=$?
            if [ "$rc" = 0 ]; then
                mkdir -p "$ABDECKUNG_ZIEL/$SHA"
                cp "$WORK/frontend/abdeckung/coverage-summary.json" "$ABDECKUNG_ZIEL/$SHA/frontend-summary.json"
                cp "$WORK/frontend/abdeckung/coverage-final.json" "$ABDECKUNG_ZIEL/$SHA/frontend-final.json"
                echo "Frontend: Abdeckung in $ABDECKUNG_ZIEL/$SHA/"
            fi
        else
            fe_run "npx vitest run --maxWorkers=$WORKERS --reporter=dot" || rc=$?
        fi
    fi
    T_FE=$(($(date +%s) - fstart))
    if [ "$rc" != 0 ]; then
        ROT_TEIL=frontend
        echo "Frontend: FEHLGESCHLAGEN" >&2
        FE_FEHLER=$rc
        return 0
    fi
    echo "Frontend: ok ($(($(date +%s) - fstart)) s)"
    teil_vermerken frontend "$F_KEY"
}

# --- Backend ---
MIG_SKIP=0
MIG_TEIL=0
if [ "$RUN_BACKEND" = 1 ]; then
    # Die Schichten mit den Abhängigkeiten nutzt Docker über die Läufe hinweg wieder
    docker build -q --build-arg REQUIREMENTS=requirements-dev.txt -t "$BACKEND_IMG" "$WORK/backend" > /dev/null
    docker network create "$ID" > /dev/null
    # Dasselbe festgeschriebene Datenbank-Image wie auf dem Server (docker-compose.server.yml)
    PG_IMAGE=$(git show "$REF:docker-compose.server.yml" | grep -m1 -oE 'image: postgres:[0-9][^ ]*' | cut -d' ' -f2)
    # max_locks_per_transaction: Das Aufräumen nach transaction=True-Tests leert alle Tabellen
    # in einer Transaktion; mit der Standardgrenze (64) reicht der Sperrspeicher unter Last nicht
    # („out of shared memory“). Nur für die Test-Datenbank, Server bleiben unverändert.
    docker run -d --name "$ID-db" --network "$ID" "$CPUS" --tmpfs /var/lib/postgresql \
        -e POSTGRES_USER=test -e POSTGRES_PASSWORD=test -e POSTGRES_DB=test \
        "$PG_IMAGE" -c max_connections=200 -c max_locks_per_transaction=256 > /dev/null
    until docker exec "$ID-db" pg_isready -U test > /dev/null 2>&1; do sleep 1; done
    # App-Rolle vorab anlegen, damit parallele Test-Datenbanken nicht darum konkurrieren
    docker exec "$ID-db" psql -q -U test -d test -c \
        "CREATE ROLE hubiplan_app NOLOGIN NOSUPERUSER NOBYPASSRLS" > /dev/null

    docker run --rm "$CPUS" --entrypoint sh "$BACKEND_IMG" \
        -c "ruff check . && ruff format --check ."
    echo "Backend: ruff ok"
    # Bekannte Schwachstellen in den festgeschriebenen Python-Paketen (OSV/PyPI, braucht Netz).
    # Gesamtaudit 11.11., H-02. Überspringen nur bewusst: TEST_PIP_AUDIT=0
    if [ "${TEST_PIP_AUDIT:-1}" = 1 ]; then
        # Befristete Ausnahme: CVE-2026-137940 (Pillow, Absturz in ImageMath) ist erst ab 13.1.0
        # behoben. HUBIplan nutzt ImageMath nicht (tests/test_pillow_ausnahme.py). Nach dem Datum
        # schlägt die Prüfung wieder an; mit Pillow 13.1.0 Ausnahme und Test entfernen.
        AUSNAHME=""
        if [ "$(date +%Y%m%d)" -le 20270131 ]; then
            AUSNAHME="--ignore-vuln CVE-2026-137940"
            echo "Backend: pip-audit übergeht CVE-2026-137940 (Pillow) bis 31.01.2027"
        fi
        docker run --rm "$CPUS" --entrypoint sh "$BACKEND_IMG" \
            -c "pip-audit --progress-spinner off --disable-pip --require-hashes $AUSNAHME -r requirements-dev.txt"
        echo "Backend: pip-audit ok"
    fi
    # Fehlende oder widersprüchliche Migrationen (z. B. zwei parallel gemergte 0007 derselben
    # App) gleich hier melden, nach Sekunden statt am Ende des Laufs. Ohne Datenbank.
    if ! out=$(docker run --rm "$CPUS" -e PYTHONWARNINGS=ignore -e DJANGO_DEBUG=true \
        -e DJANGO_SECRET_KEY=nur-test -e DATABASE_URL=postgres://keine@127.0.0.1:1/keine \
        --entrypoint python "$BACKEND_IMG" manage.py makemigrations --check --dry-run 2>&1); then
        echo "$out" >&2
        echo "Backend: Migrationen fehlen oder widersprechen sich (makemigrations --check)" >&2
        exit 1
    fi
    echo "Backend: Migrationen vollständig und ohne Konflikt"
    # Rückweg-Regel (docs/releases.md, Gesamtaudit 15.11. PF-06): neue Migrationen gegen den
    # letzten Release-Tag und gegen den vorigen main-Stand prüfen. Einzeln abschaltbar mit
    # MIGRATIONSPRUEFUNG_RELEASE=0 bzw. MIGRATIONSPRUEFUNG_MAIN=0. Skript aus dem geprüften Stand.
    if git cat-file -e "$COMMIT:scripts/pruefe-migrationen.py" 2> /dev/null; then
        git show "$COMMIT:scripts/pruefe-migrationen.py" | python3 - --selbsttest || exit 1
        git show "$COMMIT:scripts/pruefe-migrationen.py" | python3 - "$COMMIT" || exit 1
    fi
    # Übersetzung (konzepte/englisch.md): bis zur Abnahme nur Bericht, danach --streng
    docker run --rm "$CPUS" -e DJANGO_DEBUG=true -e DJANGO_SECRET_KEY=nur-test --entrypoint sh \
        "$BACKEND_IMG" -c "python manage.py uebersetzung_pruefen"

    # Webserver-Konfiguration (Caddy, nginx-Vorlagen für HestiaCP), aus dem geprüften Stand
    if git cat-file -e "$REF:scripts/pruefe-proxy.sh" 2> /dev/null; then
        git archive --format=tar "$REF" scripts/pruefe-proxy.sh deploy/web.Dockerfile deploy/Caddyfile \
            deploy/Caddyfile.proxy deploy/caddy deploy/hestia frontend/src/modules.tsx | tar -x -C "$WORK"
        "$WORK/scripts/pruefe-proxy.sh" "$WORK" "$CPUS"
    fi
    # Verhalten der Caddy-Konfiguration (Besucheradresse, Proxy-Geheimnis, /api/intern/, Kopfzeilen)
    if git cat-file -e "$REF:scripts/pruefe-caddy.sh" 2> /dev/null; then
        git archive --format=tar "$REF" scripts/pruefe-caddy.sh deploy/web.Dockerfile deploy/Caddyfile \
            deploy/Caddyfile.proxy deploy/caddy | tar -x -C "$WORK"
        "$WORK/scripts/pruefe-caddy.sh" "$WORK" "$CPUS"
    fi
    # Selbstupdate: Aktualisierer mit Wegwerf-Repository (braucht git und ssh-keygen)
    if git cat-file -e "$REF:scripts/pruefe-aktualisierer.sh" 2> /dev/null; then
        git archive --format=tar "$REF" scripts/pruefe-aktualisierer.sh deploy/aktualisierer \
            | tar -x -C "$WORK"
        "$WORK/scripts/pruefe-aktualisierer.sh" "$WORK"
    fi

    # Gemeinsamer Daten-Rückweg, nur mit Befehlsersatz und synthetischem Zielquellstand.
    if git cat-file -e "$REF:scripts/pruefe-daten-rueckweg.sh" 2> /dev/null; then
        git archive --format=tar "$REF" scripts/pruefe-daten-rueckweg.sh \
            deploy/daten-rueckweg.sh deploy/zurueck.sh deploy/server-setup.sh | tar -x -C "$WORK"
        sh "$WORK/scripts/pruefe-daten-rueckweg.sh" "$WORK"
    fi
    # Nur veröffentlichte Stände ausrollen (AGPL § 13, OPS-13): Wegwerf-Repositorys, ohne Netz
    if git cat-file -e "$REF:scripts/pruefe-veroeffentlicht.sh" 2> /dev/null; then
        git archive --format=tar "$REF" scripts/pruefe-veroeffentlicht.sh \
            deploy/veroeffentlicht.sh deploy/deploy.sh | tar -x -C "$WORK"
        bash "$WORK/scripts/pruefe-veroeffentlicht.sh" "$WORK"
    fi

    # Zweiter Backup-Ort (OPS-06): rsync/restic gegen Befehlsersatz, ohne Netz und Container
    if git cat-file -e "$REF:scripts/pruefe-zweitort.sh" 2> /dev/null; then
        git archive --format=tar "$REF" scripts/pruefe-zweitort.sh deploy/backup/zweitort.sh \
            deploy/backup/backup.sh deploy/hestia/hubiplan-restic-backup.sh | tar -x -C "$WORK"
        bash "$WORK/scripts/pruefe-zweitort.sh" "$WORK"
    fi

    if git cat-file -e "$REF:scripts/pruefe-schluesselwechsel-betrieb.sh" 2> /dev/null; then
        git archive "$REF" scripts/pruefe-schluesselwechsel-betrieb.sh deploy/datenschluessel-wechseln.sh \
            deploy/server-setup.sh deploy/zurueck.sh deploy/deploy.sh | tar -x -C "$WORK"
        bash "$WORK/scripts/pruefe-schluesselwechsel-betrieb.sh" "$WORK"
    fi

    # Testdatenbank: einmal migrieren und je Worker kopieren (CREATE DATABASE … TEMPLATE, 0,2 s)
    # statt in jedem Worker alle Migrationen (je ~40 s Rechenzeit). Die migrierte Datenbank
    # wird als Vorlage zwischengespeichert. Ihr Schlüssel umfasst alles, was den Stand nach
    # migrate bestimmt: Migrationen, die von ihnen eingebundenen Module, Modelle, apps.py,
    # Einstellungen, Abhängigkeiten und das Datenbank-Image. TEST_DB_CACHE=0: ohne Vorlage.
    db_key() {
        local mods files
        # Module, die Migrationen einbinden (z. B. core.rls, exchange.models)
        mods=$(git grep -h -E '^(from|import) [a-z_]+\.[a-z_.]+' "$REF" -- 'backend/*/migrations/*.py' \
            | sed -E 's/^(from|import) ([a-z_.]+).*/\2/' | sort -u | sed 's#\.#/#g; s#^#backend/#; s#$#.py#')
        files=$(git ls-tree -r --name-only "$REF" -- backend \
            | grep -E '/migrations/|/models/|models[a-z_]*\.py$|/apps\.py$|^backend/config/settings\.py$|^backend/requirements' || true)
        { printf '%s\n' "$PG_IMAGE"; printf '%s\n' $mods $files | sort -u \
            | xargs git ls-tree "$REF" -- 2> /dev/null; } | sha256sum | cut -c1-16
    }
    if [ -d /mnt/e/tmp ]; then DB_CACHE_DEFAULT=/mnt/e/tmp/hubiplan-tests/db-vorlagen
    else DB_CACHE_DEFAULT="$HOME/.cache/hubiplan-test-db"; fi
    DB_CACHE="${TEST_DB_CACHE:-$DB_CACHE_DEFAULT}"
    TEST_DB=test_test   # so nennt pytest-django die Testdatenbank zu „test“, mit -n dann test_test_gwN
    docker exec "$ID-db" createdb -U test "$TEST_DB"
    dbstart=$(date +%s)
    DUMP=""
    if [ "$DB_CACHE" != 0 ]; then
        mkdir -p "$DB_CACHE"
        DUMP="$DB_CACHE/$(db_key).dump"
    fi
    if [ -n "$DUMP" ] && [ -s "$DUMP" ] && docker exec -i "$ID-db" pg_restore -U test -d "$TEST_DB" -1 < "$DUMP"; then
        echo "Backend: Testdatenbank aus der Vorlage ($(($(date +%s) - dbstart)) s)"
    else
        if [ -n "$DUMP" ] && [ -s "$DUMP" ]; then
            echo "Warnung: Vorlage $DUMP ließ sich nicht einspielen, migriere neu." >&2
            docker exec "$ID-db" dropdb -U test "$TEST_DB"
            docker exec "$ID-db" createdb -U test "$TEST_DB"
        fi
        docker run --rm --network "$ID" "$CPUS" \
            -e DJANGO_DEBUG=true -e DJANGO_SECRET_KEY=nur-test \
            -e DATABASE_URL="postgres://test:test@$ID-db:5432/$TEST_DB" \
            --entrypoint python "$BACKEND_IMG" manage.py migrate -v0
        if [ -n "$DUMP" ]; then
            # Erst fertig schreiben, dann umbenennen: ein paralleler Lauf liest nie eine halbe Datei
            docker exec "$ID-db" pg_dump -U test -Fc "$TEST_DB" > "$DUMP.$ID" && mv "$DUMP.$ID" "$DUMP"
            rm -f "$DUMP.$ID"
            # Nur die zehn neuesten Vorlagen behalten
            # Räumt ein paralleler Lauf gleichzeitig auf, fehlt eine Datei schon: kein Fehler
            ls -1t "$DB_CACHE"/*.dump 2> /dev/null | tail -n +11 | xargs -r rm -f || true
        fi
        echo "Backend: Testdatenbank migriert ($(($(date +%s) - dbstart)) s)"
    fi
    for i in $(seq 0 $((WORKERS - 1))); do
        docker exec "$ID-db" psql -q -U test -d test -c \
            "CREATE DATABASE ${TEST_DB}_gw$i TEMPLATE $TEST_DB" > /dev/null
    done

    # Migrationstests (@pytest.mark.migration) migrieren hin und zurück und brauchen über ein
    # Drittel der Rechenzeit, der längste allein eine Viertelstunde. Jede Testdatei hat einen
    # eigenen Schlüssel und läuft nur, wenn er noch nicht grün war: die Datei, conftest.py,
    # factories.py und das Datenbank-Image, dazu die Migrationen der Apps, deren Stände sie
    # nennt („("members", "0022_…")“). Nennt sie keinen Stand, gilt der ganze Vorlagen-Schlüssel
    # und die von ihr eingebundenen Module. Neue Migrationen anderer Apps lassen alte
    # Migrationstests so aus; vor einem Release prüft TEST_ALLES=1 alles.
    # Ausgerollte Stände: Ist die Migration nach einem genannten Stand schon im letzten
    # Release-Tag, prüft der Test einen Weg, den die Betreiber schon gegangen sind. Dann zählen
    # von dieser App nur die Migrationen, die auch im Release stehen (wer eine ausgerollte
    # Migration ändert, löst den Test aus), nicht neue danach. Sind alle Stände der Datei
    # ausgerollt, zählen Release-Tag und requirements.txt statt settings.py,
    # requirements-dev.txt und der eingebundenen Module (diese prüfen die schnellen Tests).
    letztes_release=$(git tag --merged "$REF" --sort=-creatordate --list 'v[0-9]*' 2> /dev/null | head -n1 || true)
    mig_schluessel() {
        local datei="$1" mods staende app nr naechste mig_dateien="" offen=0
        staende=$(git show "$REF:$datei" | grep -oE '\("[a-z_]+", *"[0-9]{4}_[A-Za-z0-9_]*"\)' \
            | sed -E 's/^\("([a-z_]+)", *"([0-9]{4})_.*/\1 \2/' | sort -u || true)
        while read -r app nr; do
            [ -n "$app" ] || continue
            # erste Migration der App nach dem Stand (ohne: der Stand ist das Blatt)
            naechste=$(git ls-tree --name-only "$REF" -- "backend/$app/migrations/" \
                | grep -E '/[0-9]{4}_[^/]*\.py$' | awk -F/ -v nr="$nr" 'substr($NF, 1, 4) + 0 > nr + 0' | sort | head -n1 || true)
            if [ -n "$letztes_release" ] && { [ -z "$naechste" ] \
                || git cat-file -e "$letztes_release:$naechste" 2> /dev/null; }; then
                # nur die Migrationen der App, die auch im Release stehen (Inhalt aus REF)
                mig_dateien+=" $(git ls-tree -r --name-only "$letztes_release" -- "backend/$app/migrations/" | tr '\n' ' ')"
            else
                offen=1
                mig_dateien+=" backend/$app/migrations"
            fi
        done <<< "$staende"
        mods=""
        if [ -z "$staende" ] || [ "$offen" = 1 ]; then
            # „from a.b import c, d“ → a/b.py, a/b/__init__.py, a/b/c.py, a/b/c (Paket) …;
            # eingeklammerte Importlisten nehmen vorsichtshalber das ganze Paket a/b.
            mods=$(git show "$REF:$datei" | grep -E '^(from|import) [a-z_]+' | awk '
                { m = $2; gsub(/\./, "/", m); print m ".py"; print m "/__init__.py" }
                $1 == "import" { print m }
                $1 == "from" && $4 ~ /^\(/ { print m }
                $1 == "from" && $4 !~ /^\(/ {
                    sub(/^from [^ ]+ import /, ""); n = split($0, teile, ",")
                    for (i = 1; i <= n; i++) {
                        split(teile[i], w, " "); if (w[1] == "") continue
                        print m "/" w[1] ".py"; print m "/" w[1]
                    }
                }' | sed 's#^#backend/#' | sort -u || true)
        fi
        # shellcheck disable=SC2086
        {
            printf '%s\n' "$PG_IMAGE"
            if [ -z "$staende" ]; then
                db_key
            elif [ "$offen" = 1 ]; then
                git ls-tree "$REF" -- backend/requirements.txt backend/requirements-dev.txt \
                    backend/config/settings.py 2> /dev/null
            else
                printf 'ausgerollt %s\n' "$letztes_release"
                git ls-tree "$REF" -- backend/requirements.txt 2> /dev/null
            fi
            [ -z "$mig_dateien" ] || git ls-tree -r "$REF" -- $mig_dateien 2> /dev/null
            printf '%s\n' "$datei" backend/tests/conftest.py backend/tests/factories.py $mods \
                | sort -u | xargs git ls-tree "$REF" -- 2> /dev/null
        } | sha256sum | cut -c1-16
    }
    MIG_DATEIEN=()   # Schlüssel der Dateien, die laufen
    MIG_AUS=()       # schon grün, werden ausgelassen (Pfade relativ zu backend/)
    while read -r datei; do
        [ -n "$datei" ] || continue
        k=$(mig_schluessel "$datei")
        if [ "$#" -eq 0 ] && [ "${TEST_ALLES:-0}" != 1 ] && teil_gruen migration "$k"; then
            MIG_AUS+=("${datei#backend/}")
        else
            MIG_DATEIEN+=("$k")
        fi
    done < <(git grep -l 'mark\.migration' "$REF" -- 'backend/tests/test_*.py' | sed "s#^$REF:##" || true)
    MIG_MARK=()
    if [ "${#MIG_DATEIEN[@]}" = 0 ]; then
        MIG_SKIP=1
        MIG_MARK=(-m "not migration")
        echo "Backend: Migrationstests mit diesem Stand schon grün, werden ausgelassen"
    elif [ "${#MIG_AUS[@]}" -gt 0 ]; then
        MIG_TEIL=1
        echo "Backend: ${#MIG_DATEIEN[@]} Migrationstest-Dateien laufen, ${#MIG_AUS[@]} schon grün (ausgelassen)"
    fi

    # Frontend zuerst fertig (Vitest allein, ~1,5 min), damit ein roter Frontend-Test nach
    # Minuten statt nach dem ganzen Backend auffällt.
    frontend_teil2

    # Vorlauf: Testdateien, die der Stand gegenüber main ändert, laufen zuerst (meist 1–2 min).
    # Scheitert einer, endet der Lauf gleich und gibt den Platz frei.
    VORLAUF=()
    IGNORE=()
    # TEST_VORLAUF_BASIS: andere Basis als main (z. B. zum Ausprobieren)
    basis=""
    for r in ${TEST_VORLAUF_BASIS:-} refs/test-main/main origin/main main; do
        basis=$(git merge-base "$COMMIT" "$r" 2> /dev/null) && break
        basis=""
    done
    # Betriebsdateien, die Tests lesen (Gesamtaudit 19.11., F-06): Ohne sie wurden die
    # Prüfungen der Compose-Dateien im Testcontainer still übersprungen.
    BETRIEBSDATEIEN=()
    for f in docker-compose.server.yml docker-compose.clamav.yml deploy/server-setup.sh \
        deploy/datenschluessel-wechseln.sh; do
        [ -f "$WORK/$f" ] && BETRIEBSDATEIEN+=(-v "$WORK/$f:/$f:ro")
    done
    if [ "$EIGENE_ARGS" -eq 0 ] && [ -n "$basis" ] && [ "$basis" != "$COMMIT" ]; then
        mapfile -t VORLAUF < <(git diff --name-only --diff-filter=AMR "$basis" "$COMMIT" -- 'backend/*test_*.py' \
            | sed 's#^backend/##')
        [ "${#VORLAUF[@]}" -le 30 ] || VORLAUF=()
    fi
    # Mit Abdeckung kein Vorlauf: Dessen Tests fehlten sonst in der Messung des Hauptlaufs
    [ "${TEST_ABDECKUNG:-0}" != 1 ] || VORLAUF=()
    if [ "${#VORLAUF[@]}" -gt 0 ]; then
        vstart=$(date +%s)
        echo "Backend: Vorlauf mit ${#VORLAUF[@]} geänderten Testdatei(en) …"
        rc=0
        docker run --rm --network "$ID" "$CPUS" \
            -e DJANGO_DEBUG=true -e DJANGO_SECRET_KEY=nur-test \
            -e DATABASE_URL="postgres://test:test@$ID-db:5432/test" \
            -v "$WORK/deploy/backup/dateifelder.txt:/deploy/backup/dateifelder.txt:ro" \
            "${BETRIEBSDATEIEN[@]}" \
            "${JAVA_ENV[@]}" --entrypoint pytest "$BACKEND_IMG" -n "$WORKERS" --reuse-db --maxschedchunk=2 \
            -m "not migration" -q "${VORLAUF[@]}" || rc=$?
        # 5: alle Tests der Dateien sind Migrationstests, sie laufen im Hauptlauf
        if [ "$rc" != 0 ] && [ "$rc" != 5 ]; then
            T_VORLAUF=$(($(date +%s) - vstart)); ROT_TEIL="vorlauf: ${VORLAUF[*]}"
            echo "Backend: Vorlauf rot, Abbruch ohne Hauptlauf" >&2
            exit "$rc"
        fi
        T_VORLAUF=$(($(date +%s) - vstart))
        echo "Backend: Vorlauf ok ($T_VORLAUF s)"
        # Frische Kopien für den Hauptlauf
        for i in $(seq 0 $((WORKERS - 1))); do
            docker exec "$ID-db" psql -q -U test -d test -c "DROP DATABASE IF EXISTS ${TEST_DB}_gw$i" \
                -c "CREATE DATABASE ${TEST_DB}_gw$i TEMPLATE $TEST_DB" > /dev/null
        done
        # Ohne Migrationstests sind die Dateien damit vollständig geprüft
        if [ "$MIG_SKIP" = 1 ] && [ "$rc" = 0 ]; then
            for f in "${VORLAUF[@]}"; do IGNORE+=("--ignore=$f"); done
        fi
    fi
    [ "$FE_FEHLER" = 0 ] || exit "$FE_FEHLER"

    # --reuse-db: die Kopien nehmen (migrate prüft nur noch, dass nichts fehlt).
    # --maxschedchunk=2: kleine Pakete, damit die langsamen Tests (zuerst gesammelt, siehe
    # tests/conftest.py) auf verschiedene Worker verteilt werden.
    # --durations: die langsamsten Tests stehen im Protokoll; der JUnit-Bericht liefert dem
    # Messprotokoll den ersten roten Test.
    mkdir -p "$WORK/berichte"
    chmod 777 "$WORK/berichte"
    T_RUESTEN=$(($(date +%s) - T_PLATZ))
    # Abdeckung: coverage.py über pytest-cov, Einstellungen in backend/pyproject.toml
    COV_ARGS=()
    if [ "${TEST_ABDECKUNG:-0}" = 1 ]; then
        COV_ARGS=(--cov --cov-report= --cov-report=json:/berichte/abdeckung.json)
    fi
    pstart=$(date +%s)
    rc=0
    docker run --rm --network "$ID" "$CPUS" \
        -e DJANGO_DEBUG=true -e DJANGO_SECRET_KEY=nur-test \
        -e DATABASE_URL="postgres://test:test@$ID-db:5432/test" \
        -v "$WORK/deploy/backup/dateifelder.txt:/deploy/backup/dateifelder.txt:ro" \
        "${BETRIEBSDATEIEN[@]}" \
        -v "$WORK/berichte:/berichte" -e MIG_AUSLASSEN="${MIG_AUS[*]}" -e COVERAGE_FILE=/berichte/.coverage \
        "${JAVA_ENV[@]}" --entrypoint pytest "$BACKEND_IMG" -n "$WORKERS" --reuse-db --maxschedchunk=2 \
        --junitxml=/berichte/pytest.xml --durations="${TEST_DURATIONS:-30}" \
        "${MIG_MARK[@]}" "${IGNORE[@]}" "${COV_ARGS[@]}" "${PYTEST_ARGS[@]}" || rc=$?
    T_PYTEST=$(($(date +%s) - pstart))
    # Wackelige Tests (backend/tests/wackelig.txt, docs/testserver.md): Sind alle roten Tests
    # dort eingetragen, laufen genau sie einmal allein. Grün → der Lauf gilt als grün, das
    # Messprotokoll vermerkt „gruen-wackelig“. Jeder andere rote Test bleibt rot.
    if [ "$rc" != 0 ] && [ "$EIGENE_ARGS" -eq 0 ] && [ -s "$WORK/backend/tests/wackelig.txt" ] \
        && [ -s "$WORK/berichte/pytest.xml" ]; then
        mapfile -t ROTE < <(grep -oE '<testcase [^>]*classname="[^"]*" name="[^"]*"[^/]*>[[:space:]]*<(failure|error)' \
            "$WORK/berichte/pytest.xml" | sed -E 's/.*classname="([^"]*)" name="([^"]*)".*/\1 \2/' \
            | awk '{ n = split($1, t, "."); p = ""; i = 1
                     for (; i <= n; i++) { p = p (p == "" ? "" : "/") t[i]; if (t[i] ~ /^test_/) break }
                     id = p ".py"; for (i++; i <= n; i++) id = id "::" t[i]; print id "::" $2 }' | sort -u)
        bekannt=1
        for t in "${ROTE[@]}"; do
            grep -qxF "${t%%\[*}" <(grep -vE '^[[:space:]]*(#|$)' "$WORK/backend/tests/wackelig.txt" | sed 's/[[:space:]]*#.*//') \
                || bekannt=0
        done
        if [ "${#ROTE[@]}" -gt 0 ] && [ "${#ROTE[@]}" -le 5 ] && [ "$bekannt" = 1 ]; then
            echo "Backend: nur wackelige Tests rot (${ROTE[*]}), wiederhole sie einmal allein …"
            for i in 0; do
                docker exec "$ID-db" psql -q -U test -d test -c "DROP DATABASE IF EXISTS ${TEST_DB}_gw$i" \
                    -c "CREATE DATABASE ${TEST_DB}_gw$i TEMPLATE $TEST_DB" > /dev/null
            done
            if docker run --rm --network "$ID" "$CPUS" \
                -e DJANGO_DEBUG=true -e DJANGO_SECRET_KEY=nur-test \
                -e DATABASE_URL="postgres://test:test@$ID-db:5432/test" \
                -v "$WORK/deploy/backup/dateifelder.txt:/deploy/backup/dateifelder.txt:ro" \
                "${BETRIEBSDATEIEN[@]}" \
                "${JAVA_ENV[@]}" --entrypoint pytest "$BACKEND_IMG" -n 1 --reuse-db -q "${ROTE[@]}"; then
                echo "Backend: wackelige Tests allein grün; bitte reparieren (Messprotokoll)."
                ERGEBNIS=gruen-wackelig
                ROT_TEIL="wackelig: ${ROTE[*]}"
                rc=0
            fi
        fi
    fi
    [ "$rc" = 0 ] || exit "$rc"
    echo "Backend: Tests ok ($(($(date +%s) - start)) s)"
    if [ "${TEST_ABDECKUNG:-0}" = 1 ] && [ -s "$WORK/berichte/abdeckung.json" ]; then
        mkdir -p "$ABDECKUNG_ZIEL/$SHA"
        cp "$WORK/berichte/abdeckung.json" "$ABDECKUNG_ZIEL/$SHA/backend.json"
        # Nur der Gesamtwert: Funktionen und Klassen haben in coverage.py eigene "totals"
        echo "Backend: Abdeckung $(python3 -c 'import json, sys; print(json.load(open(sys.argv[1]))["totals"]["percent_covered_display"])' \
            "$WORK/berichte/abdeckung.json") % (Zeilen), Bericht in $ABDECKUNG_ZIEL/$SHA/"
    fi
    # Gleich vermerken: scheitert danach etwas anderes, läuft das Backend nicht noch einmal
    teil_vermerken backend "$B_KEY"
    for k in "${MIG_DATEIEN[@]}"; do teil_vermerken migration "$k"; done
else
    frontend_teil2
    [ "$FE_FEHLER" = 0 ] || exit "$FE_FEHLER"
fi

# --- Backup und Rücksicherung (optional) ---
if [ "${BACKUP_TEST:-0}" = "1" ]; then
    docker build -q -t "$BACKUP_IMG" "$WORK/deploy/backup" > /dev/null
    docker run --rm "$CPUS" -v "$WORK/deploy/backup/test_archive_check.py:/tmp/test_archive_check.py:ro" \
        --entrypoint python3 "$BACKUP_IMG" /tmp/test_archive_check.py
    docker run --rm --user 0 "$CPUS" --tmpfs /backups --tmpfs /tmp \
        -v "$WORK/deploy/backup/test-names.py:/tmp/test-names.py:ro" \
        --entrypoint python3 "$BACKUP_IMG" /tmp/test-names.py
    docker run --rm "$CPUS" --tmpfs /tmp -e BACKUP_HMAC_KEY=nur-ein-test \
        --entrypoint sh "$BACKUP_IMG" -c 'set -e
            mkdir /tmp/backups
            exec 9> /tmp/backups/.backup.lock; flock -n 9
            if BACKUP_DIR=/tmp/backups backup.sh > /dev/null 2>&1; then exit 1; fi
            test "$(find /tmp/backups -type f | wc -l)" = 1
            exec 9>&-
            flock -n /tmp/backups/.backup.lock true'
    echo "Backup: paralleler Starter abgewiesen, Sperre danach frei"
    # Synthetic source key: full local restoration must recover the exact bytes.
    printf '01234567890123456789012345678901' | base64 > "$WORK/test-data-key"
    chmod 644 "$WORK/test-data-key"
    docker volume create "$ID-seed-data" > /dev/null
    docker run --rm --user 0 "$CPUS" -v "$ID-seed-data:/data" --entrypoint sh "$BACKUP_IMG" \
        -c 'mkdir -p /data/media /data/private; chown -R 1000:1000 /data'
    docker exec "$ID-db" psql -q -U test -d test -c "CREATE DATABASE hubiplan" > /dev/null
    docker run --rm --network "$ID" "$CPUS" -e DJANGO_DEBUG=true \
        -e DJANGO_SECRET_KEY=nur-test -e DATABASE_URL="postgres://test:test@$ID-db:5432/hubiplan" \
        -v "$WORK/test-data-key:/run/secrets/datenschluessel:ro" \
        -e DATA_ENCRYPTION_KEY_FILE=/run/secrets/datenschluessel \
        -v "$ID-seed-data:/data" -e MEDIA_ROOT=/data/media -e PRIVATE_ROOT=/data/private \
        -v "$WORK/deploy/backup/test_application_restore.py:/tmp/test_application_restore.py:ro" \
        -e BACKUP_DB_PASSWORD=backup-nur-test \
        --entrypoint sh "$BACKEND_IMG" \
        -c "python manage.py migrate -v0 && python manage.py ensure_app_role > /dev/null && python manage.py seed_testdata --password Test-123456 > /dev/null && python /tmp/test_application_restore.py seed"
    docker volume create "$ID-backups" > /dev/null
    # Der Backup-Dienst läuft als Benutzer postgres (70)
    docker run --rm --user 0 -v "$ID-backups:/backups" --entrypoint chown         "$BACKUP_IMG" 70:70 /backups
    # Wie auf dem Server mit der Leserolle hubiplan_backup (GA8-06), nicht als Superuser, und
    # schreibgeschützt wie in docker-compose.server.yml (Sicherheitsprüfung 13.12., niedrig 12)
    docker run --rm --network "$ID" "$CPUS" --read-only --tmpfs /tmp:size=1g -v "$ID-backups:/backups" \
        -e PGHOST="$ID-db" -e PGUSER=hubiplan_backup -e PGPASSWORD=backup-nur-test -e PGDATABASE=hubiplan \
        -e BACKUP_PASSPHRASE=nur-ein-test -e BACKUP_HMAC_KEY=nur-ein-test --entrypoint sh "$BACKUP_IMG" \
        -c "backup.sh > /dev/null && tail -1 /backups/restore-test.log"
    # Die Leserolle darf nichts ändern
    docker run --rm --network "$ID" "$CPUS" -e PGHOST="$ID-db" -e PGUSER=hubiplan_backup \
        -e PGPASSWORD=backup-nur-test -e PGDATABASE=hubiplan --entrypoint sh "$BACKUP_IMG" \
        -c 'set -e
            test "$(psql -tAc "SELECT count(*) > 0 FROM members_membership")" = t
            for sql in "DELETE FROM members_membership" "SET default_transaction_read_only = off; DELETE FROM members_membership" "CREATE TABLE fremd (x int)" "ALTER ROLE hubiplan_backup SUPERUSER"; do
                if psql -v ON_ERROR_STOP=1 -qc "$sql" > /dev/null 2>&1; then echo "Leserolle durfte: $sql" >&2; exit 1; fi
            done'
    echo "Backup: Leserolle sichert vollständig und darf nichts ändern"
    # hmac.sh rechnet ohne Schlüssel in der Befehlszeile, muss aber wie openssl rechnen
    docker run --rm "$CPUS" --tmpfs /tmp --entrypoint sh "$BACKUP_IMG" \
        -c 'set -e
            head -c 200000 /dev/urandom > /tmp/datei; : > /tmp/leer
            for key in nur-ein-test "$(head -c 32 /dev/urandom | od -An -tx1 | tr -d " \n")" \
                       "$(head -c 70 /dev/urandom | od -An -tx1 | tr -d " \n")"; do
                for f in /tmp/datei /tmp/leer; do
                    a=$(openssl dgst -sha256 -mac HMAC -macopt "key:$key" -r "$f" | cut -d" " -f1)
                    b=$(BACKUP_HMAC_KEY="$key" hmac.sh "$f")
                    [ "$a" = "$b" ] || { echo "hmac.sh weicht von openssl ab" >&2; exit 1; }
                done
            done'
    echo "Backup: hmac.sh stimmt mit openssl überein"
    # Ein abgebrochener Dump darf kein Backup hinterlassen und muss fehlschlagen
    docker run --rm --network "$ID" "$CPUS" -v "$ID-backups:/backups" \
        -e PGHOST="$ID-db" -e PGUSER=test -e PGPASSWORD=test -e PGDATABASE=gibt_es_nicht \
        -e BACKUP_PASSPHRASE=nur-ein-test -e BACKUP_HMAC_KEY=nur-ein-test --entrypoint sh "$BACKUP_IMG" \
        -c 'n=$(ls /backups/db_*.enc | wc -l)
            if backup.sh > /dev/null 2>&1; then echo "Backup trotz Fehler gemeldet" >&2; exit 1; fi
            [ "$(ls /backups/db_*.enc | wc -l)" = "$n" ] && ! ls /backups/*.tmp > /dev/null 2>&1'
    echo "Backup: abgebrochener Dump wird erkannt"
    # Eine veränderte Backup-Datei darf nicht eingespielt werden
    docker run --rm --network "$ID" "$CPUS" -v "$ID-backups:/backups" \
        -e BACKUP_PASSPHRASE=nur-ein-test -e BACKUP_HMAC_KEY=nur-ein-test \
        --entrypoint sh "$BACKUP_IMG" \
        -c 'f=$(ls -1t /backups/db_*.enc | head -1); printf x >> "$f"
            if restore-test.sh > /dev/null 2>&1; then echo "Verändertes Backup eingespielt" >&2; exit 1; fi'
    echo "Backup: veränderte Datei wird abgewiesen"
    # Ein Dump mit eigenen psql-Befehlen führt beim Rücksicherungstest nichts aus (D-H03)
    docker run --rm "$CPUS" --tmpfs /tmp --entrypoint sh "$BACKUP_IMG" \
        -c 'printf "SELECT 1;\n\\\\! touch /tmp/ausgefuehrt\n" | gzip > /tmp/boese.sql.gz
            if BACKUP_DIR=/tmp restore-test.sh --klartext /tmp/boese.sql.gz db_probe.sql.gz.age > /dev/null 2>&1; then
                echo "Dump mit eigenem Befehl eingespielt" >&2; exit 1
            fi
            [ ! -e /tmp/ausgefuehrt ]'
    echo "Backup: Dump mit eigenen Befehlen wird abgewiesen"
    # Mit öffentlichem Schlüssel: Server kann verschlüsseln, aber nicht lesen
    docker run --rm --network "$ID" "$CPUS" -v "$ID-backups:/backups" --tmpfs /tmp \
        -e PGHOST="$ID-db" -e PGUSER=test -e PGPASSWORD=test -e PGDATABASE=hubiplan \
        -e BACKUP_HMAC_KEY=nur-ein-test --entrypoint sh "$BACKUP_IMG" \
        -c 'set -e
            age-keygen -o /tmp/schluessel 2> /dev/null
            BACKUP_PUBLIC_KEY=$(age-keygen -y /tmp/schluessel) backup.sh > /dev/null
            f=$(ls -1t /backups/db_*.sql.gz.age | head -1)
            verify.sh "$f"
            tail -1 /backups/restore-test.log | grep -q "$(basename "$f")"
            age -d -i /tmp/schluessel "$f" | gunzip | tail -n 5 | grep -q "dump complete"
            age-keygen -o /tmp/fremd 2> /dev/null
            if age -d -i /tmp/fremd "$f" > /dev/null 2>&1; then echo "Fremder Schlüssel entschlüsselt" >&2; exit 1; fi
            if ls /backups/*.tmp /backups/*.sql.gz > /dev/null 2>&1; then echo "Klartext liegt herum" >&2; exit 1; fi'
    echo "Backup: öffentlicher Schlüssel, Rücksicherung vor dem Verschlüsseln"
    # Dateiliste: jede Datei, auf die die Datenbank zeigt, muss im Backup stehen
    docker volume create "$ID-data" > /dev/null
    docker run --rm --user 0 -v "$ID-data:/data" --entrypoint sh "$BACKUP_IMG" \
        -c 'mkdir -p /data/media/logos /data/private && printf logo > /data/media/logos/da.png
            chmod -R a+rX /data'
    docker exec "$ID-db" psql -q -U test -d hubiplan -c \
        "UPDATE organizations_organization SET logo = CASE
             WHEN id = (SELECT min(id) FROM organizations_organization) THEN 'logos/da.png'
             WHEN id = (SELECT id FROM organizations_organization ORDER BY id OFFSET 1 LIMIT 1) THEN 'logos/fehlt.png'
             ELSE '' END" > /dev/null
    for mode in age enc; do
        docker run --rm --network "$ID" "$CPUS" -v "$ID-backups:/backups" --tmpfs /tmp \
            -v "$ID-data:/data:ro" -v "$WORK/test-data-key:/run/secrets/datenschluessel:ro" -e MODE="$mode" \
            -e PGHOST="$ID-db" -e PGUSER=test -e PGPASSWORD=test -e PGDATABASE=hubiplan \
            -e BACKUP_PASSPHRASE=nur-ein-test -e BACKUP_HMAC_KEY=nur-ein-test --entrypoint sh "$BACKUP_IMG" \
            -c 'set -e
                fail() { echo "Dateiliste ($MODE): $1" >&2; tail -5 /backups/restore-test.log >&2; exit 1; }
                if [ "$MODE" = age ]; then
                    age-keygen -o /tmp/schluessel 2> /dev/null
                    BACKUP_PUBLIC_KEY=$(age-keygen -y /tmp/schluessel) backup.sh > /dev/null
                    l=$(ls -1t /backups/dateien_*.sha256.age | head -1)
                    verify.sh "$l"
                    age -d -i /tmp/schluessel "$l" > /tmp/liste
                else
                    backup.sh > /dev/null && restore-test.sh > /dev/null
                    l=$(ls -1t /backups/dateien_*.sha256.enc | head -1)
                    verify.sh "$l"
                    openssl enc -d -aes-256-cbc -pbkdf2 -iter 200000 -pass env:BACKUP_PASSPHRASE -in "$l" > /tmp/liste
                fi
                grep -q "  ./media/logos/da.png$" /tmp/liste || fail "da.png fehlt in der Liste"
                (cd /data && sha256sum -c /tmp/liste > /dev/null) || fail "Prüfsummen passen nicht"
                # Letzter Lauf: Zeile „Rücksicherung ok … Dateien: …“ und davor seine Warnung
                tail -1 /backups/restore-test.log | grep -q "Dateien: 1 gesichert, .* Verweise" \
                    || fail "Zählung fehlt"
                block=$(awk "/WARNUNG: db_/ {b=\"\"} {b=b \$0 \"\n\"} END {printf \"%s\", b}" \
                    /backups/restore-test.log)
                echo "$block" | grep -q "^    ./media/logos/fehlt.png$" || fail "fehlt.png nicht gemeldet"
                if echo "$block" | grep -q "logos/da.png"; then fail "da.png fälschlich gemeldet"; fi
                grep -q "WARNUNG: .* Dateien fehlen" /backups/backup.log || fail "keine Warnung in backup.log"
                # Unvollständig: Merker für die Alarm-Mail, alte Backups bleiben (INF-F03)
                test -f /backups/.unvollstaendig || fail "Merker .unvollstaendig fehlt"
                grep -q "unvollständig, alte Backups bleiben" /backups/backup.log \
                    || fail "unvollständiges Backup hat alte Backups gelöscht"
'
    done
    echo "Backup: Dateiliste mit Prüfsummen, fehlende Dateien werden gemeldet"
    # Complete sets after the separate incomplete-reference checks above.
    docker run --rm --user 0 "$CPUS" -v "$ID-data:/data" -v "$ID-seed-data:/source:ro" \
        --entrypoint sh "$BACKUP_IMG" \
        -c 'cp -a /source/. /data/; printf recovered > /data/media/logos/fehlt.png; chmod -R a+rX /data'
    for mode in age enc; do
        docker run --rm --network "$ID" "$CPUS" --tmpfs /tmp -v "$ID-backups:/backups" \
            -v "$ID-data:/data:ro" -v "$WORK/test-data-key:/run/secrets/datenschluessel:ro" \
            -v "$WORK/deploy/backup/test-full-restore.sh:/tmp/test-full-restore.sh:ro" \
            -e MODE="$mode" -e PGHOST="$ID-db" -e PGUSER=test -e PGPASSWORD=test -e PGDATABASE=hubiplan \
            -e BACKUP_PASSPHRASE=nur-ein-test -e BACKUP_HMAC_KEY=nur-ein-test \
            --entrypoint sh "$BACKUP_IMG" /tmp/test-full-restore.sh
    done
    # Application-level probe: restore an independently decrypted SQL copy and use
    # the actually recovered snapshot key to decrypt real synthetic DB fields.
    docker exec "$ID-db" createdb -U test hubiplan_restore_probe
    docker run --rm "$CPUS" -v "$ID-backups:/backups" \
        -e BACKUP_PASSPHRASE=nur-ein-test -e BACKUP_HMAC_KEY=nur-ein-test \
        --entrypoint sh "$BACKUP_IMG" -c 'set -e; set -o pipefail
            d=$(cat /backups/test-probe-dump); verify.sh "$d"
            openssl enc -d -aes-256-cbc -pbkdf2 -iter 200000 -pass env:BACKUP_PASSPHRASE -in "$d" | gunzip' \
        | docker exec -i "$ID-db" psql -q -U test -d hubiplan_restore_probe -v ON_ERROR_STOP=1 > /dev/null
    docker run --rm "$CPUS" -v "$ID-backups:/backups" \
        -e BACKUP_PASSPHRASE=nur-ein-test -e BACKUP_HMAC_KEY=nur-ein-test \
        --entrypoint sh "$BACKUP_IMG" -c 'set -e
            k=$(cat /backups/test-probe-key); verify.sh "$k"
            openssl enc -d -aes-256-cbc -pbkdf2 -iter 200000 -pass env:BACKUP_PASSPHRASE -in "$k"' \
        > "$WORK/recovered-data-key"
    chmod 644 "$WORK/recovered-data-key" # synthetic key only, readable in backend container
    expected=$(docker run --rm --network "$ID" "$CPUS" -e DJANGO_DEBUG=true -e DJANGO_SECRET_KEY=nur-test \
        -v "$WORK/test-data-key:/run/secrets/datenschluessel:ro" -e DATA_ENCRYPTION_KEY_FILE=/run/secrets/datenschluessel \
        -e DATABASE_URL="postgres://test:test@$ID-db:5432/hubiplan" \
        -v "$WORK/deploy/backup/test_application_restore.py:/tmp/test_application_restore.py:ro" \
        --entrypoint python "$BACKEND_IMG" /tmp/test_application_restore.py fingerprint)
    actual=$(docker run --rm --network "$ID" "$CPUS" -e DJANGO_DEBUG=true -e DJANGO_SECRET_KEY=nur-test \
        -v "$WORK/recovered-data-key:/run/secrets/datenschluessel:ro" -e DATA_ENCRYPTION_KEY_FILE=/run/secrets/datenschluessel \
        -e DATABASE_URL="postgres://test:test@$ID-db:5432/hubiplan_restore_probe" \
        -v "$WORK/deploy/backup/test_application_restore.py:/tmp/test_application_restore.py:ro" \
        --entrypoint python "$BACKEND_IMG" /tmp/test_application_restore.py fingerprint)
    [ "$expected" = "$actual" ] || { echo "Restored encrypted fields differ" >&2; exit 1; }
    echo "Backup: Geburtsdaten und Rechnungs-/Rundschreibenkontakte mit wiederhergestelltem Satzschlüssel entschlüsselt"
    if git cat-file -e "$REF:scripts/pruefe-schluesselwechsel-restore.sh" 2> /dev/null; then
        git archive "$REF" scripts/pruefe-schluesselwechsel-restore.sh | tar -x -C "$WORK"
        source "$WORK/scripts/pruefe-schluesselwechsel-restore.sh"
    fi
    docker volume rm "$ID-data" > /dev/null
fi

if [ "$#" -gt 0 ]; then
    # Teil-Läufe (eigene pytest-Argumente) zählen nicht als Freigabe zum Ausrollen
    echo "Grün (Teil-Lauf, nicht als getestet vermerkt): $SHA"
    ERGEBNIS=teil-gruen
    RESULT_OK=1
    exit 0
fi
mkdir -p "$(dirname "$STATE")"
jetzt=$(date -Iseconds)
vermerk=""
if [ "$RUN_BACKEND" = 0 ] || [ "$RUN_FRONTEND" = 0 ] || [ "$MIG_SKIP" = 1 ] || [ "$MIG_TEIL" = 1 ]; then vermerk=" teilweise"; fi
echo "$TREE $SHA $jetzt$vermerk" >> "$STATE"
echo "Alles grün: $SHA ist als getestet vermerkt ($(($(date +%s) - start)) s gesamt)."
RESULT_OK=1
