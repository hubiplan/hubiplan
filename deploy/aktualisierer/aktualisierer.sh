#!/usr/bin/env bash
# Selbstupdate (konzepte/selbstupdate.md, 7b): arbeitet einen Auftrag aus HUBIplan ab.
# Läuft auf dem Server als root, außerhalb der Container, gestartet von einem systemd-Timer
# (eingerichtet von deploy/server-setup.sh, wenn in der .env HUBIPLAN_SELBSTUPDATE=1 steht):
#
#   aktualisierer.sh /opt/hubiplan
#
# HUBIplan schreibt nur die Datei „auftrag“ in den Auftragsordner (AKTUALISIERUNG_DIR,
# Standard /opt/hubiplan-aktualisierung), je Zeile NAME=WERT:
#   version=2026.12.0          Release, auf das aktualisiert werden soll
#   sicherung=ja|nein          Wunsch „vorher sichern“ (Standard ja)
#   aktion=update|zurueck      „zurueck“: zur Fassung vor dem letzten Selbstupdate
# Alles Weitere entscheidet dieses Skript: Es nimmt nur einen Release-Tag aus dem eingetragenen
# Repository, dessen Signatur zu deploy/release-schluessel der LAUFENDEN Fassung passt und der
# den laufenden Stand enthält. Ob ohne Sicherung ausgerollt werden darf, entscheidet es selbst
# aus dem signierten Changelog und dem Stand des Backups (konzepte/update-ueber-weboberflaeche.md,
# §6), nie aus dem Auftrag allein. Dann rollt es aus wie deploy.sh (server-setup.sh mit
# automatischem Rückweg). Das Ergebnis steht in „ergebnis“, ein möglicher Rückweg in
# „rueckweg“, das Protokoll in ZIEL.protokoll.
#
# Der Auftragsordner gehört dem Backend (UID 1000). Darin öffnet dieses Skript (root) keine
# Datei zum Schreiben: Ergebnis und Ausgaben entstehen in einem eigenen Ordner nur für root
# (AKTUALISIERUNG_DIR.root) und landen per Umbenennen im Auftragsordner. Ein Symlink dort
# kann so keine fremde Datei überschreiben (Audit 03.11. GA-S10).
set -euo pipefail

ZIEL="${1:-/opt/hubiplan}"
ZIEL="${ZIEL%/}"
[ -f "$ZIEL/.env" ] || exit 0
wert() {
    grep "^$1=" "$ZIEL/.env" | tail -n1 | cut -d= -f2- || true
}
[ "$(wert HUBIPLAN_SELBSTUPDATE)" = 1 ] || exit 0

DIR="$(wert AKTUALISIERUNG_DIR)"
DIR="${DIR:-/opt/hubiplan-aktualisierung}"
REPO_URL="$(wert HUBIPLAN_UPDATE_REPO)"
REPO_URL="${REPO_URL:-https://github.com/hubiplan/hubiplan.git}"
QUELLE="${HUBIPLAN_QUELLE:-$ZIEL-quelle.git}"
SETUP="${HUBIPLAN_SETUP:-sh deploy/server-setup.sh}"
MIN_FREI_MB="${HUBIPLAN_MIN_FREI_MB:-4096}"
DOCKER_DIR="${HUBIPLAN_DOCKER_DIR:-/var/lib/docker}"
ZURUECK="${HUBIPLAN_ZURUECK:-sh deploy/zurueck.sh}"
# Ohne Sicherung nur, wenn die letzte vollständige jünger ist als das (Sekunden)
MAX_ALTER_SICHERUNG=$((24 * 60 * 60))
# Zurück zur vorigen Fassung höchstens so lange nach dem Update (Sekunden)
RUECKWEG_FRIST=$((7 * 24 * 60 * 60))

