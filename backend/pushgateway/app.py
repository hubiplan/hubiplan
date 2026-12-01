"""Push-Gateway: nimmt verschlüsselte Web-Pushes von HUBIplan-Instanzen an und reicht sie an
Firebase Cloud Messaging (FCM) oder an Apple (APNs) weiter.

Nur die Play-Fassung der Android-App und die iOS-App brauchen es: FCM und APNs nehmen
Nachrichten nur mit dem Schlüssel des App-Herausgebers an, und den sollen die einzelnen
Instanzen nicht kennen. Das Gateway sieht
keinen Inhalt (der Web-Push ist für das Gerät verschlüsselt, RFC 8291) und speichert nichts;
das Protokoll enthält nur Statuscodes.

Schnittstelle (RFC 8030): ``POST /fcm/<FCM-Token>/<Kennung>`` mit ``Content-Encoding:
aes128gcm``, ``Urgency``, ``TTL`` und gültigem VAPID-Kopf (RFC 8292). Antwort 201, bei
unbekanntem Gerät 410 (dann entfernt die Instanz den Endpunkt). Für Apple gilt dasselbe unter
``POST /apns/<Geräte-Token>/<Kennung>``; dort ist die Kennung Pflicht.

Die Kennung sind die ersten 16 Zeichen (hex) von SHA-256 über den öffentlichen
VAPID-Schlüssel der Instanz, mit der sich das Gerät verbunden hat (Härtung H5). Nur
Nachrichten mit genau diesem Schlüssel gehen weiter: Wer den Endpunkt kennt, kann damit
keine eigenen Nachrichten an das Telefon schicken. Endpunkte ohne Kennung (App vor 0.14)
nimmt das Gateway an, solange ``PUSH_GATEWAY_ALLOW_UNBOUND`` nicht ``0`` ist.

Start: ``gunicorn pushgateway.app:application``. Einstellungen über Umgebungsvariablen:

- ``PUSH_GATEWAY_PUBLIC_URL``: eigene Adresse (``https://push.example.org``), Pflicht für die
  VAPID-Prüfung (``aud``)
- ``PUSH_GATEWAY_FCM_CREDENTIALS``: Datei mit dem Dienstkonto-Schlüssel (JSON) des
  Firebase-Projekts
- ``PUSH_GATEWAY_APNS_KEY``: Datei mit dem APNs-Schlüssel (``.p8``) des Apple-Entwicklerkontos,
  dazu ``PUSH_GATEWAY_APNS_KEY_ID`` (Schlüssel-ID), ``PUSH_GATEWAY_APNS_TEAM`` (Team-ID) und
  ``PUSH_GATEWAY_APNS_TOPIC`` (Paketname der App, Standard ``de.hubiplan.app``).
  ``PUSH_GATEWAY_APNS_SANDBOX=1`` schickt an Apples Testumgebung (Entwicklungsfassungen).
- ``PUSH_GATEWAY_RATE``: Nachrichten je Minute und Absender (VAPID-Schlüssel), Standard 600
- ``PUSH_GATEWAY_RATE_TOKEN``: je Minute und Gerät, Standard 30
- ``PUSH_GATEWAY_RATE_IP``: je Minute und IP, Standard 1200
- ``PUSH_GATEWAY_TRUST_PROXY``: ``1``, wenn ein Webserver davor ``X-Forwarded-For`` setzt
- ``PUSH_GATEWAY_ALLOW_UNBOUND``: ``0`` lehnt Endpunkte ohne Kennung ab (Standard ``1``)
- ``PUSH_GATEWAY_ALLOWED_KEYS``: Kennungen (wie oben, durch Komma getrennt) der Instanzen,
  deren Nachrichten das Gateway weiterreicht, oder ausdrücklich ``offen`` für jede Instanz.
  Ohne Angabe startet das Gateway nicht (Gesamtaudit 19.11., S-08).

Grenze der Kennung (Audit 02.11., PG-S01): Die Kennung im Pfad bindet ein Gerät nur an eine
Instanz, solange niemand den Endpunkt umschreibt. Wer ein FCM-Token kennt, kann einen
eigenen VAPID-Schlüssel erzeugen und dessen Kennung in den Pfad setzen. Lesbare Nachrichten
kann er so nicht schicken (das Gerät verwirft fremd verschlüsselte), aber das Telefon wecken
und Kontingente belegen. Wer das ausschließen will, trägt die bekannten Instanzen in
``PUSH_GATEWAY_ALLOWED_KEYS`` ein.
"""

