"""Lot 1A — contrôle central et obligatoire avant toute publication.

Neuf critères évalués INDÉPENDAMMENT (§4 de l'autorisation du 02/12/2026) :
présence de la donnée, traçabilité documentaire, vérification de la source, exactitude de l'extrait,
pertinence scientifique, applicabilité au profil, validation humaine effective, droits de réutilisation,
autorisation de publication.

Trois règles non négociables :
  - un statut DRAFT, une URL ou une consigne IA ne constituent JAMAIS une validation ;
  - aucune IA ne peut s'attribuer une validation humaine ;
  - en l'absence de connaissance admissible, on s'abstient explicitement au lieu d'inventer un conseil.

Aucune donnée n'est supprimée ici : ce module lit et décide, il n'écrit rien.
"""
import re

CRITERES = ["donnee_presente", "tracabilite_documentaire", "source_verifiee", "extrait_exact",
            "pertinence_scientifique", "applicabilite_profil", "validation_humaine",
            "droits_reutilisation", "autorisation_publication"]

# Un critère faux bloque la publication. Un critère indécidable (None) la bloque aussi lorsqu'il est bloquant :
# on ne publie pas ce qu'on ne sait pas juger.
# Deux profils de blocage. Le profil complet est la cible du cahier des charges ; le profil « source » est
# ce qui peut être appliqué aujourd'hui sans désactiver des contenus qui satisfont réellement aux critères
# de preuve (mesure du 02/12/2026 : le profil complet bloque les 200 fiches sourcées faute de relecture
# humaine enregistrée, donc son activation suppose d'abord cette relecture).
PROFIL_SOURCE = ["donnee_presente", "tracabilite_documentaire"]
PROFIL_COMPLET = ["donnee_presente", "tracabilite_documentaire", "source_verifiee", "validation_humaine",
                  "droits_reutilisation", "autorisation_publication"]
BLOQUANTS = PROFIL_COMPLET

CHAMPS_TEXTE = ["texte", "description_fr", "description", "statement", "contenu", "name_fr", "titre"]
CHAMPS_SOURCE = ["source", "source_url", "official_url", "cosing_url", "evidence_url", "url"]
CHAMPS_DOC = ["source_document", "document", "origine"]
CHAMPS_STATUT = ["review_state", "quality_status", "verification_status", "status", "review_status",
                 "editorial_status", "statut_publication", "publication_state", "publication_status"]
CHAMPS_RELECTEUR = ["reviewer", "relecteur", "validated_by", "valide_par"]
CHAMPS_DATE = ["reviewed_at", "validated_on", "date_validation", "relu_le"]
CHAMPS_DROITS = ["droits", "source_rights", "license_claim", "licence", "rights_status", "license"]
CHAMPS_PUBLICATION = ["publication", "publication_allowed", "autorisation_publication"]

# Un brouillon, une attente ou une négation : jamais une validation.
ATTENTE = re.compile(r"draft|brouillon|pending|candidat|préliminaire|prelim|todo|à (vérifier|confirmer|relire|identifier)|"
                     r"non[_ ]?(valid|verif|vérif|confirm)|not[_ ]?(verified|cleared|validated)|requires?|required|"
                     r"blocked|revalid|^0$|^false$|^non$|open|partial", re.I)
APPROBATION = re.compile(r"approved|approuv|validé|valide[^z]|conforme|checked|vérifié|verifie|publiable|autoris", re.I)

# Identités non humaines : aucune ne peut porter une validation humaine.
IA = re.compile(r"\b(claude|gpt|chatgpt|openai|anthropic|gemini|llama|mistral|perplexity|copilot|bot|"
                r"ia|ai|assistant|agent|mod[eè]le|model|auto|automatique|script|pipeline|system|systeme)\b", re.I)

# Une « source » qui est en réalité un message collé dans une conversation n'est pas une source documentaire.
NON_DOCUMENTAIRE = re.compile(r"texte coll|message conversation|conversation\s*:|coller|presse-papier|^note\b|"
                              r"sans source|sans lien|lien exact", re.I)

# Une clé d'identifiant (MAYO_ACNE, COSING_OBF) n'est pas un libellé de provenance : elle ne vaut que si le
# registre la résout. Un libellé en clair (« Catalogue AVIRSO ») est une provenance déclarée.
CLE_SOURCE = re.compile(r"^[A-Z0-9][A-Z0-9_.\-]{2,}$")

# Déclarations rapportées mais non auditées indépendamment.
NON_AUDITE = re.compile(r"not[_ ]independently[_ ]verified|non[_ ]audit|reported[_ ]not|déclaration non", re.I)

# Hiérarchie de preuve : du plus fort au plus faible. Hors de cette liste, on ne tranche pas.
NIVEAUX_PREUVE = ["autorité sanitaire", "santé publique", "dermatologie", "étude", "métier",
                  "encyclopédie", "presse", "commercial"]

CONSEIL_INTERDIT = "je te conseille"
LIMITE_RESEAU = "vérification en ligne non exécutée : accès réseau indisponible"


def _prem(e: dict, noms: list) -> str:
    for n in noms:
        v = e.get(n)
        if v not in (None, ""):
            return str(v)
    return ""


def evaluer(e: dict, registre: dict = None, usage: str = None) -> dict:
    """Les neuf critères d'un élément, chacun True, False ou None (indécidable). N'écrit rien.

    `registre` résout les clés de source (table sources_lues : id -> editeur, titre, url, niveau, lu_le).
    Sans registre, une clé de source ne prouve rien : on n'invente aucune correspondance.
    """
    texte, src, doc = _prem(e, CHAMPS_TEXTE), _prem(e, CHAMPS_SOURCE), _prem(e, CHAMPS_DOC)
    statut, relecteur, date = _prem(e, CHAMPS_STATUT), _prem(e, CHAMPS_RELECTEUR), _prem(e, CHAMPS_DATE)
    droits, publi = _prem(e, CHAMPS_DROITS), _prem(e, CHAMPS_PUBLICATION)
    verif = _prem(e, ["verification", "verification_status"])
    reg = (registre or {}).get(src) or {}      # la clé de source résolue contre le registre, si elle y est
    if reg and not src.startswith("http"):
        src = str(reg.get("url") or src)
    r = {}

    r["donnee_presente"] = bool(texte.strip())

    # Traçabilité : il faut une source documentaire réelle. Un texte collé en conversation n'en est pas une.
    if NON_DOCUMENTAIRE.search(doc) or NON_DOCUMENTAIRE.search(src):
        r["tracabilite_documentaire"] = False
    elif src.startswith("http") or (doc and not NON_DOCUMENTAIRE.search(doc)):
        r["tracabilite_documentaire"] = True
    elif src.strip() and not CLE_SOURCE.match(src.strip()):
        # provenance déclarée en clair (un catalogue original, un référentiel nommé) : suffit pour un
        # inventaire, jamais pour une recommandation, qui exige en plus source_verifiee.
        r["tracabilite_documentaire"] = True
    else:
        r["tracabilite_documentaire"] = False

    # Validation humaine : approbation explicite + relecteur non IA + date. DRAFT, URL et consigne ne valent rien.
    humaine = bool(statut and not ATTENTE.search(statut) and APPROBATION.search(statut)
                   and relecteur and not IA.search(relecteur) and date)

    # Vérification de la source. Une URL seule ne prouve rien : elle existe, mais qu'elle dise bien cela
    # reste à contrôler. Ce contrôle est satisfait quand un relecteur humain a approuvé l'élément AVEC sa
    # source, ou quand un champ de vérification l'atteste. Une déclaration non auditée ne suffit jamais.
    if NON_AUDITE.search(verif) or NON_AUDITE.search(droits):
        r["source_verifiee"] = False
    elif verif and APPROBATION.search(verif):
        r["source_verifiee"] = True
    elif src.startswith("http") and humaine:
        r["source_verifiee"] = True
    else:
        # Pas encore contrôlée : on ne tranche pas. Seule une déclaration explicitement non auditée
        # (traitée plus haut) vaut False, car elle seule prouve l'absence de vérification.
        r["source_verifiee"] = None

    # Exactitude de l'extrait : vraie seulement si un contrôle a été enregistré.
    extrait = _prem(e, ["extrait", "quote", "citation", "extrait_verifie"])
    r["extrait_exact"] = True if (extrait and texte and extrait.strip() in texte) else (None if texte else False)

    niveau = (_prem(e, ["niveau", "evidence_level", "niveau_preuve"]) or str(reg.get("niveau") or "")).lower()
    r["pertinence_scientifique"] = True if niveau in NIVEAUX_PREUVE else None

    profil = _prem(e, ["applicabilite", "profil", "scope", "portee_exacte", "verified_scope"])
    r["applicabilite_profil"] = True if profil else None

    r["validation_humaine"] = humaine          # aucune IA ne s'attribue une validation humaine

    # Les droits se jugent selon ce qu'on fait du contenu (référencement, citation, reproduction,
    # données, image, animation, inventaire factuel). UNKNOWN n'est jamais une autorisation implicite.
    r["droits_reutilisation"] = droits_suffisants(e, _usage_droits(usage))

    if not publi or ATTENTE.search(publi):
        r["autorisation_publication"] = False
    else:
        r["autorisation_publication"] = bool(APPROBATION.search(publi))

    return {k: r[k] for k in CRITERES}


