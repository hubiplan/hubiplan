import os
import signal
import threading

import pytest
from django.conf import settings as django_settings
from django.core.cache import cache
from django.test import Client

from .factories import PASSWORD, give_role, make_org, make_user


def pytest_configure(config):
    # Schneller Hasher nur in Tests: PBKDF2 mit 1 Mio. Runden kostet je Passwort ~0,2 s,
    # bei Tausenden Testzugängen ein gutes Viertel der Laufzeit. Im Betrieb bleibt PBKDF2.
    django_settings.PASSWORD_HASHERS = ["django.contrib.auth.hashers.MD5PasswordHasher"]


def pytest_collection_modifyitems(config, items):
    # Langsame Tests zuerst: Mit pytest-xdist hängen sie sonst am Ende allein auf einem Kern.
    # Zusammen mit --maxschedchunk=2 (scripts/test.sh) landen sie auf verschiedenen Workern.
    items.sort(key=lambda item: item.get_closest_marker("langsam") is None)
    # Migrationstests, deren Schlüssel schon grün war (scripts/test.sh setzt MIG_AUSLASSEN,
    # durch Leerzeichen getrennte Dateien wie „tests/test_orte.py“), laufen nicht noch einmal.
    # Andere Tests derselben Datei laufen weiter.
    auslassen = set(os.environ.get("MIG_AUSLASSEN", "").split())
    if auslassen:
        weg = [
            item
            for item in items
            if item.get_closest_marker("migration") and item.nodeid.split("::")[0] in auslassen
        ]
        if weg:
            config.hook.pytest_deselected(items=weg)
            items[:] = [item for item in items if item not in weg]


# Zeitgrenze je Testschritt (Aufbau, Test, Abbau): Ein hängender Test (etwa eine Sperre in
# PostgreSQL) schlägt so nach wenigen Minuten fehl, statt den Merge-Zug stundenlang zu halten.
# Migrationstests migrieren hin und zurück und brauchen bis rund 20 Minuten. 0 schaltet ab.
ZEITGRENZE = int(os.environ.get("TEST_ZEITGRENZE", "600"))
ZEITGRENZE_MIGRATION = int(os.environ.get("TEST_ZEITGRENZE_MIGRATION", "2400"))


def _mit_zeitgrenze(item):
    grenze = ZEITGRENZE_MIGRATION if item.get_closest_marker("migration") else ZEITGRENZE
    if grenze <= 0 or not hasattr(signal, "SIGALRM"):
        return None
    if threading.current_thread() is not threading.main_thread():
        return None

    def abbrechen(signum, frame):
        pytest.fail(f"Zeitgrenze von {grenze} s überschritten (TEST_ZEITGRENZE)", pytrace=True)

    alt = signal.signal(signal.SIGALRM, abbrechen)
    signal.alarm(grenze)
    return alt


def _zeitgrenze_aus(alt):
    if alt is not None:
        signal.alarm(0)
        signal.signal(signal.SIGALRM, alt)


@pytest.hookimpl(wrapper=True)
def pytest_runtest_setup(item):
    alt = _mit_zeitgrenze(item)
    try:
        return (yield)
    finally:
        _zeitgrenze_aus(alt)


@pytest.hookimpl(wrapper=True)
def pytest_runtest_call(item):
    alt = _mit_zeitgrenze(item)
    try:
        return (yield)
    finally:
        _zeitgrenze_aus(alt)


# Zeilen aus Datenmigrationen (z. B. die Plattform-Organisation). Tests mit
# transaction=True leeren am Ende alle Tabellen; danach fehlen diese Zeilen den folgenden
# Tests im selben Worker, und deren Ergebnis hinge von der Reihenfolge ab.
_migrationsdaten: list = []
_db_blocker = None


@pytest.fixture(scope="session", autouse=True)
def _migrationsdaten_merken(django_db_setup, django_db_blocker):
    global _db_blocker
    from django.apps import apps
    from django.core import serializers

    _db_blocker = django_db_blocker
    with django_db_blocker.unblock():
        objs = [
            obj
            for model in apps.get_models()
            if model._meta.managed
            and not model._meta.proxy
            and model._meta.app_label not in ("auth", "contenttypes")
            for obj in model._base_manager.all()
        ]
        daten = serializers.serialize("json", objs)
    _migrationsdaten[:] = list(serializers.deserialize("json", daten))