DIR="${DIR%/}"
# Eigener Ordner nur für root, neben dem Auftragsordner (gleiches Dateisystem zum Umbenennen)
PRIVAT="$DIR.root"
AUFTRAG="$PRIVAT/auftrag.laeuft"
SPERRE="$ZIEL.sperre"
privat_pruefen() {
    if [ -L "$DIR" ] || [ ! -d "$DIR" ]; then
        echo "Abbruch: $DIR ist kein Ordner." >&2
        exit 1
    fi
    if [ -L "$PRIVAT" ] || { [ -e "$PRIVAT" ] && [ ! -d "$PRIVAT" ]; }; then
        echo "Abbruch: $PRIVAT ist kein Ordner." >&2
        exit 1
    fi
    mkdir -p "$PRIVAT"
    chmod 700 "$PRIVAT"
    if [ "$(stat -c %u "$PRIVAT")" != "$(id -u)" ] ||
        [ "$(stat -c %d "$PRIVAT")" != "$(stat -c %d "$DIR")" ]; then
        echo "Abbruch: $PRIVAT gehört nicht $(id -un) oder liegt auf einem anderen Dateisystem als $DIR." >&2
        exit 1
    fi
}

# Eintrag im Auftragsordner entfernen, ohne einem Symlink zu folgen. Ein Ordner, den das
# Backend dort an die Stelle einer Datei gelegt hat, wandert erst in den Ordner nur für root
# und wird dort gelöscht (Sicherheitsprüfung 04.12.2026, INFRA-M1).
wegraeumen() {
    local ziel="$DIR/$1" weg
    [ -e "$ziel" ] || [ -L "$ziel" ] || return 0
    if [ -d "$ziel" ] && [ ! -L "$ziel" ]; then
        weg="$(mktemp -d "$PRIVAT/weg.XXXXXX")"
        mv -T "$ziel" "$weg/eintrag" || true
        rm -rf "$weg"
    else
        rm -f "$ziel"
    fi
}

# Datei aus PRIVAT in den Auftragsordner legen: rename ersetzt einen Symlink, folgt ihm nicht;
# ein Ordner gleichen Namens blockiert es nicht
ablegen() {
    chmod 644 "$1"
    if [ -d "$DIR/$2" ] && [ ! -L "$DIR/$2" ]; then
        wegraeumen "$2"
    fi
    mv -fT "$1" "$DIR/$2" || {
        rm -f "$1"
        return 1
    }
}

ergebnis() {
    local status="$1" text="$2" neu
    neu="$(mktemp "$PRIVAT/ergebnis.XXXXXX")"
    {
        echo "status=$status"
        echo "version=${VERSION:-}"
        echo "zeit=$(date -u +%Y-%m-%dT%H:%M:%SZ)"
        echo "text=${text//$'\n'/ }"
    } > "$neu"
    # Auch wenn das Ergebnis nicht abgelegt werden kann: Der Auftrag gilt als erledigt, sonst
    # meldete jeder folgende Lauf einen abgebrochenen (INFRA-M1)
    local abgelegt=0
    ablegen "$neu" ergebnis || abgelegt=1
    # „laeuft“ ist ein Zwischenstand; der Auftrag bleibt dabei übernommen
    if [ "$status" != laeuft ]; then
        rm -rf "$AUFTRAG" || true
        wegraeumen auftrag.laeuft || true
    fi
    echo "$status: $text"
    return "$abgelegt"
}
fehler() {
    ergebnis fehler "$1"
    exit 1
}
status_schreiben() {
    ergebnis laeuft "$1"
}

