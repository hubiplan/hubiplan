#!/usr/bin/env bash
# Rollt den aktuellen Stand (oder eine angegebene Git-Referenz) auf einen Server aus,
# ohne weitere Angaben auf den Testserver. Dessen SSH-Ziel (z. B. root@test.example.org)
# steht nur lokal in ~/.config/hubiplan/testserver, nicht im Repository.
#
#   deploy/deploy.sh               # aktueller Commit (HEAD)
#   deploy/deploy.sh origin/main   # bestimmter Branch/Commit
#   deploy/deploy.sh v2026.11.0    # Release (Tag), siehe docs/releases.md
#
# Echtserver (HestiaCP davor; siehe docs/echtbetrieb.md):
#   SSH=/mnt/c/Windows/System32/OpenSSH/ssh.exe DEPLOY_HOST=deploy@server.example.org DEPLOY_SUDO=1 \
#   SITE_HOST=verein.example.org HUBIPLAN_HINTER_PROXY=1 deploy/deploy.sh
# SITE_HOST, HUBIPLAN_HINTER_PROXY und WEB_PORT wirken nur beim allerersten
# Ausrollen (sie landen dann in der .env auf dem Server).
# BACKUP_PUBLIC_KEY=age1… setzt (oder ersetzt) den öffentlichen Backup-Schlüssel.
#
# Übertragen wird nur, was eingecheckt ist (git archive). Die .env auf dem
# Server bleibt erhalten. SSH-Zugang siehe docs/testserver.md.
#
# Ausgerollt wird nur ein Stand, der vorher lokal mit scripts/test.sh
# erfolgreich getestet wurde (gleicher Git-Tree). Tests laufen nie auf dem Server.
# Und nur ein Stand, den das öffentliche Repository (HUBIPLAN_SOURCE_URL) enthält
# (deploy/veroeffentlicht.sh); reine Testserver: HUBIPLAN_UNVEROEFFENTLICHT_ERLAUBT=1.
set -euo pipefail

TESTSERVER_DATEI="${HUBIPLAN_TESTSERVER_FILE:-$HOME/.config/hubiplan/testserver}"
HOST="${DEPLOY_HOST:-$(head -n1 "$TESTSERVER_DATEI" 2>/dev/null || true)}"
if [ -z "$HOST" ]; then
    echo "Abbruch: Kein Ziel. DEPLOY_HOST=benutzer@server setzen oder das SSH-Ziel des" >&2
    echo "Testservers in $TESTSERVER_DATEI eintragen." >&2
    exit 1