@pytest.hookimpl(wrapper=True)
def pytest_runtest_teardown(item, nextitem):
    alt = _mit_zeitgrenze(item)
    try:
        result = yield
    finally:
        _zeitgrenze_aus(alt)
    marker = item.get_closest_marker("django_db")
    transactional = (marker and marker.kwargs.get("transaction")) or (
        "transactional_db" in getattr(item, "fixturenames", ())
    )
    # Letzter Test eines Workers (nextitem None): Die Test-Datenbank ist dann schon
    # abgebaut, Zurückschreiben schlüge fehl und wäre ohnehin überflüssig.
    if transactional and nextitem is not None and _db_blocker is not None:
        from django.db import transaction

        with _db_blocker.unblock(), transaction.atomic():
            for obj in _migrationsdaten:
                obj.save()
    return result


@pytest.fixture(autouse=True)
def _gobd_testdatum(monkeypatch):
    """Die Datenbank prüft die Aufbewahrungsfrist selbst (finance/0032). Tests setzen das
    heutige Datum über ``finance.retention._today``; vor jeder Freigabe wird es übernommen."""
    from django.db import connection

    from finance import gobd, retention

    original = gobd.release_documents

    def release_documents(*args, **kwargs):
        # Nur der Eigentümer darf das Testdatum setzen: Rolle der Anwendung kurz verlassen
        with connection.cursor() as cur:
            cur.execute("SELECT current_user, session_user")
            current, session = cur.fetchone()
            if current != session:
                cur.execute("RESET ROLE")
            cur.execute("DELETE FROM finance_gobd_testdatum")
            cur.execute(
                "INSERT INTO finance_gobd_testdatum (heute) VALUES (%s)", [retention._today()]
            )
            if current != session:
                cur.execute(f'SET ROLE "{current}"')
        return original(*args, **kwargs)

    monkeypatch.setattr(gobd, "release_documents", release_documents)


@pytest.fixture(autouse=True)
def _clear_cache():
    # allauth merkt sich verwendete TOTP-Codes und Fehlversuche im Cache.
    cache.clear()
    yield
    cache.clear()


@pytest.fixture(autouse=True)
def _mfa_lockerer(settings):
    """Die meisten Tests melden sich ohne 2FA an (force_authenticate). Sofortpflicht für die
    Plattform und frischer Code für heikle Aktionen gelten nur in den Tests, die sie prüfen
    (tests/test_frischer_code.py). Ebenso ruhen Rundschreiben, Exporte und Buchen in der Frist
    nur in den Tests, die das prüfen (tests/test_gesamtaudit_1111_zwei_faktor.py)."""
    settings.MFA_PLATFORM_GRACE = True
    settings.MFA_STEP_UP = False
    # Hinweis „neues Gerät“ nur in tests/test_anmeldehinweis.py: Sonst läge nach jeder
    # Anmeldung eines Tests eine zusätzliche Mail im Postausgang.
    settings.LOGIN_NOTICE = False
    settings.MFA_IMMEDIATE = False
    # Frist unabhängig von verstellten Uhren (z. B. Aufgabenserien im Jahr 2032); die Frist
    # selbst prüfen tests/test_gesamtaudit_1111_zwei_faktor.py und test_fachfragen_3110b.py
    settings.MFA_GRACE_DAYS = 36500
    # Mails sofort statt im Hintergrund (Gesamtaudit 11.11., H-09)
    settings.MAIL_IN_BACKGROUND = False


