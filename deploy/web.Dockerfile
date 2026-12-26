# Baut das Frontend und liefert es zusammen mit Caddy aus.
# Build-Kontext ist das Wurzelverzeichnis des Repos.
FROM node:24-alpine@sha256:deb5d6677935319519001805859a80efb24b45a7e9e291f574809f3b938eba6f AS build
WORKDIR /app
COPY frontend/package.json frontend/package-lock.json frontend/.npmrc ./
# Ohne Installationsskripte der Pakete (Sicherheitsprüfung 13.12.2026, L-12): Der Bau braucht
# keine; nur fsevents (macOS, optional) hätte eines
RUN npm ci --ignore-scripts
COPY frontend/ ./
# Quellcode-Adresse für /lizenz (AGPL § 13). Wer eine veränderte Fassung betreibt, setzt hier
# sein eigenes öffentliches Repository (docker compose build --build-arg …).
ARG HUBIPLAN_SOURCE_URL=https://github.com/hubiplan/hubiplan
ENV VITE_HUBIPLAN_SOURCE_URL=$HUBIPLAN_SOURCE_URL
RUN npm run build
# Brotli- und gzip-Fassungen für Caddys „precompressed“ (deploy/caddy/site.caddy)
RUN node scripts/vorkomprimieren.mjs dist

# Caddy 2.11.9 unverändert, aber mit korrigiertem Go und korrigierten Bibliotheken neu übersetzt:
# Das fertige Programm im Abbild unten enthält noch Go 1.27.3 mit bekannten Lücken, u. a.
# CVE-2026-97044 (überlanger Servername beim Verbindungsaufbau). Diese Stufe und das COPY unten
# wieder entfernen, sobald caddy:2-alpine korrigiert ist (scripts/sicherheitspruefung.sh).
# GOMAXPROCS: höchstens vier Kerne, damit der Bau den Server nicht ausbremst. XCADDY_SETCAP=0: ohne
# Dateirecht für Ports unter 1024; mit „cap_drop: ALL“ startete Caddy damit nicht.
FROM caddy:2-builder-alpine@sha256:9b3b78b3c3217d80a9c3b1ed0bef225f88a08b13b6ab49d2acb9c25236ce2d8b AS caddy-bau
RUN GOMAXPROCS=4 XCADDY_SETCAP=0 xcaddy build v2.11.9 --output /usr/bin/caddy \
    --replace golang.org/x/net=golang.org/x/net@v0.64.0 \
    --replace github.com/klauspost/compress=github.com/klauspost/compress@v1.20.2

# Eigene Stufe, damit die Prüfskripte (scripts/pruefe-caddy.sh, pruefe-proxy.sh,
# sicherheitspruefung.sh) den Webserver ohne Frontend-Bau verwenden können. Korrigierte
# Alpine-Pakete beim Bauen nachziehen, wenn das Basis-Abbild sie noch nicht enthält; docker
# wiederholt den Schritt, sobald sich der Digest ändert.
FROM caddy:2-alpine@sha256:003a97808e781aa9f7e75cc2f43d34d461099031faf5e20faefb9f61126836f0 AS webserver
RUN apk upgrade --no-cache
COPY --from=caddy-bau /usr/bin/caddy /usr/bin/caddy

FROM webserver
COPY deploy/Caddyfile deploy/Caddyfile.proxy /etc/caddy/
COPY deploy/caddy/ /etc/caddy/caddy/
COPY --from=build /app/dist /srv
COPY LICENSE /srv/lizenzen/LICENSE.txt
# Änderungshinweise für die Seite „Neuigkeiten“ (frontend/src/news/)
COPY CHANGELOG.md CHANGELOG.en.md /srv/lizenzen/
# Caddy läuft ohne Root als UID 1000 (docker-compose.server.yml); neue Volumes übernehmen
# diese Eigentümer, bestehende übergibt deploy/server-setup.sh
RUN mkdir -p /data /config && chown -R 1000:1000 /data /config
