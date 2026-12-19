# Backup-Dienst: tägliches verschlüsseltes Backup mit Rücksicherungstest.
# Gleiche PostgreSQL-Version wie die Datenbank, damit pg_dump passt.
FROM postgres:18-alpine@sha256:8b91ad9fee480dd9c050dd82285299bd6922db2a7cf19afb00fdb936ec561ce5
# Korrigierte Alpine-Pakete beim Bauen nachziehen, wenn das Basis-Abbild sie noch nicht enthält
# (Sicherheitsprüfung vor 2026.12.0); docker wiederholt den Schritt, sobald sich der Digest ändert
RUN apk upgrade --no-cache \
    && apk add --no-cache openssl rsync openssh-client age python3 util-linux
COPY archive-check.py run.sh backup.sh zweitort.sh backup-receipt.sh restore-test.sh verify.sh hmac.sh /usr/local/bin/
COPY dateifelder.txt /usr/local/share/hubiplan/
RUN chmod 755 /usr/local/bin/run.sh /usr/local/bin/backup.sh /usr/local/bin/restore-test.sh \
    /usr/local/bin/verify.sh /usr/local/bin/hmac.sh /usr/local/bin/archive-check.py \
    /usr/local/bin/backup-receipt.sh
# Statusordner (Volume backup-status): gehört dem Backup-Dienst, der Worker liest nur
RUN mkdir -p /status && chown postgres:postgres /status && chmod 755 /status
USER postgres
ENTRYPOINT ["/usr/local/bin/run.sh"]