from __future__ import annotations

import base64
import hashlib
import ipaddress
import json
import logging
import os
import re
import threading
import time
import urllib.error
import urllib.parse
import urllib.request
from collections import deque
from dataclasses import dataclass

from cryptography.exceptions import InvalidSignature
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import ec, padding
from cryptography.hazmat.primitives.asymmetric.utils import (
    decode_dss_signature,
    encode_dss_signature,
)

logger = logging.getLogger("pushgateway")

# Größter verschlüsselter Inhalt: base64 muss in die 4 KB Daten einer FCM-Nachricht passen
MAX_BODY = 2800
MAX_TTL = 4 * 24 * 60 * 60
# VAPID-Token dürfen höchstens 24 Stunden gelten (RFC 8292, Abschnitt 2)
MAX_JWT_LIFETIME = 24 * 60 * 60
TOKEN_RE = re.compile(r"^[A-Za-z0-9_:\-]{20,400}$")
KID_RE = re.compile(r"^[0-9a-f]{16}$")
# Apple-Geräte-Token: hexadezimal, heute 64 Zeichen, laut Apple von wechselnder Länge
APNS_TOKEN_RE = re.compile(r"^[0-9a-f]{64,200}$")
APNS_ID_RE = re.compile(r"^[A-Z0-9]{10}$")
APNS_TOPIC_RE = re.compile(r"^[A-Za-z0-9.\-]{3,150}$")
APNS_HOST = "https://api.push.apple.com"
APNS_HOST_SANDBOX = "https://api.sandbox.push.apple.com"
# Apple verlangt ein neues Anmelde-Token frühestens nach 20 und spätestens nach 60 Minuten
APNS_TOKEN_LIFETIME = 45 * 60
FCM_SCOPE = "https://www.googleapis.com/auth/firebase.messaging"
TIMEOUT = 10


def _b64(data: bytes) -> str:
    return base64.urlsafe_b64encode(data).rstrip(b"=").decode()


_B64URL = frozenset("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_")


def _unb64(text: str) -> bytes:
    return base64.urlsafe_b64decode(text + "=" * (-len(text) % 4))


# --- VAPID prüfen (RFC 8292) ---


class Rejected(Exception):
    def __init__(self, status: int, reason: str):
        super().__init__(reason)
        self.status = status
        self.reason = reason