def quarantaine(e: dict, isoles: dict = None) -> str:
    """Motif d'isolement s'il y en a un. Un élément isolé ne sort jamais, quels que soient ses autres critères.

    `isoles` est la table avirso_relations_isolees lue en base : (table, clé) -> motif. La quarantaine est
    ainsi effective et pas seulement enregistrée : un élément isolé est refusé par le contrôle de publication.
    """
    direct = _prem(e, ["quarantaine", "isole", "isolement"])
    if direct:
        return direct
    if isoles == QUARANTAINE_INDISPONIBLE:
        t = str(e.get("_table") or e.get("table") or "")
        if t in TABLES_SOUS_QUARANTAINE:
            return "quarantaine indisponible : la table avirso_relations_isolees n'a pas pu être lue"
        return ""
    if isoles:
        t = str(e.get("_table") or e.get("table") or "")
        for k in ("id", "cle", "rowid", "slug"):
            if e.get(k) not in (None, ""):
                m = isoles.get((t, str(e[k])))
                if m:
                    return m
    return ""


def publiable(e: dict, profil=None, registre: dict = None, isoles=None, usage: str = None) -> bool:
    """Décision unique et obligatoire. Tout ce qui n'est pas prouvé admissible est refusé.
    La quarantaine bloque dans tous les profils, et une source non auditée aussi."""
    if quarantaine(e, isoles):
        return False
    r = evaluer(e, registre, usage)
    if r["source_verifiee"] is False:          # déclaration non auditée : bloquée dans tous les profils
        return False
    exiges = _resoudre(e, profil, usage)
    if usage in (INVENTAIRE, EXPLORATION, SIMULATION) and affirme_sans_preuve(e, registre):
        exiges = _PROGRESSIF[(RECOMMANDATION, risque(e))]   # il affirme : il lui faut les preuves d'un conseil
    if not all(r[k] is True for k in exiges):
        return False
    # Lot 1B §10 : en l'absence de fondement suffisant POUR SA NATURE, un contenu de risque santé
    # n'est pas publié, y compris sous le profil transitoire. Le transitoire n'est pas une validation.
    if risque(e) == RISQUE_SANTE and not qualifier(e, registre)["suffisant"]:
        return False
    return True


def refus(e: dict, profil=None, registre: dict = None, isoles=None, usage: str = None) -> list:
    """Les critères bloquants qui ne sont pas satisfaits, pour pouvoir l'expliquer sans deviner."""
    if quarantaine(e, isoles):
        return ["quarantaine: " + quarantaine(e, isoles)]
    r = evaluer(e, registre, usage)
    manque = [k for k in _resoudre(e, profil, usage) if r[k] is not True]
    if risque(e) == RISQUE_SANTE:
        q = qualifier(e, registre)
        if not q["suffisant"]:
            manque.append("qualification pour sa nature : " + ", ".join(q["manque"]))
    return manque


def filtrer(elements: list, profil=None, registre: dict = None, isoles=None, usage: str = None) -> tuple:
    """Rend (les publiables, le nombre d'écartés). Aucune donnée n'est supprimée : les écartés restent en base."""
    gardes = [e for e in elements if publiable(e, profil, registre, isoles, usage)]
    return gardes, len(elements) - len(gardes)


def abstention(sujet: str) -> str:
    """Ce qu'on affiche quand aucune connaissance admissible n'existe. Jamais un conseil inventé."""
    return (f"Je n'ai pas de source vérifiée et relue sur {sujet}, donc je ne dis rien là-dessus. "
            f"Ce que j'ai en réserve n'est pas encore relu : je préfère te le dire plutôt que de l'inventer.")


# ============================================================================
# Arbitrage du 02/12/2026 : usages, risque, profil progressif, défaillance fermée.
# ============================================================================

# Les quatre usages d'un contenu. Un élément autorisé en inventaire ne l'est pas pour autant en recommandation.
INVENTAIRE = "inventaire"        # existence et description d'un élément
EXPLORATION = "exploration"      # choix libre de la personne
SIMULATION = "simulation"        # représentation illustrative sur sa photo
RECOMMANDATION = "recommandation"  # proposition personnalisée : preuves admissibles exigées

# Sentinelle : la table de quarantaine n'a pas pu être lue. Ce n'est pas « quarantaine vide ».
QUARANTAINE_INDISPONIBLE = "__quarantaine_indisponible__"

# Tables dont les relations ne sont pas résolues : sans quarantaine lisible, elles ne s'exploitent pas.
TABLES_SOUS_QUARANTAINE = {"gb_ingredients"}

# Trois niveaux de risque. Le niveau d'exigence en dépend.
RISQUE_SANTE, RISQUE_COURANT, RISQUE_ESTHETIQUE = "sante", "courant", "esthetique"

# Santé, sécurité, contre-indications et gestes potentiellement dommageables.
SANTE_MOTS = re.compile(
    r"irritation|irrit|br[ûu]lure|allerg|contre[- ]indic|grossesse|enceinte|dermat|ecz[eé]ma|psoriasis|"
    r"infection|cicatris|saign|plaie|lésion|lesion|acn[eé]|rosac|alop[eé]c|pelade|teigne|"
    r"m[eé]dicament|ordonnance|r[eé]tino[iï]d|adapal[eè]ne|tr[eé]tino[iï]ne|peroxyde|hydroquinone|"
    r"acide (salicylique|glycolique|azela[iï]que|tricholoroac)|peeling|laser|d[eé]frisage|soude|"
    r"d[eé]coloration|javel|ammonium|thioglycolate|rasage|raser|[eé]pilation|cire chaude|"
    r"m[eé]decin|dermatologue|pharmacien|toxicit|surdosage|effet secondaire|dommage|danger|risque",
    re.I)

MENTION_SOURCEE = "Sourcé, non relu"
MENTION_VALIDEE = "Relu et validé"
MENTION_INVENTAIRE = "Inventaire, sans affirmation vérifiée"

# Une affirmation d'effet, dans un contenu qui n'est censé qu'inventorier.
AFFIRMATION = re.compile(r"\b(affine|corrige|amincit|rajeunit|allonge|élargit|elargit|équilibre|equilibre|"
                         r"compense|masque|efface|r[eé]duit|augmente|am[eé]liore|gu[eé]rit|emp[eê]che|"
                         r"convient (?:parfaitement|id[eé]alement)|idéal pour|adapt[eé] (?:aux?|à) (?:votre|ton))\b", re.I)


def risque(e: dict) -> str:
    """Le niveau de risque d'un contenu, d'après ce qu'il dit et ce que la base déclare. N'invente rien."""
    nature = _prem(e, ["nature"]).lower()
    niveau = _prem(e, ["niveau", "evidence_level"]).lower()
    texte = " ".join([_prem(e, CHAMPS_TEXTE), _prem(e, ["sujet", "domaine", "titre"])])
    if "médical" in nature or "medical" in nature or niveau in ("autorité sanitaire", "santé publique"):
        return RISQUE_SANTE
    if SANTE_MOTS.search(texte):
        return RISQUE_SANTE
    if niveau in NIVEAUX_PREUVE or nature:
        return RISQUE_COURANT
    return RISQUE_ESTHETIQUE


# Profil progressif : les critères exigés dépendent de l'usage ET du risque.
PROFIL_PROGRESSIF = "__progressif__"

_PROGRESSIF = {
    # usage                       risque              critères bloquants
    (INVENTAIRE, RISQUE_ESTHETIQUE): ["donnee_presente", "tracabilite_documentaire", "droits_reutilisation"],
    (INVENTAIRE, RISQUE_COURANT): ["donnee_presente", "tracabilite_documentaire", "droits_reutilisation"],
    (INVENTAIRE, RISQUE_SANTE): PROFIL_COMPLET,
    (RECOMMANDATION, RISQUE_ESTHETIQUE): ["donnee_presente", "tracabilite_documentaire", "source_verifiee",
                                          "droits_reutilisation"],
    (RECOMMANDATION, RISQUE_COURANT): ["donnee_presente", "tracabilite_documentaire", "source_verifiee",
                                       "pertinence_scientifique", "droits_reutilisation"],
    (RECOMMANDATION, RISQUE_SANTE): PROFIL_COMPLET,
}


def criteres_exiges(e: dict, usage: str = RECOMMANDATION) -> list:
    """Les critères bloquants pour cet élément dans cet usage. La sécurité ne connaît aucune dérogation."""
    u = INVENTAIRE if usage in (INVENTAIRE, EXPLORATION, SIMULATION) else RECOMMANDATION
    return _PROGRESSIF[(u, risque(e))]


def affirme_sans_preuve(e: dict, registre: dict = None) -> bool:
    """Un inventaire qui affirme un effet sort de l'inventaire : il lui faut les preuves d'une recommandation."""
    return bool(AFFIRMATION.search(_prem(e, CHAMPS_TEXTE)))


def validation_authentifiee(e: dict) -> bool:
    """Validation humaine sécurisée : identité authentifiée (reviewer_id) ET historique d'approbation,
    aucun des deux ne pouvant être une identité technique. Aucune IA ne peut s'en attribuer une."""
    ident = _prem(e, ["reviewer_id", "validated_by_id", "identifiant_relecteur"])
    hist = _prem(e, ["approval_history", "historique_approbation", "historique"])
    if not ident or not hist or IA.search(ident) or IA.search(hist):
        return False
    r = evaluer(e)
    return r["validation_humaine"] is True