fi
DIR="${DEPLOY_DIR:-/opt/hubiplan}"
# Der Ordner steht unten in Befehlen auf dem Server: nur ein gewöhnlicher absoluter Pfad
case "$DIR" in
    /*) ;;
    *) echo "Abbruch: DEPLOY_DIR muss ein absoluter Pfad sein." >&2; exit 1 ;;
esac
case "$DIR" in
    *[!A-Za-z0-9_./-]*) echo "Abbruch: DEPLOY_DIR enthält unzulässige Zeichen." >&2; exit 1 ;;
esac
SSH="${SSH:-ssh}"
# Optional: Pfad zum privaten Schlüssel, z. B. DEPLOY_KEY=~/.ssh/deploy_key
if [ -n "${DEPLOY_KEY:-}" ]; then
    SSH_ARGS=(-i "$DEPLOY_KEY" -o IdentitiesOnly=yes)
else
    SSH_ARGS=()
fi
# Als normaler Benutzer anmelden und mit sudo arbeiten (DEPLOY_SUDO=1)
SUDO=""
[ -n "${DEPLOY_SUDO:-}" ] && SUDO="sudo "
# Angaben für eine neue .env (nur beim ersten Ausrollen genutzt)
SETUP_ENV=""
for v in SITE_HOST HUBIPLAN_HINTER_PROXY WEB_PORT BACKUP_PUBLIC_KEY; do
    if [ -n "${!v:-}" ]; then
        case "${!v}" in
            *[!A-Za-z0-9.-]*) echo "Abbruch: $v enthält unerlaubte Zeichen." >&2; exit 1 ;;
        esac
        SETUP_ENV="$SETUP_ENV $v=${!v}"
    fi
done
REF="${1:-HEAD}"
# Einmal auf den Commit festlegen: Geprüft, übertragen und vermerkt wird genau dieser
# Stand, auch wenn sich HEAD oder ein Branch inzwischen ändert (Gesamtaudit 31.10.b, INF-F05)
REF=$(git rev-parse --verify "$REF^{commit}")

TREE=$(git rev-parse "$REF^{tree}")
STATE="${HUBIPLAN_TESTED_FILE:-$HOME/.local/state/hubiplan/tested-trees}"
if ! grep -q "^$TREE " "$STATE" 2>/dev/null; then
    echo "Abbruch: $(git rev-parse --short "$REF") ist nicht lokal getestet." >&2
    echo "Erst scripts/test.sh $REF ausführen (in WSL), dann ausrollen." >&2
    exit 1
fi

# Nur veröffentlichte Stände ausrollen (AGPL § 13, Gesamtaudit 15.11., OPS-13): /lizenz verlinkt
# HUBIPLAN_SOURCE_URL mit genau diesem Commit. Geprüft wird gegen die Adresse, die die Instanz
# anzeigt: HUBIPLAN_SOURCE_URL aus der .env des Servers, sonst der Standard aus
# docker-compose.server.yml des auszurollenden Stands. Nicht erreichbar heißt nicht veröffentlicht.
# Nur reine Testserver: HUBIPLAN_UNVEROEFFENTLICHT_ERLAUBT=1 (Warnung, siehe docs/betrieb.md).
# shellcheck source=deploy/veroeffentlicht.sh
. "$(dirname "${BASH_SOURCE[0]}")/veroeffentlicht.sh"
QUELLE=""
if [ "${HUBIPLAN_UNVEROEFFENTLICHT_ERLAUBT:-}" != 1 ]; then
    if ! QUELLE=$("$SSH" "${SSH_ARGS[@]}" "$HOST" \
        "if ${SUDO}test -f '$DIR/.env'; then ${SUDO}sed -n 's/^HUBIPLAN_SOURCE_URL=//p' '$DIR/.env'; fi" < /dev/null); then
        echo "Abbruch: HUBIPLAN_SOURCE_URL auf $HOST nicht lesbar; Veröffentlichung nicht prüfbar." >&2
        exit 1
    fi
    QUELLE=$(printf '%s\n' "$QUELLE" | tail -n 1 | tr -d '\r"'\''')
    if [ -z "$QUELLE" ]; then
        QUELLE=$(git show "$REF:docker-compose.server.yml" 2> /dev/null |
            sed -n 's/.*HUBIPLAN_SOURCE_URL:-\([^}]*\)}.*/\1/p' | head -n 1)
    fi
fi
veroeffentlicht_pruefen "$(git rev-parse --show-toplevel)" "$REF" "$QUELLE" || exit 1
# Im Rollout-Protokoll sichtbar halten, wenn ohne Prüfung ausgerollt wurde
ZUSATZ=""
[ "${HUBIPLAN_UNVEROEFFENTLICHT_ERLAUBT:-}" != 1 ] || ZUSATZ=" (unveroeffentlicht-erlaubt)"

# Sperre auf dem Server: Ein zweiter gleichzeitiger Lauf (von welchem Rechner auch immer)
# bricht ab, statt den Zwischenstand des ersten zu löschen (Vorfälle 31.10. und 01.11.).
# mkdir ist atomar; die Sperre verschwindet am Ende des Laufs, auch bei Fehlern.
SPERRE="$DIR.sperre"
WER="$(git rev-parse --short "$REF") $(date -u +%Y-%m-%dT%H:%M:%SZ) $(hostname 2>/dev/null || echo ?)"
case "$WER" in
    *[!A-Za-z0-9.:_\ -]*) WER="$(git rev-parse --short "$REF")" ;;
esac
if ! "$SSH" "${SSH_ARGS[@]}" "$HOST" "${SUDO}mkdir '$SPERRE' 2> /dev/null && echo '$WER' | ${SUDO}tee '$SPERRE/lauf' > /dev/null"; then
    echo "Abbruch: Auf $HOST läuft schon ein Ausrollen (Sperre $SPERRE):" >&2
    "$SSH" "${SSH_ARGS[@]}" "$HOST" "cat '$SPERRE/lauf' 2> /dev/null" >&2 || true
    echo "Bitte warten, bis er fertig ist. Hängt die Sperre nach einem abgebrochenen Lauf," >&2
    echo "auf dem Server prüfen, dass nichts mehr läuft, dann: ${SUDO}rm -r '$SPERRE'" >&2
    exit 1
