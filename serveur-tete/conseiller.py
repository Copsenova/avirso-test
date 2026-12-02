# Conseiller AVIRSO (2/12/2026, demande de Cyrille) : l'IA puise dans TOUTE la bibliothèque (beaute.db) pour proposer au client la meilleure option.
# La recherche est faite par le CODE (comme cerveau.py) : pour chaque zone, il réunit les candidats qui conviennent à CETTE personne, les classe
# et retient la meilleure option ; le modèle d'IA rédige ensuite à partir de ces candidats, sans pouvoir en ajouter.
# Règles anti-invention :
#  - un besoin (un type de produit, un geste) n'est proposé que si une fiche SOURCÉE de la base en parle (mot-clé présent dans son texte) et
#    s'applique à la personne (cerveau.applicable) ; sinon rien n'est proposé ;
#  - un produit vient de la base (prix relevés, exemples choisis sur leur liste INCI, produits pour cheveux texturés), avec sa date de relevé ;
#  - un brouillon de la base (exercice, piste de visagiste, monture) n'est jamais la meilleure option : il est rendu comme « piste à vérifier ».
# Module pur, sans réseau : testé par test_conseiller.py.
import re

import bibliotheque as B
import cerveau

# Besoins par zone : (type de produit, ce que le produit fait, mot-clé que la fiche sourcée doit contenir, domaines où chercher, condition sur le profil)
TOUJOURS = lambda p: True
BOUCLE = lambda p: p.get("texture") in ("boucle", "crepu")
BESOINS = {
    "peau": [
        ("nettoyant", "Nettoyer en douceur", r"nettoyant doux", ("peau", "actifs"), TOUJOURS),
        ("ceramides", "Hydrater et protéger la barrière de la peau", r"céramide", ("peau", "actifs"), TOUJOURS),
        ("spf50", "Se protéger du soleil chaque jour", r"protection solaire|écran (solaire|chaque jour)|SPF", ("peau",), TOUJOURS),
    ],
    "cheveux": [
        ("shampoing", "Laver sans dessécher", r"shampo", ("cheveux",), TOUJOURS),
        ("apres-shampoing", "Démêler et nourrir les longueurs", r"après-shampo", ("cheveux",), TOUJOURS),
        ("creme-coiffante", "Hydrater et définir les boucles sans rinçage", r"sans rinçage|crème|gel", ("cheveux",), BOUCLE),
        ("peigne-dents-larges", "Démêler sans casser", r"dents larges", ("cheveux",), TOUJOURS),
    ],
    "barbe": [
        ("huile", "Nourrir la barbe et la peau dessous", r"\bhuile\b", ("barbe",), lambda p: p.get("barbe")),
        ("brosse-barbe", "Discipliner et nettoyer la barbe", r"brosse", ("barbe",), lambda p: p.get("barbe")),
        ("tondeuse-sabots", "Tailler à longueur régulière", r"tondeuse", ("barbe",), lambda p: p.get("barbe")),
        ("rasoir-une-lame", "Raser sans couper le poil trop court", r"une lame|lame unique|poil coupé très court", ("barbe",),
         lambda p: bool(re.search(r"incarn|bouton", str((p.get("reponses") or {}).get("rasage", "")) + " " + p.get("texte_reponses", "")))),
    ],
    "regard": [
        ("crayon-sourcils", "Redessiner les sourcils là où ils sont clairsemés", r"crayon", ("maquillage",), lambda p: bool(re.search(r"clairsem|épars|peu fourni", p.get("texte_sourcils", "")))),
    ],
}
# produits pour cheveux texturés et peaux foncées (table produits_afro) : catégorie de la base → type de besoin
AFRO = {"crème coiffante sans rinçage": "creme-coiffante", "soin sans rinçage": "creme-coiffante", "gel coiffant": "creme-coiffante",
        "après-shampooing": "apres-shampoing", "après-shampooing lavant (co-wash)": "apres-shampoing", "écran solaire visage et corps": "spf50",
        "huile cuir chevelu et longueurs": "huile", "rasage": "rasoir-une-lame"}
