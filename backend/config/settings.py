"""Django-Einstellungen für hubiplan.

Alle umgebungsabhängigen Werte kommen aus Umgebungsvariablen (siehe .env.example).
"""

import base64
import hashlib
import json
import os
from pathlib import Path

import dj_database_url
from celery.schedules import crontab
from django.core.exceptions import ImproperlyConfigured

BASE_DIR = Path(__file__).resolve().parent.parent


def env_bool(name: str, default: bool = False) -> bool:
    return os.environ.get(name, str(default)).lower() in {"1", "true", "yes", "on"}


def env_list(name: str, default: str = "") -> list[str]:
    return [v.strip() for v in os.environ.get(name, default).split(",") if v.strip()]


DEBUG = env_bool("DJANGO_DEBUG", False)
SECRET_KEY = os.environ.get("DJANGO_SECRET_KEY", "")
if not SECRET_KEY:
    if not DEBUG:
        raise ImproperlyConfigured("DJANGO_SECRET_KEY muss gesetzt sein.")
    SECRET_KEY = "unsicherer-entwicklungs-schluessel"  # nur mit DJANGO_DEBUG=true
# Wechsel des Geheimnisses (Gesamtaudit 19.11., S-11): Mit den Vorgängern bleiben Sitzungen und
# bereits verschickte signierte Links gültig, bis sie hier wieder entfernt werden.
SECRET_KEY_FALLBACKS = env_list("DJANGO_SECRET_KEY_FALLBACKS", "")

ALLOWED_HOSTS = env_list("DJANGO_ALLOWED_HOSTS", "localhost,127.0.0.1")
# Weitere Adressen aus der Liste „Adressen je Einheit“ zulassen (White Label W7c). Dann prüft
# organizations.addresses.HostMiddleware jede Anfrage gegen die feste Liste und die
# eingetragenen Adressen; Django selbst lässt jeden Host durch.
ADDRESSES_FROM_LIST = env_bool("HUBIPLAN_ADRESSEN_AUS_LISTE", False)

# Bankanbindung über FinTS (docs/bankanbindung.md): aus, bis der Betreiber sie einschaltet und
# die Registrierungsnummer seines Produkts einträgt. Die Nummer steht nie im Quellcode.
FINTS_ENABLED = env_bool("HUBIPLAN_FINTS", False)
FINTS_PRODUCT_ID = os.environ.get("HUBIPLAN_FINTS_PRODUKT_ID", "").strip()
# Bankenliste der DK (CSV) für den Adressvorschlag; leer: PRIVATE_ROOT/fints/bankenliste.csv
FINTS_BANK_LIST = os.environ.get("HUBIPLAN_FINTS_BANKENLISTE", "").strip()
# Nur für Tests gegen einen nachgebauten Bankserver auf dem eigenen Rechner
FINTS_ALLOW_INTERNAL = False
FIXED_ALLOWED_HOSTS = list(ALLOWED_HOSTS)
if ADDRESSES_FROM_LIST:
    ALLOWED_HOSTS = ["*"]
CSRF_TRUSTED_ORIGINS = env_list(
    "DJANGO_CSRF_TRUSTED_ORIGINS", "http://localhost:5173,http://127.0.0.1:5173"
)
FRONTEND_URL = os.environ.get("FRONTEND_URL", "http://localhost:5173")
# Optionaler Wallet-Adapter. Schlüsseldatei außerhalb öffentlich erreichbarer Verzeichnisse.
GOOGLE_WALLET_ISSUER_ID = os.environ.get("GOOGLE_WALLET_ISSUER_ID", "")
GOOGLE_WALLET_CREDENTIALS_FILE = os.environ.get("GOOGLE_WALLET_CREDENTIALS_FILE", "")
GOOGLE_WALLET_LOGO_URL = os.environ.get("GOOGLE_WALLET_LOGO_URL", "")
APPLE_WALLET_PASS_TYPE_ID = os.environ.get("APPLE_WALLET_PASS_TYPE_ID", "")
APPLE_WALLET_TEAM_ID = os.environ.get("APPLE_WALLET_TEAM_ID", "")
APPLE_WALLET_CERTIFICATE_FILE = os.environ.get("APPLE_WALLET_CERTIFICATE_FILE", "")
APPLE_WALLET_CERTIFICATE_PASSWORD = os.environ.get("APPLE_WALLET_CERTIFICATE_PASSWORD", "")
APPLE_WALLET_WWDR_FILE = os.environ.get("APPLE_WALLET_WWDR_FILE", "")

INSTALLED_APPS = [
    "music",
    "materials",
    "bookings",
    "meetings",
    "helpers",
    "surveys",
    "registrations",
    "expenses",
    "obligations",
    "greetings",
    "privacy",
    "qualifications",
    "feeproofs",
    "places",
    "partners",
    "incoming",
    "pinboard",
    "training",
    "orders",
    "tabs",
    "teams",
    "onlinepay",
    "admission",
    "django.contrib.admin",
    "django.contrib.auth",
    "django.contrib.contenttypes",
    "django.contrib.sessions",
    "django.contrib.messages",
    "django.contrib.staticfiles",
    "rest_framework",
    "drf_spectacular",
    "allauth",
    "allauth.account",
    "allauth.mfa",
    "allauth.headless",
    "accounts",
    "core",
    "organizations",
    "demodaten",
    "access",
    "audit",
    "members",
    "memberaccess",
    "customfields",
    "exchange",
    "outbox",
    "portal",
    "finance",
    "datatransfer",
    "datakeys",
    "billing",
    "cards",
    "statutes",
    "documents",
    "events",
    "circulars",
    "changes",
    "letterhead",
    "website",
    "honors",
    "competitions",
    "entries",
    "peering",
    "devices",
    "oidc",
    "mcpserver",
    "partnerapi",
    "todos",
]

MIDDLEWARE = [
    "organizations.addresses.HostMiddleware",
    "organizations.kette.KettenMiddleware",
    "django.middleware.security.SecurityMiddleware",
    "whitenoise.middleware.WhiteNoiseMiddleware",
    "django.contrib.sessions.middleware.SessionMiddleware",
    "django.middleware.common.CommonMiddleware",
    "django.middleware.csrf.CsrfViewMiddleware",
    "django.contrib.auth.middleware.AuthenticationMiddleware",
    "django.contrib.messages.middleware.MessageMiddleware",
    "django.middleware.clickjacking.XFrameOptionsMiddleware",
    "allauth.account.middleware.AccountMiddleware",
    "accounts.known_device.KnownDeviceMiddleware",
    "core.i18n.LanguageMiddleware",
    "core.tenancy.TenantMiddleware",
    "access.preview.RolePreviewMiddleware",
    "changes.middleware.ChangeSetMiddleware",
    "core.filecheck.SafeFileMiddleware",
    "devices.middleware.SignatureFormatMiddleware",
    "organizations.decoys.DecoyMiddleware",
]

ROOT_URLCONF = "config.urls"
WSGI_APPLICATION = "config.wsgi.application"

TEMPLATES = [
    {
        "BACKEND": "django.template.backends.django.DjangoTemplates",
        "DIRS": [],
        "APP_DIRS": True,
        "OPTIONS": {
            "context_processors": [
                "django.template.context_processors.request",
                "django.contrib.auth.context_processors.auth",
                "django.contrib.messages.context_processors.messages",
            ],
        },
    },
]

# Datenbank: PostgreSQL über DATABASE_URL, z. B. postgres://user:pass@host:5432/db
DATABASES = {
    "default": dj_database_url.config(
        env="DATABASE_URL",
        default="postgres://hubiplan:hubiplan@localhost:5432/hubiplan",
        conn_max_age=60,
    )
}
DEFAULT_AUTO_FIELD = "django.db.models.BigAutoField"

