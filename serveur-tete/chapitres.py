# Parcours visagiste guidé (lot 2, 26/11/2026) : le conseiller écrit les chapitres affichés par l'app
# (Ce que je vois → Ce que ça veut dire → Ce que je te conseille → Ta routine), au même format que la démo (lot1/web/src/apercu/chapitres.ts).
# Les choix viennent des listes fermées (coupes et barbes du catalogue, montures, couleurs de vêtements) ; tout est revérifié ici.
import visagiste

ORDRE = ["harmonie", "cheveux", "peau", "grain", "barbe", "regard", "lunettes", "couleurs", "soins"]
TABLE = {"cheveux": ("Cheveux", "cheveux", ["hair"]), "peau": ("Peau", "peau", ["cheeks"]), "barbe": ("Barbe", "barbe", ["chin", "jaw"]),
         "regard": ("Regard et sourcils", "yeux", ["eyes", "brows"]), "lunettes": ("Lunettes", "lunettes", ["eyes", "nose"]),
         "couleurs": ("Couleurs", "vetements", ["neck"]),
         "harmonie": ("Harmonie", "visage", ["forehead", "nose", "chin"]), "grain": ("Grain de peau", "peau", ["nose", "cheeks", "forehead"]),
         "soins": ("Soins du visage", "outils", ["cheeks", "jaw", "forehead"])}
SANS_PRODUIT = {"harmonie"}      # l'harmonie se joue avec la coupe, la barbe et la monture : pas de produit à acheter
PICTOS = ["cheveux", "peau", "barbe", "yeux", "sourcils", "levres", "nez", "visage", "coupe", "couleur", "routine_jour", "routine_semaine",
          "produits", "soleil", "sommeil", "lunettes", "vetements", "outils", "alimentation"]
# clés des exemples de produits de l'app (lot1/web/src/accueil/exemplesProduits.json) : types sans marque
CLES = ["nettoyant", "ceramides", "spf50", "baume-spf", "baume-nuit", "huile", "bb-creme", "correcteur", "blush-creme", "enlumineur", "gel-sourcils",
        "crayon-sourcils", "fard-noisette", "liner-feutre", "mascara", "rouge-levres", "demaquillant", "shampoing", "apres-shampoing", "creme-coiffante",
        "peigne-dents-larges", "brosse-boucles", "eponge-twists", "brosse-sanglier-souple", "brosse-sanglier-dure", "durag", "bonnet-satin", "taie-satin",
        "serviette-microfibre", "diffuseur", "brosse-plate", "brosse-barbe", "peigne-barbe", "tondeuse-sabots"]
BARBE_VISIBLE = {"naissante", "courte", "moyenne", "longue"}
MOMENTS = {"matin", "soir", "sport", "semaine", "jour"}
STATUTS_VU = {"observé", "estimé", "déclaré"}      # harnais 5 blocs (02/12) : d'où vient chaque constat

S = {"type": "string"}
_obj = lambda props: {"type": "object", "properties": props, "required": list(props), "additionalProperties": False}
_liste = lambda item: {"type": "array", "items": item}


def _listes(cat: dict) -> dict:
    """Identifiant → nom, pour les chapitres à liste fermée."""
    return {"cheveux": {c["id"]: c["nom"] for c in cat["coupes"]}, "barbe": {c["id"]: c["nom"] for c in cat["barbes"]},
            "lunettes": dict(visagiste.MONTURES), "couleurs": {k: n for k, (n, _) in visagiste.VETEMENTS.items()}}


def schema(cat: dict) -> dict:
    """Schéma strict du bloc « guide » : une liste de chapitres décrite UNE fois (le nom du chapitre est un champ).
    Pas d'« enum » : les listes fermées sont dans le message (champ « listes ») et revérifiées par nettoyer_guide ;
    recopiées dans le schéma, elles rendaient la grammaire trop grosse pour l'API (vrai essai du 27/11)."""
    choix = _obj({"id": S, "nom": S, "pourquoi": S})
    chapitre = _obj({"chapitre": S, "afficher": {"type": "boolean"}, "vu": _liste(_obj({"texte": S, "etiquette": S})), "sens": _liste(S),
                     "objectif": S, "premier": choix, "sur": choix, "audacieux": choix, "eviter": S,
                     "routine": _liste(_obj({"geste": S, "detail": S, "picto": S})), "produits": _liste(_obj({"type": S, "cle": S, "pourquoi": S}))})
    return _obj({"ouverture": _liste(S), "chapitres": _liste(chapitre)})


def schema_chapitre(cat: dict) -> dict:
    """Un seul chapitre : le guide part en un appel par chapitre, en parallèle (le guide entier prenait 188 s, vrai essai du 27/11)."""
    return _obj({"chapitre": schema(cat)["properties"]["chapitres"]["items"]})


SCHEMA_OUVERTURE = _obj({"ouverture": _liste(S)})
I = {"type": "integer"}