fi
sperre_loesen() {
    "$SSH" "${SSH_ARGS[@]}" "$HOST" "${SUDO}rm -r '$SPERRE'" || \
        echo "Warnung: Sperre $SPERRE konnte nicht entfernt werden." >&2
}
trap sperre_loesen EXIT
if ! "$SSH" "${SSH_ARGS[@]}" "$HOST" "test ! -e '$DIR.datenschluesselwechsel/status' && test ! -d '$DIR.datenschluesselwechsel/offen'"; then
    echo "Abbruch: Schlüsselwechsel-Wartung offen; zuerst im bestehenden Stand fortsetzen." >&2
    exit 1
fi

echo "Rolle $(git rev-parse --short "$REF") nach $HOST:$DIR aus …"

# Neue Fassung in einen eigenen Ordner neben der laufenden entpacken (mit deren .env).
# Die laufende Fassung bleibt unberührt, bis die neue gebaut ist; server-setup.sh tauscht
# dann die Ordner und geht bei einem Fehler automatisch zurück (Gesamtaudit 30.10.a, I-R01).
NEU="$DIR.neu"
"$SSH" "${SSH_ARGS[@]}" "$HOST" "${SUDO}rm -rf '$NEU' && ${SUDO}mkdir -p '$NEU' && ${SUDO}chmod 755 '$NEU' && if [ -f '$DIR/.env' ]; then ${SUDO}cp -p '$DIR/.env' '$NEU/.env'; fi"
git archive --format=tar "$REF" | "$SSH" "${SSH_ARGS[@]}" "$HOST" "${SUDO}tar -x --no-same-owner -C '$NEU'"
# Welche Fassung läuft (für deploy/zurueck.sh und zur Anzeige)
git rev-parse "$REF" | "$SSH" "${SSH_ARGS[@]}" "$HOST" "${SUDO}tee '$NEU/.fassung' > /dev/null"
# Versionsnummer (docs/releases.md): Release-Tag „v2026.11.0“ → „2026.11.0“; Stand nach dem
# letzten Release → „2026.11.0+3.0a5d21e“ (3 Commits danach); ohne Release nur der Commit.
version_von() {
    local tag
    if tag=$(git describe --tags --exact-match --match 'v[0-9]*' "$1" 2> /dev/null); then
        echo "${tag#v}"
    elif tag=$(git describe --tags --abbrev=7 --match 'v[0-9]*' "$1" 2> /dev/null); then
        # v2026.11.0-3-g0a5d21e
        local rest="${tag%-g*}"
        echo "${rest%-*}+${rest##*-}.${tag##*-g}" | sed 's/^v//'
    else
        git rev-parse --short=7 "$1"
    fi
}
VERSION=$(version_von "$REF")
case "$VERSION" in
    *[!A-Za-z0-9.+]*) echo "Abbruch: unerwartete Versionsnummer „$VERSION“." >&2; exit 1 ;;
esac
echo "$VERSION" | "$SSH" "${SSH_ARGS[@]}" "$HOST" "${SUDO}tee '$NEU/.version' > /dev/null"
echo "Version $VERSION"

# Rollout-Protokoll neben dem Programmordner (bleibt beim Ordnertausch erhalten):
# eine Zeile je Lauf mit Zeit (UTC), Commit, Version und Ergebnis
protokoll() {
    local zeile
    zeile="$(date -u +%Y-%m-%dT%H:%M:%SZ) $(git rev-parse --short=7 "$REF") $VERSION $1"
    echo "$zeile" | "$SSH" "${SSH_ARGS[@]}" "$HOST" "${SUDO}tee -a '$DIR.protokoll' > /dev/null" || \
        echo "Warnung: Rollout-Protokoll $DIR.protokoll nicht geschrieben." >&2
}

if "$SSH" "${SSH_ARGS[@]}" "$HOST" "cd '$NEU' && ${SUDO}env$SETUP_ENV ZIEL='$DIR' sh deploy/server-setup.sh"; then
    # Befund der Nachprüfung (server-setup.sh) mit ins Protokoll
    NACH=$("$SSH" "${SSH_ARGS[@]}" "$HOST" "cat '$DIR/.nachpruefung' 2> /dev/null" < /dev/null | tr -cd 'A-Za-z0-9() -' || true)
    protokoll "ausgerollt$ZUSATZ (nachpruefung: ${NACH:-unbekannt})"
else
    rc=$?
    protokoll "fehlgeschlagen ($rc)"
    exit "$rc"
fi
