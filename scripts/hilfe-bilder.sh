#!/usr/bin/env bash
# Bildschirmfotos der Hilfe neu erzeugen (docs/hilfe.md).
#
#   scripts/hilfe-bilder.sh [Bildname …]
#   HILFE_DUNKEL=/pfad/zum/pruefordner scripts/hilfe-bilder.sh [Bildname …]
#       dieselben Stellen im Dunkelmodus (nur Deutsch) in einen eigenen Ordner, dazu meldet
#       axe zu geringe Kontraste; die Bilder der Hilfe bleiben unberührt
#
# Startet in Wegwerf-Containern PostgreSQL, Redis, das Backend mit den erfundenen
# Demodaten (seed_testdata) und die Oberfläche aus dem Arbeitsstand, fotografiert jede
# Stelle aus frontend/src/help/bilder.json mit Playwright auf Deutsch und Englisch und
# legt die Bilder unter frontend/public/hilfe-bilder/<sprache>/ ab. Danach die Bilder
# ansehen und einchecken.
#
# Läuft nur lokal (nie auf einem Server) und belegt dafür einen Testplatz
# (scripts/testplatz.sh).
set -euo pipefail

if [ -z "${TESTPLATZ:-}" ]; then
    exec "$(dirname "$0")/testplatz.sh" "$0" "$@"
fi

ROOT=$(cd "$(dirname "$0")/.." && pwd)
CPUS="--cpuset-cpus=$TESTPLATZ_CPUS"
# Gleiche Hauptversion wie das Playwright-Image; bei einem Wechsel beide anpassen
PLAYWRIGHT_VERSION="${PLAYWRIGHT_VERSION:-1.55.0}"
PW_IMAGE="mcr.microsoft.com/playwright:v$PLAYWRIGHT_VERSION-noble"
PG_IMAGE=$(grep -m1 -oE 'image: postgres:[0-9][^ ]*' "$ROOT/docker-compose.server.yml" | cut -d' ' -f2)
REDIS_IMAGE=$(grep -m1 -oE 'image: redis:[0-9][^ ]*' "$ROOT/docker-compose.yml" | cut -d' ' -f2)
# Nur für diesen Lauf; die Demozugänge verschwinden mit den Containern
PASSWORD="Bilder-$(head -c 12 /dev/urandom | od -An -tx1 | tr -d ' \n')"

ID="hubiplan-bilder-$(date +%s)-$$"
IMG="hubiplan-bilder-backend:$ID"
WORK=$(mktemp -d)
cleanup() {
    for c in pw web backend redis db; do docker rm -f "$ID-$c" > /dev/null 2>&1 || true; done
    docker network rm "$ID" > /dev/null 2>&1 || true
    docker image rm "$IMG" > /dev/null 2>&1 || true
    rm -rf "$WORK" 2> /dev/null || docker run --rm -v "$WORK:/w" node:24-alpine rm -rf /w/frontend
    rm -rf "$WORK"
}
trap cleanup EXIT

echo "Bildschirmfotos der Hilfe aus dem Arbeitsstand mit $TEST_KERNE Kernen …"
# Kopie ohne node_modules, damit nichts mit Root-Rechten im Klon landet
tar -C "$ROOT" --exclude=node_modules --exclude=dist -cf - frontend | tar -C "$WORK" -xf -

docker build -q -t "$IMG" "$ROOT/backend" > /dev/null
docker network create "$ID" > /dev/null
docker run -d --name "$ID-db" --network "$ID" --network-alias db "$CPUS" --tmpfs /var/lib/postgresql \
    -e POSTGRES_USER=hubiplan -e POSTGRES_PASSWORD=hubiplan -e POSTGRES_DB=hubiplan "$PG_IMAGE" > /dev/null
docker run -d --name "$ID-redis" --network "$ID" --network-alias redis "$CPUS" "$REDIS_IMAGE" > /dev/null
until docker exec "$ID-db" pg_isready -U hubiplan > /dev/null 2>&1; do sleep 1; done

# Nur in diesem Wegwerf-Stand: Die Demozugänge melden sich nur mit Passwort an. Ohne zweiten
# Faktor ruhen sonst die Plattform-Verwaltung sofort und Rundschreiben, Exporte und Buchen in
# der Frist; die Bilder sollen die Seiten so zeigen, wie sie mit zweitem Faktor aussehen
cat > "$WORK/bilder_settings.py" <<'PY'
from config.settings import *  # noqa: F403