def schema_chapitre_trame(cat: dict) -> dict:
    """Trame visagiste (1/12) : chaque explication, conseil, geste, produit et précaution cite une fiche reçue ("fiche" = son numéro) ;
    les explications et la précaution recopient en plus un extrait exact de la fiche ("appui"), contrôlé mot pour mot par cerveau.appui_valide."""
    cite = _obj({"texte": S, "fiche": I, "appui": S})
    lecture = {"marche": S, "limite": S, "allure": S, "entretien": S}
    choix = _obj({"id": S, "nom": S, "pourquoi": S, "fiche": I, **lecture})
    return _obj({"chapitre": _obj({"chapitre": S, "afficher": {"type": "boolean"}, "vu": _liste(_obj({"texte": S, "etiquette": S, "statut": S})), "limites": S, "sens": _liste(cite),
                                   "objectif": S, "premier": choix, "sur": choix, "audacieux": choix, "eviter": cite,
                                   "routine": _liste(_obj({"moment": S, "geste": S, "detail": S, "picto": S, "fiche": I})),
                                   "produits": _liste(_obj({"type": S, "cle": S, "pourquoi": S, "fiche": I, "moment": S, "criteres": S})),
                                   "autres": _liste(_obj({"id": S, "pourquoi": S, "fiche": I, **lecture}))})})