# Zur Laufzeit arbeitet die Anwendung in einer eingeschränkten Datenbankrolle,
# damit PostgreSQL Row-Level Security durchsetzt (siehe core/tenancy.py).
# Leer = kein Rollenwechsel (Migrationen, lokale Entwicklung mit SQLite).
DATABASE_APP_ROLE = os.environ.get("DATABASE_APP_ROLE", "")

AUTH_USER_MODEL = "accounts.User"
AUTHENTICATION_BACKENDS = [
    "django.contrib.auth.backends.ModelBackend",
    "allauth.account.auth_backends.AuthenticationBackend",
]
# Passwörter mit Argon2id (accounts/hashers.py). Django stellt jedes Konto bei der nächsten
# Anmeldung um; bestehende PBKDF2-Werte bleiben bis dahin gültig. HUBIPLAN_ARGON2=0 speichert
# wieder mit PBKDF2 (nötig nur vor einem Rückweg auf eine Fassung, die Argon2id nicht kennt,
# also vor 2026.11.2); geprüft wird immer beides.
PASSWORD_ARGON2 = env_bool("HUBIPLAN_ARGON2", True)
_ARGON2 = "accounts.hashers.Argon2idHasher"
_PBKDF2 = "django.contrib.auth.hashers.PBKDF2PasswordHasher"
PASSWORD_HASHERS = [_ARGON2, _PBKDF2] if PASSWORD_ARGON2 else [_PBKDF2, _ARGON2]

AUTH_PASSWORD_VALIDATORS = [
    {"NAME": "django.contrib.auth.password_validation.UserAttributeSimilarityValidator"},
    {"NAME": "django.contrib.auth.password_validation.MinimumLengthValidator"},
    {"NAME": "django.contrib.auth.password_validation.CommonPasswordValidator"},
    {"NAME": "django.contrib.auth.password_validation.NumericPasswordValidator"},
    # Audit 29.10. G08: naheliegende Wörter (ohne externen Dienst). Häufige Passwörter aus
    # Datenlecks prüft CommonPasswordValidator oben (Lizenzaudit 10.11., L05).
    {"NAME": "accounts.validators.ContextWordValidator"},
]

# --- allauth: Anmeldung per E-Mail/Passwort, optionale 2FA per TOTP ---
ACCOUNT_ADAPTER = "accounts.adapter.AccountAdapter"  # keine Selbstregistrierung
HEADLESS_ADAPTER = "accounts.adapter.HeadlessAdapter"  # Startpasswort ersetzen (AT-S04)
ACCOUNT_USER_MODEL_USERNAME_FIELD = None
ACCOUNT_LOGIN_METHODS = {"email"}
ACCOUNT_SIGNUP_FIELDS = ["email*", "password1*"]
ACCOUNT_UNIQUE_EMAIL = True
ACCOUNT_PASSWORD_RESET_TOKEN_GENERATOR = "accounts.tokens.InvitationTokenGenerator"
ACCOUNT_EMAIL_VERIFICATION = "none"  # Bestätigung folgt, sobald E-Mail-Versand steht
MFA_SUPPORTED_TYPES = ["totp", "recovery_codes"]
# Passkeys (WebAuthn): als zweiter Faktor und zum Anmelden ohne Passwort, je Adresse
# (accounts/passkeys.py, konzepte/passkey-anmeldung.md). HUBIPLAN_PASSKEYS=0 schaltet ab.
PASSKEYS_ENABLED = env_bool("HUBIPLAN_PASSKEYS", True)
if PASSKEYS_ENABLED:
    MFA_SUPPORTED_TYPES.append("webauthn")
MFA_PASSKEY_LOGIN_ENABLED = PASSKEYS_ENABLED
# Passkeys in der Android-App (devices/passkey.py, docs/app.md): Die Instanz bestätigt unter
# /.well-known/assetlinks.json, dass die offizielle App Passkeys dieser Adresse nutzen darf.
# Eigene Builds ergänzen ihren Signatur-Fingerabdruck (SHA-256, hex).
APP_ANDROID_PACKAGE = os.environ.get("HUBIPLAN_APP_ANDROID_PACKAGE", "de.hubiplan.app")
APP_ANDROID_FINGERPRINTS = env_list("HUBIPLAN_APP_ANDROID_FINGERPRINTS")
MFA_PASSKEY_SIGNUP_ENABLED = False  # keine Selbstregistrierung
# Nur zum Entwickeln über http://: Herkunft nicht prüfen. Im Betrieb immer https.
MFA_WEBAUTHN_ALLOW_INSECURE_ORIGIN = DEBUG
MFA_TOTP_ISSUER = os.environ.get("MFA_TOTP_ISSUER", "HUBIplan")
# 2FA-Geheimnisse verschlüsselt speichern (accounts/mfa.py); Schlüssel nur in der .env
MFA_ADAPTER = "accounts.mfa.MFAAdapter"
# Gesamtaudit 10.11., Frage 1: Plattform-Verwaltung ohne Frist nur mit 2FA; heikle Aktionen
# verlangen einen frischen Code (accounts/step_up.py). Tests schalten beides gezielt ein.
MFA_PLATFORM_GRACE = False
MFA_STEP_UP = True
# Rundschreiben, Exporte und Buchen ruhen schon in der Frist ohne 2FA (Gesamtaudit 11.11.)
MFA_IMMEDIATE = True
# Ein leerer Wert (z. B. aus docker-compose ${MFA_ENCRYPTION_KEYS:-}) gilt als nicht gesetzt
MFA_ENCRYPTION_KEYS = env_list("MFA_ENCRYPTION_KEYS") or env_list("MFA_ENCRYPTION_KEY")
if not MFA_ENCRYPTION_KEYS:
    if not DEBUG:
        raise ImproperlyConfigured("MFA_ENCRYPTION_KEY muss gesetzt sein.")
    # Nur mit DJANGO_DEBUG=true: aus dem SECRET_KEY abgeleitet
    _digest = hashlib.sha256(b"hubiplan-mfa:" + SECRET_KEY.encode()).digest()
    MFA_ENCRYPTION_KEYS = [base64.urlsafe_b64encode(_digest).decode()]
# Verschlüsselung gespeicherter Daten mit einem Schlüssel je Verein (core/crypto.py).
# Hauptschlüssel auf dem Server als eigene Datei (Docker-Secret), nicht in der .env;
# DATA_ENCRYPTION_KEY(S) nur für Entwicklung und Tests. Quelle austauschbar
# (DATA_KEY_PROVIDERS, Konzept „Externer Schlüsselspeicher“).
DATA_KEY_PROVIDERS = env_list("DATA_KEY_PROVIDERS") or ["file"]
DATA_ENCRYPTION_KEY_FILE = os.environ.get("DATA_ENCRYPTION_KEY_FILE", "")
DATA_ENCRYPTION_KEYS = env_list("DATA_ENCRYPTION_KEYS") or env_list("DATA_ENCRYPTION_KEY")
if not DATA_ENCRYPTION_KEYS and not DATA_ENCRYPTION_KEY_FILE:
    if not DEBUG:
        raise ImproperlyConfigured("DATA_ENCRYPTION_KEY_FILE muss gesetzt sein.")
    # Nur mit DJANGO_DEBUG=true: aus dem SECRET_KEY abgeleitet
    _digest = hashlib.sha256(b"hubiplan-daten:" + SECRET_KEY.encode()).digest()
    DATA_ENCRYPTION_KEYS = [base64.urlsafe_b64encode(_digest).decode()]