# Ein Lauf, der hart endete (Neustart, kill -9, Speicher), hinterlässt seinen übernommenen
# Auftrag. systemd startet nie zwei Läufe zugleich; liegt er beim Start noch da, ist der
# vorige Lauf tot. Melden statt aufräumen: Welche Fassung läuft und ob die Sperre weg darf,
# prüft der Betreiber (konzepte/update-ueber-weboberflaeche.md, §7).
if [ -d "$PRIVAT" ] && [ ! -L "$PRIVAT" ] && { [ -e "$AUFTRAG" ] || [ -L "$AUFTRAG" ]; }; then
    privat_pruefen
    VERSION=""
    if [ -f "$AUFTRAG" ] && [ ! -L "$AUFTRAG" ]; then
        VERSION="$(head -c 400 "$AUFTRAG" | sed -n 's/^version=\([0-9.]*\)$/\1/p' | head -n1)"
    fi
    echo "$(date -u +%Y-%m-%dT%H:%M:%SZ) ? ${VERSION:-?} selbstupdate abgebrochen" >> "$ZIEL.protokoll" || true
    # fehler beendet den Lauf: Ein schon wartender neuer Auftrag läuft nicht gleich auf dem
    # womöglich halben Stand weiter (Sicherheitsprüfung 06.12.2026, M-03); er bleibt liegen
    # und kommt erst im nächsten Lauf dran.
    fehler "Das letzte Selbstupdate wurde hart abgebrochen (z. B. durch einen Neustart). Bitte den Betreiber prüfen lassen, welche Fassung läuft; eine liegengebliebene Sperre $SPERRE entfernt er erst danach."
fi

# Auch eine Pipe, ein Ordner oder ein hängender Symlink zählt als Auftrag: Er wird unten
# übernommen und als ungültig gemeldet, statt den Auftragsordner still zu blockieren.
[ -e "$DIR/auftrag" ] || [ -L "$DIR/auftrag" ] || exit 0
privat_pruefen

# Auftrag übernehmen; ein zweiter Lauf findet ihn dann nicht mehr. Er wandert gleich in den
# Ordner nur für root: Dort kann ihn das Backend (UID 1000) zwischen Prüfung und Lesen nicht
# mehr gegen eine Pipe oder einen Symlink tauschen (Sicherheitsprüfung 26.11., D-M01).
rm -rf "$AUFTRAG"
mv -T "$DIR/auftrag" "$AUFTRAG" 2> /dev/null || exit 0

# Nur eine kleine, gewöhnliche Datei lesen (kein Symlink, keine Pipe)
[ -f "$AUFTRAG" ] && [ ! -L "$AUFTRAG" ] || fehler "Ungültiger Auftrag."
INHALT="$(head -c 400 "$AUFTRAG")"
feld() {
    printf '%s\n' "$INHALT" | sed -n "s/^$1=//p" | head -n1
}
VERSION="$(feld version)"
AKTION="$(feld aktion)"
AKTION="${AKTION:-update}"
SICHERUNG_WUNSCH="$(feld sicherung)"
SICHERUNG_WUNSCH="${SICHERUNG_WUNSCH:-ja}"
# Für die Anzeige in HUBIplan („Auftrag läuft“): leere Marke im Auftragsordner, nie gelesen
ablegen "$(mktemp "$PRIVAT/marke.XXXXXX")" auftrag.laeuft || true
case "$AKTION" in update | zurueck) ;; *) VERSION="" && fehler "Ungültiger Auftrag." ;; esac
case "$SICHERUNG_WUNSCH" in ja | nein) ;; *) fehler "Ungültiger Auftrag." ;; esac

# Sperre lösen (nur die eigene) und den Auftrag beenden, auch bei unerwartetem Abbruch (Platte
# voll, Fehler eines Befehls); sonst blieben weitere Selbstupdates mit „läuft“ gesperrt
# (Sicherheitsprüfung 29.11.2026, L-12). Nur ein hartes Beenden (kill -9, Speicher) umgeht
# das; das meldet der nächste Lauf (oben).
SPERRE_EIGEN=""
aufraeumen() {
    local rc=$?
    [ -z "$SPERRE_EIGEN" ] || rm -rf "$SPERRE"
    if [ "$rc" -ne 0 ] && [ -e "$AUFTRAG" ]; then
        ergebnis fehler "Selbstupdate abgebrochen ($rc); die vorige Fassung läuft weiter." || true
    fi
}
trap aufraeumen EXIT

