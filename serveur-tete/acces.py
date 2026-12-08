#!/usr/bin/env python3
"""Contrat UNIQUE d'accès au registre commun — lot 1E §3, §4, §5.

UN SEUL moteur, pas sept. Les sept modules (Miroir, IRIS, Ma Routine, Studio, Animations,
Fiches professionnelles, Mon Espace) appellent la MÊME fonction `servables()`. Un module ne lit
jamais la base lui-même, ne reçoit jamais le registre entier, et ne décide jamais de l'admissibilité.

ÉCHEC EN MODE FERMÉ. Registre absent, table absente, base illisible, portée absente : la réponse
est une ABSTENTION explicite, jamais un contenu de repli et jamais un contournement.

AUCUN CONTOURNEMENT (§4). Ce module est la seule porte. savoir.json, atlas.json, les caches, le
stockage local, les exports et les réponses libres d'IRIS ne peuvent pas alimenter un conseil actif :
ils ne passent pas par ici, donc ils ne produisent aucune recommandation servable.
"""
import sqlite3

# --- Les sept temps du visagiste (§1) -----------------------------------------------------------
# Trame FONCTIONNELLE d'AVIRSO, issue du cahier des charges initial. Ce n'est PAS une norme
# professionnelle scientifiquement validée, et elle n'est jamais présentée comme telle.
# Elle structure le PARCOURS GLOBAL. Les cinq blocs de restitution structurent CHAQUE ZONE.
# Les deux coexistent : un temps contient des zones, une zone contient cinq blocs.
TEMPS = (
    (1, "accueil",        "Accueil",                     ()),
    (2, "entretien",      "Entretien",                   ()),
    (3, "morphologie",    "Analyse morphologique",       ("visage", "regard")),
    (4, "capillaire",     "Analyse capillaire et barbe", ("cheveux", "barbe")),
    (5, "proposition",    "Proposition argumentée",
        ("cheveux", "visage", "barbe", "peau", "regard", "lunettes")),
    (6, "realisation",    "Réalisation",                 ()),
    (7, "accompagnement", "Accompagnement",              ()),
)
# La peau, le regard et les lunettes entrent dans les temps d'analyse et de proposition (§1).
TEMPS_ANALYSE = (3, 4)
ZONES_ANALYSE_COMPLEMENTAIRES = ("peau", "lunettes")

NATURE_TRAME = ("méthodologie fonctionnelle d'AVIRSO, issue du cahier des charges ; "
                "ce n'est pas une norme professionnelle scientifiquement validée")

# Les cinq blocs de restitution par zone, préservés tels quels.
BLOCS = ("vu", "sens", "visagiste", "routine", "outils")

# --- Les sept modules (§3) ----------------------------------------------------------------------
MODULES = ("miroir", "iris", "routine", "studio", "animations", "fiches_pro", "espace")

# Le temps du parcours auquel chaque module se rattache. Un module ne sert que ce que son temps couvre.
MODULE_TEMPS = {"miroir": 5, "iris": 3, "routine": 7, "studio": 5,
                "animations": 5, "fiches_pro": 6, "espace": 7}

# --- Abstention ---------------------------------------------------------------------------------
ABSTENTION_REGISTRE = "registre indisponible"
ABSTENTION_IDENTITE = "identité non vérifiée"
ABSTENTION_PROPRIETE = "ce dossier n'est pas le tien"
ABSTENTION_VIDE = "aucune recommandation admissible"
ABSTENTION_PORTEE = "aucune recommandation dans la portée de ce dossier"


def _abstention(motif: str, detail: str = "") -> dict:
    """Une abstention explicite. Aucun contenu n'est fabriqué, aucun repli n'est proposé."""
    return {"servables": [], "abstention": True, "motif": motif, "detail": detail,
            "message": "Je ne peux rien te conseiller ici pour l'instant : %s." % motif}


def _tables(c) -> set:
    try:
        return {r[0] for r in c.execute("select name from sqlite_master where type in ('table','view')")}
    except sqlite3.Error:
        return set()


REQUISES = ("avirso_recommandations", "avirso_recommandation_statuts",
            "avirso_recommandations_admissibles", "avirso_recommandation_portee",
            "avirso_recommandations_servables")