MOTS_TEXTURE = {"boucle": r"boucl|frisé|ondul", "crepu": r"crépu|frisé|serré"}


def _fiches(c) -> list:
    return [dict(r) for r in c.execute("select k.id, k.domaine, k.sujet, k.titre, k.texte, s.editeur, s.url, s.niveau from connaissances k "
                                       "left join sources_lues s on s.id = k.source where k.domaine <> 'mesures' order by k.id")]


# sujets à préférer pour justifier un besoin (les autres fiches restent possibles, après)
PREFERES = {"nettoyant": ("Types de peau", "Peau grasse", "Peau sèche"), "spf50": ("Taches de rousseur", "Écrans solaires", "Types de peau", "Peaux foncées et noires"),
            "ceramides": ("Hydratation : les trois familles", "Peau sèche"), "shampoing": ("Cheveux bouclés et crépus", "Cheveux crépus", "Cuir chevelu et pellicules", "Cheveux et barbe blancs"),
            "apres-shampoing": ("Cheveux bouclés et crépus", "Cheveux crépus"), "peigne-dents-larges": ("Outils selon le type de cheveux",),
            "huile": ("Entretien de la barbe",), "brosse-barbe": ("Outils de la barbe", "Entretien de la barbe"), "tondeuse-sabots": ("Outils de la barbe",), "rasoir-une-lame": ("Poils incarnés", "Rasage")}
SPORT = re.compile(r"sport", re.I)
# conditions propres au conseiller : une fiche sur un problème ne justifie un produit que si le problème est vu ou déclaré
SEULEMENT_SI = {"Cuir chevelu et pellicules": lambda p: bool(re.search(r"pellicul|démang|squam", p.get("texte", "") + " " + p.get("texte_reponses", "")))}


def justification(fiches: list, mot: str, domaines: tuple, p: dict, besoin: str = "") -> dict | None:
    """La fiche sourcée qui justifie un besoin : elle contient le mot-clé, et elle s'applique à cette personne. Sinon : None (rien n'est proposé).
    Une fiche sur le sport ne justifie un besoin que si la personne a parlé de sport."""
    rx, pref = re.compile(mot, re.I), PREFERES.get(besoin, ())
    sportif = bool(SPORT.search(p.get("texte_reponses", "")))
    ok = [f for f in fiches if f["domaine"] in domaines and rx.search(f["texte"]) and cerveau.applicable(f, p) and SEULEMENT_SI.get(f["sujet"], lambda p: True)(p) and (sportif or not SPORT.search(f["sujet"]))]
    ok.sort(key=lambda f: (pref.index(f["sujet"]) if f["sujet"] in pref else len(pref), cerveau._score(f, p)))
    return ok[0] if ok else None


def candidats_produit(c, t: str, p: dict) -> list:
    """Tous les produits de la base pour ce besoin, du meilleur au moins bon pour cette personne."""
    sensible = bool(re.search(r"sensib|rougeur|réactiv", " ".join([p.get("peau_texte", ""), p.get("texte_reponses", "")]))) or p.get("rougeurs")
    fonce = bool(re.search(r"fonc", p.get("carnation", "")))
    crit = {(r["marque"], ): r["critere"] for r in c.execute("select marque, critere from exemples_produits where type = ?", (t,))}
    L = []
    for r in c.execute("select * from prix_releves where type = ?", (t,)):
        L.append({"type": t, "marque": r["marque"], "produit": r["produit"], "critere": crit.get((r["marque"],), ""), "prix": f"{r['prix']:.2f} €".replace(".", ","),
                  "vendeur": r["vendeur"], "url": r["url"], "releve": r["releve"], "table": "prix_releves", "niveau": "relevé"})
    for r in c.execute("select * from exemples_produits where type = ?", (t,)):
        if not any(x["marque"] == r["marque"] for x in L):
            L.append({"type": t, "marque": r["marque"], "produit": r["produit"], "critere": r["critere"], "prix": "", "vendeur": "", "url": r["url"], "releve": r["releve"],
                      "table": "exemples_produits", "niveau": "relevé"})
    for r in c.execute("select * from produits_afro"):
        if AFRO.get(r["categorie"]) != t:
            continue
        qui = (r["pour_qui"] or "").lower()
        if t == "spf50" and not fonce:
            continue
        if t != "spf50" and not (p.get("texture") and re.search(MOTS_TEXTURE.get(p["texture"], r"$^"), qui)) and "tous types" not in qui and t != "rasoir-une-lame":
            continue
        L.append({"type": t, "marque": r["marque"], "produit": r["produit"], "critere": f"pour {qui} (page de la marque)", "prix": "", "vendeur": "", "url": r["url"],
                  "releve": r["releve_le"], "table": "produits_afro", "niveau": "relevé", "cible": True})

    def rang(x):
        parfum = sensible and "sans parfum" not in x["critere"].lower()
        return (1 if parfum else 0, 0 if x.get("cible") else 1, 0 if x["prix"] else 1, x["marque"])
    return sorted(L, key=rang)


