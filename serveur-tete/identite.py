#!/usr/bin/env python3
"""Identité serveur — session signée, expirable, révocable. Lot 1G §1.

CE QUE ÇA RÉSOUT. Jusqu'ici `utilisateur_id` arrivait du navigateur : il ne prouvait rien, et mes
tests de sécurité du lot 1F le disaient en toutes lettres. Désormais la seule identité reconnue
est celle qu'un jeton SIGNÉ PAR LE SERVEUR porte.

CE QUI N'EST PAS LÀ, et qui n'est pas prétendu. Pas de compte, pas de mot de passe, pas de
courriel, pas de fournisseur d'identité. C'est une session ANONYME : elle permet de découvrir
AVIRSO et de garder son dossier le temps de la session. Le compte authentifié est une décision
qui t'appartient, et une autre brique.

LA CLÉ. Elle vient de la variable d'environnement AVIRSO_CLE_SESSION, jamais du code. Sans elle,
rien n'est émis et rien n'est vérifié : échec en mode fermé. La clé ne sort jamais d'ici, n'est
jamais journalisée, jamais renvoyée.

LE JETON. `SUJ-<sujet>.<expiration>.<nonce>.<signature>` — la signature est un HMAC-SHA256 de ce
qui précède. En base, seule l'empreinte SHA-256 du jeton est gardée : une copie de la base ne
permet pas de se faire passer pour quelqu'un.

LE NONCE EXISTE POUR UNE RAISON TROUVÉE À L'AUDIT. Sans lui, deux sessions ouvertes dans la même
seconde pour le même sujet produisaient le MÊME jeton : même corps, même signature. Deux sessions
distinctes partageaient un jeton, et révoquer l'une révoquait l'autre. Le nonce rend chaque jeton
unique, même à la même seconde.

CE QUE CE JETON NE PROTÈGE PAS, et qu'aucun jeton porteur ne protège : s'il est volé, il vaut
jusqu'à son expiration. Il n'est lié ni à un appareil, ni à une adresse. La protection est la
durée courte et la révocation, pas l'impossibilité du vol.
"""
import hmac, hashlib, os, secrets, sqlite3, datetime, re

DUREE_PAR_DEFAUT = 60 * 60 * 12          # 12 heures
NOM_CLE = "AVIRSO_CLE_SESSION"
_JETON = re.compile(r"^(SUJ-[0-9a-f]{24})\.(\d{10,})\.([0-9a-f]{16})\.([0-9a-f]{64})$")

CLE_ABSENTE = "clé de session absente"
JETON_ABSENT = "aucune session"
JETON_INVALIDE = "session invalide"
JETON_EXPIRE = "session expirée"
JETON_REVOQUE = "session révoquée"
JETON_INCONNU = "session inconnue"
REGISTRE_ABSENT = "registre des sessions indisponible"


def _cle() -> bytes:
    """La clé, ou rien. Aucune valeur par défaut : une clé par défaut serait une absence de clé."""
    v = os.environ.get(NOM_CLE) or ""
    return v.encode() if len(v) >= 32 else b""


def _signer(corps: str, cle: bytes) -> str:
    return hmac.new(cle, corps.encode(), hashlib.sha256).hexdigest()


def empreinte(jeton: str) -> str:
    return hashlib.sha256(jeton.encode()).hexdigest()


def _maintenant() -> int:
    return int(datetime.datetime.now(datetime.timezone.utc).timestamp())


def preparer(conn):
    """WAL et attente : sans cela, deux requêtes simultanées se heurtent sur « database is locked ».
    Trouvé à l'audit du lot 1G, pas en production — mais il n'y aurait eu aucune raison que ça tienne."""
    if conn is None:
        return None
    try:
        conn.execute("pragma journal_mode=wal")
        conn.execute("pragma busy_timeout=4000")
        conn.execute("pragma synchronous=normal")
    except sqlite3.Error:
        pass
    return conn


def oublier(conn, sujet: str) -> dict:
    """Supprime TOUTES les sessions d'un sujet. C'est la part « identité » du droit à l'effacement :
    la part « dossier » appartient au module qui le détient. Rien n'est anonymisé à moitié : les
    lignes sont supprimées."""
    if conn is None or not sujet:
        return {"supprimees": 0}
    try:
        cur = conn.execute("delete from avirso_sessions where sujet=?", (sujet,))
        conn.commit()
        return {"supprimees": cur.rowcount}
    except sqlite3.Error:
        return {"supprimees": 0}


def exporter(conn, sujet: str) -> dict:
    """Ce que le serveur détient sur ce sujet, tel quel. Les empreintes de jetons n'en font pas
    partie : les rendre n'apprendrait rien à la personne et aiderait qui lirait l'export."""
    if conn is None or not sujet:
        return {"sujet": sujet, "sessions": []}
    try:
        lignes = conn.execute("select emise_le, expire_le, revoquee_le, origine from avirso_sessions "
                              "where sujet=? order by emise_le", (sujet,)).fetchall()
    except sqlite3.Error:
        return {"sujet": sujet, "sessions": [], "erreur": REGISTRE_ABSENT}
    return {"sujet": sujet,
            "sessions": [{"emise_le": l[0], "expire_le": l[1], "revoquee_le": l[2], "origine": l[3]}
                         for l in lignes],
            "note": "Le serveur ne détient aucune autre donnée personnelle : ni nom, ni adresse, "
                    "ni photo. Le dossier de visagisme reste sur l'appareil."}