MFA_PLATFORM_GRACE = True
MFA_IMMEDIATE = False
MFA_GRACE_DAYS = 36500
PY
chmod 644 "$WORK/bilder_settings.py"
docker run -d --name "$ID-backend" --network "$ID" --network-alias backend "$CPUS" \
    -v "$WORK/bilder_settings.py:/app/config/bilder_settings.py:ro" -e DJANGO_SETTINGS_MODULE=config.bilder_settings \
    -e DJANGO_DEBUG=true -e DJANGO_SECRET_KEY=nur-fuer-bilder \
    -e DJANGO_ALLOWED_HOSTS=localhost,backend,web \
    -e DJANGO_CSRF_TRUSTED_ORIGINS=http://web:5173 -e FRONTEND_URL=http://web:5173 \
    -e DATABASE_URL=postgres://hubiplan:hubiplan@db:5432/hubiplan -e DATABASE_APP_ROLE=hubiplan_app \
    -e REDIS_URL=redis://redis:6379/0 -e CACHE_URL=redis://redis:6379/1 \
    -e HUBIPLAN_LANGUAGES=de,en -e RUN_MIGRATIONS=1 -e MIGRATE_VERBOSITY=0 \
    "$IMG" python manage.py runserver 0.0.0.0:8000 > /dev/null
until docker exec "$ID-backend" python -c "import urllib.request; urllib.request.urlopen('http://localhost:8000/api/public/languages/')" > /dev/null 2>&1; do
    docker inspect -f '{{.State.Running}}' "$ID-backend" | grep -q true || { docker logs "$ID-backend" | tail -30; exit 1; }
    sleep 2
done
docker exec "$ID-backend" python manage.py seed_testdata --password "$PASSWORD" > /dev/null
# Für die Bilder auch die Module, die neue Vereine erst einschalten (nur in diesem Wegwerf-Stand)
docker exec -e DATABASE_APP_ROLE= "$ID-backend" python manage.py shell -c "
from organizations.models import Organization
# Nur diese Wegwerf-Datenbank: Auch die Organisationsanzeigen sind vollständig erfunden.
# seed_testdata bleibt für andere Einsatzzwecke unverändert.
for kind, name, city in [
    ('federation', 'Dachverband Musterstadt', 'Musterstadt'),
    ('club', 'Schützenverein Beispieldorf', 'Beispieldorf'),
]:
    Organization.objects.filter(type=kind).update(
        name=name, short_name='', city=city, postal_code='12345',
        street='Musterweg 1', contact_email='kontakt@example.org',
    )
for o in Organization.objects.filter(type='club'):
    o.enabled_modules = sorted(set(o.enabled_modules or []) | {
        'competitions', 'entries', 'website', 'material', 'infrastructure', 'bookings',
        'meetings', 'helpers', 'music', 'scores', 'cards', 'chronicle'})
    o.cash_counts_enabled = True
    # Englische Bezeichnung der Untereinheiten (sonst zeigt die englische Oberfläche „Züge“)
    if o.department_label == 'Zug' and not o.department_label_en:
        o.department_label_en, o.department_label_plural_en = 'platoon', 'platoons'
    o.save(update_fields=['enabled_modules', 'cash_counts_enabled', 'department_label_en', 'department_label_plural_en'])
# Materialbeispiele nur in der wegwerfbaren Bildschirmfoto-Datenbank.
from materials.models import MaterialItem
from access.models import Role
for o in Organization.objects.filter(type='club'):
    for name, description, purpose in [
        ('Beamer mit Zubehör', 'Beamer im schwarzen Koffer mit Fernbedienung und HDMI-Kabel.', 'Präsentationen und Mitgliederversammlungen'),
        ('Kabeltrommel 25 m', 'Kabeltrommel mit vier Steckdosen für Veranstaltungen.', 'Stromversorgung bei Vereinsveranstaltungen'),
        ('Werkzeugkoffer', 'Schraubendreher, Zangen und Schraubenschlüssel im Koffer.', 'Aufbau und kleinere Reparaturen'),
    ]:
        MaterialItem.objects.create(organization=o, title=name, description=description,
            purpose=purpose, location_kind='address', address={'name': 'Vereinsheim',
            'street': 'Musterweg 1', 'postal_code': '12345', 'city': 'Musterstadt', 'country': 'Deutschland'},
            location_note='Materialraum, Regal links')
    for role in Role.objects.filter(organization=o, department__isnull=True):
        if 'roles.edit' in role.permissions:
            role.permissions = sorted(set(role.permissions) | {'material.edit'})
            role.save(update_fields=['permissions'])