def check_vapid(header: str, audience: str, now: float | None = None) -> str:
    """Prüft ``Authorization: vapid t=…, k=…``; gibt den öffentlichen Schlüssel ``k`` zurück."""
    if not header.lower().startswith("vapid "):
        raise Rejected(401, "VAPID fehlt")
    params = {}
    for part in header[6:].split(","):
        name, _, value = part.strip().partition("=")
        params[name.strip()] = value.strip()
    token, key = params.get("t", ""), params.get("k", "")
    try:
        # Streng b64url und genau ein unkomprimierter Punkt: sonst ergäben verschiedene
        # Schreibweisen desselben Schlüssels verschiedene Absender (Sicherheitsprüfung
        # 29.11.2026, M-09)
        if not key or not set(key) <= _B64URL:
            raise ValueError("k")
        raw_key = _unb64(key)
        if len(raw_key) != 65 or _b64(raw_key) != key:
            raise ValueError("k")
        public = ec.EllipticCurvePublicKey.from_encoded_point(ec.SECP256R1(), raw_key)
        head, body, sig = token.split(".")
        claims = json.loads(_unb64(body))
        signature = _unb64(sig)
        header_data = json.loads(_unb64(head))
        # Kopf und Inhalt müssen JSON-Objekte sein; Listen oder Zahlen ergäben sonst
        # einen Serverfehler statt 401 (Audit 02.11., PG-F01)
        if not isinstance(header_data, dict) or not isinstance(claims, dict):
            raise ValueError("kein Objekt")
        if header_data.get("alg") != "ES256" or len(signature) != 64:
            raise ValueError("alg")
    except (ValueError, TypeError, AttributeError) as exc:
        raise Rejected(401, "VAPID ungültig") from exc
    der = encode_dss_signature(
        int.from_bytes(signature[:32], "big"), int.from_bytes(signature[32:], "big")
    )
    try:
        public.verify(der, f"{head}.{body}".encode(), ec.ECDSA(hashes.SHA256()))
    except InvalidSignature as exc:
        raise Rejected(401, "VAPID-Signatur falsch") from exc
    now = time.time() if now is None else now
    exp = claims.get("exp")
    if not isinstance(exp, int) or exp < now or exp > now + MAX_JWT_LIFETIME:
        raise Rejected(401, "VAPID abgelaufen")
    if claims.get("aud") != audience:
        raise Rejected(401, "VAPID für andere Adresse")
    return key


def key_id(vapid_key: str) -> str:
    """Kennung eines VAPID-Schlüssels (b64url, 65 Byte) für den Endpunkt."""
    return hashlib.sha256(_unb64(vapid_key)).hexdigest()[:16]


# --- Begrenzung je Absender ---


def ip_bucket(value: str) -> str:
    """Adresse, unter der gezählt wird: IPv6 je /64-Netz (ein Anschluss verfügt über das
    ganze Netz), IPv4 je Adresse; alles andere bleibt (Sicherheitsprüfung 01.12.2026, BE-M6)."""
    try:
        ip = ipaddress.ip_address(value)
    except ValueError:
        return value
    if ip.version == 4:
        return str(ip)
    if ip.ipv4_mapped is not None:
        return str(ip.ipv4_mapped)
    return str(ipaddress.ip_network((int(ip) >> 64 << 64, 64)).network_address)


class RateLimit:
    def __init__(self, per_minute: int):
        self.per_minute = per_minute
        self.hits: dict[str, deque] = {}
        self.lock = threading.Lock()
        self.swept = float("-inf")

    def allow(self, key: str, now: float | None = None) -> bool:
        now = time.monotonic() if now is None else now
        with self.lock:
            if len(self.hits) > 10_000 and now - self.swept >= 5:
                # Nur abgelaufene Einträge entfernen; ein Leeren aller Zähler hob die Grenze
                # für alle Absender auf (M-09). Höchstens alle fünf Sekunden: Sonst liefe
                # bei vielen Absendern jede Anfrage über alle Einträge (01.12.2026, BE-M6)
                self.swept = now
                for name in [k for k, q in self.hits.items() if not q or q[-1] < now - 60]:
                    del self.hits[name]
            q = self.hits.setdefault(key, deque())
            while q and q[0] < now - 60:
                q.popleft()
            if len(q) >= self.per_minute:
                return False
            q.append(now)
            return True


# --- FCM (HTTP v1) ---


@dataclass
class FcmResult:
    status: int
    # Gerät unbekannt oder abgemeldet: Instanz soll den Endpunkt löschen
    gone: bool = False