# Entpackte Datenschlüssel im Arbeitsspeicher halten (Sekunden, 0 = bis zum Neustart).
# Vorgabe 5 Minuten: Gelöschte Vereinsschlüssel bleiben nicht bis zum Neustart im Speicher
# (Sicherheitsprüfung 29.11.2026, L-06)
DATA_KEY_CACHE_SECONDS = int(os.environ.get("DATA_KEY_CACHE_SECONDS", "300"))
# Datei ohne zugeordneten Verein: Fehler statt Plattformschlüssel (Tests)
DATA_ENCRYPTION_STRICT = env_bool("DATA_ENCRYPTION_STRICT", False)
HEADLESS_ONLY = True
# „app“: Anmeldung der Android-App mit Passwort (X-Session-Token), danach Geräteschlüssel
HEADLESS_CLIENTS = ("browser", "app")
HEADLESS_FRONTEND_URLS = {
    "account_reset_password_from_key": f"{FRONTEND_URL}/passwort-zuruecksetzen/{{key}}",
    "account_signup": f"{FRONTEND_URL}/anmelden",
}

# --- Django REST Framework / OpenAPI ---
REST_FRAMEWORK = {
    "DEFAULT_AUTHENTICATION_CLASSES": [
        "rest_framework.authentication.SessionAuthentication",
        # App: Geräteschlüssel, nur für Mitgliederbereich und /api/app/v1/
        "devices.auth.DeviceTokenAuthentication",
    ],
    "DEFAULT_PERMISSION_CLASSES": ["rest_framework.permissions.IsAuthenticated"],
    # Nur JSON: Die HTML-Ansicht von DRF (Browsable API) braucht niemand, und sie
    # liefert fremde Dateien (Bootstrap, jQuery, Font Awesome) an den Browser aus,
    # die eigene Lizenzhinweise verlangen (Lizenzaudit 31.10.2026, L06). Die Dateien
    # sammelt backend/Dockerfile deshalb auch nicht ein.
    "DEFAULT_RENDERER_CLASSES": ["rest_framework.renderers.JSONRenderer"],
    # ?format= gehört den Ansichten (Notendateien: pdf, midi, musicxml); DRF würde es sonst
    # als Wahl der Ausgabe lesen und ohne passenden Renderer mit 404 antworten.
    "URL_FORMAT_OVERRIDE": None,
    "DEFAULT_SCHEMA_CLASS": "core.schema.AutoSchema",
    # Grundbegrenzung für Anfragen ohne Anmeldung (core/grundbegrenzung.py); engere Grenzen
    # einzelner Schritte bleiben, wo sie sind.
    "DEFAULT_THROTTLE_CLASSES": ["core.grundbegrenzung.OffeneAnfragen"],
}
# Anfragen ohne Anmeldung je Adresse und Minute; 0 schaltet die Grundbegrenzung ab.
OFFENE_ANFRAGEN_JE_MINUTE = int(os.environ.get("OFFENE_ANFRAGEN_JE_MINUTE", "600"))
SPECTACULAR_SETTINGS = {
    "TITLE": "HUBIplan API",
    "DESCRIPTION": (
        "API der Vereinsverwaltung HUBIplan. Anmeldung und 2FA sind unter "
        "/_allauth/openapi.html dokumentiert."
    ),
    "VERSION": "0.1.0",
    "SERVE_INCLUDE_SCHEMA": False,
    # Schema und Swagger-Seite nur für Angemeldete, nicht öffentlich im Netz
    "SERVE_PERMISSIONS": ["rest_framework.permissions.IsAuthenticated"],
    # Swagger-Oberfläche (nur wenn API_DOCS_ENABLED) in fester Version statt „latest“,
    # damit klar ist, welcher fremde Code mit welcher Lizenz geladen wird (Apache-2.0)
    "SWAGGER_UI_DIST": "https://cdn.jsdelivr.net/npm/swagger-ui-dist@5.29.5",
    "SWAGGER_UI_FAVICON_HREF": "https://cdn.jsdelivr.net/npm/swagger-ui-dist@5.29.5/favicon-32x32.png",
    # Eindeutige Namen für Auswahllisten, die mehrfach vorkommen
    "ENUM_NAME_OVERRIDES": {
        "ScorePartKindEnum": ["part", "score"],
        "ScorePaperFormatEnum": ["concert", "march"],
        "OrganizationTypeEnum": "organizations.models.Organization.Type",
        "InvoiceStatusEnum": "billing.models.Invoice.Status",
        "CashAuditStatusEnum": "finance.models.CashAudit.Status",
        "HouseholdKindEnum": "members.models.Household.Kind",
        "HouseholdPayerKindEnum": "billing.models.HouseholdPayer.Kind",
        "GenderEnum": [("f", "die (weiblich)"), ("m", "der (männlich)"), ("n", "das (sächlich)")],
    },
}

# --- Cache (Ratenbegrenzung, allauth); im Betrieb Redis, damit alle Prozesse ihn teilen ---
CACHE_URL = os.environ.get("CACHE_URL", "")
CACHES = {
    "default": (
        {"BACKEND": "django.core.cache.backends.redis.RedisCache", "LOCATION": CACHE_URL}
        if CACHE_URL
        else {"BACKEND": "django.core.cache.backends.locmem.LocMemCache"}
    )
}

# --- Celery (Hintergrund-Jobs) ---
REDIS_URL = os.environ.get("REDIS_URL", "redis://localhost:6379/0")
CELERY_BROKER_URL = os.environ.get("CELERY_BROKER_URL", REDIS_URL)
CELERY_RESULT_BACKEND = os.environ.get("CELERY_RESULT_BACKEND", REDIS_URL)
CELERY_TASK_ALWAYS_EAGER = env_bool("CELERY_TASK_ALWAYS_EAGER", False)
# Anmeldelink und „Passwort vergessen“ im Hintergrund senden, damit die Antwortzeit nicht
# verrät, ob es ein Konto gibt (Gesamtaudit 11.11., H-09). Tests schalten es aus.
MAIL_IN_BACKGROUND = env_bool("MAIL_IN_BACKGROUND", True)
CELERY_TIMEZONE = "Europe/Berlin"
# Regelmäßige Jobs (laufen im Dienst "beat")
#
# Tägliche und wöchentliche Jobs laufen zu festen Uhrzeiten (crontab), nicht in Intervallen:
# Ein Intervall beginnt bei jedem Neustart von "beat" neu, ein 24-Stunden-Job liefe bei mehr
# als einem Ausrollen am Tag nie (Gesamtaudit 15.11., PF-01). Nachts gestaffelt, damit sie
# sich nicht gegenseitig und nicht die Benutzer bremsen. Wann jeder Job zuletzt lief, zeigt
# ``manage.py jobs_status`` (core/joblauf.py).


def taeglich(hour: int, minute: int) -> crontab:
    """Täglich um hour:minute (Zeitzone CELERY_TIMEZONE)."""
    return crontab(minute=minute, hour=hour)