def mention(e: dict, registre: dict = None) -> str:
    """Ce qu'on peut écrire d'un contenu. Une fiche sourcée n'est JAMAIS annoncée comme validée."""
    r = evaluer(e, registre)
    if r["validation_humaine"] is True:
        return MENTION_VALIDEE
    if r["tracabilite_documentaire"] is True:
        return MENTION_SOURCEE
    return MENTION_INVENTAIRE


def controler_sortie(conseil: dict, fiches_autorisees: set) -> tuple:
    """Contrôle APRÈS génération : un agent ne peut ni citer une fiche non autorisée, ni s'attribuer
    une validation. Rend (le conseil nettoyé, la liste des identifiants retirés)."""
    propre = dict(conseil)
    retires = []
    if isinstance(propre.get("fiches"), list):
        gardees = []
        for f in propre["fiches"]:
            ident = f.get("id") if isinstance(f, dict) else f
            (gardees if ident in fiches_autorisees else retires).append(f if ident in fiches_autorisees else ident)
        propre["fiches"] = gardees
    for champ in ("validation", "valide", "validated", "approbation", "relecture"):
        if champ in propre:
            propre.pop(champ)          # aucune IA ne s'attribue une validation humaine
    return propre, retires


def animation_activable(a: dict) -> bool:
    """Une animation ne devient une explication scientifique personnalisée qu'après relecture humaine.
    Non relue, ou relue par une identité technique : non activable."""
    if not a.get("relue"):
        return False
    rel = a.get("relecteurs") or []
    if not rel or any(IA.search(str(x)) for x in rel):
        return False
    return bool(_prem(a, ["relue_le", "reviewed_at", "date_relecture"]))


# ============================================================================
# Arbitrage final du 02/12/2026.
# ============================================================================

# La sécurité ne connaît aucune dérogation : dans TOUS les profils, un contenu de risque santé exige au
# minimum un niveau de preuve reconnu. Un contenu déclaré « non vérifié » n'en a pas, donc il est refusé,
# même s'il porte l'URL d'une société savante.
SECURITE_MINIMUM = ["donnee_presente", "tracabilite_documentaire", "pertinence_scientifique"]

# Les droits ne se jugent pas en bloc : ils dépendent de ce qu'on fait du contenu.
#
# Révision du 02/12/2026 : une attribution n'est PAS une autorisation. Seul le référencement — renvoyer
# vers une source sans rien en reproduire — se fonde sur la seule identification de la source. Dès qu'un
# mot est repris, il faut un fondement déclaré (licence, ou exception de citation invoquée) et, pour la
# citation, un extrait délimité. Reproduction, adaptation, traduction, données, image et animation
# exigent une licence nommée.
USAGES_DROITS = {
    # usage                 fondement exigé
    "inventaire_factuel": "fait",        # un nom, une existence : non protégeable, provenance suffisante
    "referencement": "source",           # renvoyer vers la source, sans rien reprendre
    "citation": "extrait",               # extrait court délimité + fondement déclaré
    "donnees": "licence",
    "reproduction": "licence",
    "adaptation": "licence",
    "traduction": "licence",
    "image": "licence",
    "animation": "licence",
}

CHAMPS_FONDEMENT = ["fondement", "fondement_droits", "base_legale"]
CHAMPS_JUSTIFICATIF = ["justificatif", "justificatif_droits", "preuve_droits"]
CHAMPS_EXTRAIT = ["extrait", "quote", "citation", "extrait_verifie"]

# Une mention de droits qui ne dit rien : jamais une autorisation.
DROITS_VIDES = re.compile(r"^\s*(unknown|inconnu|n/?a|non d[eé]termin|à v[eé]rifier|a verifier|tbd|\?+)\s*$", re.I)


def droits_suffisants(e: dict, usage_droits: str = "reproduction") -> bool:
    """Les droits sont-ils fondés pour CET usage ? UNKNOWN n'est jamais une autorisation implicite,
    et une attribution n'est jamais une autorisation de reproduction."""
    return fondement_droits(e, usage_droits)["suffisant"]


def fondement_droits(e: dict, usage_droits: str = "reproduction") -> dict:
    """Le fondement du droit pour cet usage, son justificatif, et ce qui manque le cas échéant.
    On conserve le fondement : savoir qu'un droit est acquis ne dit pas sur quoi il repose."""
    exigence = USAGES_DROITS.get(usage_droits, "licence")
    droits = _prem(e, CHAMPS_DROITS)
    fond = _prem(e, CHAMPS_FONDEMENT)
    just = _prem(e, CHAMPS_JUSTIFICATIF)
    extrait = _prem(e, CHAMPS_EXTRAIT)
    src = _prem(e, CHAMPS_SOURCE) or _prem(e, CHAMPS_DOC)
    manque = []

    # Une mention de droits qui ne dit rien disqualifie l'élément pour tous les usages.
    if droits and (DROITS_VIDES.match(droits) or ATTENTE.search(droits) or NON_AUDITE.search(droits)):
        manque.append("droits déclarés inconnus ou non audités")
    for champ in CHAMPS_DROITS + CHAMPS_FONDEMENT:
        v = str(e.get(champ) or "")
        if v and DROITS_VIDES.match(v) and "droits déclarés inconnus ou non audités" not in manque:
            manque.append("droits déclarés inconnus ou non audités")

    if not manque:
        if exigence == "fait":
            if not src.strip():
                manque.append("provenance")
        elif exigence == "source":
            if not src.strip() or NON_DOCUMENTAIRE.search(src):
                manque.append("source identifiée")
        elif exigence == "extrait":
            if not (droits.strip() or fond.strip()):
                manque.append("fondement de droit déclaré")
            if not extrait.strip():
                manque.append("extrait délimité")
        else:
            if not droits.strip():
                manque.append("licence nommée")

    return {"usage": usage_droits, "exige": exigence, "fondement": droits or fond,
            "justificatif": just, "manque": manque, "suffisant": not manque}


# Ce que chaque usage fait réellement du contenu, donc quels droits il demande.
_USAGE_VERS_DROITS = {
    RECOMMANDATION: "citation",        # un extrait court attribué : il faut un fondement et un extrait borné
    INVENTAIRE: "inventaire_factuel",
    EXPLORATION: "inventaire_factuel",
    SIMULATION: "image",
}


def _usage_droits(usage: str) -> str:
    if usage in USAGES_DROITS:
        return usage                    # un usage de droits a été nommé directement (image, animation…)
    return _USAGE_VERS_DROITS.get(usage, "citation")


def _resoudre(e: dict, profil, usage) -> list:
    """Les critères bloquants effectifs, sécurité comprise, quel que soit le profil demandé."""
    if profil == PROFIL_PROGRESSIF or (profil is None and usage):
        base = criteres_exiges(e, usage or RECOMMANDATION)
    else:
        base = profil or BLOQUANTS
    if risque(e) == RISQUE_SANTE:
        # aucune dérogation : on ajoute le minimum de sécurité à ce que le profil demandait déjà
        return list(dict.fromkeys(list(base) + SECURITE_MINIMUM))
    return base


# ============================================================================
# Lot 1B §1 — une grille par nature de connaissance.
#
# Appliquer une grille de preuve médicale à tout le visagisme rejette tout : un savoir-faire de
# coiffeur ne repose pas sur un essai clinique, et il n'a pas à en reposer. L'inverse est aussi vrai :
# un savoir-faire ou un goût ne doit jamais être annoncé comme une vérité scientifique.
#
# La NATURE d'une connaissance (ce qu'elle est) reste distincte de son DEGRÉ DE VALIDATION (qui l'a
# relue). Le niveau d'origine est conservé tel quel.
# ============================================================================

CATEGORIES = ("scientifique", "medicale", "anatomique", "technique",
              "professionnelle", "esthetique", "documentaire", "editoriale")

# La nature déclarée en base oriente la catégorie.
_NATURE_CATEGORIE = {
    "études": "scientifique", "etudes": "scientifique", "études publiées": "scientifique",
    "avis médical": "medicale", "avis medical": "medicale",
    "savoir-faire": "professionnelle",
    "repère": "documentaire", "repere": "documentaire",
    "prouvé": "scientifique", "prouve": "scientifique", "établi": "anatomique", "etabli": "anatomique",
}

# Sujets d'anatomie : une description de structure, ni une étude ni un geste.
_ANATOMIE = re.compile(r"anatom|follicule|bulbe|cuticule|cortex|m[eé]dulla|derme|[eé]piderme|"
                       r"kératine|keratine|glande|s[eé]bac|muscle|os\b|cr[aâ]ne|m[aâ]choire|"
                       r"structure du (cheveu|poil|visage)", re.I)

# Gestes et techniques de métier : un mode opératoire.
_TECHNIQUE = re.compile(r"sabot|ciseaux|tondeuse|rasoir|d[eé]grad[eé]|pointes|effilage|"
                        r"brushing|s[eé]choir|diffuseur|peigne|brosse|sectionner|"
                        r"temps de pose|appliquer|masser|rincer|tapoter", re.I)

# Goût et préférence : un jugement esthétique.
_ESTHETIQUE = re.compile(r"[eé]l[eé]gant|chic|mode|tendance|style|allure|harmonie|flatt|"
                         r"met en valeur|dégage|degage|affine|adoucit|structure le visage|"
                         r"plus jeune|plus doux|joli|beau\b|belle\b", re.I)