class Fcm:
    """Zugriff auf FCM mit einem Dienstkonto; das Zugriffstoken wird zwischengespeichert."""

    def __init__(self, credentials: dict):
        self.project = credentials["project_id"]
        self.email = credentials["client_email"]
        self.token_uri = credentials.get("token_uri") or "https://oauth2.googleapis.com/token"
        self.key = serialization.load_pem_private_key(
            credentials["private_key"].encode(), password=None
        )
        self._token = ""
        self._until = 0.0
        self.lock = threading.Lock()

    @classmethod
    def from_file(cls, path: str) -> Fcm:
        with open(path) as fh:
            return cls(json.load(fh))

    def _assertion(self, now: int) -> str:
        head = _b64(json.dumps({"alg": "RS256", "typ": "JWT"}).encode())
        claims = {
            "iss": self.email,
            "scope": FCM_SCOPE,
            "aud": self.token_uri,
            "iat": now,
            "exp": now + 3600,
        }
        body = _b64(json.dumps(claims).encode())
        sig = self.key.sign(f"{head}.{body}".encode(), padding.PKCS1v15(), hashes.SHA256())
        return f"{head}.{body}.{_b64(sig)}"

    def access_token(self) -> str:
        with self.lock:
            if self._token and time.time() < self._until:
                return self._token
            now = int(time.time())
            form = urllib.parse.urlencode(
                {
                    "grant_type": "urn:ietf:params:oauth:grant-type:jwt-bearer",
                    "assertion": self._assertion(now),
                }
            ).encode()
            status, data = http_post(
                self.token_uri, {"Content-Type": "application/x-www-form-urlencoded"}, form
            )
            if status != 200 or "access_token" not in data:
                raise RuntimeError(f"Google-Anmeldung fehlgeschlagen (HTTP {status})")
            self._token = data["access_token"]
            self._until = now + int(data.get("expires_in", 3600)) - 300
            return self._token

    def send(self, token: str, body: bytes, *, urgent: bool, ttl: int) -> FcmResult:
        message = {
            "message": {
                "token": token,
                "data": {"b": base64.b64encode(body).decode()},
                "android": {"priority": "HIGH" if urgent else "NORMAL", "ttl": f"{ttl}s"},
            }
        }
        url = f"https://fcm.googleapis.com/v1/projects/{self.project}/messages:send"
        headers = {
            "Authorization": f"Bearer {self.access_token()}",
            "Content-Type": "application/json",
        }
        status, data = http_post(url, headers, json.dumps(message).encode())
        if status == 200:
            return FcmResult(201)
        code = ""
        for detail in (data.get("error") or {}).get("details") or []:
            code = detail.get("errorCode") or code
        if status == 404 or code == "UNREGISTERED":
            return FcmResult(410, gone=True)
        if code == "INVALID_ARGUMENT" or status == 400:
            return FcmResult(404, gone=True)
        if status in (429, 503):
            return FcmResult(429)
        return FcmResult(502)


def http_post(url: str, headers: dict, body: bytes) -> tuple[int, dict]:
    """HTTP-Aufruf zu Google (in Tests ersetzt)."""
    request = urllib.request.Request(url, data=body, headers=headers, method="POST")  # noqa: S310
    try:
        with urllib.request.urlopen(request, timeout=TIMEOUT) as resp:  # noqa: S310
            status, raw = resp.status, resp.read()
    except urllib.error.HTTPError as exc:
        status, raw = exc.code, exc.read()
    except (urllib.error.URLError, OSError, TimeoutError):
        return 503, {}
    try:
        return status, json.loads(raw or b"{}")
    except ValueError:
        return status, {}


# --- APNs (HTTP/2, Anmeldung mit Token) ---