CELERY_BEAT_SCHEDULE = {
    "music-custody-reminders": {
        "task": "music.custody_reminders.custody_reminders",
        "schedule": 3600.0,
    },
    "music-performance-notices": {
        "task": "music.performance_tasks.performance_reminders",
        "schedule": 300.0,
    },
    "music-rehearsal-reminders": {
        "task": "music.practice_tasks.rehearsal_reminders",
        "schedule": 3600.0,
    },
    "materials-purge": {"task": "materials.tasks.purge_deleted", "schedule": taeglich(2, 10)},
    # Online-Bezahlung: offene Vorgänge beim Anbieter abgleichen
    "online-zahlungen": {"task": "onlinepay.tasks.sync_open", "schedule": 900.0},
    # Benutzte und abgelaufene Anmeldelinks nach 30 Tagen löschen (Gesamtaudit 11.11., H-07)
    "anmeldelinks-aufraeumen": {
        "task": "portal.tasks.purge_login_links",
        "schedule": taeglich(2, 15),
    },
    # Eingehende Dateien in Quarantäne nachprüfen (Gesamtaudit 10.11., Fachfrage 2)
    "virenscan-quarantaene": {"task": "core.tasks.recheck_quarantine", "schedule": 600.0},
    "bookings-series": {"task": "bookings.tasks.extend_series", "schedule": taeglich(2, 20)},
    "helferdienste-erinnerungen": {"task": "helpers.tasks.send_reminders", "schedule": 3600.0},
    "umfragen-stuendlich": {"task": "surveys.tasks.hourly", "schedule": 900.0},
    # Anmeldungen: Angaben von Gästen nach der Frist löschen
    "anmeldungen-aufraeumen": {"task": "registrations.tasks.daily", "schedule": taeglich(3, 5)},
    # Auslagen: Belege abgelehnter Anträge nach 6 Monaten, alte Entwürfe (AE-11)
    "auslagen-aufraeumen": {"task": "expenses.tasks.daily", "schedule": taeglich(2, 45)},
    # Pinnwand: abgelaufene Beiträge löschen
    "pinnwand-aufraeumen": {"task": "pinboard.tasks.daily", "schedule": taeglich(3, 20)},
    "mitarbeitende-aufraeumen": {
        "task": "access.tasks.staff_daily",
        "schedule": taeglich(3, 27),
    },
    # Training: Anwesenheit und Schießbuch nach zehn Jahren löschen
    "training-aufraeumen": {"task": "training.tasks.daily", "schedule": taeglich(3, 35)},
    # Sammelbestellungen: zwei Jahre nach der Frist löschen
    "bestellungen-aufraeumen": {"task": "orders.tasks.daily", "schedule": taeglich(3, 25)},
    # Glückwünsche: Entwürfe vorbereiten, ab der eingestellten Stunde versenden
    "glueckwuensche": {"task": "greetings.tasks.hourly", "schedule": crontab(minute=12)},
    "fristenkalender-erinnerungen": {
        "task": "obligations.tasks.send_reminders",
        "schedule": 3600.0,
    },
    "qualifikationen-erinnerungen": {
        "task": "qualifications.tasks.send_reminders",
        "schedule": crontab(minute=20, hour="1,7,13,19"),
    },
    # Ermäßigung mit Nachweis: Erinnerungen und Mitteilungen, danach Aufräumen
    "beitragsnachweise-hinweise": {
        "task": "feeproofs.tasks.send_notices",
        "schedule": crontab(minute=40, hour="9,17"),
    },
    "beitragsnachweise-aufraeumen": {
        "task": "feeproofs.tasks.cleanup",
        "schedule": taeglich(2, 50),
    },
    "todos-reminders": {"task": "todos.tasks.send_due_reminders", "schedule": 300.0},
    "todos-completed": {"task": "todos.tasks.purge_completed", "schedule": taeglich(2, 25)},
    "todos-purge": {"task": "todos.tasks.purge_deleted", "schedule": taeglich(2, 30)},
    "mitgliedsausweise-wallet": {"task": "cards.tasks.sync_wallets", "schedule": 5 * 60},
    "datenuebernahme-aufraeumen": {
        "task": "datatransfer.tasks.purge_expired",
        "schedule": taeglich(2, 35),
    },
    "listen-import-export-aufraeumen": {
        "task": "exchange.tasks.purge_expired",
        "schedule": taeglich(2, 40),
    },
    "loeschfrist": {
        "task": "members.tasks.purge_expired_members",
        "schedule": taeglich(3, 0),
    },
    "datenschutzkonzept-fassungen": {
        "task": "privacy.tasks.purge_concept_versions",
        "schedule": taeglich(3, 20),
    },
    "erziehungsberechtigte-volljaehrig": {
        "task": "members.tasks.end_guardianships",
        "schedule": taeglich(6, 30),
    },
    "termin-erinnerungen": {
        "task": "events.tasks.send_event_reminders",
        "schedule": 60 * 60,  # stündlich
    },
    "spiele-abfragen": {
        "task": "teams.tasks.send_match_requests",
        "schedule": 60 * 60,  # stündlich
    },
    "spielplaene-abrufen": {
        "task": "teams.tasks.sync_feeds",
        # alle sechs Stunden zu festen Uhrzeiten (ein Intervall begänne bei jedem Ausrollen neu)
        "schedule": crontab(minute=35, hour="2,8,14,20"),
    },
    "spiele-bemerkungen-loeschen": {
        "task": "teams.tasks.purge_reply_notes",
        "schedule": taeglich(4, 5),
    },
    "rueckgaengig-aufraeumen": {
        "task": "changes.tasks.purge_old_changes",
        "schedule": taeglich(3, 30),
    },
    "dokumente-aufraeumen": {
        "task": "documents.tasks.purge_documents",
        "schedule": taeglich(3, 40),
    },
    # Rundschreiben, deren Versandauftrag verloren ging, weiterversenden
    "rundschreiben-wiederanlauf": {"task": "circulars.tasks.resume_stalled", "schedule": 15 * 60},
    "rechnungen-ablegen": {"task": "billing.tasks.archive_invoices", "schedule": 15 * 60},
    # Eingehende E-Rechnungen: liegengebliebene Prüfungen nachholen, Abgelehnte löschen
    "erechnungen-pruefen": {"task": "billing.tasks.check_incoming_all", "schedule": 60},
    # Rechnungspostfach abholen (ohne IMAP-Zugang: nichts zu tun, #374)
    "erechnungen-postfach": {"task": "billing.tasks.fetch_incoming_mail", "schedule": 60},
    "erechnungen-abgelehnte-loeschen": {
        "task": "billing.tasks.purge_rejected_incoming",
        "schedule": taeglich(3, 50),
    },
    # Stimmzettel offener geheimer Abstimmungen mischen (Gesamtaudit 15.11., GEH-1); beim
    # Schließen einer Abstimmung geschieht das ohnehin sofort
    "abstimmungen-mischen": {
        "task": "meetings.tasks.mix_secret_polls",
        "schedule": 60 * 60,  # stündlich
    },
    "postausgang-aufraeumen": {
        "task": "outbox.tasks.purge_sent_mails",
        "schedule": taeglich(4, 0),
    },
    "verteiler-eingaenge-aufraeumen": {
        "task": "circulars.tasks.purge_inbound",
        "schedule": taeglich(4, 3),
    },
    # Frühere Erneuerungsschlüssel beendeter KI-Verbindungen (Gesamtaudit 15.11., MCP-04)
    "ki-erneuerungen-aufraeumen": {
        "task": "mcpserver.tasks.purge_retired_refresh",
        "schedule": taeglich(4, 40),
    },
    # API-Zugänge: 30 Tage vor dem Ablauf erinnern (docs/api.md)
    "api-zugaenge-erinnern": {
        "task": "partnerapi.tasks.remind_expiring",
        "schedule": taeglich(6, 20),
    },
    # Benachrichtigungen der API (Webhooks) zustellen; ohne fällige Nachricht: nichts zu tun
    "api-benachrichtigungen": {
        "task": "partnerapi.tasks.deliver_webhooks",
        "schedule": 60,
    },
    # Abrufprotokoll der API und erledigte Benachrichtigungen nach 90 Tagen löschen
    "api-protokoll-aufraeumen": {
        "task": "partnerapi.tasks.purge_logs",
        "schedule": taeglich(4, 35),
    },
    # Fremde Kalender (Vereinsplaner, iCal); ohne eingetragene Kalender: nichts zu tun
    "termine-fremde-kalender": {
        "task": "events.tasks.sync_external_calendars",
        "schedule": 60 * 60,  # stündlich
    },
    # Social-Media-Beiträge der Webseite (ohne verbundene Kanäle: nichts zu tun)
    "webseite-beitraege-abrufen": {"task": "website.tasks.sync_social_feeds", "schedule": 30 * 60},
    "webseite-beitraege-zugang": {
        "task": "website.tasks.maintain_social_feeds",
        "schedule": taeglich(4, 10),
    },
    "interessenten-erinnern": {
        "task": "admission.tasks.remind_prospects",
        "schedule": taeglich(17, 5),  # Erinnerung am Vortag, abgelaufene Einträge löschen
    },
    "mitgliedsantraege-aufraeumen": {
        "task": "admission.tasks.purge_applications",
        "schedule": 60 * 60,  # stündlich (unbestätigte Anträge nach 48 Stunden)
    },
    "webseite-nachrichten-aufraeumen": {
        "task": "website.tasks.purge_held_messages",
        "schedule": taeglich(4, 15),
    },
    # Verbund: Stände prüfen und fällige Pakete zustellen (ohne Kopplung: nichts zu tun)
    "verbund-staende": {"task": "peering.tasks.sync_all", "schedule": 5 * 60},
    "verbund-zustellen": {"task": "peering.tasks.deliver_due", "schedule": 60},
    "verbund-abgleich": {"task": "peering.tasks.reconcile_all", "schedule": taeglich(4, 20)},
    "verbund-schluessel": {"task": "peering.tasks.keys_daily", "schedule": taeglich(4, 25)},
    "startpasswoerter-ablaufen": {
        "task": "accounts.tasks.expire_initial_passwords",
        "schedule": 60 * 60,  # stündlich
    },
    # Konten ohne Zugang nach 90 Tagen löschen (vorher Hinweismail), App-Geräte nach 180 Tagen
    # ohne Nutzung abmelden (Gesamtaudit 15.11., PF-02)
    "konten-aufraeumen": {
        "task": "accounts.tasks.purge_orphaned_accounts",
        "schedule": crontab(minute=55, hour=4),
    },
    "geraete-aufraeumen": {
        "task": "devices.tasks.retire_idle_devices",
        "schedule": crontab(minute=57, hour=4),
    },
    # Mailverteiler: Sammelpostfach abholen (ohne IMAP-Zugang: nichts zu tun)
    "verteiler-abholen": {"task": "circulars.tasks.fetch_inbound", "schedule": 60},
    # Backup-Stand prüfen, Alarm-Mail bei Fehler oder Lücke (ohne Statusordner: nichts)
    # Änderungsprotokoll versiegeln und Kette prüfen (Finanzamt-Prüfung C3)
    "protokoll-pruefen": {"task": "audit.tasks.check_chains", "schedule": taeglich(4, 40)},
    # Kettenkopf wöchentlich an die Kassenprüfer (Gesamtaudit 05.11. GA-08)
    "protokoll-kassenpruefer": {
        "task": "audit.tasks.mail_heads",
        "schedule": crontab(minute=0, hour=7, day_of_week="mon"),
    },
    # Nextcloud-Konten mit den Rollen abgleichen (ohne „Konten automatisch deaktivieren“: nichts)
    "nextcloud-konten": {"task": "oidc.tasks.sync_all", "schedule": taeglich(4, 50)},
    # Termine in die Kalender der Nextcloud schreiben (ohne eingeschalteten Kalender: nichts)
    "nextcloud-kalender": {"task": "oidc.tasks.sync_calendars", "schedule": 15 * 60.0},
    # In der Nextcloud abgelegte Dateien nach ihrer Frist je Art löschen
    "nextcloud-dateien-fristen": {"task": "oidc.tasks.purge_files", "schedule": taeglich(4, 55)},
    "nextcloud-videoraeume": {"task": "oidc.tasks.purge_talk", "schedule": taeglich(4, 50)},
    "meldungen-kuerzen": {
        "task": "entries.tasks.shorten_old_entries",
        "schedule": taeglich(5, 0),
    },
    "backup-pruefen": {"task": "core.backup_status.check_backup", "schedule": 60 * 60},
    # Liefen die Jobs dieses Zeitplans? Alarm-Mail bei überfälligen Jobs (core/joblauf.py)
    "jobs-pruefen": {"task": "core.joblauf.check_jobs", "schedule": crontab(minute=45)},
    # Neueres Release auf GitHub? (abschaltbar mit HUBIPLAN_UPDATE_CHECK=0)
    "release-pruefen": {"task": "core.update_check.check_latest", "schedule": taeglich(5, 10)},
    # Ergebnis des Selbstupdates per Mail melden (ohne HUBIPLAN_SELBSTUPDATE: nichts)
    "selbstupdate-melden": {
        "task": "core.update_check.selbstupdate_melden",
        "schedule": 2 * 60.0,
    },
}