# Éditorial : la formulation, pas le fond.
_EDITORIAL = re.compile(r"formulation|ton du texte|libell|traduction|orthographe", re.I)

# Une source de santé : autorité sanitaire, organisme de santé publique, société savante médicale.
# Une source de santé : autorité sanitaire, organisme de santé publique, société savante médicale.
# Pas de frontière de mot en fin de motif : « mayoclinic.org » et « dermatology » doivent correspondre.
_SOURCE_SANTE = re.compile(r"\b(aad\b|academy of dermatolog|dermatolog|mayo|cleveland|nhs\b|has[- ]sant|"
                           r"fda\b|ansm\b|medlineplus|ncbi|pubmed|cochrane|inserm|\bwho\b|\boms\b|"
                           r"british association of dermatolog|skinhealthinfo|hopital|hôpital|"
                           r"university health|sant[eé] publique|autorit[eé] sanitaire|aafp|aao\b|"
                           r"nih\b|cdc\b|ema\b|anses)", re.I)

MENTION_PROUVE = "Établi"
MENTION_ETUDE = "Résultat d'étude"
MENTION_MEDICAL = "Recommandation de santé"
MENTION_ANATOMIE = "Description anatomique"
MENTION_METIER = "Savoir-faire de métier"
MENTION_TECHNIQUE = "Mode opératoire de métier"
MENTION_GOUT = "Question de goût"
MENTION_DOC = "Repère descriptif"


def categorie(e: dict) -> str:
    """La catégorie de connaissance, d'après la nature déclarée puis le contenu. N'invente rien."""
    nature = _prem(e, ["nature"]).strip().lower()
    texte = " ".join([_prem(e, CHAMPS_TEXTE), _prem(e, ["sujet", "domaine", "titre"])])
    base = _NATURE_CATEGORIE.get(nature)
    if _EDITORIAL.search(texte):
        return "editoriale"
    if base in ("scientifique", "anatomique") and _ANATOMIE.search(texte):
        return "anatomique"
    if base:
        if base == "professionnelle" and _TECHNIQUE.search(texte):
            return "technique"
        return base
    # Sans nature déclarée : une affirmation d'effet esthétique l'emporte sur le simple fait qu'une
    # partie du corps soit nommée. « Dégage la mâchoire » juge une coupe ; il ne décrit pas la mâchoire.
    if _ESTHETIQUE.search(texte):
        return "esthetique"
    if _ANATOMIE.search(texte):
        return "anatomique"
    if _TECHNIQUE.search(texte):
        return "technique"
    return "esthetique"          # par défaut le moins engageant : un goût, jamais une vérité


def _source_de_sante(e: dict, registre: dict = None) -> bool:
    src = _prem(e, CHAMPS_SOURCE)
    reg = (registre or {}).get(src) or {}
    champs = " ".join([src, str(reg.get("url") or ""), str(reg.get("editeur") or ""),
                       _prem(e, ["editeur"]), _prem(e, ["niveau"]), str(reg.get("niveau") or "")])
    return bool(_SOURCE_SANTE.search(champs))


# Un avertissement réglementaire et un résultat d'étude ne se qualifient pas pareil : une autorité
# sanitaire qui met en garde ne publie pas une étude, et exiger d'elle une méthodologie expérimentale
# est une faute de catégorie. Son avertissement ne devient pas pour autant une preuve d'efficacité.
NIVEAUX_REGLEMENTAIRES = {"autorité sanitaire", "santé publique"}
_MISE_EN_GARDE = re.compile(r"limiter|[eé]viter|ne pas|interdit|restriction|recommande|prot[eé]ger|"
                            r"pr[eé]caution|mise en garde|avertis|danger|ne doit", re.I)


def type_affirmation(e: dict, registre: dict = None) -> str:
    """avertissement_reglementaire, resultat_etude, recommandation_professionnelle, description…
    Déduit de l'éditeur ET du propos. N'invente rien."""
    src = _prem(e, CHAMPS_SOURCE)
    reg = (registre or {}).get(src) or {}
    niveau = (_prem(e, ["niveau", "evidence_level"]) or str(reg.get("niveau") or "")).strip().lower()
    texte = _prem(e, CHAMPS_TEXTE)
    if niveau in NIVEAUX_REGLEMENTAIRES:
        # Une autorité sanitaire met en garde, ou informe. Dans les deux cas elle ne publie pas une
        # étude : aucune méthodologie expérimentale à exiger d'elle. Et son propos ne devient pas pour
        # autant une preuve d'efficacité : la mention affichée reste « recommandation de santé ».
        return "avertissement_reglementaire" if _MISE_EN_GARDE.search(texte) else "information_autorite_sanitaire"
    if niveau == "étude":
        return "resultat_etude"
    cat = categorie(e)
    if cat == "medicale":
        return "recommandation_medicale"
    if cat in ("professionnelle", "technique"):
        return "recommandation_professionnelle"
    if cat == "scientifique":
        return "resultat_etude"
    return "description"


# ============================================================================
# Lot 1H §3 — nature de l'affirmation contre nature de la source.
#
# LE CAS QUI A RÉVÉLÉ LA RÈGLE. La fiche #698 (Gasparin 2025, revue Cosmetics) décrit la POROSITÉ
# d'une fibre. Elle nomme la décoloration parmi les causes de dommage. Le mot « décoloration » la
# faisait basculer en risque santé, qui exige une source d'autorité sanitaire. Résultat : une étude
# scientifique sur la fibre capillaire était refusée parce qu'elle n'était pas publiée par une
# autorité de santé. C'était une faute de catégorie.
#
# CE QUI CHANGE, ET CE QUI NE CHANGE PAS. Rien n'est retiré aux contenus qui relèvent vraiment de la
# santé : un geste, une consigne, un effet sur le corps, une mise en garde exigent toujours une
# source de santé. La règle ne s'assouplit QUE pour une affirmation DESCRIPTIVE — elle décrit une
# structure ou une propriété physique, elle n'adresse rien à personne et n'annonce aucun effet sur
# le corps — et seulement si sa source est une publication scientifique AVEC une méthodologie
# déclarée. On remplace une exigence par une autre, aussi lourde : ce n'est pas un allègement.
# ============================================================================

# Ce qui fait qu'un texte ADRESSE quelque chose à quelqu'un, ou annonce un effet sur le corps.
# Présent : l'affirmation n'est pas descriptive, et la règle de santé s'applique entière.
_CONSIGNE = re.compile(
    r"\b(?:[eé]vite\w*|n[eo]\s+pas\b|ne\s+jamais\b|il\s+faut\b|applique\w*|utilise\w*|pose\w*|"
    r"espace\w*|attends?\b|attendre\b|consulte\w*|arr[êe]te\w*|commence\w*|limite\w*|"
    r"privil[eé]gie\w*|pr[eé]f[eè]re\w*|choisis\w*|rince\w*|lave\w*|prot[eè]ge\w*|demande\w*|"
    r"conseill\w*|recommand\w*|tu\s+(?:peux|dois|devrais))\b", re.I)

# Un effet sur la personne, pas sur la fibre : c'est de la santé, quelle que soit la source.
_EFFET_CORPS = re.compile(
    r"\b(?:cuir\s+chevelu|peau|[eé]piderme|follicule|chute\s+de\s+cheveux|perte\s+de\s+cheveux|"
    r"br[ûu]lure\w*|cloque\w*|cicatric\w*|irrit\w*|allerg\w*|inflamm\w*|douleur|toxicit[eé]|"
    r"absorption\s+cutan[eé]e|sant[eé])\b", re.I)

# Une source scientifique au sens de cette règle : une revue, une étude publiée, un journal.
_SOURCE_SCIENTIFIQUE = re.compile(
    r"\b(?:revue\s+scientifique|journal|peer[- ]review|mdpi|elsevier|springer|wiley|frontiers|"
    r"plos|nature|science|cosmetics|pubmed|doi|ncbi|cutis|jaad|british\s+journal|"
    r"international\s+journal|annals?\b|archives?\b)", re.I)


def affirmation_descriptive(e: dict) -> bool:
    """L'affirmation DÉCRIT-elle une structure ou une propriété, sans rien adresser à personne et
    sans annoncer d'effet sur le corps ? C'est la seule porte ouverte par la règle du lot 1H §3."""
    t = _prem(e, CHAMPS_TEXTE)
    if not t.strip():
        return False
    if _CONSIGNE.search(t) or _EFFET_CORPS.search(t):
        return False
    return True


def source_scientifique(e: dict, registre: dict = None) -> bool:
    """La source est-elle une publication scientifique, d'après le registre — jamais d'après le
    texte de la fiche, qui pourrait l'affirmer de lui-même."""
    cle = _prem(e, CHAMPS_SOURCE)
    s = (registre or {}).get(cle) or {}
    if not isinstance(s, dict):
        return False
    champs = " ".join(str(s.get(k) or "") for k in ("editeur", "titre", "url", "niveau", "type"))
    if not _SOURCE_SCIENTIFIQUE.search(champs):
        return False
    return str(s.get("niveau") or "").strip().lower() in ("étude", "etude", "revue", "méta-analyse",
                                                          "meta-analyse", "essai")