class Apns:
    """Zugriff auf Apples Push-Dienst mit dem Schlüssel des Entwicklerkontos (``.p8``).

    Die Nachricht trägt einen sichtbaren Platzhalter (``loc-key``, Text aus der App) und den
    verschlüsselten Web-Push base64-kodiert im Feld ``b``. ``mutable-content`` lässt die
    Erweiterung der App den Inhalt entschlüsseln und Titel und Text setzen; Apple sieht ihn nicht.
    """

    def __init__(self, key_pem: str, key_id: str, team: str, topic: str, *, sandbox: bool = False):
        key = serialization.load_pem_private_key(key_pem.encode(), password=None)
        if not isinstance(key, ec.EllipticCurvePrivateKey) or key.curve.name != "secp256r1":
            raise RuntimeError("PUSH_GATEWAY_APNS_KEY: kein P-256-Schlüssel.")
        if not APNS_ID_RE.match(key_id) or not APNS_ID_RE.match(team):
            raise RuntimeError("APNs: Schlüssel-ID und Team-ID haben je 10 Zeichen.")
        if not APNS_TOPIC_RE.match(topic):
            raise RuntimeError("PUSH_GATEWAY_APNS_TOPIC: ungültiger Paketname.")
        self.key = key
        self.key_id = key_id
        self.team = team
        self.topic = topic
        self.host = APNS_HOST_SANDBOX if sandbox else APNS_HOST
        self._token = ""
        self._until = 0.0
        self.lock = threading.Lock()

    @classmethod
    def from_file(cls, path: str, key_id: str, team: str, topic: str, *, sandbox: bool) -> Apns:
        with open(path) as fh:
            return cls(fh.read(), key_id, team, topic, sandbox=sandbox)

    def provider_token(self, now: float | None = None) -> str:
        now = time.time() if now is None else now
        with self.lock:
            if self._token and now < self._until:
                return self._token
            head = _b64(json.dumps({"alg": "ES256", "kid": self.key_id}).encode())
            body = _b64(json.dumps({"iss": self.team, "iat": int(now)}).encode())
            r, s = decode_dss_signature(
                self.key.sign(f"{head}.{body}".encode(), ec.ECDSA(hashes.SHA256()))
            )
            sig = r.to_bytes(32, "big") + s.to_bytes(32, "big")
            self._token = f"{head}.{body}.{_b64(sig)}"
            self._until = now + APNS_TOKEN_LIFETIME
            return self._token

    def forget_token(self) -> None:
        with self.lock:
            self._token = ""

    def send(self, token: str, body: bytes, *, urgent: bool, ttl: int) -> FcmResult:
        payload = {
            "aps": {
                "alert": {"title": "HUBIplan", "loc-key": "PUSH_PLATZHALTER"},
                "mutable-content": 1,
                "sound": "default",
            },
            "b": base64.b64encode(body).decode(),
        }
        headers = {
            "authorization": f"bearer {self.provider_token()}",
            "apns-topic": self.topic,
            "apns-push-type": "alert",
            "apns-priority": "10" if urgent else "5",
            # 0: nur ein Zustellversuch, nichts aufbewahren
            "apns-expiration": str(int(time.time()) + ttl) if ttl else "0",
            "content-type": "application/json",
        }
        data = json.dumps(payload, separators=(",", ":")).encode()
        status, answer = http2_post(f"{self.host}/3/device/{token}", headers, data)
        if status == 200:
            return FcmResult(201)
        reason = str(answer.get("reason") or "")
        if status == 410 or reason in ("Unregistered", "DeviceTokenNotForTopic"):
            return FcmResult(410, gone=True)
        if reason in ("BadDeviceToken", "MissingDeviceToken"):
            return FcmResult(404, gone=True)
        if status == 403:
            # Anmelde-Token abgelaufen oder abgelehnt: beim nächsten Mal neu ausstellen
            self.forget_token()
            return FcmResult(502)
        if status in (429, 503):
            return FcmResult(429)
        return FcmResult(502)


_http2_client = None
_http2_lock = threading.Lock()


def http2_post(url: str, headers: dict, body: bytes) -> tuple[int, dict]:
    """HTTP/2-Aufruf zu Apple (in Tests ersetzt). Die Verbindung bleibt offen, wie Apple es will."""
    global _http2_client
    import httpx  # nur das Gateway mit Apple-Push braucht die Bibliothek

    with _http2_lock:
        if _http2_client is None:
            _http2_client = httpx.Client(http2=True, timeout=TIMEOUT, follow_redirects=False)
        client = _http2_client
    try:
        resp = client.post(url, headers=headers, content=body)
    except httpx.HTTPError:
        return 503, {}
    try:
        data = resp.json() if resp.content else {}
    except ValueError:
        data = {}
    return resp.status_code, data if isinstance(data, dict) else {}


