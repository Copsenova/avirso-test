#!/usr/bin/env python3
"""Les deux entrées manquantes du harnais : observations structurées et entretien. Lot 1H §6.

CE MODULE NE PRODUIT AUCUNE OBSERVATION. Il dit ce qu'une observation a le droit d'être, et refuse
celles qui n'ont pas le droit d'exister — une porosité « observée » sur une photo, une origine
déduite d'un visage, une pathologie lue sur une image.

Le moteur (moteur.py) consomme ces observations ; le contrôleur (qualite.py) décide. Ce module ne
sélectionne rien et ne juge aucune connaissance.
"""
import re

# ── les quatre statuts, et ce qu'ils autorisent ─────────────────────────────
OBSERVE = "Observé"          # vu sur la photo, et vérifiable par quiconque regarde
ESTIME = "Estimé"            # lecture probable d'une image : ne porte aucune condition obligatoire
DECLARE = "Déclaré"          # dit par la personne : fait foi sur elle-même
CONFIRME = "Confirmé"        # vu par AVIRSO ET confirmé par la personne : le plus fort
INDETERMINE = "Indéterminé"  # on ne sait pas, et on le dit

STATUTS = (OBSERVE, ESTIME, DECLARE, CONFIRME, INDETERMINE)
PORTENT_UNE_CONDITION = (OBSERVE, DECLARE, CONFIRME)   # ni Estimé, ni Indéterminé

PROVENANCES = ("photo", "declaration", "confirmation", "documentaire")

# ── ce qu'une photo ne mesure pas, jamais ───────────────────────────────────
# Chacune de ces caractéristiques peut exister au dossier, mais SEULEMENT en « Déclaré » :
# une photo ne les montre pas, et les présenter comme observées serait un mensonge technique.
NON_MESURABLES = {
    "porosite": "la porosité se teste sur une mèche, pas sur une image",
    "elasticite": "l'élasticité se teste en étirant un cheveu",
    "epaisseur_fibre": "le diamètre d'une fibre se mesure au microscope",
    "densite_reelle": "une photo montre un volume apparent, pas un nombre de cheveux",
    "ph": "aucune valeur de pH ne se lit sur une image",
    "composition": "la composition d'un cheveu ou d'une peau ne se voit pas",
    "sensibilite": "une réaction cutanée se vit, elle ne se photographie pas",
    "etat_pointes": "les pointes ne sont pas lisibles à la résolution d'une photo de portrait",
    "cuir_chevelu": "le cuir chevelu est caché par les cheveux sur un portrait",
}

# ── ce qui ne doit JAMAIS être déduit d'une image, même en « Estimé » ───────
JAMAIS_DEDUIT = re.compile(
    r"\b(?:origine|ethni\w*|race|nationalit\w*|religion|[âa]ge|ans\b|personnalit\w*|caract[èe]re|"
    r"intelligen\w*|classe\s+social\w*|revenu|maladie|patholog\w*|diagnostic|d[ée]press\w*|"
    r"anxi[ée]t\w*|grossesse|enceinte|handicap|alop[ée]cie|vitiligo|albinisme|cancer)\w*\b", re.I)

# ── l'entretien ─────────────────────────────────────────────────────────────
# CE QUI EXISTE AUJOURD'HUI, et c'est tout ce que j'ai trouvé dans le code :
ENTRETIEN_EXISTANT = (
    ("objectifs", "ce que la personne vient chercher", DECLARE,
     ("se mettre en valeur au quotidien", "coupe", "barbe", "peau",
      "maquillage et couleurs", "lunettes", "découvrir son visage")),
    ("message", "ce qu'elle écrit elle-même, en texte libre", DECLARE, ()),
)