# Warteschlangen und Grenzen (Gesamtaudit 15.11., PF-08): Ein Worker mit zwei Plätzen erledigte
# alles; stundenlange Zeitplan-Jobs (E-Rechnungsprüfung) hielten Anmeldelinks, Mails, Importe und
# Exporte auf. Jobs aus dem Zeitplan laufen jetzt in der Warteschlange „zeitplan“ im Dienst
# worker-zeitplan, alles, was Benutzer auslösen, in „celery“ im Dienst worker. Jeder Zeitplan-
# Auftrag verfällt, wenn er nicht rechtzeitig startet (der nächste kommt ohnehin), damit sich
# nichts aufstaut und eine ältere Fassung beim Rückweg keine Aufträge vorfindet, die sie nicht
# erwartet. Leer gesetzt (HUBIPLAN_ZEITPLAN_QUEUE=) läuft alles wie früher in „celery“.
CELERY_TASK_DEFAULT_QUEUE = "celery"
ZEITPLAN_QUEUE = os.environ.get("HUBIPLAN_ZEITPLAN_QUEUE", "zeitplan")
# Anmeldelinks und Sicherheitsmails warten nicht hinter Importen, Exporten oder Rundschreiben:
# eigene Warteschlange „eilig“, die beide Worker zuerst bedienen. Solche Aufträge verfallen
# nach einer Stunde (ein Anmeldelink danach nützt nichts mehr; man fordert einen neuen an).
EILIG_QUEUE = os.environ.get("HUBIPLAN_EILIG_QUEUE", "eilig")
EILIG_EXPIRES = 60 * 60
CELERY_TASK_ROUTES = (
    {
        "outbox.tasks.send_message": {"queue": EILIG_QUEUE},
        "portal.tasks.send_requested_link": {"queue": EILIG_QUEUE},
    }
    if EILIG_QUEUE
    else {}
)
# Grenzen für Aufgaben ohne eigene: drei Stunden wie die längste bisherige (E-Rechnungen)
CELERY_TASK_SOFT_TIME_LIMIT = 3 * 60 * 60
CELERY_TASK_TIME_LIMIT = 3 * 60 * 60 + 60
# Nur so viele Aufträge abholen, wie Plätze frei sind; Prozesse nach 200 Aufträgen erneuern
CELERY_WORKER_PREFETCH_MULTIPLIER = 1
CELERY_WORKER_MAX_TASKS_PER_CHILD = 200


def _expires(schedule) -> int:
    """Wie lange ein Zeitplan-Auftrag auf seinen Start warten darf: einmal sein Abstand,
    bei festen Uhrzeiten sechs Stunden (dann kommt der Lauf am nächsten Tag)."""
    if isinstance(schedule, crontab):
        return 6 * 60 * 60
    seconds = schedule.total_seconds() if hasattr(schedule, "total_seconds") else schedule
    return max(int(seconds), 60)