# --- WSGI-Anwendung ---


class Gateway:
    def __init__(
        self,
        public_url: str,
        fcm: Fcm | None,
        rate: int = 600,
        *,
        rate_token: int = 30,
        rate_ip: int = 1200,
        allow_unbound: bool = True,
        trust_proxy: bool = False,
        allowed_keys: frozenset[str] = frozenset(),
        apns: Apns | None = None,
    ):
        parts = urllib.parse.urlsplit(public_url)
        self.audience = f"{parts.scheme}://{parts.netloc}"
        self.fcm = fcm
        self.apns = apns
        self.limit = RateLimit(rate)
        self.limit_token = RateLimit(rate_token)
        self.limit_ip = RateLimit(rate_ip)
        self.allow_unbound = allow_unbound
        self.trust_proxy = trust_proxy
        self.allowed_keys = allowed_keys

    def handle(
        self, method: str, path: str, headers: dict, body: bytes, ip: str = ""
    ) -> tuple[int, dict]:
        if path == "/health":
            return 200, {
                "status": "ok",
                "fcm": self.fcm is not None,
                "apns": self.apns is not None,
            }
        way = "fcm" if path.startswith("/fcm/") else "apns" if path.startswith("/apns/") else ""
        if not way:
            return 404, {}
        if method != "POST":
            return 405, {}
        token, _, kid = path[len(way) + 2 :].partition("/")
        token_re = TOKEN_RE if way == "fcm" else APNS_TOKEN_RE
        if not token_re.match(token) or (kid and not KID_RE.match(kid)):
            return 404, {}
        # Apple-Endpunkte gibt es nur mit Kennung (keine alten Apps ohne)
        if not kid and (way == "apns" or not self.allow_unbound):
            return 404, {}
        if ip and not self.limit_ip.allow(f"ip:{ip}"):
            return 429, {}
        if len(body) > MAX_BODY:
            return 413, {}
        if headers.get("content-encoding", "").lower() != "aes128gcm" or len(body) < 103:
            return 415, {}
        try:
            sender = check_vapid(headers.get("authorization", ""), self.audience)
        except Rejected as exc:
            return exc.status, {"reason": exc.reason}
        if kid and key_id(sender) != kid:
            # Endpunkt gehört zu einer anderen Instanz
            return 403, {"reason": "anderer Absender"}
        if self.allowed_keys and key_id(sender) not in self.allowed_keys:
            # Nur eingetragene Instanzen (PG-S01)
            return 403, {"reason": "Absender nicht freigegeben"}
        if not self.limit.allow(key_id(sender)) or not self.limit_token.allow(f"t:{token}"):
            return 429, {}
        service = self.fcm if way == "fcm" else self.apns
        if service is None:
            return 503, {}
        try:
            ttl = max(0, min(int(headers.get("ttl", "0")), MAX_TTL))
        except ValueError:
            return 400, {}
        urgent = headers.get("urgency", "normal").lower() == "high"
        try:
            result = service.send(token, body, urgent=urgent, ttl=ttl)
        except RuntimeError as exc:
            logger.warning("%s", exc)
            return 503, {}
        return result.status, {}

    def __call__(self, environ, start_response):
        method = environ.get("REQUEST_METHOD", "GET")
        path = environ.get("PATH_INFO", "/")
        headers = {
            k[5:].replace("_", "-").lower(): v for k, v in environ.items() if k.startswith("HTTP_")
        }
        if environ.get("CONTENT_TYPE"):
            headers["content-type"] = environ["CONTENT_TYPE"]
        try:
            length = max(0, int(environ.get("CONTENT_LENGTH") or 0))
        except ValueError:
            length = 0
        body = environ["wsgi.input"].read(min(length, MAX_BODY + 1)) if length else b""
        if length > MAX_BODY:
            body = b"x" * (MAX_BODY + 1)
        ip = environ.get("REMOTE_ADDR", "")
        if self.trust_proxy and headers.get("x-forwarded-for"):
            ip = headers["x-forwarded-for"].split(",")[-1].strip()
        ip = ip_bucket(ip)
        status, data = self.handle(method, path, headers, body, ip)
        if path.startswith(("/fcm/", "/apns/")):
            logger.info("%s %s", method, status)
        payload = json.dumps(data).encode()
        reason = {200: "OK", 201: "Created"}.get(status, "")
        start_response(
            f"{status} {reason}".strip(),
            [("Content-Type", "application/json"), ("Content-Length", str(len(payload)))],
        )
        return [payload]