CONSIGNE_TRAME = """
5. TRAME DU VISAGISTE (obligatoire, elle prime sur les consignes ci-dessus si elles divergent) : tu suis la démarche d'un visagiste professionnel,
   dans cet ordre, pour CETTE personne : OBSERVATION → MÉCANISME → BESOIN → CONSEIL → OUTIL → GESTE → PRÉCAUTIONS.
   - "vu" = OBSERVATION : seulement ce que dit la description de l'analyste. Si un trait est « indéterminé », tu ne l'affirmes pas.
   - "sens" = MÉCANISME : pourquoi c'est ainsi et ce que ça change pour elle, expliqué À PARTIR D'UNE FICHE du champ « catalogue ».
     Chaque phrase : "fiche" = le numéro de la fiche ; "appui" = un extrait recopié MOT POUR MOT de cette fiche (4 à 25 mots, sans rien changer).
   - "objectif" = BESOIN : ce qu'elle gagne, en une phrase.
   - "premier", "sur", "audacieux" = CONSEIL relié à ce qu'on voit ; "fiche" = la fiche qui le justifie (0 seulement si c'est un choix de liste
     qu'aucune fiche ne concerne).
   - "produits" = OUTIL : seulement s'il répond à un besoin vu ; "fiche" = la fiche qui en parle. "routine" = GESTE : "fiche" = la fiche du geste.
   - "eviter" = PRÉCAUTIONS : "texte", "fiche" et "appui" recopié de la fiche.
   VISAGISTE (chapitres "cheveux", "barbe", "harmonie") : "premier", "sur", "audacieux", puis "autres" = 4 à 6 autres choix de la liste reçue
     ("id" exact, "pourquoi", "fiche"), tous DIFFÉRENTS. La liste de coupes est déjà filtrée pour SA texture naturelle (type de boucle compris) :
     propose des styles variés de cette liste (courts, moyens, longs ; naturels, tressés, vrillés, locks… quand sa texture le permet).
     Chaque "pourquoi" explique ce que le style fait sur SON visage : sa forme (description.visage.forme) et ses proportions, ce que le style
     ajoute ou retire (volume sur les côtés, hauteur, front dégagé, visage encadré, mâchoire mise en valeur) en t'appuyant sur les fiches
     « Coupe et forme du visage » ; puis ce qu'il demande avec sa texture (longueur nécessaire, entretien). Un style qui « donne du caractère »
     se présente comme un choix de style, jamais comme une règle. "autres" = [] pour les chapitres sans liste.
     LECTURE PAR COUPE (chaque choix et chaque "autres", la personne la lit en voyant le style sur SA photo) : quatre phrases courtes
     (25 mots au plus), toutes différentes d'une coupe à l'autre, qui partent de SON visage tel que décrit, comme un visagiste devant elle :
     "marche" = ce qui marche sur son visage avec ce style (ex. « Le volume sur les côtés équilibre ton visage long. ») ;
     "limite" = ce qui marche moins, dit franchement (ex. « Les twists tirés allongent un peu ton visage : pas l'idéal, mais ça donne du style. ») ;
     "allure" = l'allure et le style de vie qu'il donne (soigné, décontracté, affirmé, sobre au travail…), sans rien déduire de sa personnalité ;
     "entretien" = ce qu'il demande avec SA texture (longueur nécessaire, temps, fréquence chez le coiffeur), d'après les fiches reçues.
     Barbe : même lecture (ce que la barbe fait à la mâchoire et au menton, sa densité si elle est décrite, les poils incarnés si une fiche en parle).
   DERMATOLOGUE (chapitres "peau" et "grain") : une routine COMPLÈTE dans "routine", chaque geste avec "moment" :
     "matin" (nettoyer en douceur, hydrater, protéger du soleil), "soir" (nettoyer, hydrater ; un actif seulement si un besoin vu le justifie
     et qu'une fiche le permet), "sport" (avant et après l'effort, d'après les fiches « Sport et peau »), "semaine" (ce qui se fait une ou deux
     fois par semaine). 5 à 8 gestes. "produits" : un produit par geste utile (nettoyant doux, hydratant, écran solaire, puis l'actif ciblé s'il y a
     un besoin), chacun avec "moment" et "fiche", 3 à 6 produits. "sens" explique sa peau : son type, sa couleur (ce qui change sur sa carnation),
     sa fragilité ou sa sensibilité si elle est décrite ou dite dans ses réponses.
   CHEVEUX ET BARBE : la routine aussi a ses "moment" ("jour", "semaine", "sport" d'après la fiche « Sport et cheveux », "soir" pour la nuit).
   Les réponses de la personne (champ « reponses » : type de peau, sensibilité, boutons, sport, état naturel des cheveux, produits chimiques,
   chaleur, rasage) priment sur ce que la photo laisse deviner ; tu t'en sers et tu le dis (« tu m'as dit que… »).
   « style » (sobre, soigné, décontracté, affirmé) et « temps » (le temps qu'elle accepte le matin : peu, moyen, beaucoup) guident
   l'ordre des coupes et les phrases "allure" et "entretien" : une coupe qui demande beaucoup de temps se dit franchement à qui en a peu.
   « demelage » (facile, nœuds, casse) guide la routine des cheveux : démêlage sur cheveux mouillés et protection la nuit si une fiche en parle.
   Tu n'utilises QUE les fiches du champ « catalogue » : elles ont été choisies dans la bibliothèque pour cette personne (sa texture, sa peau,
   ce qui se voit). Si aucune fiche ne justifie une idée, tu ne l'écris pas. Une phrase sans fiche valide, ou dont l'extrait n'est pas
   dans la fiche, est retirée avant l'affichage. Ordre des priorités : sécurité et santé, puis intégrité du cheveu et de la peau, puis ses
   besoins, puis la faisabilité, puis les goûts. La liste de coupes reçue est déjà filtrée pour sa texture : jamais de coupe qui demande de
   lisser ou défriser des cheveux bouclés ou crépus. Le niveau de preuve d'une fiche ("nature") se respecte : un savoir-faire n'est pas un fait prouvé.
6. HARNAIS DE RÉPONSE (obligatoire pour chaque zone : cheveux, visage, barbe, peau, regard, lunettes), cinq blocs dans cet ordre :
   1. CONSTAT FACTUEL ("vu") : des caractéristiques précises, chacune avec "statut" : "observé" (se voit sur la photo), "estimé" (déduit de la photo,
      sous réserve de confirmation : texture, forme du visage, carnation, sous-ton, couleur) ou "déclaré" (dit par la personne dans « reponses »).
      "limites" : une phrase sur ce que la capture empêche de juger pour cette zone (lumière, angle, netteté), d'après la description ; "" si rien à signaler.
   2. MÉCANISME ("sens") : le pourquoi anatomique ou physique (tige, kératine, cuticule, sébum, UV…), toujours appuyé sur une fiche. Si la fiche dit
      qu'un mécanisme n'est pas encore expliqué (par exemple la forme du follicule), tu le dis au lieu de l'expliquer. Peau, cuir chevelu, poils
      incarnés : une irritation qui dure relève d'un professionnel de santé ; aucun diagnostic.
   3. HARMONIE VISAGISTE ("objectif", puis "sur" = option A Légère, "premier" = option B Équilibrée, "audacieux" = option C Transformation) :
      l'équilibre des volumes et des proportions de SON visage, comme un repère et jamais comme une règle ; chaque option reliée à un constat.
   4. ROUTINE : des gestes avec "moment" "matin" (geste court de réveil ou de protection), "soir" (récupération, protection de nuit) et "semaine"
      (soin profond, lavage, entretien des contours), quand une fiche les justifie. Aucune durée qui ne vienne pas d'une fiche.
   5. OUTILS ET PRODUITS, dans cet ordre de priorité : ce que la personne possède déjà ; puis l'outil mécanique générique (peigne à dents larges,
      brosse souple…), sans marque, avec sa fonction ; puis la catégorie de soin et "criteres" = les ingrédients clés à privilégier, séparés par des
      virgules et recopiés de la fiche citée (un ingrédient absent de la fiche est retiré).
   Règle d'abstention polie : si aucune fiche ne couvre un point, tu ne l'écris pas ; l'app renvoie alors vers la fiche pédagogique générale de la zone.
   Jamais de note de beauté, de terme dévalorisant, ni de déduction d'origine ou de santé.
"""