def emettre(conn, duree: int = DUREE_PAR_DEFAUT, origine: str = "anonyme", sujet: str = None) -> dict:
    """Émet une session. Le sujet est ATTRIBUÉ ici, aléatoire, sans signification, jamais choisi
    par le client. Rend {jeton, sujet, expire_le} ou {erreur}."""
    cle = _cle()
    if not cle:
        return {"erreur": CLE_ABSENTE}
    if conn is None:
        return {"erreur": REGISTRE_ABSENT}
    if sujet is not None and not re.fullmatch(r"SUJ-[0-9a-f]{24}", sujet or ""):
        return {"erreur": JETON_INVALIDE}      # un sujet proposé de l'extérieur n'est pas accepté tel quel
    suj = sujet or ("SUJ-" + secrets.token_hex(12))
    exp = _maintenant() + int(duree)
    # nonce : sans lui, deux sessions du même sujet à la même seconde auraient le même jeton
    corps = "%s.%d.%s" % (suj, exp, secrets.token_hex(8))
    jeton = "%s.%s" % (corps, _signer(corps, cle))
    now = datetime.datetime.now(datetime.timezone.utc).isoformat(timespec="seconds")
    fin = datetime.datetime.fromtimestamp(exp, datetime.timezone.utc).isoformat(timespec="seconds")
    try:
        conn.execute("insert into avirso_sessions (jeton_empreinte, sujet, emise_le, expire_le, "
                     "revoquee_le, origine) values (?,?,?,?,null,?)",
                     (empreinte(jeton), suj, now, fin, origine))
        conn.commit()
    except sqlite3.Error as e:
        return {"erreur": REGISTRE_ABSENT, "detail": str(e)}
    return {"jeton": jeton, "sujet": suj, "expire_le": fin}


def verifier(conn, jeton: str) -> dict:
    """La SEULE façon d'obtenir une identité. Rend {sujet} ou {erreur}. Échec en mode fermé :
    toute incertitude est un refus, jamais un laissez-passer."""
    cle = _cle()
    if not cle:
        return {"erreur": CLE_ABSENTE}
    if not jeton:
        return {"erreur": JETON_ABSENT}
    m = _JETON.match(jeton.strip())
    if not m:
        return {"erreur": JETON_INVALIDE}
    suj, exp, nonce, sig = m.group(1), int(m.group(2)), m.group(3), m.group(4)
    # comparaison à temps constant : une comparaison ordinaire fuit la signature caractère par caractère
    if not hmac.compare_digest(sig, _signer("%s.%d.%s" % (suj, exp, nonce), cle)):
        return {"erreur": JETON_INVALIDE}
    if exp <= _maintenant():
        return {"erreur": JETON_EXPIRE}
    if conn is None:
        return {"erreur": REGISTRE_ABSENT}
    try:
        l = conn.execute("select sujet, revoquee_le from avirso_sessions where jeton_empreinte=?",
                         (empreinte(jeton),)).fetchone()
    except sqlite3.Error:
        return {"erreur": REGISTRE_ABSENT}     # table absente : on refuse, on ne laisse pas passer
    if l is None:
        return {"erreur": JETON_INCONNU}       # signé mais pas en base : jeton d'un autre déploiement
    if l[1]:
        return {"erreur": JETON_REVOQUE}
    if l[0] != suj:
        return {"erreur": JETON_INVALIDE}
    return {"sujet": suj}


def revoquer(conn, jeton: str = None, sujet: str = None) -> int:
    """Révoque une session, ou toutes celles d'un sujet. Rend le nombre de sessions coupées."""
    if conn is None:
        return 0
    now = datetime.datetime.now(datetime.timezone.utc).isoformat(timespec="seconds")
    try:
        if jeton:
            cur = conn.execute("update avirso_sessions set revoquee_le=? where jeton_empreinte=? "
                               "and revoquee_le is null", (now, empreinte(jeton)))
        elif sujet:
            cur = conn.execute("update avirso_sessions set revoquee_le=? where sujet=? "
                               "and revoquee_le is null", (now, sujet))
        else:
            return 0
        conn.commit()
        return cur.rowcount
    except sqlite3.Error:
        return 0


def jeton_de_l_entete(entetes) -> str:
    """Lit le jeton dans l'en-tête Authorization. Il n'est JAMAIS lu dans l'URL : une URL se
    retrouve dans les journaux, l'historique et le référent."""
    v = ""
    try:
        v = entetes.get("authorization") or entetes.get("Authorization") or ""
    except Exception:
        return ""
    return v[7:].strip() if v[:7].lower() == "bearer " else ""