def create() -> Gateway:
    logging.basicConfig(level=logging.INFO, format="%(asctime)s %(message)s")
    public_url = os.environ.get("PUSH_GATEWAY_PUBLIC_URL", "")
    if not public_url.startswith("https://"):
        raise RuntimeError("PUSH_GATEWAY_PUBLIC_URL muss eine https-Adresse sein.")
    path = os.environ.get("PUSH_GATEWAY_FCM_CREDENTIALS", "")
    fcm = Fcm.from_file(path) if path else None
    if fcm is None:
        logger.warning("Kein FCM-Dienstkonto: Nachrichten werden abgelehnt (503).")
    env = os.environ.get
    apns = None
    if env("PUSH_GATEWAY_APNS_KEY", ""):
        apns = Apns.from_file(
            env("PUSH_GATEWAY_APNS_KEY", ""),
            env("PUSH_GATEWAY_APNS_KEY_ID", ""),
            env("PUSH_GATEWAY_APNS_TEAM", ""),
            env("PUSH_GATEWAY_APNS_TOPIC", "de.hubiplan.app"),
            sandbox=env("PUSH_GATEWAY_APNS_SANDBOX", "0") == "1",
        )
    return Gateway(
        public_url,
        fcm,
        int(env("PUSH_GATEWAY_RATE", "600")),
        rate_token=int(env("PUSH_GATEWAY_RATE_TOKEN", "30")),
        rate_ip=int(env("PUSH_GATEWAY_RATE_IP", "1200")),
        allow_unbound=env("PUSH_GATEWAY_ALLOW_UNBOUND", "1") != "0",
        trust_proxy=env("PUSH_GATEWAY_TRUST_PROXY", "0") == "1",
        allowed_keys=allowed_keys(env("PUSH_GATEWAY_ALLOWED_KEYS", "")),
        apns=apns,
    )


OPEN = "offen"  # PUSH_GATEWAY_ALLOWED_KEYS: jede Instanz darf senden


def allowed_keys(text: str) -> frozenset[str]:
    """Kennungen aus ``PUSH_GATEWAY_ALLOWED_KEYS``; ungültige Einträge brechen den Start ab."""
    if text.strip().lower() == OPEN:
        return frozenset()
    keys = frozenset(k.strip().lower() for k in text.split(",") if k.strip())
    if not keys:
        raise RuntimeError(
            "PUSH_GATEWAY_ALLOWED_KEYS fehlt: Kennungen der Instanzen eintragen oder "
            "ausdrücklich „offen“ setzen"
        )
    wrong = [k for k in keys if not KID_RE.match(k)]
    if wrong:
        raise RuntimeError("PUSH_GATEWAY_ALLOWED_KEYS: ungültige Kennung " + ", ".join(wrong))
    return keys


def __getattr__(name):
    # gunicorn pushgateway.app:application: erst beim Zugriff erzeugen (Tests ohne Umgebung)
    if name == "application":
        return create()
    raise AttributeError(name)
