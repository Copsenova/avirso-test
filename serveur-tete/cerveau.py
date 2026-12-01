# Trame visagiste (1/12) : la recherche dans le deuxième cerveau AVIRSO est faite par le CODE, pas par le modèle.
# 1. profil()        : ce que l'analyste a vu, ramené à quelques traits (texture, barbe, carnation, peau, forme, réponses).
# 2. fiches_pour()   : pour un chapitre, les fiches de la bibliothèque (savoir.json, exportée de beaute.db) qui s'appliquent à CETTE personne,
#                      les plus solides d'abord ; une fiche écrite pour une autre texture, ou pour un trait qui ne se voit pas, n'est pas envoyée.
# 3. coupes_pour()   : les coupes compatibles avec sa texture, sans celles qui demandent de lisser ou défriser des cheveux bouclés ou crépus.
# 4. controler_*()   : chaque phrase rédigée doit citer une fiche reçue et en recopier un extrait exact ; sinon elle est retirée.
# Module pur (aucun appel réseau) : testé par test_cerveau.py.
import re

NATURE_RANG = {"établi": 0, "prouvé": 0, "avis médical": 1, "études publiées": 2, "études": 2, "repère": 3, "savoir-faire": 4, "hypothèse": 5, "tendance": 6}
ENCYCLOPEDIE = re.compile(r"wikipedia|britannica", re.I)
TEXTURES = {"raides": "lisse", "lisses": "lisse", "ondulés": "ondule", "bouclés": "boucle", "crépus": "crepu"}
MOTS_TEXTURE = {"crepu": r"crépu|crepu|afro|\b4[abc]?\b|coily|frisé", "boucle": r"boucl|\b3[abc]\b|curl", "ondule": r"ondul|\b2[abc]\b|wav",
                "lisse": r"\blisses?\b|\braides?\b|\b1[abc]\b|straight"}
CARNATIONS_FONCEES = {"mate", "foncée", "très foncée"}
# sujets qui ne valent que si le trait se voit ou si la personne en parle (sinon on n'en parle pas : pas de conseil sans observation)
CONDITIONS = {
    "Vitiligo": lambda p: "vitiligo" in p["texte"],
    "Albinisme": lambda p: "albinis" in p["texte"],
    "Actifs anti-acné": lambda p: _vu(r"bouton|acn|imperfection", p["texte"]) or p["reponses"].get("peau") == "boutons",
    "Rétinoïdes et rétinol": lambda p: _vu(r"bouton|acn|imperfection|taches? (brun|pigment)", p["texte"]),
    "Rougeurs et chaleur": lambda p: p["rougeurs"] or p["reponses"].get("peau") == "sensible",
    "Taches de rousseur": lambda p: p["rousseur"],
    "Sport et peau": lambda p: p["reponses"].get("sport") in ("souvent", "parfois", None),
    "Sport et cheveux": lambda p: p["reponses"].get("sport") in ("souvent", "parfois", None),
    "Peau grasse": lambda p: _vu(r"brill|gras", p["peau_texte"]) or p["reponses"].get("peau_type") in ("grasse", "mixte"),
    "Peau sèche": lambda p: _vu(r"sèche|sech|desquam|squam", p["peau_texte"]) or p["reponses"].get("peau_type") in ("seche", "mixte"),
    "Poils incarnés": lambda p: p["barbe"] or p["reponses"].get("peau") in ("boutons",) or p["reponses"].get("rasage") == "boutons",
    "Cheveux et barbe blancs": lambda p: p["blancs"],
    "Faux cils": lambda p: "maquillage" in p["objectifs"],
    "Maquillage des peaux foncées": lambda p: "maquillage" in p["objectifs"] and p["carnation"] in CARNATIONS_FONCEES,
    "Peaux foncées et noires": lambda p: p["carnation"] in CARNATIONS_FONCEES,
    "Coiffures protectrices": lambda p: p["texture"] in ("crepu", "boucle"),
    "Locks": lambda p: p["texture"] in ("crepu", "boucle"),
    "Définir ses boucles": lambda p: p["texture"] in ("crepu", "boucle", "ondule"),
    "Niveaux de couleur (coloration)": lambda p: "coloration" in p["chimique"] or "decoloration" in p["chimique"] or "couleur" in p["texte_reponses"],
}
# une coupe dont le rendu demande des cheveux lissés (fer, défrisage) ou un produit chimique : jamais proposée sur cheveux bouclés ou crépus
# boucles lâches (type 2-3) : ce n'est pas la texture d'un cheveu crépu (type 4) ; une coupe qui les dessine ne lui est pas proposée
BOUCLES_LACHES = re.compile(r"curl|wav|springy", re.I)
COILS = re.compile(r"coil|afro|kink|twist|braid|loc|knot|cornrow|waves", re.I)
LISSAGE = re.compile(r"straight hair|straightened|silk press|slicked straight|smooth and glossy|wet-look|jheri|relaxed", re.I)
MAX_FICHES = 14


