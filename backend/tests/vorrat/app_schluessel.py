"""Gemeinsame Helfer für App-Schlüsseltests (P-256, Unterschrift). Daten erfunden."""

import base64

from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import ec

from tests.vorrat.app_devices import APP

ADMIN = f"{APP}admin/"


def b64(data: bytes) -> str:
    return base64.urlsafe_b64encode(data).rstrip(b"=").decode()


def public(key: ec.EllipticCurvePrivateKey) -> str:
    return b64(
        key.public_key().public_bytes(
            serialization.Encoding.X962, serialization.PublicFormat.UncompressedPoint
        )
    )


def sign(key: ec.EllipticCurvePrivateKey, message: bytes) -> str:
    return b64(key.sign(message, ec.ECDSA(hashes.SHA256())))