# Lastschrift (Beispiel-Gläubiger-ID der Bundesbank) und eine Mahnstufe
from billing.models import BillingSettings, DunningLevel
from finance.models import Account
for o in Organization.objects.filter(type='club'):
    # Bankkonto mit einer bekannten Test-IBAN, sonst fehlt der Lastschrift das Konto
    bank = Account.objects.filter(organization=o, kind='bank').order_by('pk').first()
    if bank and not bank.iban:
        bank.iban = 'DE02120300000000202051'
        bank.save(update_fields=['iban'])
    BillingSettings.objects.update_or_create(organization=o, defaults={'sepa_enabled': True, 'creditor_id': 'DE98ZZZ09999999999', 'account': bank})
    DunningLevel.objects.get_or_create(organization=o, level=1, defaults={'name': 'Zahlungserinnerung', 'days': 14})
# Erfundener Mitgliedszugang mit Mitgliederbereich (Meine Daten, App verbinden)
from django.contrib.auth import get_user_model
from access.models import RoleAssignment
from members.models import Membership
from memberaccess.models import PortalAccess
club = RoleAssignment.objects.get(user__email='vorstand@hubertus-grimlinghausen.test').organization
club.member_portal_enabled = True
club.save(update_fields=['member_portal_enabled'])
membership = next(m for m in Membership.objects.filter(organization=club).select_related('person').order_by('pk') if m.current_period())
user, _ = get_user_model().objects.get_or_create(email='mitglied@hubertus-grimlinghausen.test',
    defaults={'first_name': membership.person.first_name, 'last_name': membership.person.last_name})
user.set_password('$PASSWORD')
user.save()
PortalAccess.objects.get_or_create(membership=membership, defaults={'organization': club, 'user': user})
# Haushalte und eine Firma für die Hilfebilder (erfundene Namen, nur in dieser Wegwerf-Datenbank)
import datetime as _dt
from members.models import Household, HouseholdMember
current = [m for m in Membership.objects.filter(organization=club, person__kind='person').select_related('person').order_by('pk') if m.current_period()]
since = _dt.date.today().replace(month=1, day=1)
# Familien aus Mitgliedern mit gleichem Nachnamen, damit die Bilder stimmig wirken
by_name = {}
for m in current:
    by_name.setdefault(m.person.last_name, []).append(m)
families = sorted((ms for ms in by_name.values() if len(ms) >= 2), key=len, reverse=True)[:2]
used = {m.pk for ms in families for m in ms}
others = [m for m in current if m.pk not in used]
for name, kind, people in [
    *[('Familie ' + ms[0].person.last_name, 'family', [(m, 'child' if i >= 2 else 'adult') for i, m in enumerate(ms[:4])]) for ms in families],
    ('Musterbau GmbH', 'company', [(others[0], 'adult'), (others[1], 'adult')]),
]:
    hh = Household.objects.create(organization=club, name=name, kind=kind)
    for m, role in people:
        HouseholdMember.objects.create(organization=club, household=hh, membership=m, kind=kind,
            role=role, valid_from=since, pays_via=(kind == 'company'))
# Kalenderbeispiele: gleicher Titel in zwei Einheiten und ein Termin über Mitternacht.
# Ausschließlich in dieser Wegwerf-Datenbank, damit die Hilfebilder den Kontext zeigen.
from datetime import datetime
from zoneinfo import ZoneInfo
from organizations.models import Department
from events.models import Event
month = datetime.now(ZoneInfo('Europe/Berlin')).replace(day=5, hour=20, minute=0, second=0, microsecond=0)
for department in Department.objects.filter(organization=club).order_by('pk')[:2]:
    Event.objects.create(organization=club, department=department, title='Übungsabend',
        starts_at=month, ends_at=month.replace(hour=22), visibility='members', share_up=True)