fassung_von() {
    tr -d '[:space:]' < "$1/.fassung" 2> /dev/null || true
}
version_von() {
    head -c 64 "$1/.version" 2> /dev/null | tr -d '[:space:]' || true
}
# Rückweg für HUBIplan sichtbar machen (Datei „rueckweg“) oder zurücknehmen
rueckweg_weg() {
    rm -f "$PRIVAT/rueckweg"
    wegraeumen rueckweg
}

# --- Zurück zur Fassung vor dem letzten Selbstupdate (§7) ---------------------------------
# Nur, was dieses Skript beim Update selbst als möglich vermerkt hat (Datei nur für root):
# kein „Kein Rückweg“, höchstens ein Release Sprung, höchstens RUECKWEG_FRIST her, seitdem
# nichts anderes ausgerollt. zurueck.sh nimmt die Sperre selbst.
if [ "$AKTION" = zurueck ]; then
    INFO="$PRIVAT/rueckweg"
    [ -f "$INFO" ] && [ ! -L "$INFO" ] || fehler "Für den laufenden Stand gibt es keinen Rückweg über das Selbstupdate."
    info() { sed -n "s/^$1=//p" "$INFO" | head -n1; }
    VERSION="$(info version_vorher)"
    ZEIT="$(info zeit)"
    [[ "$ZEIT" =~ ^[0-9]+$ ]] || fehler "Rückweg-Vermerk unlesbar."
    if [ $(($(date +%s) - ZEIT)) -gt "$RUECKWEG_FRIST" ]; then
        rueckweg_weg
        fehler "Der Rückweg geht nur in den ersten 7 Tagen nach dem Update. Weiter nur über eine Sicherung (docs/betrieb.md)."
    fi
    if [ "$(fassung_von "$ZIEL")" != "$(info neu)" ] || [ "$(fassung_von "$ZIEL.vorher")" != "$(info vorher)" ]; then
        rueckweg_weg
        fehler "Seit dem Update wurde anders ausgerollt; zurück nur noch von Hand (docs/betrieb.md)."
    fi
    [ ! -e "$SPERRE" ] || fehler "Gerade läuft schon ein Ausrollen. Bitte später noch einmal."
    status_schreiben "Gehe zurück auf ${VERSION:-die vorige Fassung} …"
    if (cd "$ZIEL" && bash -c "$ZURUECK") > "$PRIVAT/zurueck.log" 2>&1; then
        rueckweg_weg
        ergebnis ok "Zurück auf ${VERSION:-die vorige Fassung}."
        exit 0
    else
        rc=$?
        fehler "Zurück auf ${VERSION:-die vorige Fassung} fehlgeschlagen ($rc). Bitte den Betreiber prüfen lassen (zurueck.log in $PRIVAT)."
    fi
fi

[[ "$VERSION" =~ ^[0-9]{4}\.[0-9]{1,2}\.[0-9]+$ ]] || fehler "Ungültiger Auftrag."
TAG="v$VERSION"

# Sperre wie deploy.sh: nie zwei Läufe gleichzeitig
if ! mkdir "$SPERRE" 2> /dev/null; then
    fehler "Gerade läuft schon ein Ausrollen. Bitte später noch einmal."
fi
SPERRE_EIGEN=1
echo "$TAG $(date -u +%Y-%m-%dT%H:%M:%SZ) selbstupdate" > "$SPERRE/lauf"

status_schreiben "Hole $TAG …"
if [ ! -d "$QUELLE" ]; then
    git clone --quiet --bare "$REPO_URL" "$QUELLE" || fehler "Repository nicht erreichbar."
fi
git -C "$QUELLE" fetch --quiet --force --tags "$REPO_URL" '+refs/heads/main:refs/heads/main' ||
    fehler "Repository nicht erreichbar."
