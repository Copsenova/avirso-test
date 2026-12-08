#!/usr/bin/env python3
"""Référentiel des actifs esthétiques — structure seule. Mission « bibliothèque esthétique ».

CE MODULE NE COLLECTE RIEN. Il ne télécharge aucune image, ne visite aucun site, ne produit aucun
masque. Il définit ce qu'un actif DOIT porter pour entrer, et refuse tout ce qui n'en porte pas la
preuve. Tant qu'aucun actif n'a de licence écrite, le référentiel reste vide — et c'est l'état
correct, pas un échec.

LA RÈGLE QUI COMMANDE TOUT : pas de licence écrite, pas d'actif. Elle n'est pas prudentielle,
elle est dans ta propre mission : « Respecter les licences, les conditions d'accès aux plateformes,
les droits d'auteur et les droits à l'image. Ne pas collecter ou exploiter automatiquement des
contenus sans autorisation appropriée. »
"""
import hashlib
import re

# ── provenance : d'où un actif peut venir, et ce que ça implique ───────────
PROVENANCES = {
    "cree_avirso": "produit par AVIRSO : droits détenus, usage libre",
    "licence_achetee": "banque d'images sous licence commerciale écrite et payée",
    "domaine_public": "domaine public vérifié, avec la preuve de son statut",
    "licence_libre": "licence libre explicite (Creative Commons commerciale, etc.)",
    "cession_ecrite": "cession signée par l'auteur ET par la personne photographiée",
    "modele_3d_licencie": "actif 3D sous licence commerciale écrite",
}

# Les usages, repris de ceux du moteur de qualité : un actif n'est pas « autorisé » en bloc.
USAGES = ("inventaire", "exploration", "simulation", "publication", "adaptation")

# ── ce qu'un actif porte, et rien n'est facultatif ─────────────────────────
OBLIGATOIRES = ("famille", "variante", "provenance", "licence_ref", "licence_usages",
                "texture_compatible", "longueur_etiree_cm", "implantation", "densite_apparente",
                "couleur", "vues", "contraintes", "statut_validation")

FAMILLES = ("coupe", "coiffure", "barbe", "moustache", "couleur", "monture", "maquillage")

TEXTURES = ("raide", "ondule", "boucle", "crepu")          # jamais « toutes » par défaut
DENSITES = ("faible", "moyenne", "forte")
VUES = ("face", "profil_gauche", "profil_droit", "trois_quarts", "arriere", "dessus")

# Les quatre statuts du registre commun, repris tels quels : pas de cinquième.
STATUTS = ("controle_technique", "qualification_documentaire", "validation_humaine",
           "autorisation_publication")

# Ce qui ne peut JAMAIS entrer, quelle que soit la licence invoquée.
INTERDITS = (
    ("personne_identifiable", "une personne reconnaissable sans cession écrite d'elle-même"),
    ("mineur", "une personne mineure, avec ou sans cession"),
    ("plateforme_fermee", "un contenu tiré d'une plateforme dont les conditions interdisent "
                          "la collecte automatisée"),
)

_PLATEFORMES_FERMEES = re.compile(
    r"\b(?:pinterest|instagram|tiktok|facebook|x\.com|twitter|getty|shutterstock\.com/pin|"
    r"google\s*images|bing\s*images)\b", re.I)


def refus(actif: dict) -> list:
    """Tout ce qui empêche cet actif d'entrer. Liste vide = il peut entrer. Rien n'est supposé."""
    m = []
    for champ in OBLIGATOIRES:
        v = actif.get(champ)
        if v in (None, "", [], {}):
            m.append("champ obligatoire absent : %s" % champ)
    if actif.get("famille") and actif["famille"] not in FAMILLES:
        m.append("famille inconnue : %s" % actif["famille"])
    p = actif.get("provenance")
    if p and p not in PROVENANCES:
        m.append("provenance non reconnue : %s — pas de licence écrite, pas d'actif" % p)
    # la licence doit être une RÉFÉRENCE vérifiable, pas une affirmation
    ref = str(actif.get("licence_ref") or "")
    if ref and len(ref.strip()) < 8:
        m.append("référence de licence trop vague : une licence se cite, elle ne s'affirme pas")
    for u in actif.get("licence_usages") or []:
        if u not in USAGES:
            m.append("usage inconnu : %s" % u)
    for t in actif.get("texture_compatible") or []:
        if t not in TEXTURES:
            m.append("texture inconnue : %s" % t)
    if actif.get("texture_compatible") == list(TEXTURES):
        m.append("« toutes les textures » n'est pas une compatibilité : elle se vérifie texture "
                 "par texture")
    if actif.get("densite_apparente") and actif["densite_apparente"] not in DENSITES:
        m.append("densité inconnue : %s" % actif["densite_apparente"])
    for v in actif.get("vues") or []:
        if v not in VUES:
            m.append("vue inconnue : %s" % v)
    # les interdits absolus
    if actif.get("personne_identifiable") and not actif.get("cession_personne"):
        m.append("personne identifiable sans cession écrite : refusé quelle que soit la licence "
                 "de l'image")
    if actif.get("mineur"):
        m.append("personne mineure : refusé, avec ou sans cession")
    src = "%s %s" % (actif.get("source_url") or "", actif.get("licence_ref") or "")
    if _PLATEFORMES_FERMEES.search(src):
        m.append("plateforme dont les conditions interdisent la collecte automatisée : "
                 "aucune licence invoquée ne lève cette interdiction")
    return m


def identifiant(actif: dict) -> str:
    """Identifiant stable, dérivé du seul contenu déclaré. Deux actifs identiques ont le même."""
    graine = "|".join(str(actif.get(k) or "") for k in
                      ("famille", "variante", "provenance", "licence_ref", "source_url"))
    return "ACT-" + hashlib.sha256(graine.encode()).hexdigest()[:14]


def doublon(actif: dict, existants: list) -> str:
    """Rend l'identifiant du doublon, sinon une chaîne vide. Même identifiant, ou même empreinte
    d'image déclarée : deux images identiques n'entrent pas deux fois."""
    i = identifiant(actif)
    emp = actif.get("empreinte_image")
    for e in existants or []:
        if identifiant(e) == i:
            return i
        if emp and e.get("empreinte_image") == emp:
            return identifiant(e)
    return ""


def inscrire(actif: dict, existants: list = None) -> dict:
    """Rend l'actif prêt à inscrire, ou un refus motivé. N'inscrit rien : c'est à l'appelant,
    une fois la licence vérifiée par une personne."""
    m = refus(actif)
    if m:
        return {"refuse": True, "motifs": m}
    d = doublon(actif, existants or [])
    if d:
        return {"refuse": True, "motifs": ["doublon de %s" % d]}
    return {"refuse": False, "actif_id": identifiant(actif),
            # aucun statut n'est posé ici : les quatre restent à obtenir, comme pour une connaissance
            "statuts": {s: "" for s in STATUTS},
            "actif": dict(actif, actif_id=identifiant(actif))}


def servable(actif: dict, usage: str) -> bool:
    """Un actif n'est servable que si les QUATRE statuts sont passés ET que l'usage est couvert
    par sa licence. Un seul manquant : non."""
    if usage not in USAGES:
        return False
    if usage not in (actif.get("licence_usages") or []):
        return False
    st = actif.get("statuts") or {}
    return all(st.get(s) == "PASSE" for s in STATUTS)