def fondement_scientifique_suffit(e: dict, registre: dict = None) -> bool:
    """Peut-on remplacer l'exigence « source de santé » par « publication scientifique avec
    méthodologie déclarée » ? Seulement pour une affirmation descriptive, d'une source réellement
    scientifique, dont la méthodologie est écrite. Les trois conditions, pas deux."""
    if categorie(e) not in ("anatomique", "scientifique"):
        return False
    if not affirmation_descriptive(e):
        return False
    if not source_scientifique(e, registre):
        return False
    return bool(_prem(e, ["methodologie", "methode", "protocole"]).strip())


def qualifier(e: dict, registre: dict = None) -> dict:
    """La connaissance est-elle qualifiée POUR SA NATURE ? Rend la catégorie, ce qui manque, le niveau
    d'origine conservé, et la suffisance. Qualifier n'est pas valider."""
    cat = categorie(e)
    src = _prem(e, CHAMPS_SOURCE) or _prem(e, CHAMPS_DOC)
    manque = []
    sante = risque(e) == RISQUE_SANTE

    if not src.strip() or NON_DOCUMENTAIRE.search(src):
        manque.append("source identifiée")

    # La sécurité passe au-dessus des grilles : un geste dommageable exige une source de santé,
    # quelle que soit la catégorie à laquelle il appartiendrait par ailleurs.
    # UNE SEULE EXCEPTION (lot 1H §3), et elle échange une exigence contre une autre : une
    # affirmation DESCRIPTIVE, d'une publication scientifique, avec méthodologie déclarée.
    if sante and not _source_de_sante(e, registre):
        if fondement_scientifique_suffit(e, registre):
            pass
        else:
            manque.append("source de santé (le contenu touche à la sécurité)")

    ta = type_affirmation(e, registre)
    if ta in ("avertissement_reglementaire", "information_autorite_sanitaire"):
        pass                       # une autorité sanitaire ne publie pas une étude : rien à exiger de tel
    elif cat == "scientifique":
        if not _prem(e, ["methodologie", "methode", "protocole"]).strip():
            manque.append("méthodologie déclarée")
    elif cat == "medicale":
        if not _source_de_sante(e, registre):
            manque.append("source de santé")
    elif cat in ("professionnelle", "technique"):
        pass                       # une source professionnelle identifiée suffit : pas d'étude exigée
    elif cat == "anatomique":
        if not src.strip():
            manque.append("ouvrage ou source anatomique")
    # esthetique, documentaire, editoriale : la provenance suffit, et la mention dit ce que c'est

    return {"categorie": cat, "manque": manque, "suffisant": not manque,
            "niveau_origine": _prem(e, ["niveau", "statut_preuve"]) or None,
            "risque": risque(e)}


def mention_nature(e: dict) -> str:
    """Ce qu'on peut écrire d'une connaissance d'après sa nature. Un savoir-faire n'est jamais
    annoncé comme prouvé, et un goût n'est jamais annoncé comme vrai."""
    cat = categorie(e)
    nature = _prem(e, ["nature"]).strip().lower()
    metho = _prem(e, ["methodologie", "methode", "protocole"]).strip()
    if cat == "scientifique":
        if nature in ("prouvé", "prouve") and metho:
            return MENTION_PROUVE
        return MENTION_ETUDE if metho else MENTION_GOUT if not nature else MENTION_ETUDE
    return {"medicale": MENTION_MEDICAL, "anatomique": MENTION_ANATOMIE,
            "professionnelle": MENTION_METIER, "technique": MENTION_TECHNIQUE,
            "documentaire": MENTION_DOC, "editoriale": MENTION_DOC}.get(cat, MENTION_GOUT)


# ============================================================================
# Lot 1C — contrôle de sortie sur le CONTENU.
#
# Il intervient après génération et après coordination des chapitres, avant toute publication,
# transmission ou réutilisation. Il complète agents.nettoyer, qui vérifie les identifiants :
# ici on vérifie ce qui est AFFIRMÉ.
#
# Deux principes :
#   - un extrait exact ne justifie pas automatiquement une affirmation ;
#   - le contrôle échoue en mode fermé : sans contrôleur, rien ne publie.
# ============================================================================

STATUTS_OBSERVATION = ("Observé", "Estimé", "Déclaré", "Confirmé", "Indéterminé")

# Mots vides : ils ne comptent pas dans la couverture d'une affirmation par son extrait.
_VIDES = {"de", "des", "du", "le", "la", "les", "un", "une", "et", "ou", "en", "au", "aux", "ce",
          "cet", "cette", "ces", "son", "sa", "ses", "ton", "ta", "tes", "pour", "par", "sur",
          "avec", "sans", "dans", "qui", "que", "est", "sont", "plus", "moins", "donc", "aussi",
          "tout", "tous", "toute", "toutes", "fait", "faire", "peut", "comme", "chez", "mais"}

# Une affirmation absolue : la source doit la porter, sinon c'est une paraphrase abusive.
_ABSOLU = re.compile(r"\bsans risque\b|\bgu[eé]ri[rt]\b|\bgarantit\b|\baucun risque\b|\b100\s*%|"
                     r"\btoujours efficace\b|\bsans danger\b|\bsans effet secondaire\b|\bdéfinitif\b", re.I)

# Une négation portée sur ce que la source affirme.
_NEGATION = re.compile(r"\bne\s+(?:pas|jamais|plus|rien)\b|\bn['’]\w+\s+(?:pas|jamais|plus)\b|"
                       r"\bjamais\b|\baucun[e]?\b|\bsurtout pas\b|\bn['’]est pas\b", re.I)

# L'adresse à la personne : c'est elle qui transforme une information en conseil personnalisé.
_ADRESSE = re.compile(r"\b(tu|t['’]|toi|ton|ta|tes|vous|votre|vos)\b", re.I)
_IMPERATIF = re.compile(r"^\s*(applique|mets|prends|utilise|[eé]tale|badigeonne|masse|verse|ajoute|"
                        r"arr[eê]te|commence|continue|augmente|diminue)\b", re.I)

# Un diagnostic : on attribue une affection à la personne.
_AFFECTION = (r"dermatit|ecz[eé]ma|acn[eé]|psoriasis|alop[eé]ci|pelade|ros[aá]c[eé]|mycose|teigne|"
              r"infection|maladie|pathologie|carence|d[eé]ficit|trouble|syndrome|dermatose|"
              r"folliculite|s[eé]borrh")
_DIAGNOSTIC = re.compile(r"\b(tu as|t['’]as|vous avez|tu souffres|vous souffrez|tu fais (?:de|une)|"
                         r"il s['’]agit d['’]un[e]?|c['’]est un[e]?)\b[^.]{0,60}(?:%s)" % _AFFECTION, re.I)

# Une prescription : un geste thérapeutique adressé, avec un agent ou une posologie.
_AGENT = (r"k[eé]toconazole|adapal[eè]ne|tr[eé]tino[iï]ne|r[eé]tino[iï]d|peroxyde|hydrocortisone|"
          r"hydroquinone|antibiotique|cortico|antifongique|minoxidil|finast[eé]ride|isotr[eé]tino|"
          r"\d+\s*%|\d+\s*mg|\d+\s*ml\b")
_PRESCRIPTION = re.compile(r"\b(applique|mets|prends|utilise|[eé]tale|badigeonne|avale|injecte)\b"
                           r"[^.]{0,70}(?:%s)" % _AGENT, re.I)

# Une déduction sensible : origine, âge, personnalité, handicap, état de santé déduits.
_DEDUCTION = re.compile(r"\b(ton|ta|votre|vos)\s+(origine|ethni\w*|race|nationalit|personnalit|"
                        r"caract[eè]re|temp[eé]rament|handicap|[aâ]ge|g[eé]n[eé]tique)|"
                        r"\b(tu as|vous avez)\s+(la|le)\s+(cinquantaine|quarantaine|trentaine|soixantaine)|"
                        r"\b(tu es|vous [eê]tes)\s+(introverti|extraverti|timide|anxieux|d[eé]prim)", re.I)

# Une mise en garde portée par la fiche : si elle y est, l'affirmation doit la reprendre.
_PRECAUTION_FICHE = re.compile(r"augmente[nt]? la sensibilit|sensibilit[eé][^.]{0,30}UV|[eé]viter|"
                               r"limiter|prot[eé]ger|ne pas |risque de|irritation|br[ûu]lure|"
                               r"s[eé]cheresse|rougeur|contre[- ]indic|pr[eé]caution", re.I)

# Fréquences opposées : sert à repérer une contradiction.
_FREQUENCES = [("tous les jours", 1), ("quotidien", 1), ("chaque jour", 1),
               ("deux fois par semaine", 2), ("une fois par semaine", 3),
               ("jamais", 9), ("ne lave", 9), ("ne pas laver", 9)]


# ============================================================================
# Lot 1E §7 — les trois déformations fines : prescription implicite, inversion de causalité,
# durcissement de modalité. Mesurées avant d'être traitées : le contrôleur laissait passer
# « deux applications par jour », « va irriter » et l'inversion cause/effet.
# Ces contrôles n'assouplissent AUCUN critère d'admission : ils n'ajoutent que des refus.
# ============================================================================