COMMIT="$(git -C "$QUELLE" rev-parse -q --verify "refs/tags/$TAG^{commit}")" ||
    fehler "Release $TAG gibt es im Repository nicht."

# Sperre auf den Zielstand umschreiben: server-setup.sh übernimmt sie nur, wenn dort der
# Commit des entpackten Stands steht (wie bei deploy.sh), nicht der Name des Tags
echo "$COMMIT $(date -u +%Y-%m-%dT%H:%M:%SZ) selbstupdate $TAG" > "$SPERRE/lauf"

# Echtheit: signiert mit einem Schlüssel aus der laufenden Fassung
SCHLUESSEL="$ZIEL/deploy/release-schluessel"
grep -q '^[^#[:space:]]' "$SCHLUESSEL" 2> /dev/null || fehler "Kein Release-Schlüssel in der laufenden Fassung."
# Nur SSH-Signaturen zählen. Ein mit PGP oder X.509 signiertes Tag gäbe Git sonst an gpg und
# den Schlüsselbund von root weiter, vorbei an release-schluessel (Sicherheitsprüfung 26.11., D-H02).
git -C "$QUELLE" cat-file tag "refs/tags/$TAG" 2> /dev/null | grep -qx -- '-----BEGIN SSH SIGNATURE-----' ||
    fehler "$TAG trägt keine SSH-Signatur. Nichts geändert."
git -C "$QUELLE" -c gpg.program=/bin/false -c gpg.x509.program=/bin/false \
    -c gpg.ssh.program=ssh-keygen -c gpg.ssh.allowedSignersFile="$SCHLUESSEL" tag -v "$TAG" > /dev/null 2>&1 ||
    fehler "Signatur von $TAG ist ungültig. Nichts geändert."
# Die Signatur deckt den Namen im Tag mit ab. Er muss zum angeforderten Release passen, sonst
# ließe sich ein echtes, anderes signiertes Tag unter diesem Namen unterschieben.
NAME="$(git -C "$QUELLE" cat-file tag "refs/tags/$TAG" 2> /dev/null | sed -n '1,/^$/s/^tag //p')"
[ "$NAME" = "$TAG" ] || fehler "Signiertes Tag heißt „$NAME“, nicht $TAG. Nichts geändert."

# Kein Rückschritt: der laufende Stand steckt im neuen
LAUFEND="$(fassung_von "$ZIEL")"
LAUFEND_VERSION="$(version_von "$ZIEL")"
[[ "$LAUFEND" =~ ^[0-9a-f]{40}$ ]] || fehler "Laufender Stand unbekannt (.fassung fehlt)."
[ "$LAUFEND" != "$COMMIT" ] || { ergebnis ok "$TAG läuft schon."; exit 0; }
git -C "$QUELLE" merge-base --is-ancestor "$LAUFEND" "$COMMIT" 2> /dev/null ||
    fehler "$TAG enthält den laufenden Stand nicht (Rückschritt)."

# Marken im signierten Changelog seit dem laufenden Stand (scripts/release.py schreibt sie):
# „Kein Rückweg“, „Von Hand nötig“ und je Release eine Überschrift „## JJJJ.MM.N“
NEUE_ZEILEN="$(git -C "$QUELLE" diff "$LAUFEND" "$COMMIT" -- CHANGELOG.md 2> /dev/null | grep '^+' | grep -v '^+++' || true)"
KEIN_RUECKWEG=""
grep -q '^+> \*\*Kein Rückweg' <<< "$NEUE_ZEILEN" && KEIN_RUECKWEG=1
SPRUNG="$(grep -cE '^\+## [0-9]{4}\.[0-9]{1,2}\.[0-9]+' <<< "$NEUE_ZEILEN" || true)"
SPRUNG="${SPRUNG:-0}"
# Schritte von Hand (neue .env-Einträge u. Ä.): Der Betreiber bestätigt sie auf dem Server
# selbst, mit HUBIPLAN_VON_HAND_ERLEDIGT=<Version> in der .env. Ein Haken in der Oberfläche
# reicht dafür nicht, denn die Schritte brauchen ohnehin Zugang zum Server.
if grep -q '^+> \*\*Von Hand nötig' <<< "$NEUE_ZEILEN" &&
    [ "$(wert HUBIPLAN_VON_HAND_ERLEDIGT)" != "$VERSION" ]; then
    fehler "$TAG braucht Schritte von Hand (Changelog „Von Hand nötig“). Erst erledigen, dann HUBIPLAN_VON_HAND_ERLEDIGT=$VERSION in die .env eintragen. Nichts geändert."