# Fiches utiles à chaque chapitre (sujets de savoir.json) : chaque appel du guide ne reçoit que les siennes.
SUJETS = {
    "cheveux": {"Structure du cheveu", "Forme du cheveu", "Casse du cheveu", "Gestes et cheveux", "Porosité du cheveu", "Cuir chevelu et pellicules",
                "Chute de cheveux", "Sport et cheveux", "Outils selon le type de cheveux", "Cheveux crépus", "Coiffures protectrices", "Cheveux bouclés et crépus", "Coiffants homme",
                "Définir ses boucles", "Types de cheveux", "Coupe et forme du visage", "Dégradés (fade et taper)", "Locks", "Contours et line-up",
                "Cheveux et barbe blancs", "Couleur naturelle des cheveux", "Niveaux de couleur (coloration)", "Couleur de cheveux selon le sous-ton"},
    "peau": {"Actifs anti-acné", "Peaux foncées et noires", "Rétinoïdes et rétinol", "Maquillage des peaux foncées", "Carnations (échelles)", "Vitiligo",
             "Peau grasse", "Sous-tons et teint", "Écrans solaires", "Niacinamide", "Rougeurs et chaleur", "Vitamine C", "Acides exfoliants (AHA)",
             "Hydratation : les trois familles", "Albinisme", "Types de peau", "Peau sèche", "Taches de rousseur", "Bronzage et coups de soleil",
             "Combiner les actifs", "Poils incarnés", "Sport et peau"},
    "barbe": {"Poils incarnés", "Entretien de la barbe", "Contours et line-up", "Rasage", "Cheveux et barbe blancs", "Barbe selon la forme du visage",
              "Outils de la barbe"},
    "regard": {"Sourcils", "Faux cils", "Couleur des yeux", "Couleur des sourcils"},
    "lunettes": {"Taille de monture", "Forme de monture"},
    "couleurs": {"Couleurs des vêtements", "Sous-tons et teint", "Carnations (échelles)"},
    "harmonie": {"Proportions du visage", "Coupe et forme du visage", "Barbe selon la forme du visage", "Forme de monture"},
    "grain": {"Sport et peau", "Pores et grain de peau", "Peau grasse", "Types de peau", "Niacinamide", "Rétinoïdes et rétinol", "Acides exfoliants (AHA)", "Écrans solaires"},
    "soins": {"Massage et gua sha", "Hydratation : les trois familles"},
}
ESSAI_DU_CHAPITRE = {"cheveux": "coupe", "lunettes": "lunettes"}     # choix que le serveur sait essayer sur la photo (coupes.consigne)
LISTE_DU_CHAPITRE = {"cheveux": "coupes", "barbe": "barbes", "lunettes": "montures", "couleurs": "couleurs_vetements"}


# Contenu ATLAS exporté de la bibliothèque (exporter_atlas.py, 28/11) : savoir-faire non vérifié, réparti par chapitre.
ATLAS_DU_CHAPITRE = {
    "harmonie": {"Forme du visage : coiffure", "Forme du visage : barbe", "Forme du visage : lunettes"},
    "cheveux": {"Forme du visage : coiffure", "Routine type : hair", "360 waves", "Sabots de tondeuse"},
    "peau": {"Routine selon le type de peau", "Routine type : skin", "Soin des lèvres"},
    "grain": {"Routine selon le type de peau", "Routine type : skin"},
    "barbe": {"Forme du visage : barbe", "Styles de barbe : techniques", "Sabots de tondeuse"},
    "regard": {"Forme du visage : sourcils", "Forme du visage : maquillage", "Sourcils : formes et techniques", "Maquillage : gestes", "Routine type : makeup"},
    "lunettes": {"Forme du visage : lunettes"},
    "couleurs": set(),
    "soins": {"Massage et gua sha : étapes"},
}
ZONES_GESTES = {"cheveux": {"cheveux"}, "peau": {"joues", "front", "visage"}, "grain": {"joues", "visage"}, "barbe": {"barbe", "moustache"}, "regard": {"yeux"}}
FORMES = {"long": "rectangulaire", "triangle": "triangulaire"}      # mots de l'analyste → mots de la bibliothèque


def _atlas_pour(f: dict, cid: str, description) -> bool:
    if f.get("sujet") == "Gestes généraux":
        return f.get("zone") in ZONES_GESTES.get(cid, set())
    if f.get("sujet") not in ATLAS_DU_CHAPITRE.get(cid, set()):
        return False
    if f.get("forme"):      # pistes de visagiste : celles de sa forme seulement, toutes si la forme n'est pas sûre
        v = (description or {}).get("visage") if isinstance(description, dict) else None
        forme = str((v or {}).get("forme", "") if isinstance(v, dict) else "").strip().lower()
        forme = FORMES.get(forme, forme)
        return forme in ("", "indéterminé") or f["forme"] == forme
    return True


def entree_du_chapitre(entree: dict, cid: str) -> dict:
    """Données d'un appel de chapitre : la description et les réponses, les fiches de son sujet (un sujet inconnu va partout
    plutôt que nulle part) et sa seule liste fermée (vrai essai du 27/11 : 373 000 jetons d'entrée en envoyant tout à chaque appel)."""
    connus = set().union(*SUJETS.values())
    cat = [f for f in entree.get("catalogue", []) if f.get("sujet") in SUJETS[cid] or f.get("sujet") not in connus]
    out = {"description": entree.get("description"), "reponses": entree.get("reponses", {}), "catalogue": cat}
    atlas = [f for f in entree.get("atlas") or [] if _atlas_pour(f, cid, entree.get("description"))]
    if atlas:
        out["atlas"] = atlas
    nom = LISTE_DU_CHAPITRE.get(cid)
    if nom and nom in (entree.get("listes") or {}):
        out["listes"] = {nom: entree["listes"][nom]}
    return out