def _vu(rx: str, texte: str) -> bool:
    """Le trait est-il décrit ? « sans brillance », « pas de boutons », « aucune rougeur » ne comptent pas."""
    t = re.sub(r"\b(sans|pas de|pas d’|pas d'|aucune?|ni)\s+[\wàâçéèêëîïôûùüÿœ’']+", " ", str(texte or "").lower())
    return bool(re.search(rx, t))


def _txt(x) -> str:
    return str(x or "").strip().lower()


def profil(description, reponses=None) -> dict:
    d = description if isinstance(description, dict) else {}
    ch, ba, pe = (d.get(k) if isinstance(d.get(k), dict) else {} for k in ("cheveux", "barbe", "peau"))
    r = reponses if isinstance(reponses, dict) else {}
    chim = r.get("chimique") or []
    chim = chim if isinstance(chim, list) else [chim]
    tout = " ".join(str(v) for v in [*ch.values(), *ba.values(), *pe.values()]).lower()
    return {"texture": TEXTURES.get(_txt(ch.get("texture"))), "type_boucle": _txt(ch.get("type_boucle")),
            "barbe": _txt(ba.get("presence")) in ("naissante", "courte", "moyenne", "longue"),
            # 1/12 soir : trous dans la barbe et cheveux dégarnis, d'après ce que l'analyste a vu (jamais deviné)
            "barbe_clairsemee": bool(re.search(r"clairsem|trou|épars|epars|irréguli|irreguli|peu dense|zones? sans poils", _txt(ba.get("densite")))),
            "degarni": bool(re.search(r"recul|dégarn|degarn|golfe|calvitie|clairsem|tonsure", _txt(ch.get("ligne_frontale")) + " " + _txt(ch.get("dessus")))),
            "blancs": _txt(ba.get("poils_blancs")) == "oui" or bool(re.search(r"gris|blanc|poivre", _txt(ch.get("couleur")))),
            "carnation": _txt(pe.get("carnation")), "sous_ton": _txt(pe.get("sous_ton")),
            "rousseur": _txt(pe.get("taches_de_rousseur")) not in ("", "aucune", "indéterminé"),
            "rougeurs": _txt(pe.get("rougeurs")) not in ("", "aucune", "indéterminé") and not _txt(pe.get("rougeurs")).startswith("indéterminé"),
            "peau_texte": " ".join(str(pe.get(k, "")) for k in ("aspect_visible", "grain")).lower(),
            "forme": _txt((d.get("visage") or {}).get("forme")) if isinstance(d.get("visage"), dict) else "",
            "objectifs": [o for o in (r.get("objectifs") or []) if isinstance(o, str)],
            "chimique": [str(c) for c in chim], "reponses": r, "texte": tout,
            "texte_reponses": (str(r.get("message", "")) + " " + " ".join(str(v) for v in r.values() if isinstance(v, str))).lower()}


def textures_de(fiche: dict) -> set:
    t = " ".join(str(fiche.get(k, "")) for k in ("sujet", "titre", "texte")).lower()
    return {k for k, rx in MOTS_TEXTURE.items() if re.search(rx, t)}


def nature(fiche: dict) -> str:
    """Nature affichée : une encyclopédie n'est jamais « établi » ni « avis médical » (correction de l'audit du 1/12)."""
    n = str(fiche.get("nature", "")).strip()
    return "Repère" if ENCYCLOPEDIE.search(str(fiche.get("source", ""))) and NATURE_RANG.get(n.lower(), 9) < 3 else n


def applicable(fiche: dict, p: dict) -> bool:
    cond = CONDITIONS.get(fiche.get("sujet"))
    if cond and not cond(p):
        return False
    tex = textures_de(fiche)
    if tex and p["texture"] and p["texture"] not in tex:      # fiche écrite pour une autre texture
        return False
    if tex and not p["texture"] and len(tex) == 1:             # texture inconnue : pas de fiche propre à une seule texture
        return False
    return True


def _score(fiche: dict, p: dict) -> tuple:
    mots = set(re.findall(r"[a-zàâçéèêëîïôûùüÿœ]{5,}", p["texte"]))
    corps = (str(fiche.get("titre", "")) + " " + str(fiche.get("texte", ""))).lower()
    propre = 1 if p["texture"] and p["texture"] in textures_de(fiche) else 0
    vu = 1 if fiche.get("sujet") in CONDITIONS else 0      # sujet retenu parce que le trait se voit : il passe devant
    return (-vu, -propre, NATURE_RANG.get(nature(fiche).lower(), 9), -sum(1 for m in mots if m in corps), fiche.get("id", 0))