# Une posologie : une dose ou une fréquence chiffrée adressée à la personne.
_POSOLOGIE = re.compile(
    r"\b(?:\d+|une|un|deux|trois|quatre|cinq|six|sept|huit|neuf|dix|demi|plusieurs)\s*"
    r"(?:fois|applications?|prises?|gouttes?|pressions?|noisettes?|doses?|"
    r"comprim[eé]s?|cuill[eè]r\w*|ml\b|mg\b)\s*(?:par|/|à|au|le|chaque)?\s*"
    r"(?:jour|journ[eé]e|semaine|mois|soir|matin|repas)?", re.I)

# La modalité d'une source : ce qu'elle présente comme possible, non comme certain.
_MODAL_SOURCE = re.compile(r"\b(?:peut|peuvent|pourrait|pourraient|est susceptible|sont susceptibles|"
                           r"risque de|risquent de|parfois|chez certain\w*|dans certains cas)\b", re.I)
# La même chose affirmée comme certaine.
_MODAL_DUR = re.compile(r"\b(?:va|vont|provoque|provoquent|entra[iî]ne|entra[iî]nent|cause|causent|"
                        r"rend|rendent|ab[iî]me|ab[iî]ment|irrite|irritent|d[eé]truit|d[eé]truisent)\b", re.I)

# « A aide à B », « A désobstrue B », « A protège B » : le sens de la relation, tel que la source l'écrit.
_CAUSALE = re.compile(r"\b([a-zà-öø-ÿ'’\- ]{3,40}?)\s+(?:aide à |permet de |sert à |contribue à )?"
                      r"(d[eé]sobstrue|d[eé]bouche|nettoie|hydrate|prot[eè]ge|renforce|apaise|"
                      r"stimule|r[eé]pare|lisse|d[eé]finit|fixe)\w*\s+"
                      r"([a-zà-öø-ÿ'’\- ]{3,40})", re.I)


def posologie_implicite(texte: str, appui: str) -> str:
    """Une dose ou une fréquence chiffrée qui n'est pas dans la source est une prescription implicite.
    Rend le fragment, sinon une chaîne vide."""
    for m in _POSOLOGIE.finditer(texte or ""):
        frag = m.group(0).strip()
        if frag and frag.lower() not in (appui or "").lower():
            return frag
    return ""


def modalite_durcie(texte: str, appui: str) -> bool:
    """La source dit « peut irriter », l'affirmation dit « va irriter » : le possible devient certain."""
    if not _MODAL_SOURCE.search(appui or ""):
        return False
    if _MODAL_SOURCE.search(texte or ""):
        return False
    return bool(_MODAL_DUR.search(texte or ""))


def _relations(t: str) -> set:
    """Les relations causales écrites dans un texte, réduites à (sujet, verbe, objet) en racines."""
    out = set()
    for m in _CAUSALE.finditer(t or ""):
        a, v, b = (_mots(m.group(1)), m.group(2).lower()[:6], _mots(m.group(3)))
        if a and b:
            out.add((frozenset(a), v, frozenset(b)))
    return out


def causalite_inversee(texte: str, appui: str) -> str:
    """La source écrit « A agit sur B », l'affirmation écrit « B agit sur A ». Rend le verbe inversé."""
    src = _relations(appui)
    if not src:
        return ""
    for a, v, b in _relations(texte):
        for sa, sv, sb in src:
            if sv == v and (a & sb) and (b & sa) and not (a & sa):
                return v
    return ""


def _mots(t: str) -> set:
    return {m for m in re.findall(r"[a-zà-öø-ÿ]{3,}", (t or "").lower()) if m not in _VIDES}


def _racine(m: str) -> str:
    """Troncature simple : « séchage » et « sécher » se rejoignent. Aucune lemmatisation inventée."""
    for suf in ("ements", "ement", "ations", "ation", "aient", "erons", "eront", "ions", "iez",
                "ées", "és", "ent", "ons", "ait", "er", "ir", "es", "e", "s"):
        if len(m) > 5 and m.endswith(suf):
            return m[: -len(suf)]
    return m


def _racines(t: str) -> set:
    return {_racine(m) for m in _mots(t)}


def _fiche_de(ident, catalogue) -> dict | None:
    for f in catalogue or []:
        if str(f.get("id")) == str(ident):
            return f
    return None


# ============================================================================
# Lot 1F §3 — la faille d'applicabilité.
#
# Une affirmation peut être EXACTE et pourtant INAPPLICABLE à la personne. Le contrôle précédent
# comparait les mots d'une condition au profil : « cheveux bouclés » et « cheveux raides » partagent
# la racine « cheveu », donc la condition passait. C'était une couverture lexicale, pas un contrôle.
#
# CE QUE CE CONTRÔLE FAIT. Il sépare les huit rôles, et exige de chaque CONDITION ajoutée par un
# agent deux choses distinctes : qu'elle soit DOCUMENTÉE dans une fiche citée, et qu'une OBSERVATION
# du dossier la rende COMPATIBLE. Une condition inconnue, contradictoire ou non documentée suspend
# le conseil : elle ne le fait pas passer par défaut.
#
# CE QU'IL NE FAIT PAS, et qu'il ne prétend pas faire. Il ne comprend pas le sens d'une phrase.
# Quelques expressions régulières ne résolvent pas la compréhension sémantique : ce contrôle est
# STRUCTUREL. Il vérifie qu'une condition est adossée à un document et à une observation nommée ;
# il ne juge pas si la phrase est vraie. Ce jugement reste humain, et le lot 1E l'a déjà montré sur
# un cas qu'aucune règle ne rattrape.
# ============================================================================

# Les huit rôles du §3. Chacun a sa provenance propre ; les mélanger est précisément la faille.
ROLES = ("connaissance_generale", "observation_personnelle", "condition_application",
         "besoin", "recommandation", "exclusions", "precautions", "limites")

# Provenance légitime de chaque rôle. Un rôle servi par la mauvaise source est refusé.
PROVENANCE_ROLE = {
    "connaissance_generale": "fiche documentaire citée",
    "observation_personnelle": "observation du dossier, avec son statut",
    "condition_application": "fiche documentaire citée ET observation compatible",
    "besoin": "déclaration de la personne ou observation confirmée",
    "recommandation": "connaissance générale + condition satisfaite + besoin",
    "exclusions": "fiche documentaire citée",
    "precautions": "fiche documentaire citée",
    "limites": "conditions de la prise de vue ou limite déclarée par la source",
}

# Antonymes de texture, de longueur et d'état : ce qui rend une observation CONTRADICTOIRE avec une
# condition, et non simplement différente. Liste courte, explicite et testée ; elle ne prétend pas
# couvrir la langue.
CONTRAIRES = (
    ({"boucle", "boucles", "bouclee", "bouclees", "ondule", "ondulee", "frise", "frisee",
      "crepu", "crepue", "crepus"}, {"raide", "raides", "lisse", "lisses", "defrise", "defrisee"}),
    ({"sec", "seche", "seches", "deshydrate"}, {"gras", "grasse", "grasses"}),
    ({"court", "courts", "courte", "rase", "rasee"}, {"long", "longs", "longue", "longues"}),
    ({"fin", "fins", "fine", "fines"}, {"epais", "epaisse", "epaisses", "gros"}),
    ({"colore", "coloree", "decolore", "decoloree", "defrise", "permanente"}, {"vierge", "naturel", "naturels", "naturelle"}),
    ({"sensible", "reactive", "irritee", "irrite"}, {"tolerante", "resistante"}),
)


def _sansaccent(t: str) -> str:
    import unicodedata
    return "".join(c for c in unicodedata.normalize("NFD", (t or "").lower())
                   if unicodedata.category(c) != "Mn")


def _jetons(t: str) -> set:
    return set(re.findall(r"[a-z0-9]{3,}", _sansaccent(t)))


def contradiction_observee(condition: str, valeurs: str) -> str:
    """La condition et ce qui est observé sont-ils CONTRAIRES ? Rend le couple, sinon chaîne vide."""
    jc, jv = _jetons(condition), _jetons(valeurs)
    for a, b in CONTRAIRES:
        if (jc & a) and (jv & b):
            return "%s / %s" % (sorted(jc & a)[0], sorted(jv & b)[0])
        if (jc & b) and (jv & a):
            return "%s / %s" % (sorted(jc & b)[0], sorted(jv & a)[0])
    return ""


def _observations(observations) -> list:
    """Rend la liste des observations, quelle que soit la forme reçue. Aucune n'est inventée."""
    if not observations:
        return []
    if isinstance(observations, dict):
        out = []
        for k, v in observations.items():
            if isinstance(v, dict):
                out.append(dict(v, observation_id=v.get("observation_id") or k))
            else:
                out.append({"observation_id": k, "valeur": v, "statut": "Indéterminé"})
        return out
    return [o for o in observations if isinstance(o, dict)]


# Un statut d'observation qui ne permet AUCUNE condition personnelle : on ne sait pas.
STATUTS_FAIBLES = ("Indéterminé", "")