for _entry in CELERY_BEAT_SCHEDULE.values():
    _options = _entry.setdefault("options", {})
    if ZEITPLAN_QUEUE:
        _options.setdefault("queue", ZEITPLAN_QUEUE)
    _options.setdefault("expires", _expires(_entry["schedule"]))

# Update-Hinweis für Betreiber (core/update_check.py): einmal am Tag den Releases-Feed abfragen.
# GitHub sieht dabei nur die IP-Adresse des Servers. Wer HUBIplan verändert betreibt, trägt
# hier den Feed des eigenen Repositorys ein.
UPDATE_CHECK = env_bool("HUBIPLAN_UPDATE_CHECK", True)
UPDATE_CHECK_URL = os.environ.get(
    "HUBIPLAN_UPDATE_URL", "https://api.github.com/repos/hubiplan/hubiplan/releases/latest"
)
# Selbstupdate (konzepte/selbstupdate.md): Plattformverwalter legen einen Auftrag in diesen
# Ordner, ausgeführt wird er vom Aktualisierer auf dem Server (deploy/aktualisierer/).
SELBSTUPDATE = env_bool("HUBIPLAN_SELBSTUPDATE", False)
AKTUALISIERUNG_DIR = os.environ.get("HUBIPLAN_AKTUALISIERUNG_DIR", "/aktualisierung")
# Statusdatei des Backup-Dienstes (docker-compose.server.yml) und ab wann ein fehlendes
# vollständiges Backup gemeldet wird
BACKUP_STATUS_DIR = os.environ.get("BACKUP_STATUS_DIR", "")
BACKUP_MAX_AGE_HOURS = int(os.environ.get("BACKUP_MAX_AGE_HOURS", "26"))
# Zugestellte Mails: Text und Anhänge nach so vielen Tagen leeren (Nachweis bleibt)
OUTBOX_RETENTION_DAYS = int(os.environ.get("OUTBOX_RETENTION_DAYS", "30"))
# Nicht zugestellte Mails: länger, aber nicht unbegrenzt (Fachfrage FQ14, Audit 02.11.)
OUTBOX_FAILED_RETENTION_DAYS = int(os.environ.get("OUTBOX_FAILED_RETENTION_DAYS", "90"))
# Offene Mailverteiler: Mails fremder Absender je Tag und Verteiler, die ohne Freigabe
# hinausgehen (Fachfrage FQ15)
MAILING_OPEN_PER_DAY_TOTAL = int(os.environ.get("MAILING_OPEN_PER_DAY_TOTAL", "20"))

# --- Sicherheit ---
# Django-Admin unter /admin/: standardmäßig aus, auch ohne docker-compose.server.yml (weniger
# Angriffsfläche; er umgeht den Zeilenschutz). Bei Bedarf DJANGO_ADMIN_ENABLED=true in der
# .env; dann nur für Superuser mit Zwei-Faktor-Anmeldung (Gesamtaudit 15.11., AUTH-04)
ADMIN_ENABLED = env_bool("DJANGO_ADMIN_ENABLED", False)
# Swagger-Oberfläche unter /api/docs/ lädt Code von einem fremden Server (CDN);
# im Server-Betrieb aus (docker-compose.server.yml), Schema unter /api/schema/ bleibt
# Ohne DEBUG standardmäßig aus, auch ohne docker-compose.server.yml (Gesamtaudit 15.11., OPS-09)
API_DOCS_ENABLED = env_bool("DJANGO_API_DOCS_ENABLED", DEBUG)
# Alarm-Mails (core/alarm.py): Empfänger (leer = alle Superuser) und ab wie vielen
# exportierten Zeilen ein Export gemeldet wird
SECURITY_ALERTS = env_bool("SECURITY_ALERTS", True)
SECURITY_ALERT_EMAIL = os.environ.get("SECURITY_ALERT_EMAIL", "")
ALERT_EXPORT_ROWS = int(os.environ.get("ALERT_EXPORT_ROWS", "200"))
# Hinweis an das Konto bei einer Anmeldung auf einem bisher unbekannten Gerät
# (accounts/known_device.py); abschalten nur mit HUBIPLAN_LOGIN_NOTICE=0
LOGIN_NOTICE = env_bool("HUBIPLAN_LOGIN_NOTICE", True)
# /.well-known/security.txt (core/views.py): Kontakt des Betreibers für Sicherheitsmeldungen,
# als Adresse (mailto:… oder https://…) oder reine E-Mail-Adresse; mehrere mit Komma. Die
# Meldestelle des Projekts steht immer dabei.
SECURITY_CONTACT = env_list("HUBIPLAN_SECURITY_CONTACT")
SESSION_COOKIE_HTTPONLY = True
SESSION_COOKIE_AGE = 12 * 60 * 60  # 12 Stunden
SECURE_REFERRER_POLICY = "strict-origin-when-cross-origin"
X_FRAME_OPTIONS = "DENY"
SESSION_COOKIE_SAMESITE = "Lax"
CSRF_COOKIE_SAMESITE = "Lax"
SESSION_COOKIE_SECURE = env_bool("DJANGO_SECURE_COOKIES", not DEBUG)
CSRF_COOKIE_SECURE = SESSION_COOKIE_SECURE
SECURE_PROXY_SSL_HEADER = ("HTTP_X_FORWARDED_PROTO", "https")
# Vertraute Container im Docker-Netz (Gesamtaudit 11.11. S-01, S-02; core/ratelimit.py):
# Nur von Caddy (Dienst „web“) gilt X-Forwarded-For, nur vom Webseiten-Dienst die Adresse des
# Besuchers. docker-compose.server.yml setzt beides.
TRUSTED_PROXY_HOSTS = env_list("HUBIPLAN_PROXY_HOSTS")
# Ohne Liste gilt X-Forwarded-For nur in der Entwicklung (DEBUG). Im Betrieb ohne Liste zählt
# die Adresse der Verbindung; sonst könnte jeder Aufrufer seine Adresse frei angeben und alle
# Grenzen je Adresse umgehen (Gesamtaudit 15.11., OPS-09). ``check --deploy`` warnt.
PROXY_TRUST_ALL = env_bool("HUBIPLAN_PROXY_TRUST_ALL", DEBUG)
WEBSITE_HOSTS = env_list("HUBIPLAN_WEBSITE_HOSTS")

# --- E-Mail ---
# Jede Mail landet im Postausgang (outbox). Mit EMAIL_HOST wird sie zusätzlich per
# SMTP versendet; ohne (Testserver) ist der Postausgang das Test-Postfach, das
# Plattform-Admins in der Oberfläche ansehen.
EMAIL_HOST = os.environ.get("EMAIL_HOST", "")
EMAIL_PORT = int(os.environ.get("EMAIL_PORT", "587"))
EMAIL_HOST_USER = os.environ.get("EMAIL_HOST_USER", "")
EMAIL_HOST_PASSWORD = os.environ.get("EMAIL_HOST_PASSWORD", "")
EMAIL_USE_TLS = env_bool("EMAIL_USE_TLS", True)
EMAIL_USE_SSL = env_bool("EMAIL_USE_SSL", False)
EMAIL_TIMEOUT = 15
# Vorübergehend abgelehnte Mails (4xx, Verbindung kam nicht zustande) nach so vielen Sekunden
# erneut senden (Gesamtaudit 15.11., PF-09); leer: keine Wiederholung
MAIL_RETRY_DELAYS = tuple(
    int(x) for x in os.environ.get("MAIL_RETRY_DELAYS", "2,10").split(",") if x.strip()
)
EMAIL_BACKEND = os.environ.get("DJANGO_EMAIL_BACKEND", "outbox.backend.OutboxBackend")
DEFAULT_FROM_EMAIL = os.environ.get("DEFAULT_FROM_EMAIL", "HUBIplan <noreply@localhost>")
# Höchstens so viele Rundschreiben-Mails je Stunde (Limit des Mailpostfachs, z. B. Hestia
# 100/h); 0 = ohne Grenze. Ein Zehntel bleibt frei für Anmelde- und Systemmails.
MAIL_RATE_PER_HOUR = int(os.environ.get("MAIL_RATE_PER_HOUR", "0"))