Event.objects.create(organization=club, title='Nachtwanderung',
    starts_at=month.replace(hour=23, minute=5), ends_at=month.replace(day=6, hour=1, minute=5),
    visibility='members')
# Ein empfangenes Schreiben mit echtem PDF, ausschließlich für die wegwerfbare Bilderdatenbank.
import io
from django.core.files.base import ContentFile
from django.utils import timezone
from reportlab.pdfgen import canvas
from memberaccess.models import PortalAccess
from circulars.models import Circular, CircularRecipient, CircularAttachment
access = PortalAccess.objects.filter(user__email='mitglied@hubertus-grimlinghausen.test').select_related('organization').first()
if access:
    letter = Circular.objects.create(organization=access.organization, subject='Einladung zur Mitgliederversammlung',
        body='**Einladung**\\n\\nBitte bringe mit:\\n- Deinen Mitgliedsausweis\\n- Einen Stift\\n\\n1. Ankommen\\n2. Anmelden\\n\\n[Weitere Informationen](https://example.org)',
        kind='notice', status='sent', sent_at=timezone.now())
    CircularRecipient.objects.create(circular=letter, club=access.organization, membership_id=access.membership_id,
        channel='app', status='sent', sent_at=timezone.now())
    pdf = io.BytesIO()
    page = canvas.Canvas(pdf)
    page.drawString(72, 760, 'Einladung zur Mitgliederversammlung - erfundene Beispieldaten')
    page.showPage()
    page.save()
    attachment = CircularAttachment(circular=letter, name='Einladung.pdf', size=len(pdf.getvalue()))
    attachment.file.save('Einladung.pdf', ContentFile(pdf.getvalue()))
# Versammlung mit offener Anmeldung per App und laufender Online-Abstimmung (V7), nur in
# dieser Wegwerf-Datenbank. Sie bekommt die Nummer 1 (bilder.json: versammlung=1).
import secrets
from datetime import timedelta
from meetings import live, services as meeting_services
from meetings.models import AgendaItem, Attendance, Meeting, MeetingKind
kind = MeetingKind.objects.create(organization=club, name='Jahreshauptversammlung', base='general',
    proxies_allowed=True, online_voting=True, remote_allowed=True, motion_days=None)
start = timezone.now().replace(second=0, microsecond=0) - timedelta(minutes=30)
event = Event.objects.create(organization=club, title='Jahreshauptversammlung', starts_at=start,
    ends_at=start + timedelta(hours=3), location='Vereinsheim', visibility='members')
meeting = Meeting.objects.create(organization=club, kind=kind, event=event, status='invited',
    invited_at=timezone.now(), checkin_open=True, checkin_key=secrets.token_urlsafe(32), remote=True)
for i, (title, type_) in enumerate(meeting_services.default_agenda(kind), start=1):
    AgendaItem.objects.create(organization=club, meeting=meeting, position=i, title=str(title), type=type_)
members = [m for m in Membership.objects.filter(organization=club).select_related('person').order_by('pk') if m.current_period() and not m.person.is_organization][:8]
for i, m in enumerate(members):
    Attendance.objects.create(organization=club, meeting=meeting, membership=m, voter=True,
        name=(m.person.first_name + ' ' + m.person.last_name).strip(), status='present',
        mode='online' if m.pk == membership.pk or i == 3 else ('app' if i % 2 else ''))
item = next(a for a in meeting.agenda.all() if a.title.startswith('Entlastung'))
poll = live.create_poll(meeting, item, question='Entlastung des Vorstands für das letzte Geschäftsjahr',
    secret=True, office='', candidates=[])
live.set_poll_status(poll, 'open')
" > /dev/null
# Erfundene Zugnamen und Beispieldaten für Leerzustände, nur in dieser Wegwerf-Datenbank.
# seed_testdata bleibt unverändert; die Namen aus seed_testdata prüft hilfe-bilder.mjs.
docker exec -i -e DATABASE_APP_ROLE= "$ID-backend" python manage.py shell > /dev/null <<'PY'
import datetime
import hashlib
from decimal import Decimal

from django.core.files.base import ContentFile
from django.utils import timezone