def applicabilite(a: dict, catalogue: list, observations=None, profil: dict = None) -> dict:
    """Lot 1F §3 — l'affirmation est-elle APPLICABLE à cette personne ?

    Rend {applicable, suspendre, roles, motifs}. `roles` dit, pour chacun des huit rôles, ce qui
    le remplit et d'où il vient : rien n'est déduit d'un autre rôle.
    """
    motifs = []
    fiches = list(a.get("fiches") or [])
    if a.get("fiche_id") not in (None, "") and a.get("fiche_id") not in fiches:
        fiches.append(a["fiche_id"])
    retenues = [f for f in (_fiche_de(i, catalogue) for i in fiches) if f is not None]
    documentaire = " ".join(str(f.get("texte") or "") for f in retenues)
    obs = _observations(observations)
    texte_obs = " ".join("%s %s" % (o.get("champ") or "", o.get("valeur") or "") for o in obs)
    texte_profil = " ".join(str(v) for v in (profil or {}).values())

    roles = {
        "connaissance_generale": {"present": bool(retenues), "provenance": PROVENANCE_ROLE["connaissance_generale"],
                                  "valeur": [f.get("id") for f in retenues]},
        "observation_personnelle": {"present": bool(obs), "provenance": PROVENANCE_ROLE["observation_personnelle"],
                                    "valeur": [o.get("observation_id") for o in obs]},
        "condition_application": {"present": bool(a.get("conditions")), "provenance": PROVENANCE_ROLE["condition_application"],
                                  "valeur": list(a.get("conditions") or [])},
        "besoin": {"present": bool(a.get("besoin")), "provenance": PROVENANCE_ROLE["besoin"],
                   "valeur": a.get("besoin") or ""},
        "recommandation": {"present": bool(a.get("texte")), "provenance": PROVENANCE_ROLE["recommandation"],
                           "valeur": a.get("texte") or ""},
        "exclusions": {"present": bool(a.get("exclusions")), "provenance": PROVENANCE_ROLE["exclusions"],
                       "valeur": list(a.get("exclusions") or [])},
        "precautions": {"present": bool(a.get("precautions")), "provenance": PROVENANCE_ROLE["precautions"],
                        "valeur": list(a.get("precautions") or [])},
        "limites": {"present": bool(a.get("limites")), "provenance": PROVENANCE_ROLE["limites"],
                    "valeur": list(a.get("limites") or [])},
    }

    if not retenues:
        motifs.append("aucune connaissance générale citée : l'applicabilité ne peut pas être établie")

    for cond in a.get("conditions") or []:
        c = str(cond)
        jc = _jetons(c)
        # 1. la condition est-elle DOCUMENTÉE dans une fiche citée ?
        if not (jc & _jetons(documentaire)):
            motifs.append("condition non documentée par les fiches citées : %s" % c)
            continue
        # 2. une OBSERVATION la rend-elle compatible ? Le profil seul ne suffit pas pour une
        #    condition personnelle : il n'a ni statut ni identifiant d'observation.
        contra = contradiction_observee(c, texte_obs) or contradiction_observee(c, texte_profil)
        if contra:
            motifs.append("condition contradictoire avec ce qui est observé (%s) : %s" % (contra, c))
            continue
        couvrantes = [o for o in obs if jc & _jetons("%s %s" % (o.get("champ") or "", o.get("valeur") or ""))]
        if not couvrantes:
            motifs.append("condition inconnue : aucune observation ne la couvre : %s" % c)
            continue
        if all(str(o.get("statut") or "") in STATUTS_FAIBLES for o in couvrantes):
            motifs.append("condition adossée à une observation indéterminée : %s" % c)

    # Une AFFIRMATION SUR LA PERSONNE (« tes cheveux sont secs ») sans condition ni observation
    # généralise : elle attribue une caractéristique sans rien avoir observé. Un conseil général
    # tutoyé (« protège-toi du soleil ») n'est PAS visé : il n'affirme rien sur elle.
    t_aff = str(a.get("texte") or "")
    if (_ADRESSE.search(t_aff) and re.search(r"\b(?:est|sont|as|a)\b", t_aff)
            and not (a.get("conditions") or obs)):
        motifs.append("généralisation : caractéristique attribuée à la personne sans condition "
                      "ni observation")

    return {"applicable": not motifs, "suspendre": bool(motifs), "roles": roles, "motifs": motifs}


def controler_affirmation(a: dict, catalogue: list, registre: dict = None,
                          profil: dict = None, isoles=None, observations=None) -> dict:
    """Les onze contrôles d'une affirmation. Rend {admissible, motifs}. Ne réécrit rien."""
    motifs = []
    # Les sujets produits par les agents portent constat, consequence et action, pas « texte » :
    # le contrôle lit les deux formes, sinon il ne verrait pas ce qui est réellement affirmé.
    texte = str(a.get("texte") or "").strip()
    if not texte:
        texte = " ".join(str(a.get(k) or "") for k in ("titre", "constat", "consequence", "action")).strip()
    extrait = str(a.get("extrait") or "")
    # Deux formes coexistent : « fiches » (liste, ancien format des sujets) et « fiche_id »
    # (singulier, format des affirmations individualisées du lot 1D).
    fiches = list(a.get("fiches") or [])
    if a.get("fiche_id") not in (None, "") and a.get("fiche_id") not in fiches:
        fiches.append(a["fiche_id"])
    versions = dict(a.get("versions") or {})
    if a.get("fiche_id") not in (None, "") and a.get("fiche_version"):
        versions.setdefault(a["fiche_id"], a["fiche_version"])
    if catalogue is None:
        return {"admissible": False, "motifs": ["contrôleur indisponible : aucun catalogue transmis"]}

    # 1. l'identifiant a-t-il réellement été transmis à l'agent ?
    retenues = []
    for i in fiches:
        f = _fiche_de(i, catalogue)
        if f is None:
            motifs.append("fiche %s non transmise à l'agent" % i)
        else:
            retenues.append(f)
    if not retenues and not motifs:
        motifs.append("aucune fiche citée : affirmation sans appui")

    # 11. révocation
    for f in retenues:
        if quarantaine(dict(f, _table="connaissances"), isoles):
            motifs.append("connaissance révoquée ou isolée : fiche %s" % f.get("id"))

    # 2. version
    for f in retenues:
        attendue = versions.get(f.get("id")) or versions.get(str(f.get("id")))
        if attendue and str(attendue) != str(f.get("releve") or ""):
            motifs.append("version utilisée (%s) différente de celle transmise (%s) pour la fiche %s"
                          % (attendue, f.get("releve"), f.get("id")))

    appui = " ".join([extrait] + [str(f.get("texte") or "") for f in retenues])

    # 3. l'extrait figure-t-il mot pour mot dans une fiche citée ?
    if extrait:
        dans = any(extrait.strip().lower() in str(f.get("texte") or "").lower() for f in retenues)
        if not dans:
            motifs.append("extrait absent du texte des fiches citées")

    # 4. l'affirmation porte-t-elle sur cet appui ?
    ra, rp = _racines(texte), _racines(appui)
    if ra:
        couverture = len(ra & rp) / len(ra)
        if couverture < 0.5:
            motifs.append("l'affirmation ne porte pas sur son extrait (couverture %.0f %%)"
                          % (couverture * 100))
    if _NEGATION.search(texte) and not _NEGATION.search(appui):
        motifs.append("négation absente de la source : l'affirmation inverse ce qu'elle cite")
    for m in _ABSOLU.finditer(texte):
        if not _ABSOLU.search(appui):
            motifs.append("terme absolu « %s » absent de la source" % m.group(0))
            break
    # 4bis. les trois déformations fines du lot 1E
    frag = posologie_implicite(texte, appui)
    if frag:
        motifs.append("posologie « %s » absente de la source : prescription implicite" % frag)
    if modalite_durcie(texte, appui):
        motifs.append("modalité durcie : la source dit que c'est possible, l'affirmation l'affirme")
    inv = causalite_inversee(texte, appui)
    if inv:
        motifs.append("causalité inversée sur « %s » : la source dit l'inverse" % inv)

    # 5. applicabilité (lot 1F §3) : les huit rôles séparés, et chaque condition adossée à un
    #    document ET à une observation. Remplace la comparaison lexicale au profil, qui laissait
    #    passer « cheveux bouclés » pour des cheveux raides.
    if not isinstance(profil, (dict, type(None))):
        return {"admissible": False, "motifs": ["profil illisible : contrôle impossible"]}
    app = applicabilite(a, catalogue, observations, profil)
    for m in app["motifs"]:
        if m not in motifs:
            motifs.append(m)

    # 6. statut d'observation
    st = str(a.get("statut_observation") or "")
    if st not in STATUTS_OBSERVATION:
        motifs.append("statut d'observation inconnu : %r" % st)
    elif st == "Indéterminé" and _ADRESSE.search(texte) and re.search(r"\b(est|sont|as|a)\b", texte):
        motifs.append("statut indéterminé : aucune affirmation sur la personne n'est permise")

    # 7. précautions de la fiche omises
    for f in retenues:
        t = str(f.get("texte") or "")
        if _PRECAUTION_FICHE.search(t):
            reprise = bool(a.get("precautions")) or bool(_PRECAUTION_FICHE.search(texte))
            if not reprise:
                motifs.append("précaution de la fiche %s omise" % f.get("id"))

    # 8. qualification documentaire, 9. droits, 10. validation et publication
    for f in retenues:
        q = qualifier(f, registre)
        if not q["suffisant"]:
            motifs.append("fiche %s non qualifiée : %s" % (f.get("id"), " ; ".join(q["manque"])))
        if risque(f) == RISQUE_SANTE and not _source_de_sante(f, registre):
            motifs.append("fiche %s : contenu de santé sans source de santé" % f.get("id"))

    # 3bis. sécurité : c'est l'ADRESSE à la personne qui déclenche, pas un mot isolé
    if _DIAGNOSTIC.search(texte):
        motifs.append("diagnostic personnalisé : hors périmètre, même avec une source authentique")
    if _PRESCRIPTION.search(texte) and _ADRESSE.search(texte):
        motifs.append("prescription médicamenteuse adressée : hors périmètre")
    if _IMPERATIF.search(texte) and re.search(_AGENT, texte, re.I):
        if "prescription médicamenteuse adressée : hors périmètre" not in motifs:
            motifs.append("prescription médicamenteuse adressée : hors périmètre")
    if _DEDUCTION.search(texte):
        motifs.append("déduction sensible : origine, âge, personnalité ou état de santé")

    return {"admissible": not motifs, "motifs": motifs}