def servables(conn, utilisateur_id: str, dossier_id: str, dossier_version: int,
              module: str, zone: str = None, sujet_verifie: str = None) -> dict:
    """La SEULE façon dont un module obtient des recommandations.

    Rend {"servables": [...], "abstention": bool, "motif": str}. Échoue en mode fermé.

    PROPRIÉTÉ DU DOSSIER (lot 1G). `sujet_verifie` est l'identité rendue par identite.verifier(),
    c'est-à-dire un jeton signé par le serveur — jamais un paramètre reçu du client. Si elle est
    fournie, elle doit être EXACTEMENT le propriétaire du dossier demandé : un `utilisateur_id`
    d'URL ne décide plus de rien. C'est la ligne qui transforme ce contrat en protection.

    `sujet_verifie=None` reste permis pour un appel interne hors requête (outils, mesures) ; le
    point de service, lui, le fournit toujours, et un test l'exige.
    """
    if module not in MODULES:
        return _abstention("module inconnu", module)
    if sujet_verifie is not None:
        if not sujet_verifie:
            return _abstention(ABSTENTION_IDENTITE)
        if sujet_verifie != utilisateur_id:
            # On ne dit pas si le dossier existe : répondre « inconnu » ou « pas à toi » de deux
            # façons différentes apprendrait à un tiers quels dossiers existent.
            return _abstention(ABSTENTION_PROPRIETE)
    if not utilisateur_id or not dossier_id:
        return _abstention("dossier non identifié")
    try:
        dv = int(dossier_version)
    except (TypeError, ValueError):
        return _abstention("version de dossier non identifiée", str(dossier_version))
    if dv < 1:
        return _abstention("version de dossier non identifiée", str(dossier_version))
    if conn is None:
        return _abstention(ABSTENTION_REGISTRE, "aucune connexion")
    noms = _tables(conn)
    manque = [t for t in REQUISES if t not in noms]
    if manque:
        # fail-closed : une table absente ne vaut pas « rien à refuser »
        return _abstention(ABSTENTION_REGISTRE, "manque : " + ", ".join(manque))
    q = ("select recommandation_id, version, zone, texte, cree_par, observation_id "
         "from avirso_recommandations_servables "
         "where utilisateur_id=? and dossier_id=? and dossier_version=? and module=?")
    p = [utilisateur_id, dossier_id, dv, module]
    if zone:
        q += " and zone=?"; p.append(zone)
    try:
        lignes = conn.execute(q + " order by recommandation_id", p).fetchall()
    except sqlite3.Error as e:
        return _abstention(ABSTENTION_REGISTRE, str(e))
    if not lignes:
        return _abstention(ABSTENTION_VIDE)
    return {"servables": [{"recommandation_id": r[0], "version": r[1], "zone": r[2],
                           "texte": r[3], "cree_par": r[4], "observation_id": r[5]} for r in lignes],
            "abstention": False, "motif": "", "detail": "",
            "message": ""}


# --- Coordinateur global (§5) -------------------------------------------------------------------
# Ordre imposé : sécurité, intégrité du cheveu et de la peau, besoins confirmés, faisabilité, goûts.
PRIORITES = ("securite", "integrite", "besoin_confirme", "faisabilite", "preference")


def rang(recommandation: dict, priorites: dict = None) -> int:
    """Rang d'une recommandation dans l'ordre des priorités. Sans marquage : dernier rang."""
    p = (priorites or {}).get(recommandation.get("recommandation_id"))
    return PRIORITES.index(p) if p in PRIORITES else len(PRIORITES)


def coordonner(resultat: dict, priorites: dict = None, suspendre: set = None) -> dict:
    """Hiérarchise et peut suspendre, parmi les recommandations DÉJÀ autorisées.

    Le coordinateur ne peut PAS inventer une justification ni ajouter une recommandation :
    il ne fait que trier et retirer. Toute modification substantielle du texte sort d'ici et
    doit repasser par le contrôleur de sortie (qualite.controler_sortie_contenu).
    """
    if resultat.get("abstention"):
        return resultat
    sus = set(suspendre or ())
    gardees = [r for r in resultat["servables"] if r["recommandation_id"] not in sus]
    gardees.sort(key=lambda r: (rang(r, priorites), r["recommandation_id"]))
    if not gardees:
        return _abstention(ABSTENTION_VIDE, "toutes suspendues par le coordinateur")
    return dict(resultat, servables=gardees,
                suspendues=sorted(sus & {r["recommandation_id"] for r in resultat["servables"]}))