fi

# Platz zum Bauen
FREI_MB=$(df -Pm "$DOCKER_DIR" 2> /dev/null | awk 'NR==2 {print $4}')
if [ -n "$FREI_MB" ] && [ "$FREI_MB" -lt "$MIN_FREI_MB" ]; then
    fehler "Zu wenig Platz zum Bauen ($FREI_MB MB frei, nötig $MIN_FREI_MB MB)."
fi

compose() {
    # Nur für scripts/pruefe-aktualisierer.sh: Docker durch einen Platzhalter ersetzen
    if [ -n "${HUBIPLAN_COMPOSE:-}" ]; then
        "$HUBIPLAN_COMPOSE" "$@"
        return
    fi
    local projekt dateien
    projekt="$(wert COMPOSE_PROJECT_NAME)"
    projekt="${projekt:-$(basename "$ZIEL")}"
    dateien=(-f docker-compose.server.yml)
    [ "$(wert HUBIPLAN_HINTER_PROXY)" = 1 ] && dateien+=(-f docker-compose.proxy.yml)
    [ -n "$(wert CLAMD_SOCKET_DIR)" ] && dateien+=(-f docker-compose.clamav.yml)
    [ -f "$ZIEL/docker-compose.selbstupdate.yml" ] && dateien+=(-f docker-compose.selbstupdate.yml)
    (cd "$ZIEL" && docker compose -p "$projekt" "${dateien[@]}" "$@")
}

# Sicherung vorher: Wunsch aus dem Auftrag, aber Pflicht, wenn der Rückweg ohne sie nicht
# sicher ist (§6). Das entscheidet dieses Skript, nicht die Oberfläche.
PFLICHT=""
[ -z "$KEIN_RUECKWEG" ] || PFLICHT="kein Rückweg"
[ "$SPRUNG" -le 1 ] || PFLICHT="${PFLICHT:+$PFLICHT, }mehr als ein Release"
SICHERN=1
if [ "$SICHERUNG_WUNSCH" = nein ] && [ -z "$PFLICHT" ]; then
    # Letzte vollständige Sicherung jünger als MAX_ALTER_SICHERUNG? (Statusdatei des
    # Backup-Dienstes, wie core/backup_status.py sie liest)
    # shellcheck disable=SC2016 # $BACKUP_STATUS_DIR gilt im Container
    STAND="$(compose exec -T backup sh -c 'cat "${BACKUP_STATUS_DIR:-/status}/status"' < /dev/null 2> /dev/null | head -c 2000 || true)"
    ZUSTAND="$(sed -n 's/^state=//p' <<< "$STAND" | head -n1)"
    LETZTE="$(sed -n 's/^last_ok=//p' <<< "$STAND" | head -n1)"
    if [ "$ZUSTAND" = ok ] && [[ "$LETZTE" =~ ^[0-9]+$ ]] &&
        [ $(($(date +%s) - LETZTE)) -le "$MAX_ALTER_SICHERUNG" ]; then
        SICHERN=""
    else
        PFLICHT="letzte vollständige Sicherung älter als 24 Stunden"
    fi