# CE QUI MANQUE pour que le moteur puisse sélectionner. Chaque entrée dit pourquoi elle manque.
ENTRETIEN_MANQUANT = (
    ("besoin", "le problème concret à régler", DECLARE,
     "sans besoin, le maillon « objectif → conseil » de la chaîne n'existe pas"),
    ("habitudes", "ce qu'elle fait déjà : lavage, démêlage, séchage, nuit", DECLARE,
     "un conseil qui ignore l'habitude actuelle est inapplicable"),
    ("produits_possedes", "ce qu'elle a déjà", DECLARE,
     "le bloc 5 commence par « ce que tu as déjà » et n'a rien pour le remplir"),
    ("traitements", "coloration, décoloration, défrisage, lissage, et quand", DECLARE,
     "décide des exclusions et des délais ; ne se voit pas toujours sur une photo"),
    ("contraintes", "temps le matin, budget, matériel", DECLARE,
     "sans elles, la faisabilité ne peut pas écarter l'irréalisable"),
    ("particularites", "ce que la personne choisit de dire d'elle", DECLARE,
     "jamais déduit : seule la déclaration ouvre un sujet sensible"),
    ("accessibilite", "une main, mobilité, fatigue, douleur", DECLARE,
     "la base est à ZÉRO fiche sur ce sujet : la question serait posée sans rien pour y répondre"),
)


def observation(champ: str, valeur: str, statut: str, provenance: str = "photo",
                observation_id: str = None) -> dict:
    """Fabrique une observation VALIDE, ou rend un refus motivé. Ne devine jamais un statut."""
    if statut not in STATUTS:
        return {"refusee": True, "motif": "statut inconnu : %s" % statut}
    if provenance not in PROVENANCES:
        return {"refusee": True, "motif": "provenance inconnue : %s" % provenance}
    if not str(champ or "").strip() or not str(valeur or "").strip():
        return {"refusee": True, "motif": "champ ou valeur vide : rien n'est supposé"}

    cle = re.sub(r"[^a-z_]", "", str(champ).lower().replace("é", "e").replace("è", "e"))
    # 1. une caractéristique non mesurable ne peut pas venir de la photo
    for n, pourquoi in NON_MESURABLES.items():
        if n in cle or n.replace("_", " ") in str(champ).lower():
            if provenance == "photo" or statut in (OBSERVE, ESTIME):
                return {"refusee": True,
                        "motif": "« %s » n'est pas mesurable sur une photo : %s. "
                                 "Recevable seulement en « Déclaré »." % (champ, pourquoi)}
    # 2. ce qui ne se déduit jamais d'une image
    m = JAMAIS_DEDUIT.search("%s %s" % (champ, valeur))
    if m and provenance == "photo":
        return {"refusee": True,
                "motif": "« %s » ne se déduit jamais d'une image. Seule la personne peut le dire."
                         % m.group(0)}
    return {"observation_id": observation_id or "OBS-%s" % cle[:12], "champ": champ,
            "valeur": valeur, "statut": statut, "provenance": provenance, "refusee": False}


def porte_une_condition(obs: dict) -> bool:
    """Cette observation peut-elle porter une condition obligatoire ? Estimé et Indéterminé : non."""
    return bool(obs) and not obs.get("refusee") and obs.get("statut") in PORTENT_UNE_CONDITION


def confirmer(obs: dict, reponse: bool) -> dict:
    """La personne confirme ou infirme ce qu'AVIRSO a cru voir. Une infirmation ne devient pas un
    « non » observé : elle rend le champ indéterminé, parce qu'on ne sait plus."""
    if not obs or obs.get("refusee"):
        return obs
    if reponse:
        return dict(obs, statut=CONFIRME, provenance="confirmation")
    return dict(obs, statut=INDETERMINE, provenance="confirmation",
                valeur="contredit par la personne : %s" % obs.get("valeur"))


def manquantes(observations: list, requises: tuple) -> list:
    """Ce dont le moteur aurait besoin et qui n'est pas au dossier. Dire ce qui manque vaut mieux
    que de le combler."""
    presents = {str(o.get("champ") or "").lower() for o in observations or [] if not o.get("refusee")}
    return [r for r in requises if r.lower() not in presents]
