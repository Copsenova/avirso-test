#!/usr/bin/env python3
"""Knowledge Engine — sélection déterministe par facettes. Lot 1H §5.

TROIS RÔLES, TROIS MODULES, aucun moteur concurrent :
  moteur.py    SÉLECTIONNE les connaissances applicables
  qualite.py   CONTRÔLE leur admissibilité
  acces.py     HIÉRARCHISE et sert (coordinateur)

Ce module ne décide JAMAIS de l'admissibilité, ne réécrit aucun texte, ne note rien.

DÉTERMINISTE : mêmes entrées, même sortie, dans le même ordre. Aucun hasard, aucun score flottant,
aucun appel à un modèle. Un conseil doit pouvoir s'expliquer, et une sélection qui varie ne
s'explique pas.

CE QU'IL NE FAIT PAS. Il ne comprend pas le sens d'une phrase. Il rapproche par facettes déclarées
et par ancres de vocabulaire ; la mesure du 4 décembre a montré où cela casse — une brillance de
zone T remontait des fiches sur l'acné. La parade n'est pas un meilleur score, c'est une règle :
une ancre ne vaut que si une observation la couvre, et un terme de pathologie n'est jamais une
ancre (voir ANCRES_INTERDITES).
"""
import re

# ── les onze facettes, et ce que chacune a le droit de faire ────────────────
FACETTES = ("zone", "caracteristique", "besoin", "objectif", "preference", "contrainte",
            "faisabilite", "particularite", "usage", "precaution", "exclusion")

POUVOIR = {
    "zone": "restreint",            # ne sélectionne jamais seule
    "caracteristique": "selectionne",
    "besoin": "selectionne",
    "objectif": "ordonne",
    "preference": "ordonne",        # n'écarte JAMAIS une précaution
    "contrainte": "ecarte",
    "faisabilite": "ecarte",
    "particularite": "restreint",   # déclarée seulement, jamais déduite
    "usage": "profil",
    "precaution": "joint",          # toujours jointe, jamais filtrante
    "exclusion": "bloque",          # bloque, quoi que disent les autres
}

# Des termes qui désignent une affection : ils ne peuvent JAMAIS servir d'ancre de rapprochement.
# C'est la correction directe du faux rapprochement du 4 décembre : une zone T brillante avait
# fait remonter des fiches sur l'acné. Une affection ne se rapproche que si la personne la DÉCLARE.
ANCRES_INTERDITES = re.compile(
    r"\b(?:acn[eé]|rosac[eé]e?|eczema|ecz[eé]ma|psoriasis|dermatite|alop[eé]cie|pelade|teigne|"
    r"vitiligo|albinisme|mycose|folliculite|séborrh|seborrh|kyste|furoncle|impetigo|lichen|"
    r"carence|diab[eè]te|thyro[iï]de|cancer)\w*\b", re.I)

# Statuts d'observation qui ne peuvent porter aucune condition obligatoire.
STATUTS_FAIBLES = ("Indéterminé", "Estimé", "")

# Caractéristiques qu'une photo ne mesure pas. Elles ne peuvent venir que d'une déclaration ou
# d'un test fait par la personne — jamais d'une observation visuelle.
NON_OBSERVABLES = ("porosite", "porosité", "elasticite", "élasticité", "densite reelle",
                   "epaisseur du cheveu", "ph", "composition")


def _mots(t):
    import unicodedata
    t = "".join(c for c in unicodedata.normalize("NFD", str(t or "").lower())
                if unicodedata.category(c) != "Mn")
    return set(re.findall(r"[a-z0-9]{4,}", t))


def _texte(f):
    return " ".join(str(f.get(k) or "") for k in ("texte", "titre", "sujet", "domaine"))


class Rejet:
    """Pourquoi une fiche n'a pas été retenue. Toujours nommé : une sélection muette ne s'audite pas."""
    EXCLUSION = "exclusion applicable"
    FAISABILITE = "non réalisable dans les contraintes données"
    AUCUNE_ANCRE = "aucune facette ne la rattache à ce dossier"
    ANCRE_INTERDITE = "rapprochement refusé : terme d'affection non déclaré par la personne"
    ZONE = "hors de la zone demandée"
    OBSERVATION_FAIBLE = "la seule facette qui la rattache repose sur une observation non confirmée"
    NON_OBSERVABLE = "repose sur une caractéristique qu'une photo ne mesure pas"


def _valeurs(dossier, facette):
    v = (dossier or {}).get(facette)
    if v is None:
        return []
    return [v] if isinstance(v, str) else list(v)