def barbe_attendue(description: dict, reponses: dict | None) -> bool:
    """Chapitre barbe : seulement si une barbe se voit ou si la personne a choisi l'objectif « barbe »."""
    barbe = (description.get("barbe") or {}) if isinstance(description, dict) else {}
    presence = str(barbe.get("presence", "") if isinstance(barbe, dict) else "").strip().lower()
    return presence in BARBE_VISIBLE or "barbe" in ((reponses or {}).get("objectifs") or [])


def lunettes_attendues(description: dict, reponses: dict | None) -> bool:
    """Chapitre lunettes : seulement si la personne en porte sur ses photos ou en parle (30/11 : tout le monde n'en porte pas)."""
    porte = str(description.get("lunettes", "") if isinstance(description, dict) else "").strip().lower()
    r = reponses or {}
    return porte.startswith("port") or "lunettes" in (r.get("objectifs") or []) or "lunette" in str(r.get("message", "")).lower()


def attendu(cid: str, description: dict, reponses: dict | None) -> bool:
    return barbe_attendue(description, reponses) if cid == "barbe" else lunettes_attendues(description, reponses) if cid == "lunettes" else True


CONSIGNE = f"""
4. Le bloc "guide" : le rendez-vous visagiste que la personne lira écran par écran, AU TUTOIEMENT (« je vois », « ton visage », « je te conseille »),
   comme un visagiste qui lui parle en face : phrases courtes, chaleureuses, un collégien doit comprendre, tout mot du métier expliqué.
   Limites strictes (au-delà, la phrase est coupée à l'affichage) : ouverture, "sens", "pourquoi" et "eviter" : 30 mots au plus par phrase ;
   "vu" : 25 mots au plus ; "objectif" et "detail" : 20 mots au plus ; "type" d'un produit : 8 mots au plus ; "geste" : 6 mots au plus.
   - "ouverture" : 3 phrases au plus, dans cet ordre : la forme de son visage, ses cheveux, sa peau et son sous-ton. Écris comme un visagiste
     qui parle à la personne en face de lui, 25 mots au plus, sans parenthèses ni jargon : ce que tu vois, puis ce que vous allez en faire
     (ex. « Tes cheveux brun foncé sont lisses, mais tirés en arrière tous les jours : c'est par là qu'on commence. » ;
     « Ta peau claire porte des taches de rousseur : on en parlera pour le soleil et pour tes couleurs. »).
   - "chapitres" : une liste, un objet par chapitre, avec "chapitre" = harmonie (l'équilibre de l'ensemble du visage), cheveux, peau,
     grain (grain de peau : pores et texture), barbe, regard (yeux et sourcils), lunettes, couleurs (des vêtements) ou soins (massage
     du visage et gua sha), dans cet ordre. Pour chacun :
     "afficher" : false si la description ne donne pas assez de matière fiable ; "lunettes" s'affiche même si la personne ne porte pas de lunettes
       (le choix d'une monture, de vue ou de soleil, dépend de la forme du visage) ; pour "barbe", false si aucune barbe n'est visible
       et que la personne n'a pas choisi l'objectif « barbe » (tu ne devines jamais le genre).
     "vu" : 2 à 4 constats tirés de la description, rien d'inventé ; "etiquette" : 1 à 3 mots (ex. « Type 4A », « Dense »), ou "".
     "sens" : 1 à 3 phrases : ce que ça veut dire pour elle. "objectif" : une phrase.
     "premier", "sur", "audacieux" : mon premier choix, le choix sûr, le choix audacieux, trois propositions différentes, chacune avec
       son "pourquoi" (une phrase qui part de ce qu'on voit). Cheveux : coupes de la liste, compatibles avec sa texture (champ "textures") ;
       barbe : styles de la liste ; lunettes : montures de la liste ; couleurs : couleurs de vêtements de la liste — dans "id", recopie
       EXACTEMENT un identifiant du champ « listes » ("nom" : "") ; peau et regard : "nom" court, tiré des fiches choisies ("id" : "").
       "eviter" : une chose à éviter, avec la raison.
     "routine" : 3 ou 4 gestes, chacun avec sa fréquence dans "detail" et un "picto" parmi : {", ".join(PICTOS)} (ou "").
     "produits" : 1 à 4 types de produits (jamais de marque) ; pour "couleurs", des pièces de vêtement (ex. « Un haut vert olive ») ;
       pour "lunettes", la monture à essayer chez un opticien ; "cle" parmi : {", ".join(CLES)} (ou "") ;
       "pourquoi" : 20 mots au plus, la raison POUR CETTE PERSONNE, reliée à ce que tu as vu (ex. « Tes taches de rousseur foncent vite au soleil. »).
   - "harmonie" : "vu" reprend les proportions décrites (étages du visage, largeur et hauteur, légères différences entre les côtés),
     telles qu'on les voit : aucune proportion « idéale », jamais le nombre d’or ni des « trois tiers égaux » comme norme (ces canons
     ne se vérifient pas sur les vrais visages), aucune note. "sens" : comment la coupe, la barbe et la monture jouent sur l'équilibre perçu.
     Les trois choix sont ces leviers ("nom" court, ex. « Volume sur le dessus »). "produits" : [] (aucun produit).
     "afficher" : false si les proportions sont « indéterminé » ou la fiabilité faible.
   - "grain" : pores, texture et brillance décrits, sans diagnostic (des pores visibles sont normaux) ; soins et produits tirés des fiches.
   - "soins" : massage du visage ou gua sha, en disant que les effets sont modestes et peu étudiés (voir les fiches) ; gestes légers,
     du centre du visage vers l'extérieur, sur une peau hydratée ; "eviter" rappelle de ne jamais le faire sur une peau irritée, des boutons,
     une plaie, un coup de soleil, ni après une injection ou une chirurgie récente. "produits" : un outil de gua sha, une huile ou un sérum
     pour faire glisser l'outil (cle "huile").
   Le champ « atlas » (s'il est là) donne des pistes de la bibliothèque AVIRSO : routines types, pistes de visagistes selon la forme du
   visage, techniques (barbes, sourcils, sabots), gestes de maquillage et de massage. Ce sont des savoir-faire non vérifiés : sers-t'en
   pour être concret (étapes, longueurs, gestes), en les adaptant à ce que tu vois, jamais comme un fait prouvé ni comme une règle.
   Un savoir-faire ou une tendance n'est jamais présenté comme un fait prouvé. Aucune note de beauté, aucun défaut, aucun diagnostic.
"""


