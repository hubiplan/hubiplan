# Releases

HUBIplan wird laufend aus `main` weiterentwickelt. Ein **Release** ist ein geprüfter,
benannter Stand von `main` mit Versionsnummer, Git-Tag und Änderungshinweisen auf Deutsch
und Englisch. Für die Webseite (`hubiplan-website`) gilt dasselbe mit eigener Zählung.
Wie HUBIplan, Webseite und App zusammenpassen (Schnittstellen, `features`, Mindestversionen):
[versionen.md](versionen.md).

## Versionsnummern

`JJJJ.MM.N`: Jahr, Monat, laufende Nummer im Monat ab 0, z. B. `2026.11.0`, `2026.11.1`,
`2026.12.0`. Die Nummer sagt, wie alt eine Fassung ist. Schnittstellen haben eigene
Versionen (`api_version` für die App, `/api/public/site/v1/` für die Webseite); innerhalb
einer Schnittstellenversion kommt nur Neues hinzu.

Die laufende Fassung zeigt ihre Version auf `/lizenz` und in `GET /api/app/v1/instance/`
(`version`). `deploy/deploy.sh` bildet sie aus den Git-Tags:

| Ausgerollt | Version |
| --- | --- |
| Release-Tag `v2026.11.0` | `2026.11.0` |
| drei Commits nach `v2026.11.0` | `2026.11.0+3.0a5d21e` |
| noch kein Release | nur der Commit, z. B. `0a5d21e` |

Auch Stände zwischen zwei Releases dürfen ausgerollt werden, wenn sie lokal getestet sind.

## Änderungshinweise

Jeder Pull Request füllt in der Vorlage den Abschnitt **„Für die Änderungshinweise“** aus:
ein bis drei Sätze für Vereinsvorstände auf Deutsch und Englisch, die Art (`neu`,
`verbessert`, `behoben`, `sicherheit`, `betrieb`) und ob Migrationen dabei sind und der
Rückweg möglich bleibt. Nicht sichtbare Änderungen bekommen „–“.

Aus diesen Abschnitten entstehen [CHANGELOG.md](../CHANGELOG.md) und
[CHANGELOG.en.md](../CHANGELOG.en.md), das neueste Release oben.

In HUBIplan stehen beide Dateien unter **Hilfe › Neuigkeiten** (`/hilfe/neuigkeiten`) in der
Sprache der Oberfläche; `deploy/web.Dockerfile` legt sie dafür unter `/lizenzen/` ab. Läuft ein
Release (Version ohne `+…`), sehen alle mit Rechten in einer Einheit einmal je Browser den Hinweis
„HUBIplan wurde auf Version … aktualisiert · Das ist neu“. Zwischenstände lösen ihn nicht aus.

## Ein Release anlegen

Wann ein Release kommt, entscheidet der Betreuer. Ablauf im Klon (in WSL):