def selectionner(fiches: list, dossier: dict, zone: str = None, usage: str = None) -> dict:
    """Sélectionne les fiches applicables à CE dossier. Rend {"retenues": [...], "rejets": [...]}.

    `dossier` porte les facettes : caracteristique, besoin, objectif, preference, contrainte,
    faisabilite, particularite — et `observations`, la liste des observations avec leur statut.
    Chaque retenue dit par quelle facette et par quelle observation elle est rattachée.
    """
    obs = list((dossier or {}).get("observations") or [])
    par_obs = {}
    for o in obs:
        for m in _mots("%s %s" % (o.get("champ") or "", o.get("valeur") or "")):
            par_obs.setdefault(m, []).append(o)

    # Les ancres : ce que le dossier déclare, et rien d'autre. Une particularité n'entre ici que
    # si la personne l'a déclarée — jamais déduite d'une image.
    ancres = {}
    for facette in ("caracteristique", "besoin", "objectif", "preference", "particularite"):
        for v in _valeurs(dossier, facette):
            for m in _mots(v):
                ancres.setdefault(m, set()).add(facette)

    exclusions = [_mots(v) for v in _valeurs(dossier, "exclusion")]
    contraintes = [_mots(v) for v in _valeurs(dossier, "contrainte")]
    infaisables = [_mots(v) for v in _valeurs(dossier, "faisabilite_exclue")]

    retenues, rejets = [], []
    for f in fiches:
        t = _texte(f)
        mots = _mots(t)
        ident = f.get("id")

        # 1. exclusion : bloque, quoi que disent les dix autres facettes
        if any(e and (e & mots) for e in exclusions):
            rejets.append({"id": ident, "motif": Rejet.EXCLUSION}); continue
        # 2. faisabilité et contraintes : écartent
        if any(x and (x & mots) for x in infaisables + contraintes):
            rejets.append({"id": ident, "motif": Rejet.FAISABILITE}); continue
        # 3. zone : restreint, ne sélectionne pas
        if zone and (f.get("domaine") or "") and f.get("domaine") != zone:
            rejets.append({"id": ident, "motif": Rejet.ZONE}); continue
        # 4. ancres de pathologie : jamais, sauf déclaration explicite
        interdits = set(m.group(0).lower() for m in ANCRES_INTERDITES.finditer(t))
        if interdits:
            declare = " ".join(_valeurs(dossier, "particularite")).lower()
            if not any(i[:6] in declare for i in interdits):
                rejets.append({"id": ident, "motif": Rejet.ANCRE_INTERDITE,
                               "termes": sorted(interdits)}); continue
        # 5. rattachement : au moins une ancre du dossier doit toucher la fiche
        touchees = sorted(m for m in ancres if m in mots)
        if not touchees:
            rejets.append({"id": ident, "motif": Rejet.AUCUNE_ANCRE}); continue
        # 6. caractéristique non observable sur photo
        if any(n in t.lower() for n in NON_OBSERVABLES) and not any(
                n in " ".join(_valeurs(dossier, "declaration")).lower() for n in NON_OBSERVABLES):
            rejets.append({"id": ident, "motif": Rejet.NON_OBSERVABLE}); continue
        # 7. l'observation qui porte le rattachement doit être confirmée
        couvrantes = [o for m in touchees for o in par_obs.get(m, [])]
        obligatoire = any("caracteristique" in ancres[m] or "particularite" in ancres[m]
                          for m in touchees)
        if obligatoire and couvrantes and all(
                str(o.get("statut") or "") in STATUTS_FAIBLES for o in couvrantes):
            rejets.append({"id": ident, "motif": Rejet.OBSERVATION_FAIBLE,
                           "observations": [o.get("observation_id") for o in couvrantes]}); continue

        facettes = sorted({ff for m in touchees for ff in ancres[m]})
        retenues.append({"id": ident, "fiche": f, "ancres": touchees, "facettes": facettes,
                         "observations": [o.get("observation_id") for o in couvrantes]})

    # Ordonnancement : objectif puis préférence, et à égalité l'identifiant — donc déterministe.
    rang_facette = {"besoin": 0, "caracteristique": 1, "objectif": 2, "particularite": 3,
                    "preference": 4}

    def rang(r):
        return (min((rang_facette.get(f, 9) for f in r["facettes"]), default=9), str(r["id"]))

    retenues.sort(key=rang)
    rejets.sort(key=lambda r: str(r["id"]))
    return {"retenues": retenues, "rejets": rejets,
            "zone": zone, "usage": usage, "facettes_utilisees": sorted(set().union(*ancres.values())) if ancres else []}


def precautions_jointes(retenues: list) -> list:
    """Les précautions des fiches retenues. Elles sont TOUJOURS jointes : aucune préférence, aucun
    objectif, aucune contrainte ne peut en retirer une."""
    out = []
    for r in retenues:
        for p in (r["fiche"].get("precautions") or []):
            if p not in out:
                out.append(p)
    return out