fi
[ -z "${HUBIPLAN_OHNE_SICHERUNG:-}" ] || SICHERN=""

if [ -n "$SICHERN" ]; then
    status_schreiben "Sichere die Datenbank${PFLICHT:+ (nötig: $PFLICHT)} …"
    compose exec -T backup backup.sh < /dev/null > "$PRIVAT/sicherung.log" 2>&1 ||
        fehler "Sicherung fehlgeschlagen; nichts geändert (sicherung.log in $PRIVAT)."
    # Fehlen Dateien oder die Schlüsselkopie, endet backup.sh trotzdem mit 0 und hinterlässt
    # .unvollstaendig. Dann nicht ausrollen (Audit 03.11. GA-F11).
    # shellcheck disable=SC2016 # $BACKUP_DIR gilt im Container
    if ! compose exec -T backup sh -c 'test ! -e "${BACKUP_DIR:-/backups}/.unvollstaendig"' \
        < /dev/null >> "$PRIVAT/sicherung.log" 2>&1; then
        fehler "Sicherung unvollständig; nichts geändert (Backup-Status in HUBIplan, sicherung.log in $PRIVAT)."
    fi
fi
OHNE=""
[ -n "$SICHERN" ] || [ -n "${HUBIPLAN_OHNE_SICHERUNG:-}" ] || OHNE=" (ohne Sicherung)"

protokoll() {
    echo "$(date -u +%Y-%m-%dT%H:%M:%SZ) ${COMMIT:0:7} $VERSION selbstupdate $1" >> "$ZIEL.protokoll"
}

# Ein früherer Rückweg gilt nicht mehr, sobald etwas Neues ausgerollt wird
rueckweg_weg
status_schreiben "Baue und starte $TAG …"
NEU="$ZIEL.neu"
rm -rf "$NEU"
mkdir -p "$NEU"
chmod 755 "$NEU"
cp -p "$ZIEL/.env" "$NEU/.env"
git -C "$QUELLE" archive --format=tar "$COMMIT" | tar -x --no-same-owner -C "$NEU"
echo "$COMMIT" > "$NEU/.fassung"
echo "$VERSION" > "$NEU/.version"
if (cd "$NEU" && ZIEL="$ZIEL" bash -c "$SETUP") > "$PRIVAT/ausrollen.log" 2>&1; then
    protokoll "ausgerollt$OHNE"
    # Rückweg vermerken (§7): nur ohne „Kein Rückweg“ und bei höchstens einem Release Sprung;
    # die Migrationen sind nur eine Fassung lang abwärtsverträglich (docs/releases.md)
    if [ -z "$KEIN_RUECKWEG" ] && [ "$SPRUNG" -le 1 ]; then
        JETZT="$(date +%s)"
        neu="$(mktemp "$PRIVAT/rueckweg.XXXXXX")"
        printf 'vorher=%s\nneu=%s\nzeit=%s\nversion_vorher=%s\n' \
            "$LAUFEND" "$COMMIT" "$JETZT" "${LAUFEND_VERSION:-}" > "$neu"
        chmod 600 "$neu"
        mv -fT "$neu" "$PRIVAT/rueckweg"
        neu="$(mktemp "$PRIVAT/rueckweg-anzeige.XXXXXX")"
        printf 'version=%s\nbis=%s\n' "${LAUFEND_VERSION:-}" \
            "$(date -u -d "@$((JETZT + RUECKWEG_FRIST))" +%Y-%m-%dT%H:%M:%SZ)" > "$neu"
        ablegen "$neu" rueckweg
    fi
    ergebnis ok "$TAG läuft.$OHNE"
else
    rc=$?
    protokoll "fehlgeschlagen ($rc)"
    fehler "Ausrollen von $TAG fehlgeschlagen ($rc); die vorige Fassung läuft weiter (ausrollen.log in $PRIVAT)."
fi