from access.models import RoleAssignment
from billing.models import Invoice
from billing.models.incoming import IncomingInvoice
from billing.services import next_invoice_number
from circulars.models import Circular, CircularRecipient
from finance.models import Booking
from helpers.models import Duty, HelperPlan, Shift, ShiftAssignment
from memberaccess.models import PortalAccess
from members.models import Membership
from organizations.models import Department

club = RoleAssignment.objects.get(user__email='vorstand@hubertus-grimlinghausen.test').organization
NAMEN = [
    'Zug Eichenlaub', 'Zug Heidekraut', 'Zug Morgenstern', 'Jungschützen', 'Musikzug Beispieldorf',
    'Zug Birkenhain', 'Zug Lindenblatt', 'Zug Kornblume', 'Zug Mühlbach', 'Zug Steinbruch',
    'Zug Wiesengrund', 'Zug Ahornweg', 'Zug Brunnenhof', 'Zug Haselnuss',
]
umbenannt = {}
for i, dept in enumerate(Department.objects.filter(organization=club).order_by('sort_order', 'pk')):
    umbenannt[dept.name] = NAMEN[i] if i < len(NAMEN) else f'Zug {i + 1}'
    dept.name = umbenannt[dept.name]
    dept.save(update_fields=['name'])
# Buchungstexte nennen die Züge auch (Zuschuss Zugabend …)
for booking in Booking.objects.filter(organization=club):
    text = booking.text
    for alt, neu in umbenannt.items():
        text = text.replace(alt, neu)
    if text != booking.text:
        booking.text = text
        booking.save(update_fields=['text'])

today = timezone.localdate()
now = timezone.now()
members = [m for m in Membership.objects.filter(organization=club).select_related('person').order_by('pk')
           if m.current_period() and not m.person.is_organization]

# Rundschreiben des Vereins (Liste unter Rundschreiben)
for subject, days, status in [
    ('Arbeitseinsatz am Vereinsheim', 12, 'sent'),
    ('Programm zum Schützenfest', 5, 'sent'),
    ('Einladung zum Ehrenabend', 0, 'draft'),
]:
    c = Circular.objects.create(organization=club, subject=subject, kind='info',
        body='Erfundenes Beispiel für die Hilfe.', status=status,
        sent_at=now - datetime.timedelta(days=days) if status == 'sent' else None)
    if status == 'sent':
        for m in members[:6]:
            CircularRecipient.objects.create(circular=c, club=club, membership=m, channel='mail',
                status='sent', sent_at=c.sent_at)

# Veröffentlichter Dienstplan mit eigenen Diensten des Mitgliedszugangs
access = PortalAccess.objects.get(user__email='mitglied@hubertus-grimlinghausen.test')
own = (access.membership.person.first_name + ' ' + access.membership.person.last_name).strip()
plan = HelperPlan.objects.create(organization=club, title='Sommerfest', status='published')
start = (now + datetime.timedelta(days=10)).replace(hour=14, minute=0, second=0, microsecond=0)
for pos, (name, place, offsets) in enumerate([
    ('Getränkestand', 'Festzelt', [0, 3]),
    ('Kuchenbuffet', 'Vereinsheim', [0]),
    ('Aufbau', 'Festplatz', [-5]),
], start=1):
    duty = Duty.objects.create(organization=club, plan=plan, name=name, location=place, position=pos)
    for off in offsets:
        shift = Shift.objects.create(organization=club, duty=duty,
            starts_at=start + datetime.timedelta(hours=off),
            ends_at=start + datetime.timedelta(hours=off + 3), needed=3)
        if name in ('Getränkestand', 'Aufbau') and off in (0, -5):
            ShiftAssignment.objects.create(organization=club, shift=shift,
                membership_id=access.membership_id, name=own, origin='self')
        for m in members[1:3]:
            if m.pk != access.membership_id:
                ShiftAssignment.objects.create(organization=club, shift=shift, membership=m,
                    name=(m.person.first_name + ' ' + m.person.last_name).strip(), origin='self')