@pytest.fixture(autouse=True)
def _media_root(tmp_path, settings):
    settings.MEDIA_ROOT = tmp_path / "media"
    # KoSIT-Prüfung (Java): Unter Testlast dauert der Start manchmal länger als die 45 s
    # im Betrieb. Das Zeitlimit prüfen eigene Tests, hier soll es nicht zufällig greifen.
    settings.EINVOICE_VALIDATOR_TIMEOUT = 300
    settings.EINVOICE_VALIDATOR_BACKGROUND_TIMEOUT = 300
    # VAPID-Schlüssel für Push je Test neu (nicht im Arbeitsverzeichnis)
    settings.PUSH_VAPID_KEY_FILE = str(tmp_path / "vapid.json")
    # Alarm-Mails nur in den Tests, die sie prüfen (sonst zählen sie im Postausgang mit)
    settings.SECURITY_ALERTS = False
    # Jede private Datei muss einem Verein zugeordnet sein (core/crypto.py)
    settings.DATA_ENCRYPTION_STRICT = True
    from core import crypto

    crypto.reset()


@pytest.fixture
def password() -> str:
    return PASSWORD


@pytest.fixture
def user(db, django_user_model):
    return django_user_model.objects.create_user(
        email="kassenwart@example.org", password=PASSWORD, first_name="Karla"
    )


@pytest.fixture
def client() -> Client:
    # Wie der Browser: CSRF-Prüfung ist aktiv.
    return Client(enforce_csrf_checks=True)


def csrf_headers(client: Client) -> dict[str, str]:
    """Holt das CSRF-Cookie und gibt den passenden Header zurück."""
    client.get("/api/csrf/")
    return {"X-CSRFToken": client.cookies["csrftoken"].value}


@pytest.fixture
def orgs(db):
    """Ein Dachverband mit zwei Vereinen und ein Verein ohne Dachverband."""
    federation = make_org("Testbund", "federation")
    club_a = make_org("Verein A", parent=federation)
    club_b = make_org("Verein B", parent=federation)
    club_c = make_org("Verein C ohne Verband")
    return {"federation": federation, "a": club_a, "b": club_b, "c": club_c}


@pytest.fixture
def board_a(orgs):
    user = make_user("vorstand-a@example.org")
    give_role(user, orgs["a"])
    return user


@pytest.fixture
def board_b(orgs):
    user = make_user("vorstand-b@example.org")
    give_role(user, orgs["b"])
    return user


@pytest.fixture
def board_c(orgs):
    user = make_user("vorstand-c@example.org")
    give_role(user, orgs["c"])
    return user


@pytest.fixture(autouse=True)
def _anfragen_unter_app_rolle(request, monkeypatch):
    """Anfragen über den Testclient (auch DRF-APIClient) laufen wie im Betrieb unter der
    Rolle der Anwendung, mit Zeilenschutz (RLS) und dem Kontext der Middleware; Testaufbau
    und Prüfungen außerhalb der Anfragen bleiben Eigentümer (Gesamtaudit 15.11., AZ-04).

    Der Rollenwechsel zählt in keiner Abfragezählung und wird nach jeder Anfrage
    zurückgenommen, auch nach Ausnahmen und abgebrochenen Transaktionen (tests/app_rolle.py)."""
    from django.test.client import Client as _Client

    from .app_rolle import ausnahme_grund, offene_vergessen, unter_app_rolle

    if ausnahme_grund(request.node) is not None:
        yield
        return

    original = _Client.request

    def je_teil_unter_app_rolle(teile):
        # Herunterladen (FileResponse u. ä.) liest erst beim Abholen der Teile, im Betrieb
        # ebenfalls in der Rolle der Anwendung; dazwischen bleibt der Test Eigentümer.
        teile = iter(teile)
        while True:
            with unter_app_rolle():
                try:
                    teil = next(teile)
                except StopIteration:
                    return
            yield teil

    def request_unter_app_rolle(self, **kwargs):
        with unter_app_rolle():
            response = original(self, **kwargs)
        if getattr(response, "streaming", False) and not getattr(response, "is_async", False):
            response.streaming_content = je_teil_unter_app_rolle(response.streaming_content)
        return response

    monkeypatch.setattr(_Client, "request", request_unter_app_rolle)
    try:
        yield
    finally:
        offene_vergessen()


@pytest.fixture
def anfragen_unter_app_rolle():
    """Früher nötig, heute Standard für alle Tests (``_anfragen_unter_app_rolle``)."""


@pytest.fixture
def api():
    """API-Client ohne CSRF-Prüfung, angemeldet per force_login."""

    def _client(user):
        c = Client()
        c.force_login(user)
        return c

    return _client
