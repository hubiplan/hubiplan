"""ID-Token-Schlüssel: neue Schlüssel RSA 4096, alte RSA-2048-Schlüssel werden einmal getauscht."""

from cryptography.hazmat.primitives import serialization
from cryptography.hazmat.primitives.asymmetric import rsa

from oidc import keys


def test_alter_schluessel_wird_auf_4096_angehoben(tmp_path, settings):
    path = tmp_path / "oidc" / "signing.pem"
    path.parent.mkdir()
    alt = rsa.generate_private_key(public_exponent=65537, key_size=2048)
    path.write_bytes(
        alt.private_bytes(
            serialization.Encoding.PEM,
            serialization.PrivateFormat.PKCS8,
            serialization.NoEncryption(),
        )
    )
    settings.OIDC_KEY_FILE = str(path)
    keys.reset_cache()
    try:
        alt_kid = keys.signing_key().kid
        assert keys.upgrade_key_size() is True
        assert keys.signing_key().key.key_size == keys.KEY_SIZE == 4096
        # Der alte Schlüssel bleibt in der Liste, damit laufende Token gültig bleiben
        assert [k["kid"] for k in keys.public_keys()][1] == alt_kid
        # Zweiter Lauf ändert nichts
        assert keys.upgrade_key_size() is False
    finally:
        keys.reset_cache()


def test_ohne_schluesseldatei_nichts(tmp_path, settings):
    settings.OIDC_KEY_FILE = str(tmp_path / "fehlt.pem")
    keys.reset_cache()
    try:
        assert keys.upgrade_key_size() is False
        assert not (tmp_path / "fehlt.pem").exists()
    finally:
        keys.reset_cache()