def fiches_pour(cid: str, p: dict, catalogue: list, sujets: dict) -> list:
    """Fiches de la bibliothèque pour ce chapitre et cette personne, les plus proches et les plus solides d'abord."""
    connus = set().union(*sujets.values())
    L = [f for f in catalogue if (f.get("sujet") in sujets.get(cid, set()) or f.get("sujet") not in connus) and applicable(f, p)]
    L.sort(key=lambda f: _score(f, p))
    # un sujet ne doit pas tout prendre : on prend d'abord la meilleure fiche de chaque sujet, puis la deuxième, etc.
    par, ordre = {}, []
    for f in L:
        par.setdefault(f.get("sujet"), []).append(f)
    while any(par.values()):
        for k in list(par):
            if par[k]:
                ordre.append(par[k].pop(0))
    L = ordre
    return [{"id": f["id"], "sujet": f.get("sujet", ""), "titre": f.get("titre", ""), "texte": f.get("texte", ""), "nature": nature(f),
             "niveau": f.get("niveau", ""), "source": f.get("source", "")} for f in L[:MAX_FICHES]]


# barbes qui demandent une pousse pleine et régulière (joues comprises) : pas proposées sur une barbe clairsemée
BARBES_PLEINES = {"barbe_moyenne", "barbe_longue", "barbe_garibaldi", "barbe_ducktail", "barbe_verdi", "barbe_viking", "barbe_bandholz",
                  "barbe_boxed", "barbe_tressee", "collier", "collier_fin", "moustache_walrus", "favoris"}
# coupes qui demandent du volume et de la densité sur le dessus ou dégagent un front reculé
VOLUME_DESSUS = re.compile(r"pompadour|quiff|high top|slick|flat top|tall|big volume|voluminous|xxl", re.I)


def barbes_pour(cat: dict, p: dict) -> list:
    """Barbes possibles : sur une barbe clairsemée, aucune qui demande une pousse pleine."""
    return [b for b in cat.get("barbes", []) if not (p.get("barbe_clairsemee") and b["id"] in BARBES_PLEINES)]


def coupes_pour(cat: dict, p: dict) -> list:
    """Coupes compatibles avec la texture ; sur cheveux bouclés ou crépus, aucune coupe qui demande un lissage, sauf si la personne dit en faire."""
    lisse_assume = bool({"lissage", "defrisage"} & set(p["chimique"])) or bool(re.search(r"liss|défris|defris", p["texte_reponses"]))
    out = []
    for c in cat.get("coupes", []):
        if p["texture"] and c.get("textures") and p["texture"] not in c["textures"]:
            continue
        if p["texture"] in ("crepu", "boucle") and LISSAGE.search(c.get("description", "")) and not lisse_assume:
            continue
        if p["texture"] == "crepu" and BOUCLES_LACHES.search(c.get("description", "")) and not COILS.search(c.get("description", "")):
            continue
        if p.get("degarni") and VOLUME_DESSUS.search(c.get("id", "") + " " + c.get("description", "")):
            continue
        out.append(c)
    return out


# ------------------------------------------------------------------ contrôle des citations
def _norme(t: str) -> str:
    return re.sub(r"\s+", " ", re.sub(r"[’'`]", "’", str(t or "")).replace("« ", "«").replace(" »", "»")).strip().lower()


def appui_valide(appui, fiche_id, autorises: dict) -> bool:
    """L'extrait recopié doit faire au moins 4 mots et se trouver mot pour mot dans la fiche citée (reçue pour ce chapitre)."""
    f = autorises.get(fiche_id) if isinstance(fiche_id, int) else None
    a = _norme(appui).strip(" .…«»\"")
    return bool(f) and len(a.split()) >= 4 and a in _norme(f["titre"] + " " + f["texte"])


def fiche_valide(fiche_id, autorises: dict) -> bool:
    return isinstance(fiche_id, int) and fiche_id in autorises


# ------------------------------------------------------------------ réponses aux questions posées pendant la lecture
FERME = {"peau": {"boutons", "normale_seche", "sensible", "inconnu"}, "peau_type": {"grasse", "seche", "mixte", "normale", "ne_sais_pas"},
         "sport": {"souvent", "parfois", "jamais"}, "naturel": {"oui", "non"}, "chaleur": {"souvent", "parfois", "jamais"}, "rasage": {"boutons", "sans", "pas"},
         # 1/12 soir : son style au quotidien, le temps qu'elle accepte le matin, le démêlage (casse, nœuds)
         "style": {"sobre", "soigne", "decontracte", "affirme"}, "temps": {"peu", "moyen", "beaucoup"}, "demelage": {"facile", "noeuds", "casse", "sans_objet"}}


def filtrer_reponses(d) -> dict:
    """Seules des valeurs d'une liste fermée passent : rien de libre, rien de personnel."""
    d = d if isinstance(d, dict) else {}
    out = {k: d[k] for k, ok in FERME.items() if isinstance(d.get(k), str) and d[k] in ok}
    if isinstance(d.get("chimique"), list):
        out["chimique"] = [x for x in d["chimique"] if x in ("coloration", "decoloration", "defrisage", "lissage")][:4]
    if isinstance(d.get("objectifs"), list):      # 1/12 soir : « Qu'est-ce qui t'amène ? » est maintenant une carte pendant la lecture
        out["objectifs"] = [x for x in d["objectifs"] if x in ("valeur", "coupe", "barbe", "peau", "maquillage", "lunettes", "decouvrir")][:7]
    return out