# --- Mailverteiler (circulars/inbound.py) ---
# Domains der Verteiler-Adressen, z. B. verein.example.org; die erste wird angezeigt
INBOUND_DOMAINS = [d.lower() for d in env_list("INBOUND_DOMAINS")]
# Sammelpostfach, in dem alle Mails an die Verteiler landen (IMAP über TLS)
INBOUND_IMAP_HOST = os.environ.get("INBOUND_IMAP_HOST", "")
# Speicherbudget der Dokumentablage je Verein (GB), ändern je Verein im Plattform-Admin
DOCUMENT_BUDGET_GB = int(os.environ.get("DOCUMENT_BUDGET_GB", "5"))
# Kennung des eigenen Mailservers in Authentication-Results (leer: oberster Eintrag zählt)
MAIL_AUTHSERV_ID = os.environ.get("MAIL_AUTHSERV_ID", "")
INBOUND_IMAP_PORT = int(os.environ.get("INBOUND_IMAP_PORT", "993"))
INBOUND_IMAP_USER = os.environ.get("INBOUND_IMAP_USER", "")
INBOUND_IMAP_PASSWORD = os.environ.get("INBOUND_IMAP_PASSWORD", "")
INBOUND_IMAP_FOLDER = os.environ.get("INBOUND_IMAP_FOLDER", "INBOX")
# Ohne Sammelpostfach (Testserver): Probe-Eingang aus der Oberfläche erlaubt
INBOUND_SIMULATION = env_bool("INBOUND_SIMULATION", not INBOUND_IMAP_HOST)

# --- Rechnungspostfach (billing/incoming_mail.py, #374) ---
# Postfach für eingehende E-Rechnungen (IMAP über TLS); leer: kein Abruf
EINVOICE_IMAP_HOST = os.environ.get("EINVOICE_IMAP_HOST", "")
EINVOICE_IMAP_PORT = int(os.environ.get("EINVOICE_IMAP_PORT", "993"))
EINVOICE_IMAP_USER = os.environ.get("EINVOICE_IMAP_USER", "")
EINVOICE_IMAP_PASSWORD = os.environ.get("EINVOICE_IMAP_PASSWORD", "")
EINVOICE_IMAP_FOLDER = os.environ.get("EINVOICE_IMAP_FOLDER", "INBOX")
# Hierhin wandern übernommene Mails; leer: nur als gelesen markieren
EINVOICE_IMAP_DONE_FOLDER = os.environ.get("EINVOICE_IMAP_DONE_FOLDER", "INBOX.Verarbeitet")
# Angezeigte Grundadresse, z. B. rechnung@example.org (leer: EINVOICE_IMAP_USER). Vereine
# bekommen daraus ihre Plus-Adresse rechnung+<kennung>@example.org.
EINVOICE_IMAP_ADDRESS = os.environ.get("EINVOICE_IMAP_ADDRESS", "")

# Sprache (konzepte/englisch.md): Deutsch ist Standard und Quellsprache. Englisch wird erst
# wählbar, wenn es in HUBIPLAN_LANGUAGES steht (bis zur Abnahme nur zum Testen).
LANGUAGE_CODE = "de"
LANGUAGES = [("de", "Deutsch"), ("en", "English")]
HUBIPLAN_LANGUAGES = env_list("HUBIPLAN_LANGUAGES", "de")
LOCALE_PATHS = [BASE_DIR / "locale"]
FORMAT_MODULE_PATH = ["config.formats"]
TIME_ZONE = "Europe/Berlin"
USE_I18N = True
USE_TZ = True

STATIC_URL = "static/"
STATIC_ROOT = BASE_DIR / "staticfiles"

# Hochgeladene Dateien (Logos)
MEDIA_URL = "/media/"
MEDIA_ROOT = Path(os.environ.get("MEDIA_ROOT", BASE_DIR / "media"))
# Private Dateien (Importe, Exporte) – nur über die API mit Rechteprüfung
PRIVATE_ROOT = Path(os.environ.get("PRIVATE_ROOT", BASE_DIR / "private"))
# Löschliste außerhalb der Datenbank (Fachfrage 7, 31.10.b): eigenes Volume, nicht im Backup
# der Datenbank, damit sie nach dem Einspielen eines älteren Backups erneut greift. Leer: aus
LOESCHLISTE_PATH = os.environ.get("LOESCHLISTE_PATH", "")
DATA_UPLOAD_MAX_MEMORY_SIZE = 5 * 1024 * 1024
FILE_UPLOAD_MAX_MEMORY_SIZE = 5 * 1024 * 1024
# Größere Uploads auf die Platte statt nach /tmp: /tmp liegt im Arbeitsspeicher des
# Containers, mehrere große Uploads zugleich brächten ihn an seine Speichergrenze
# (Gesamtaudit 05.11. GA-09). Leer: Standard des Systems.
FILE_UPLOAD_TEMP_DIR = os.environ.get("FILE_UPLOAD_TEMP_DIR") or None
# Virenprüfung mit dem clamd des Servers (Fachfrage 4, 31.10.b); leer: keine Prüfung
CLAMD_SOCKET = os.environ.get("CLAMD_SOCKET", "")
CLAMD_MAX_BYTES = int(os.environ.get("CLAMD_MAX_BYTES", str(25 * 1024 * 1024 - 64 * 1024)))
CLAMD_TIMEOUT = int(os.environ.get("CLAMD_TIMEOUT", "60"))
# Rundschreiben-Anhänge und öffentliche Dokumente nur geprüft weitergeben (FQ16). Pflicht,
# sobald clamd eingerichtet ist (Gesamtaudit 08.11., F-02); abschalten nur mit "0".
VIRUS_SCAN_REQUIRED = os.environ.get("VIRUS_SCAN_REQUIRED", "1" if CLAMD_SOCKET else "") == "1"
# Was beim Hochladen geprüft wird (Gesamtaudit 11.11., Fachfrage 4): "alle" Uploads oder nur
# "extern", also Dateien von außen (ohne Anmeldung, z. B. Foto-Upload-Links und
# Rückmeldelinks). Mails (Rechnungspostfach, Verteiler) und Verbund prüft HUBIplan immer.
VIRUS_SCAN_SCOPE = "extern" if os.environ.get("VIRUS_SCAN_SCOPE", "") == "extern" else "alle"
FILE_UPLOAD_HANDLERS = [
    "core.virenscan.ClamavUploadHandler",
    "django.core.files.uploadhandler.MemoryFileUploadHandler",
    "django.core.files.uploadhandler.TemporaryFileUploadHandler",
]

LOGGING = {
    "version": 1,
    "disable_existing_loggers": False,
    "handlers": {"console": {"class": "logging.StreamHandler"}},
    "root": {"handlers": ["console"], "level": os.environ.get("LOG_LEVEL", "INFO")},
}