def _source(f: dict) -> dict:
    return {"fiche": f["id"], "titre": f["titre"], "sujet": f["sujet"], "extrait": f["texte"][:220], "editeur": f.get("editeur") or "", "url": f.get("url") or ""}


def exercices_pour(c, zone: str, p: dict) -> list:
    """Exercices de la bibliothèque utiles à cette zone : d'abord ceux dont la source est vérifiée ; un brouillon reste une piste."""
    mots = {"peau": r"solaire|hydratante|nettoy", "cheveux": r"$^", "barbe": r"$^", "regard": r"$^"}.get(zone, r"$^")
    L = [e for e in B.exercices(c) if re.search(mots, e["titre"], re.I)]
    if zone == "peau":
        L += [e for e in B.exercices(c) if e["categorie"] == "Lèvres"]
    return sorted(L, key=lambda e: 0 if e["niveau"] == "sourcée" else 1)


def pistes_visage(c, p: dict) -> list:
    """Pistes de visagistes selon la forme du visage : brouillons de la base, rendus comme pistes à vérifier."""
    forme = (p.get("forme") or "").lower()
    if not forme or forme.startswith("ind") or "avirso_morphology_editorial_v10" not in {r[0] for r in c.execute("select name from sqlite_master")}:
        return []
    out = []
    for r in c.execute("select issue_id, face_shape, domain, source_text from avirso_morphology_editorial_v10"):
        if forme in (r["face_shape"] or "").lower():
            out.append({"domaine": r["domain"], "texte": " ".join(str(r["source_text"]).replace(" | ", " ; ").split())[:400], "niveau": "brouillon",
                        "table": "avirso_morphology_editorial_v10", "id": str(r["issue_id"]), "limite": "Piste de visagistes, pas une règle : une forme de visage n'interdit aucun style."})
    return out


def teintes_pour(c, p: dict) -> list:
    st = (p.get("sous_ton") or "").lower()
    if not st or st.startswith("ind") or "gb_colors" not in {r[0] for r in c.execute("select name from sqlite_master")}:
        return []
    return [{"nom": r["name_fr"], "hex": r["hex"], "famille": r["color_family"], "niveau": "relevé"} for r in c.execute("select * from gb_colors") if (r["undertone"] or "").lower().startswith(st[:4])]


def propositions(c, p: dict, zones=("peau", "cheveux", "barbe", "regard")) -> dict:
    """Pour chaque zone : les besoins justifiés par une fiche sourcée, la meilleure option de produit et les autres options, les exercices, les pistes."""
    fiches = _fiches(c)
    out = {}
    for z in zones:
        besoins = []
        for t, quoi, mot, doms, cond in BESOINS.get(z, []):
            if not cond(p):
                continue
            f = justification(fiches, mot, doms, p, t)
            if not f:
                continue
            cands = candidats_produit(c, t, p)
            if not cands:
                continue
            besoins.append({"type": t, "besoin": quoi, "justification": _source(f), "meilleur": cands[0], "autres": cands[1:3]})
        out[z] = {"besoins": besoins, "exercices": exercices_pour(c, z, p)[:4]}      # exercices complets : l'app n'a pas besoin de la liste entière
    out["visage"] = {"pistes": pistes_visage(c, p), "teintes": teintes_pour(c, p)}
    return out