# Offene, überfällige Rechnungen für die Mahnungen
for i, (m, amount, overdue) in enumerate(zip(members[10:13], ['60.00', '45.00', '120.00'], [35, 28, 21])):
    Invoice.objects.create(organization=club, recipient_kind='member', membership=m,
        recipient_name=(m.person.first_name + ' ' + m.person.last_name).strip(),
        date=today - datetime.timedelta(days=overdue + 14), due_date=today - datetime.timedelta(days=overdue),
        status='open', year=today.year, number=next_invoice_number(club.pk, today.year),
        total=Decimal(amount))

# Eingangsrechnungen erfundener Lieferanten
for i, (seller, number, payable, status) in enumerate([
    ('Zeltverleih Muster GmbH', 'ZV-2026-117', '450.00', 'review'),
    ('Druckerei Beispiel', 'R-8812', '89.90', 'approved'),
    ('Getränke Musterhandel', '2026-0042', '312.40', 'review'),
]):
    content = f'Erfundene Rechnung {number} von {seller}'.encode()
    inv = IncomingInvoice(organization=club, name=f'Rechnung-{number}.pdf',
        sha256=hashlib.sha256(content).hexdigest(), content_type='application/pdf', status=status,
        data={'seller': seller, 'number': number, 'date': str(today - datetime.timedelta(days=20 - i * 5)),
              'due_date': str(today + datetime.timedelta(days=10 + i)), 'payable': payable, 'currency': 'EUR'})
    inv.original.save(f'Rechnung-{number}.pdf', ContentFile(content), save=False)
    inv.save()
PY
# Namen der Züge aus seed_testdata: Sie dürfen in keinem Bild stehen (Prüfung in hilfe-bilder.mjs)
ECHTE_ZUGNAMEN=$(docker exec "$ID-backend" python -c "import django, json; django.setup(); from demodaten.management.commands.seed_testdata import ZUEGE; print(json.dumps(ZUEGE))")
[ -n "$ECHTE_ZUGNAMEN" ] || { echo "Zugnamen aus seed_testdata nicht lesbar" >&2; exit 1; }
echo "Backend mit Demodaten bereit"

docker run -d --name "$ID-web" --network "$ID" --network-alias web "$CPUS" \
    -v "$WORK/frontend:/app" -v hubiplan-npm-cache:/root/.npm -w /app \
    -e BACKEND_URL=http://backend:8000 -e __VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS=web \
    node:24-alpine sh -c "npm ci --no-audit --no-fund --loglevel=error > /dev/null && npx vite --host 0.0.0.0 --port 5173" > /dev/null
until docker run --rm --network "$ID" node:24-alpine wget -q -O /dev/null http://web:5173/ 2> /dev/null; do
    docker inspect -f '{{.State.Running}}' "$ID-web" | grep -q true || { docker logs "$ID-web" | tail -30; exit 1; }
    sleep 3
done
echo "Oberfläche bereit"

OUT_DIR="$ROOT/frontend/public/hilfe-bilder"
# Prüflauf im Dunkelmodus: Bilder in ein eigenes Verzeichnis, dazu die Kontrastprüfung von axe
if [ -n "${HILFE_DUNKEL:-}" ]; then
    OUT_DIR="$HILFE_DUNKEL"
fi
mkdir -p "$OUT_DIR"
docker run --rm --name "$ID-pw" --network "$ID" "$CPUS" --ipc=host \
    -v "$WORK/frontend:/app" -v "$OUT_DIR:/out" -v hubiplan-npm-cache:/root/.npm \
    -e BASE_URL=http://web:5173 -e DEMO_PASSWORD="$PASSWORD" -e OUT=/out -e DUNKEL="${HILFE_DUNKEL:+1}" -e ECHTE_ZUGNAMEN="$ECHTE_ZUGNAMEN" -w /app/scripts \
    --user "$(id -u):$(id -g)" -e HOME=/tmp -e npm_config_cache=/tmp/.npm \
    "$PW_IMAGE" sh -c "npm i --no-save --no-audit --no-fund --loglevel=error --prefix /app/scripts playwright@$PLAYWRIGHT_VERSION > /dev/null && node hilfe-bilder.mjs $*"
if [ -n "${HILFE_DUNKEL:-}" ]; then
    echo "Fertig: $OUT_DIR (Prüfbilder im Dunkelmodus, nicht einchecken)"
else
    echo "Fertig: frontend/public/hilfe-bilder/ (Bilder ansehen, dann einchecken)"
fi
