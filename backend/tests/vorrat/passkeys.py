"""Gemeinsame Testvoraussetzungen, vorher in test_passkeys.py."""

import base64
import hashlib
import json
import os

import pytest
from allauth.account.utils import user_pk_to_url_str
from allauth.mfa.webauthn.internal.auth import WebAuthn
from cryptography.hazmat.primitives import hashes
from cryptography.hazmat.primitives.asymmetric import ec
from django.test import Client
from fido2.cose import ES256
from fido2.webauthn import Aaguid, AttestationObject, AttestedCredentialData, AuthenticatorData

from tests.factories import make_user

HOST = "testserver"


def b64(value: bytes) -> str:
    return base64.urlsafe_b64encode(value).rstrip(b"=").decode()


class SoftKey:
    """Software-Passkey für eine Adresse (Relying Party)."""

    def __init__(self, rp_id: str = HOST, user=None):
        self.rp_id = rp_id
        self.origin = f"https://{rp_id}"
        self.key = ec.generate_private_key(ec.SECP256R1())
        self.cred_id = os.urandom(16)
        # Wie allauth die Kennung bildet (Base36 der Nummer, ab 10 nicht mehr gleich der Zahl)
        self.user_handle = user_pk_to_url_str(user).encode() if user is not None else b""
        self.counter = 0

    def _client_data(self, kind: str, challenge: str) -> bytes:
        return json.dumps(
            {"type": kind, "challenge": challenge, "origin": self.origin, "crossOrigin": False}
        ).encode()

    def _rp_hash(self) -> bytes:
        return hashlib.sha256(self.rp_id.encode()).digest()

    def register(self, challenge: str = "AAAA") -> dict:
        flag = AuthenticatorData.FLAG
        credential = AttestedCredentialData.create(
            Aaguid.NONE, self.cred_id, ES256.from_cryptography_key(self.key.public_key())
        )
        data = AuthenticatorData.create(self._rp_hash(), flag.UP | flag.UV | flag.AT, 0, credential)
        return {
            "id": b64(self.cred_id),
            "rawId": b64(self.cred_id),
            "type": "public-key",
            "clientExtensionResults": {"credProps": {"rk": True}},
            "response": {
                "clientDataJSON": b64(self._client_data("webauthn.create", challenge)),
                "attestationObject": b64(bytes(AttestationObject.create("none", data, {}))),
                "transports": ["internal"],
            },
        }

    def sign(self, options: dict, *, verified: bool = True) -> dict:
        public_key = options.get("publicKey", options)
        flag = AuthenticatorData.FLAG
        self.counter += 1
        data = AuthenticatorData.create(
            self._rp_hash(), flag.UP | (flag.UV if verified else 0), self.counter
        )
        client_data = self._client_data("webauthn.get", public_key["challenge"])
        signature = self.key.sign(
            bytes(data) + hashlib.sha256(client_data).digest(), ec.ECDSA(hashes.SHA256())
        )
        return {
            "id": b64(self.cred_id),
            "rawId": b64(self.cred_id),
            "type": "public-key",
            "clientExtensionResults": {},
            "response": {
                "clientDataJSON": b64(client_data),
                "authenticatorData": b64(bytes(data)),
                "signature": b64(signature),
                "userHandle": b64(self.user_handle),
            },
        }


def with_passkey(user, rp_id: str = HOST, name: str = "Handy") -> SoftKey:
    key = SoftKey(rp_id, user)
    WebAuthn.add(user, name, key.register())
    user._has_mfa = None
    return key


@pytest.fixture
def user():
    return make_user("karla@example.org")


def options(client: Client, url: str) -> dict:
    resp = client.get(url)
    assert resp.status_code == 200, resp.content
    return resp.json()["data"]["request_options"]