# Webseite: auf dem Testserver alle Webseiten nur in der Vorschau zeigen
# (erfundene Testdaten sollen nie öffentlich wirken)
WEBSITE_PREVIEW_ONLY = env_bool("WEBSITE_PREVIEW_ONLY", False)
# Testserver: feste Adresse der Vereinsseite (z. B. https://…/vereinsseite/) statt der Domain
WEBSITE_PUBLIC_URL = os.environ.get("WEBSITE_PUBLIC_URL", "")
# Social-Media-Beiträge: Version der Meta-Schnittstelle und (optional) eigene Adresse für
# die Rückleitung von Meta (Standard: FRONTEND_URL)
META_GRAPH_VERSION = os.environ.get("META_GRAPH_VERSION", "v26.0")
SOCIAL_CALLBACK_BASE = os.environ.get("SOCIAL_CALLBACK_BASE", "")

# Verbund: Kopplung von Einheiten über mehrere HUBIplan-Instanzen (App peering).
# Eingeschaltet wird er je Instanz von der Plattform (Einstellung in der Datenbank).
# Öffentliche Adresse dieser Instanz für andere Instanzen (Standard: FRONTEND_URL)
PEERING_BASE_URL = os.environ.get("PEERING_BASE_URL", "")
# Datei mit Instanz-ID und privatem Schlüssel (Standard: PRIVATE_ROOT/peering/instance.json)
PEERING_KEY_FILE = os.environ.get("PEERING_KEY_FILE", "")
# Anmeldung an der Nextcloud mit dem HUBIplan-Konto (App oidc): Kennung als Anbieter
# (Standard: FRONTEND_URL/api/oidc) und Schlüsseldatei (Standard: PRIVATE_ROOT/oidc/signing.pem)
OIDC_ISSUER = os.environ.get("OIDC_ISSUER", "")
OIDC_KEY_FILE = os.environ.get("OIDC_KEY_FILE", "")
# KI-Schnittstelle Stufe 0 (docs/mcp.md): Hilfe ohne Anmeldung unter /api/mcp/, keine Vereinsdaten
MCP_HILFE_ENABLED = env_bool("HUBIPLAN_MCP_HILFE", True)
# Stufe 1a/W1: KI-Assistenten mit Anmeldung (/api/mcp/verein/); je Einheit zusätzlich Modul
# „KI-Assistenten“ und Zusatzrecht nötig. false schaltet es für die ganze Instanz ab.
MCP_ENABLED = env_bool("HUBIPLAN_MCP", True)
# Rückleitungen bekannter KI-Assistenten (Host oder Endung ohne Punkt davor). Für andere
# Adressen warnt die Zustimmungsseite (Gesamtaudit 11.11., S-06).
MCP_KNOWN_REDIRECT_HOSTS = env_list("HUBIPLAN_MCP_BEKANNTE_ASSISTENTEN", "claude.ai,claude.com")
# API für andere Programme (docs/api.md): /api/partner/v1/ mit Schlüssel hpk_…; je Einheit
# zusätzlich Modul „API für andere Programme“ und Zusatzrecht nötig. false schaltet sie für
# die ganze Instanz ab (404).
PARTNER_API_ENABLED = env_bool("HUBIPLAN_API", True)
# Land des Serverstandorts (Selbstauskunft, ISO-Kürzel)
PEERING_COUNTRY = os.environ.get("PEERING_COUNTRY", "DE")
EINVOICE_VALIDATOR_DIR = os.environ.get("EINVOICE_VALIDATOR_DIR", "/opt/hubiplan-einvoice")
# Zeitlimit der KoSIT-Prüfung in Sekunden: in Anfragen (Ausgangsrechnung festschreiben) und im
# Hintergrundjob für eingehende Rechnungen (billing/incoming_check.py)
EINVOICE_VALIDATOR_TIMEOUT = int(os.environ.get("EINVOICE_VALIDATOR_TIMEOUT", "45"))
EINVOICE_VALIDATOR_BACKGROUND_TIMEOUT = int(
    os.environ.get("EINVOICE_VALIDATOR_BACKGROUND_TIMEOUT", "180")
)
# Abgelehnte und nicht lesbare Eingangsrechnungen ohne Buchung nach so vielen Tagen löschen
EINVOICE_REJECTED_RETENTION_DAYS = int(os.environ.get("EINVOICE_REJECTED_RETENTION_DAYS", "90"))
# Server-only tenant mapping; credential VALUES stay in their named environment variables.
try:
    EINVOICE_GATEWAYS = json.loads(os.environ.get("EINVOICE_GATEWAYS") or "{}")
    EINVOICE_GATEWAY_TOKENS = json.loads(os.environ.get("EINVOICE_GATEWAY_TOKENS") or "{}")
    if not isinstance(EINVOICE_GATEWAYS, dict) or not all(
        isinstance(value, dict) for value in EINVOICE_GATEWAYS.values()
    ):
        raise ValueError("Expected tenant mapping")
    if not isinstance(EINVOICE_GATEWAY_TOKENS, dict) or not all(
        isinstance(value, str) for value in EINVOICE_GATEWAY_TOKENS.values()
    ):
        raise ValueError("Expected credential mapping")
except ValueError as exc:
    raise ImproperlyConfigured(
        "EINVOICE_GATEWAYS must be a JSON object of tenant settings"
    ) from exc
# Push an die App (Web-Push mit VAPID). Schlüsseldatei Standard: PRIVATE_ROOT/push/vapid.json
PUSH_VAPID_KEY_FILE = os.environ.get("PUSH_VAPID_KEY_FILE", "")
# Absender-Angabe für Push-Dienste (https-Adresse oder mailto:), Standard FRONTEND_URL
PUSH_VAPID_SUBJECT = os.environ.get("PUSH_VAPID_SUBJECT", "")
# Push-Gateway der Play-Variante (Schritt A6); leer: nur UnifiedPush und Abruf
PUSH_GATEWAY_URL = os.environ.get("PUSH_GATEWAY_URL", "")
# Das Gateway reicht auch an Apple weiter (iOS-App); nur dann nennt die Instanz den Weg „apns“
PUSH_GATEWAY_APNS = os.environ.get("PUSH_GATEWAY_APNS", "0") == "1"
# Nur für Tests: Push auch an interne Adressen
PUSH_ALLOW_INTERNAL = env_bool("PUSH_ALLOW_INTERNAL", False)
# Nur für Testaufbauten: Partner auch über http und interne Adressen erreichen
PEERING_ALLOW_INSECURE = env_bool("PEERING_ALLOW_INSECURE", False)


# Finite lifetime reception reservations. Raising a limit is an explicit capacity
# decision; never clear counters to make retained invoices fit.
PEERING_RECEPTION_INSTANCE_BYTES = int(
    os.environ.get("PEERING_RECEPTION_INSTANCE_BYTES", 10 * 1024**3)
)
PEERING_RECEPTION_INSTANCE_MESSAGES = int(
    os.environ.get("PEERING_RECEPTION_INSTANCE_MESSAGES", 200000)
)
PEERING_RECEPTION_UNIT_BYTES = int(os.environ.get("PEERING_RECEPTION_UNIT_BYTES", 2 * 1024**3))
PEERING_RECEPTION_UNIT_MESSAGES = int(os.environ.get("PEERING_RECEPTION_UNIT_MESSAGES", 50000))
PEERING_RECEPTION_PEER_BYTES = int(os.environ.get("PEERING_RECEPTION_PEER_BYTES", 1024**3))
PEERING_RECEPTION_PEER_MESSAGES = int(os.environ.get("PEERING_RECEPTION_PEER_MESSAGES", 25000))
PEERING_RECEPTION_PEER_DAILY_MESSAGES = int(
    os.environ.get("PEERING_RECEPTION_PEER_DAILY_MESSAGES", 1000)
)