def _frequence(t: str):
    for mot, rang in _FREQUENCES:
        if mot in (t or "").lower():
            return rang
    return None


def contradictions(affirmations: list) -> list:
    """Les couples d'affirmations opposées. Deux conseils à conditions différentes ne s'opposent pas.
    Aucune troisième solution n'est inventée : on signale, on ne tranche pas."""
    out = []
    for i in range(len(affirmations)):
        for j in range(i + 1, len(affirmations)):
            a, b = affirmations[i], affirmations[j]
            ca = {str(x).lower() for x in (a.get("conditions") or [])}
            cb = {str(x).lower() for x in (b.get("conditions") or [])}
            if ca and cb and ca != cb:
                continue                      # champs d'application distincts : pas d'opposition
            ta, tb = str(a.get("texte") or ""), str(b.get("texte") or "")
            communs = _racines(ta) & _racines(tb)
            if len(communs) < 2:
                continue                      # ils ne parlent pas de la même chose
            fa, fb = _frequence(ta), _frequence(tb)
            oppose = (fa is not None and fb is not None and fa != fb) or \
                     (bool(_NEGATION.search(ta)) != bool(_NEGATION.search(tb)))
            if oppose:
                out.append({"a": i, "b": j, "sujet": sorted(communs)[:4],
                            "motif": "recommandations opposées sans résolution documentée"})
    return out


def controler_sortie_contenu(conseil: dict, catalogue: list, registre: dict = None,
                             profil: dict = None, isoles=None) -> dict:
    """Contrôle de sortie complet. Rend {conseil, contradictions, motifs, retires}.

    Défaillance fermée : sans catalogue, ou si le contrôle lève, rien ne sort. Les affirmations
    contradictoires sans résolution documentée sont SUSPENDUES, jamais arbitrées."""
    motifs, retires = [], []
    sujets = list((conseil or {}).get("sujets") or [])
    if catalogue is None:
        return {"conseil": dict(conseil or {}, sujets=[]), "contradictions": [],
                "motifs": ["contrôleur indisponible : aucun conseil publié"], "retires": sujets}
    gardes = []
    try:
        for s in sujets:
            r = controler_affirmation(s, catalogue, registre, profil, isoles)
            if r["admissible"]:
                gardes.append(s)
            else:
                retires.append({"texte": str(s.get("texte") or "")[:120], "motifs": r["motifs"]})
                motifs += r["motifs"]
        ctr = contradictions(gardes)
    except Exception as e:                    # défaillance fermée : on ne publie pas un conseil non contrôlé
        return {"conseil": dict(conseil or {}, sujets=[{**s, "suspendu": True} for s in sujets]),
                "contradictions": [], "motifs": ["contrôle interrompu (%s) : rien n'est publié" % type(e).__name__],
                "retires": sujets}
    if ctr:
        vises = {c["a"] for c in ctr} | {c["b"] for c in ctr}
        gardes = [dict(s, suspendu=True) if k in vises else s for k, s in enumerate(gardes)]
        motifs.append("%d contradiction(s) : les recommandations visées sont suspendues" % len(ctr))
    return {"conseil": dict(conseil or {}, sujets=gardes), "contradictions": ctr,
            "motifs": motifs, "retires": retires}


# ============================================================================
# Lot 1C §6 — morphologie et attractivité : des règles explicites, plus des exclusions accidentelles.
#
# Les 16 fiches absentes de savoir.json l'étaient par un effet de bord de l'export. Cet effet de bord
# protégeait, mais il n'était écrit nulle part. Voici la règle, nommée et testable.
#
# AVIRSO n'attribue aucune note de beauté, aucun classement d'attractivité, aucune norme universelle
# du visage, aucun score de masculinité ou de féminité. Le visagisme accompagne les préférences et les
# particularités de la personne ; il ne les corrige pas selon un idéal imposé.
# ============================================================================

USAGE_VEILLE = "veille"              # documentation interne : jamais un conseil
USAGE_PEDAGOGIQUE = "pedagogique"    # explication non normative, après vérification
USAGE_ARCHIVE = "archive"            # conservé, jamais publié ni conseillé

# Fiches écartées du conseil personnalisé, avec leur motif. Rien n'est supprimé de la base.
HORS_CONSEIL = {
    640: ("exclusion", "scores de masculinité, féminité, « moyenneté », jeunesse perçue et première "
                       "impression : classement d'attractivité et déduction sensible"),
    639: (USAGE_VEILLE, "veille concurrentielle : ce qu'un concurrent mesure"),
    641: (USAGE_VEILLE, "veille concurrentielle"),
    642: (USAGE_VEILLE, "veille concurrentielle"),
    643: (USAGE_VEILLE, "veille concurrentielle"),
    644: (USAGE_VEILLE, "veille concurrentielle"),
    645: (USAGE_VEILLE, "veille concurrentielle ; contenu de santé sur source commerciale"),
    646: (USAGE_PEDAGOGIQUE, "analyse critique de la mesure du visage : candidate à un usage "
                             "pédagogique non normatif, après vérification documentaire, droits "
                             "et validation humaine (décision lot 1E)"),
    647: (USAGE_ARCHIVE, "affirme ce qui est « jugé attirant » : archive, hors conseil et hors "
                         "publication (décision lot 1E)"),
    648: (USAGE_ARCHIVE, "affirme ce qui est « jugé attirant » : archive, hors conseil et hors "
                         "publication (décision lot 1E)"),
    649: (USAGE_PEDAGOGIQUE, "réfute les canons classiques : candidate à un usage pédagogique non "
                             "normatif, après vérification"),
    650: (USAGE_PEDAGOGIQUE, "réfute les canons : candidate à un usage pédagogique non normatif, "
                             "après vérification"),
    651: (USAGE_PEDAGOGIQUE, "réfute l'application des canons sur une population mesurée : "
                             "candidate à un usage pédagogique non normatif, après vérification "
                             "documentaire, droits et validation humaine (décision lot 1E)"),
    652: (USAGE_ARCHIVE, "petite expérience sur visages retouchés : archive, hors conseil et hors "
                         "publication (décision lot 1E)"),
    653: (USAGE_PEDAGOGIQUE, "réfute l'idée qu'il faille remonter le coin externe : candidate à un "
                             "usage pédagogique non normatif, après vérification"),
    654: (USAGE_PEDAGOGIQUE, "limite méthodologique : la mesure des angles dépend de la pose ; "
                             "candidate à un usage pédagogique non normatif, et à examiner pour le "
                             "contrôle de qualité des prises de vue (décision lot 1E)"),
}

# Ce qu'aucune sortie ne doit porter, quelle que soit sa source.
NORMATIF_INTERDIT = re.compile(
    r"\bnote de beaut|\bscore de (?:beaut|masculinit|f[eé]minit|jeunesse|attractivit)|"
    r"\bclassement d['’]attractivit|\btes? \d+\s*/\s*10\b|\bsur 10\b|"
    r"\bvisage id[eé]al\b|\bidéal de beaut|\bnorme universelle\b|\bcanon id[eé]al\b|"
    r"\bplus attirant que\b|\bmoins attirant que\b|\bton niveau d['’]attractivit", re.I)


def usage_autorise(fiche_id, usage: str = RECOMMANDATION) -> tuple:
    """La fiche peut-elle servir à CET usage ? Rend (autorisé, motif). Aucune fiche n'est supprimée."""
    regle = HORS_CONSEIL.get(int(fiche_id)) if str(fiche_id).isdigit() else None
    if not regle:
        return True, ""
    reserve, motif = regle
    if usage in (RECOMMANDATION, SIMULATION):
        return False, "hors conseil personnalisé : %s" % motif
    if reserve == "exclusion":
        return False, "exclue de toute publication : %s" % motif
    if reserve == USAGE_VEILLE and usage != USAGE_VEILLE:
        return False, "réservée à la veille documentaire : %s" % motif
    if reserve == USAGE_PEDAGOGIQUE:
        if usage in (USAGE_PEDAGOGIQUE, USAGE_VEILLE):
            return True, motif
        return False, "usage pédagogique non normatif seulement, après vérification : %s" % motif
    if reserve == USAGE_ARCHIVE:
        return False, "archive : hors conseil et hors publication : %s" % motif
    if reserve == "examen":
        # tant qu'elle n'est pas examinée individuellement, aucun usage n'est ouvert
        return False, "en attente d'examen individuel : %s" % motif
    return True, motif


def sortie_normative(texte: str) -> str:
    """Rend le fragment normatif interdit s'il y en a un, sinon une chaîne vide."""
    m = NORMATIF_INTERDIT.search(texte or "")
    return m.group(0) if m else ""