1. `git fetch origin --tags` (in WSL vorher im Windows-Checkout ebenfalls).
2. `scripts/release.sh entwurf` trägt die Hinweise aller PRs seit dem letzten Release in
   beide Changelogs ein und schlägt die nächste Nummer vor (`--version` für eine andere).
   PRs findet es über „(#12)“ im Squash-Commit oder „Merge pull request #12“. PRs ohne
   Abschnitt übernimmt es mit ihrem Titel und meldet sie.
3. Entwurf lesen und glätten, als PR „Release 2026.11.0“ mergen, und zwar per **Squash**
   (ein einzelner Commit, sonst erkennt Schritt 4 ihn nicht als reinen Changelog-Commit).
4. `scripts/test.sh <Merge-Commit>`: Ändert der Commit gegenüber dem getesteten Vorgänger
   nur die beiden Changelogs, gilt er sofort als getestet (kein neuer Testlauf). Den
   Vorgänger vorher einmal mit `TEST_ALLES=1 scripts/test.sh <Vorgänger>` vollständig
   prüfen, auch die sonst ausgelassenen Teile (docs/testserver.md, „Nur geänderte Teile“).
   Dazu `scripts/sicherheitspruefung.sh <Vorgänger>` (Geheimnisse im Stand, bekannte Lücken in
   den Abbildern; docs/testserver.md, „Sicherheitsprüfung“). Funde vor dem Release beheben
   oder begründet eintragen.
5. Auf den Testserver ausrollen wie immer.
6. `scripts/release.sh taggen` prüft:
   - der Stand ist lokal getestet,
   - er enthält das vorige Release (kein Rückschritt),
   - der Testserver läuft diesen Stand, einen Nachfolger oder denselben Code
     (liest `/opt/hubiplan/.fassung` per SSH, `DEPLOY_KEY` wie bei `deploy.sh`;
     `--ohne-testserver` überspringt das),
   - beide Changelogs haben einen vollständigen Abschnitt für die Version.

   Danach zeigt es die Release-Notizen und legt nach Rückfrage mit `gh release create`
   den signierten Tag `v2026.11.0` und das GitHub-Release an (`GH=` für einen anderen Pfad zu
   `gh`; siehe „Release-Tags signieren“).
7. Auf den Echtserver mit `deploy/release-ausrollen.sh` (nächster Abschnitt).

Für die Webseite dieselben Schritte im Klon von `hubiplan-website` mit
`~/hubiplan/scripts/release.sh`.

## Release-Tags signieren

Release-Tags sind signiert (Entscheidung 03.11.2026, siehe [betrieb.md](betrieb.md)), damit ein
Server prüfen kann, dass ein Release wirklich vom Betreuer stammt. `scripts/release.sh taggen`
legt den Tag deshalb selbst an: signiert mit `git tag -s`, geprüft gegen
[`deploy/release-schluessel`](../deploy/release-schluessel) und dann mit der Anmeldung von `gh`
direkt zu GitHub geschickt. Danach legt es das GitHub-Release zu diesem Tag an.

Einmal einrichten (in WSL, als der Benutzer, der Releases anlegt):

```bash
ssh-keygen -t ed25519 -N "" -f ~/.ssh/hubiplan_release -C "HUBIplan-Releases"
git config --global gpg.format ssh
git config --global user.signingkey ~/.ssh/hubiplan_release.pub
echo "releases@hubiplan namespaces=\"git\" $(cat ~/.ssh/hubiplan_release.pub)"
```

Die letzte Zeile ausgeben lassen und per PR in `deploy/release-schluessel` eintragen (nur der
öffentliche Schlüssel). Der private Schlüssel bleibt auf dem Rechner und gehört in die
Sicherung bzw. den Passwortmanager. Wer ihn verliert, trägt einen neuen öffentlichen Schlüssel
ein; ältere Tags bleiben mit dem alten Schlüssel gültig, solange dessen Zeile stehen bleibt.

Ohne Schlüssel bricht `taggen` vor der Rückfrage ab.

Den privaten Signaturschlüssel ausschließlich lokal und gesichert verwahren. Eine Passphrase
und ein lokaler `ssh-agent` können verwendet werden. Die tatsächliche Schlüsselverwahrung
gehört in private Wiederherstellungsunterlagen.

## Ein Release ausrollen

`deploy/release-ausrollen.sh <ziel> <tag> [--webseite <tag>]` rollt HUBIplan und danach auf
Wunsch die Webseite aus, beide als Release-Tag. Beispiel aus PowerShell (vorher im
Windows-Checkout `git fetch --tags`, für die Webseite auch in deren Checkout):

```
wsl -d Debian -- bash -lc 'cd ~/hubiplan && deploy/release-ausrollen.sh produktion v2026.11.1 --webseite v2026.11.1'
```

Das Ziel steht nur lokal in `~/.config/hubiplan/ziele/<name>` (Zeilen `SSH=…`,
`DEPLOY_HOST=…`, `DEPLOY_SUDO=1`, `DEPLOY_KEY=…`); `testserver` geht auch ohne Datei. Das Skript

- holt die Tags, prüft die Form `vJJJJ.MM.N` und liest per SSH, welcher Stand läuft
  (`/opt/hubiplan/.fassung`, `/opt/hubiplan-website/.fassung`),
- bricht ab, wenn der Tag den laufenden Stand nicht enthält (Rückschritt; zurück nur mit
  `deploy/zurueck.sh`), und überspringt, was schon läuft,
- prüft erst beide Programme, bevor es etwas ausrollt,
- fragt nach, wenn seit dem laufenden Stand im Changelog „Kein Rückweg“ steht, und lässt
  dann vor HUBIplan den Backup-Dienst eine zusätzliche Sicherung anlegen (ohne Terminal nur
  mit `RELEASE_OHNE_RUECKWEG=ja`),
- rollt aus einem eigenen Worktree unter `RELEASE_TMP` (Pfad über `RELEASE_TMP` konfigurierbar)
  mit dem `deploy.sh` des Tags aus; `~/hubiplan` bleibt, wie es ist,
- prüft danach, dass `/opt/…/.version` die Release-Nummer zeigt.

Ob ein Stand lokal getestet ist und die Sperre gegen gleichzeitige Läufe prüft weiter
`deploy.sh`. Ungetaggte, getestete Stände rollt man wie bisher mit `deploy/deploy.sh <sha>` aus.

## Schritte von Hand

Braucht eine Änderung einen Schritt, den Betreiber auf dem Server selbst erledigen müssen (neuer
Eintrag in der `.env`, Änderung an Proxy oder Hestia-Vorlage), steht er im PR unter
„Für die Änderungshinweise“ als `- Von Hand: <Schritt>`. `release.sh entwurf` schreibt ihn als
Marke `> **Von Hand nötig:** …` oben in den Abschnitt des Release. Das Selbstupdate rollt ein
solches Release erst aus, wenn der Betreiber `HUBIPLAN_VON_HAND_ERLEDIGT=<Version>` in die `.env`
eingetragen hat ([betrieb.md](betrieb.md#selbstupdate)); `release-ausrollen.sh` zeigt die
Schritte vorher an.

## Migrationen und Rückweg

`deploy/zurueck.sh` tauscht Code und Images, angewendete Migrationen bleiben. Damit das
sicher ist, bleiben Migrationen **eine Fassung lang abwärtsverträglich**:

- Neue Spalten auf bestehenden Tabellen sind `null=True` oder haben einen **`db_default`**.
  Ein Django-`default` reicht nicht: Er gilt nur im neuen Code, die vorige Fassung lässt die
  Spalte beim Einfügen weg und scheitert an NOT NULL (Gesamtaudit 15.11., PF-06).
- Spalten und Tabellen werden erst eine Fassung später entfernt oder umbenannt.
- Zeilenschutz, Trigger und Constraints auf bestehenden Tabellen nur so, dass der alte Code
  weiterläuft.

Geht das nicht, steht im PR „Rückweg möglich: nein“, in der Migration ein Kommentar
`# rueckweg-ok: <Grund>`, und das Release bekommt oben den Hinweis, vorher eine Sicherung
anzulegen.

**Prüfung:** `scripts/test.sh` ruft `scripts/pruefe-migrationen.py` auf (nach
`makemigrations --check`). Sie prüft die neuen Migrationen gegen zwei Vergleichsstände
(Fachfrage FF-40, von Ralf am 16.11. bestätigt):

- **release:** seit dem letzten Release-Tag, für den Rückweg fremder Betreiber von Release zu
  Release; abschaltbar mit `MIGRATIONSPRUEFUNG_RELEASE=0`,
- **main:** seit der Basis des Zweigs bzw. bei einem Stand auf main seit dem vorigen main, für
  Server, die jeden main-Stand ausrollen; abschaltbar mit `MIGRATIONSPRUEFUNG_MAIN=0`, Vergleich
  festlegen mit `MIGRATIONSPRUEFUNG_BASIS=<Commit>`.

Gemeldet werden `AddField` ohne `null=True`/`db_default` im Endstand, `RemoveField`,
`RenameField`, `RenameModel`, `DeleteModel` und `RunSQL` mit Zeilenschutz, Trigger oder
Constraint auf vorher vorhandenen Tabellen. Ob ein `AlterField` eine ältere Spalte erst NOT
NULL macht, erkennt die Prüfung nicht (darauf beim Review achten). Ältere Fälle seit
v2026.11.0 stehen in `scripts/migrationen-bekannt.txt`; sie sind dort nur bekannt, nicht
behoben.

## Rollout-Protokoll

`deploy/deploy.sh` schreibt je Lauf eine Zeile nach `/opt/hubiplan.protokoll` (neben dem
Programmordner): Zeit (UTC), Commit, Version und Ergebnis (`ausgerollt`,
`fehlgeschlagen (…)`); `deploy/zurueck.sh` vermerkt `zurueck`. Hinter `ausgerollt` steht der
Befund der Nachprüfung, die `deploy/server-setup.sh` nach dem Start im laufenden Backend macht
(nur lesend): `(nachpruefung: ok)` oder z. B. `offene-migrationen` (`migrate --check`),
`gesundheit` (`/api/health/` ohne Datenbank oder Schlüssel) oder `bestandslauf(N)`
(`daten_verschluesseln --probe` findet N unverschlüsselte Datensätze; dann den Bestandslauf aus
[betrieb.md](betrieb.md) ausführen). Ein Befund führt nicht zurück, er steht als Warnung in der Ausgabe.

```bash
tail /opt/hubiplan.protokoll
```