def _texte(t, n: int) -> str:
    """La consigne demande n mots ; on ne coupe qu'au-delà d'une marge (moitié en plus, 4 mots au moins) : un texte qui
    dépasse de peu reste entier plutôt que de finir par « … » (vrais essais du 27/11)."""
    from agents import borner      # import tardif : agents importe ce module
    return borner(t, n + max(4, n // 2)) if isinstance(t, str) else ""


def _etiquette(t) -> str:
    """Badge court : 4 mots au plus, sans la marge des phrases."""
    from agents import borner
    return borner(t, 4) if isinstance(t, str) else ""


def _cle_plausible(cle: str, type_: object) -> bool:
    """Une clé d'exemples ne va pas à un objet d'une autre famille : l'outil de gua sha n'a pas d'exemples d'huile (analyse réelle du 28/11)."""
    return not (cle == "huile" and "huile" not in str(type_).lower())


class _Ecarte(Exception):
    """Raison (sans donnée personnelle) pour laquelle un chapitre n'est pas affiché."""


def _citations(cid: str, c: dict, autorises: dict, retraits: dict) -> dict:
    """Trame : garde ce qui cite une fiche reçue (et, pour les explications et la précaution, un extrait exact) ; retire le reste en le comptant."""
    import cerveau
    c = dict(c); cites = set()
    def compte(k): retraits[k] = retraits.get(k, 0) + 1
    sens = []
    for x in c.get("sens") or []:
        if isinstance(x, dict) and cerveau.appui_valide(x.get("appui"), x.get("fiche"), autorises):
            sens.append(x.get("texte")); cites.add(x["fiche"])
        else: compte("sens sans fiche ou extrait inexact")
    c["sens"] = sens
    ev = c.get("eviter")
    if isinstance(ev, dict) and cerveau.appui_valide(ev.get("appui"), ev.get("fiche"), autorises):
        c["eviter"] = ev.get("texte"); cites.add(ev["fiche"])
    else:
        c["eviter"] = None; compte("précaution sans fiche ou extrait inexact")
    for rang in ("premier", "sur", "audacieux"):
        x = c.get(rang)
        if isinstance(x, dict) and cerveau.fiche_valide(x.get("fiche"), autorises):
            cites.add(x["fiche"])
        elif isinstance(x, dict) and cid not in LISTE_DU_CHAPITRE:      # conseil libre (peau, regard…) : il doit s'appuyer sur une fiche
            c[rang] = None; compte("conseil sans fiche")
    for cle, nom in (("routine", "geste sans fiche"), ("produits", "produit sans fiche")):
        garde = []
        for x in c.get(cle) or []:
            if isinstance(x, dict) and cerveau.fiche_valide(x.get("fiche"), autorises):
                if cle == "produits":      # harnais : un critère de composition n'est gardé que s'il figure dans la fiche citée
                    texte_fiche = cerveau._norme(autorises[x["fiche"]]["titre"] + " " + autorises[x["fiche"]]["texte"])
                    garde_c = [t.strip() for t in str(x.get("criteres") or "").split(",") if len(t.strip()) > 2 and cerveau._norme(t.strip()) in texte_fiche]
                    x = {k: v for k, v in x.items() if k != "criteres"}
                    if garde_c: x["criteres"] = ", ".join(garde_c)
                garde.append(x); cites.add(x["fiche"])
            else: compte(nom)
        c[cle] = garde
    c["_cites"] = cites
    return c


def _lecture(x: dict) -> dict:
    """Lecture de visagiste d'une coupe (1/12 soir) : ce qui marche, ce qui marche moins, l'allure, l'entretien ; chaque phrase coupée à 25 mots."""
    return {k: t for k in ("marche", "limite", "allure", "entretien") if (t := _texte(x.get(k), 25))}


def _chapitre(cid: str, c, listes: dict, coupes: dict, tex: str | None, autorises: dict | None = None, retraits: dict | None = None, permises: set | None = None) -> dict:
    permises = permises if permises is not None else set(coupes)
    if not isinstance(c, dict):
        raise _Ecarte("absent")
    if c.get("afficher") is not True:
        raise _Ecarte("afficher faux")
    if autorises is not None:
        c = _citations(cid, c, autorises, retraits if retraits is not None else {})
    vu = [{"texte": _texte(v.get("texte"), 25), **({"etiquette": e} if (e := _etiquette(v.get("etiquette"))) else {}),
           **({"statut": v.get("statut") if v.get("statut") in STATUTS_VU else "estimé"} if autorises is not None else {})}
          for v in (c.get("vu") or [])[:4] if isinstance(v, dict) and _texte(v.get("texte"), 25)]
    sens = [s for s in (_texte(x, 30) for x in (c.get("sens") or [])[:3]) if s]
    nmax = 10 if autorises is not None else 4      # trame : une vraie routine (matin, soir, après le sport, chaque semaine)
    routine = [{"geste": _texte(g.get("geste"), 6), "detail": _texte(g.get("detail"), 20), **({"picto": g["picto"]} if g.get("picto") in PICTOS else {}),
                **({"moment": g["moment"]} if g.get("moment") in MOMENTS else {})}
               for g in (c.get("routine") or [])[:nmax] if isinstance(g, dict) and _texte(g.get("geste"), 6)]
    produits = [{"type": _texte(p.get("type"), 8), **({"cle": p["cle"]} if p.get("cle") in CLES and _cle_plausible(p["cle"], p.get("type")) else {}),
                 **({"pourquoi": w} if (w := _texte(p.get("pourquoi"), 20)) else {}), **({"moment": p["moment"]} if p.get("moment") in MOMENTS else {}),
                 **({"criteres": k} if autorises is not None and (k := _texte(p.get("criteres"), 15)) else {})}
                for p in (c.get("produits") or [])[:(7 if autorises is not None else 4)] if isinstance(p, dict) and _texte(p.get("type"), 8)]
    conseils = {}
    trame = autorises is not None
    rangs = ("premier", "sur", "audacieux")
    if trame:      # un conseil retiré par le contrôle laisse sa place au suivant ; le chapitre reste s'il en garde au moins un
        restes = [c.get(r) for r in rangs if isinstance(c.get(r), dict)]
        if not restes:
            raise _Ecarte("aucun conseil appuyé sur une fiche")
        c = {**c, **dict(zip(rangs, restes)), **{r: None for r in rangs[len(restes):]}}
    for rang in rangs:
        x = c.get(rang)
        if trame and x is None:
            continue
        if not isinstance(x, dict) or not (pourquoi := _texte(x.get("pourquoi"), 30)):
            raise _Ecarte(f"{rang} : pourquoi manquant")
        if cid in listes:
            i = visagiste.resoudre(x.get("id"), listes[cid]) or visagiste.resoudre(x.get("nom"), listes[cid])
            if i is None:
                raise _Ecarte(f"{rang} : identifiant hors liste ({str(x.get('id'))[:30]!r}, nom {str(x.get('nom'))[:30]!r})")
            if cid == "cheveux" and tex and coupes[i].get("textures") and tex not in coupes[i]["textures"]:
                raise _Ecarte(f"{rang} : coupe incompatible avec la texture")
            if cid in ("cheveux", "barbe") and trame and permises is not None and i not in permises:
                if retraits is not None: retraits["coupe hors de la liste permise"] = retraits.get("coupe hors de la liste permise", 0) + 1
                continue
            conseils[rang] = {"id": i, "nom": listes[cid][i], "pourquoi": pourquoi, **_lecture(x), **({"essai": ESSAI_DU_CHAPITRE[cid]} if cid in ESSAI_DU_CHAPITRE else {})}
        else:
            if not (nom := _texte(x.get("nom"), 8)):
                raise _Ecarte(f"{rang} : nom manquant")
            conseils[rang] = {"id": f"{cid}-{rang}", "nom": nom, "pourquoi": pourquoi}
    if trame and not conseils:
        raise _Ecarte("aucun conseil retenu après contrôle")
    autres = []
    if trame and cid in listes:      # trame : d'autres coupes (barbes, montures) qui lui iraient, chacune avec sa raison et sa fiche
        pris = {k["id"] for k in conseils.values()}
        for x in (c.get("autres") or [])[:8]:
            if not isinstance(x, dict) or not (pq := _texte(x.get("pourquoi"), 30)):
                continue
            i = visagiste.resoudre(x.get("id"), listes[cid])
            if i is None or i in pris or (cid == "cheveux" and tex and coupes[i].get("textures") and tex not in coupes[i]["textures"]):
                continue
            if cid in ("cheveux", "barbe") and permises is not None and i not in permises:
                continue
            pris.add(i); autres.append({"id": i, "nom": listes[cid][i], "pourquoi": pq, **_lecture(x), **({"essai": ESSAI_DU_CHAPITRE[cid]} if cid in ESSAI_DU_CHAPITRE else {})})
    if len({k["nom"].lower() for k in conseils.values()}) < (len(conseils) if trame else 3):
        raise _Ecarte("trois propositions non distinctes")
    if not (eviter := _texte(c.get("eviter"), 30)) and not trame:
        raise _Ecarte("eviter manquant")
    objectif = _texte(c.get("objectif"), 20)
    if cid == "couleurs" and not produits:      # une palette n'a pas de produit de soin : les pièces viennent des couleurs choisies (liste fermée)
        produits = [{"type": f"Un vêtement {conseils[r]['nom'][:1].lower()}{conseils[r]['nom'][1:]}", "pourquoi": _texte(conseils[r]["pourquoi"], 20)}
                    for r in conseils]
    min_routine = 2 if autorises is not None else 3      # trame : les gestes sans fiche sont retirés, deux gestes sourcés suffisent
    manque = [n for n, ok in (("vu", len(vu) >= 2), ("sens", sens), ("objectif", objectif), ("routine", len(routine) >= min_routine), ("produits", produits or cid in SANS_PRODUIT)) if not ok]
    if manque:
        raise _Ecarte("incomplet : " + ", ".join(manque))
    titre, picto, zones = TABLE[cid]
    limites = _texte(c.get("limites"), 30) if autorises is not None else ""
    out = {"id": cid, "titre": titre, "picto": picto, "zones": zones, "vu": vu, **({"limites": limites} if limites else {}), "sens": sens, "objectif": objectif,
           "conseils": {**conseils, "eviter": eviter}, "routine": routine, "produits": produits, **({"autres": autres} if autres else {})}
    if autorises is not None:      # d'où vient ce qui est dit : les fiches de la bibliothèque citées, avec leur niveau de preuve et leur source
        out["sources"] = [{k: autorises[i][k] for k in ("id", "titre", "nature", "niveau", "source") if k in autorises[i]} for i in sorted(c.get("_cites", set()))]
    return out


def nettoyer_guide(b, cat: dict, description: dict, reponses: dict | None, echecs: dict | None = None, autorises: dict | None = None, permises: set | None = None) -> dict | None:
    """Revérifie le bloc « guide » : listes fermées, bornes, barbe seulement si visible ou demandée. None si rien d'affichable."""
    if isinstance(b, dict) and isinstance(b.get("chapitres"), list):      # forme du schéma : liste d'objets portant leur nom
        b = {**b, "chapitres": {c.get("chapitre"): c for c in b["chapitres"] if isinstance(c, dict) and isinstance(c.get("chapitre"), str)}}
    if not isinstance(b, dict) or not isinstance(b.get("chapitres"), dict) or not isinstance(b.get("ouverture"), list):
        return None
    phrases = [p for p in (_texte(x, 30) for x in b["ouverture"][:3]) if p]
    a_barbe = barbe_attendue(description, reponses)
    ch = (description.get("cheveux") or {}) if isinstance(description, dict) else {}
    tex = visagiste.TEXTURES.get(str(ch.get("texture", "") if isinstance(ch, dict) else "").strip().lower())
    listes, coupes = _listes(cat), {c["id"]: c for c in cat["coupes"]}
    chapitres, ecartes, retraits = [], {}, {}
    for cid in ORDRE:
        if cid == "barbe" and not a_barbe:
            ecartes[cid] = "pas de barbe visible ni demandée"
            continue
        if cid == "lunettes" and not lunettes_attendues(description, reponses):
            ecartes[cid] = "pas de lunettes portées ni demandées"
            continue
        if cid in (echecs or {}):
            ecartes[cid] = f"appel en échec : {echecs[cid]}"
            continue
        try:
            r = retraits.setdefault(cid, {}) if autorises is not None else None
            chapitres.append(_chapitre(cid, b["chapitres"].get(cid), listes, coupes, tex, (autorises or {}).get(cid) if autorises is not None else None, r, permises))
        except _Ecarte as e:
            ecartes[cid] = str(e)
    if ecartes:
        print(f"chapitres écartés : {ecartes}", flush=True)
    if not phrases or not chapitres:
        return None
    out = {"profil": {"barbe": a_barbe}, "ouverture": {"phrases": phrases}, "chapitres": chapitres, "ecartes": ecartes}
    if autorises is not None:
        out["controle"] = {k: v for k, v in retraits.items() if v}
        print(f"contrôle des citations : {out['controle']}", flush=True)
    return out
