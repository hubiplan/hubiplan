"""Post-Quanten-Anteil der App-Schlüsselpaare: ML-DSA-65 zusätzlich zu P-256 (erfundene Daten)."""

import time

import pytest
from cryptography.hazmat.primitives.asymmetric import ec
from cryptography.hazmat.primitives.asymmetric.mldsa import MLDSA65PrivateKey
from django.core.cache import cache
from django.test import Client

from devices import devicekey
from devices.models import Device
from tests.vorrat.app_devices import APP, app, pairing_code
from tests.vorrat.app_schluessel import ADMIN, b64, public, sign
from tests.vorrat.app_verwaltung import fresh_code
from tests.vorrat.m12_events import JSON, cal, member_with_access  # noqa: F401

from .factories import PASSWORD, give_role

pytestmark = pytest.mark.django_db


def pq_public(key: MLDSA65PrivateKey) -> str:
    return b64(key.public_key().public_bytes_raw())


def pq_sign(key: MLDSA65PrivateKey, message: bytes) -> str:
    return b64(key.sign(message))


@pytest.fixture(autouse=True)
def _frisch():
    cache.clear()


@pytest.fixture
def pq_phone(cal, api):
    _, user, _ = member_with_access(cal["a"], "Gerda")
    key, pq = ec.generate_private_key(ec.SECP256R1()), MLDSA65PrivateKey.generate()
    resp = Client().post(
        f"{APP}pair/",
        {
            "code": pairing_code(api(user)),
            "name": "Pixel 10",
            "device_key": public(key),
            "device_pq_key": pq_public(pq),
        },
        content_type=JSON,
    )
    assert resp.status_code == 201, resp.json()
    data = resp.json()
    return {"key": key, "pq": pq, "token": data["token"], "id": data["device"]["id"]}


def _renew(phone, *, with_pq=True, pq_key=None):
    c = app(phone["token"])
    challenge = c.post(f"{APP}devices/current/renew/").json()["challenge"]
    message = devicekey.renew_message(phone["id"], challenge)
    body = {"challenge": challenge, "signature": sign(phone["key"], message)}
    if with_pq:
        body["signature_pq"] = pq_sign(pq_key or phone["pq"], message)
    return c.post(f"{APP}devices/current/renew/", body, content_type=JSON)


class TestGeraeteschluessel:
    def test_ml_dsa_wird_gespeichert(self, pq_phone):
        assert Device.objects.get(pk=pq_phone["id"]).device_pq_key == pq_public(pq_phone["pq"])

    def test_erneuern_mit_beiden_teilen(self, pq_phone):
        assert _renew(pq_phone).status_code == 201

    def test_erneuern_ohne_ml_dsa_abgelehnt(self, pq_phone):
        assert _renew(pq_phone, with_pq=False).status_code == 403

    def test_erneuern_mit_fremdem_ml_dsa_abgelehnt(self, pq_phone):
        assert _renew(pq_phone, pq_key=MLDSA65PrivateKey.generate()).status_code == 403

    def test_ungueltiger_ml_dsa_schluessel(self, cal, api):
        _, user, _ = member_with_access(cal["a"], "Gerd")
        resp = Client().post(
            f"{APP}pair/",
            {
                "code": pairing_code(api(user)),
                "name": "Pixel",
                "device_key": public(ec.generate_private_key(ec.SECP256R1())),
                "device_pq_key": b64(b"x" * 100),
            },
            content_type=JSON,
        )
        assert resp.status_code == 400

    def test_ml_dsa_ohne_p256_abgelehnt(self, cal, api):
        _, user, _ = member_with_access(cal["a"], "Gerd")
        resp = Client().post(
            f"{APP}pair/",
            {
                "code": pairing_code(api(user)),
                "name": "Pixel",
                "device_pq_key": pq_public(MLDSA65PrivateKey.generate()),
            },
            content_type=JSON,
        )
        assert resp.status_code == 400


@pytest.fixture
def pq_board(cal, api):
    from allauth.mfa.totp.internal.auth import TOTP, generate_totp_secret

    _, user, _ = member_with_access(cal["a"], "Vera")
    give_role(user, cal["a"], ["members.view", "members.edit"], name="Schriftführung")
    secret = generate_totp_secret()
    TOTP.activate(user, secret)
    resp = Client().post(
        f"{APP}pair/",
        {
            "code": pairing_code(api(user)),
            "name": "Pixel 10",
            "device_key": public(ec.generate_private_key(ec.SECP256R1())),
        },
        content_type=JSON,
    )
    token = resp.json()["token"]
    admin_key, admin_pq = ec.generate_private_key(ec.SECP256R1()), MLDSA65PrivateKey.generate()
    unlocked = app(token).post(
        f"{ADMIN}unlock/",
        {
            "password": PASSWORD,
            "code": fresh_code(secret),
            "admin_key": public(admin_key),
            "admin_pq_key": pq_public(admin_pq),
        },
        content_type=JSON,
    )
    assert unlocked.status_code == 201, unlocked.json()
    return {
        "org": cal["a"],
        "device": token,
        "admin": unlocked.json()["token"],
        "key": admin_key,
        "pq": admin_pq,
    }


def _admin_get(board, path, *, pq_key=None, with_pq=True):
    ts = str(int(time.time()))
    message = devicekey.admin_message("GET", path, ts, b"")
    headers = {
        "HTTP_AUTHORIZATION": f"Bearer {board['admin']}",
        "HTTP_X_HUBIPLAN_DEVICE": board["device"],
        "HTTP_X_HUBIPLAN_TIME": ts,
        "HTTP_X_HUBIPLAN_SIGNATURE": sign(board["key"], message),
    }
    if with_pq:
        headers["HTTP_X_HUBIPLAN_SIGNATURE_PQ"] = pq_sign(pq_key or board["pq"], message)
    return Client(**headers).get(path)


class TestVorstandsanfragen:
    def path(self, board):
        return f"{ADMIN}u/{board['org'].pk}/tasks/"

    def test_mit_beiden_teilen(self, pq_board):
        assert _admin_get(pq_board, self.path(pq_board)).status_code == 200

    def test_ohne_ml_dsa_abgelehnt(self, pq_board):
        resp = _admin_get(pq_board, self.path(pq_board), with_pq=False)
        assert resp.status_code == 401 and resp.json()["code"] == "admin_signature"

    def test_fremder_ml_dsa_abgelehnt(self, pq_board):
        resp = _admin_get(pq_board, self.path(pq_board), pq_key=MLDSA65PrivateKey.generate())
        assert resp.status_code == 401

    def test_sperren_loescht_ml_dsa(self, pq_board):
        device = Device.objects.get(admin_pq_key=pq_public(pq_board["pq"]))
        device.lock_admin()
        device.refresh_from_db()
        assert device.admin_key == "" and device.admin_pq_key == ""
