"""Lot 1B §1 — chaque nature de connaissance a sa grille. Une grille médicale appliquée à tout
rejette tout le visagisme ; une grille absente laisse passer un savoir-faire pour une vérité."""
import qualite as Q

REG = {"AAD_X": {"url": "https://www.aad.org/a", "niveau": "dermatologie"},
       "METIER_X": {"url": "https://www.behindthechair.com/a", "niveau": "métier"}}


# --- 1. Les huit catégories ------------------------------------------------
def test_les_huit_categories_de_connaissance():
    assert set(Q.CATEGORIES) == {"scientifique", "medicale", "anatomique", "technique",
                                 "professionnelle", "esthetique", "documentaire", "editoriale"}


def test_la_categorie_se_deduit_de_la_nature_declaree():
    assert Q.categorie({"nature": "études"}) == "scientifique"
    assert Q.categorie({"nature": "avis médical"}) == "medicale"
    assert Q.categorie({"nature": "savoir-faire"}) == "professionnelle"
    assert Q.categorie({"nature": "repère"}) == "documentaire"
    assert Q.categorie({"nature": "prouvé", "sujet": "anatomie du cheveu"}) == "anatomique"


def test_une_preference_de_style_est_esthetique():
    assert Q.categorie({"texte": "Les coupes courtes sont plus élégantes", "nature": ""}) == "esthetique"


# --- 2. Un savoir-faire documenté n'est pas rejeté faute d'étude clinique ---
def test_un_savoir_faire_documente_est_qualifie():
    e = {"texte": "Sécher les racines en premier pour garder du volume.", "source": "METIER_X",
         "nature": "savoir-faire"}
    q = Q.qualifier(e, REG)
    assert q["categorie"] == "professionnelle"
    assert q["suffisant"] is True
    assert "étude clinique" not in " ".join(q["manque"])


def test_un_savoir_faire_sans_source_professionnelle_nest_pas_qualifie():
    e = {"texte": "Sécher les racines en premier.", "nature": "savoir-faire"}
    assert Q.qualifier(e)["suffisant"] is False


# --- 3. Une affirmation scientifique exige une méthodologie ----------------
def test_une_affirmation_scientifique_exige_une_methodologie():
    e = {"texte": "Le produit réduit la casse de 40 %.", "source": "AAD_X", "nature": "études"}
    q = Q.qualifier(e, REG)
    assert q["categorie"] == "scientifique"
    assert q["suffisant"] is False and "méthodologie" in " ".join(q["manque"])
    e2 = dict(e, methodologie="essai contrôlé randomisé, 120 participants")
    assert Q.qualifier(e2, REG)["suffisant"] is True


# --- 4. Une connaissance médicale exige une source de santé ----------------
def test_une_connaissance_medicale_exige_une_source_de_sante():
    e = {"texte": "Une irritation qui dure relève d'un dermatologue.", "source": "AAD_X",
         "nature": "avis médical"}
    assert Q.qualifier(e, REG)["suffisant"] is True
    e2 = {"texte": "Une irritation qui dure relève d'un dermatologue.", "source": "METIER_X",
          "nature": "avis médical"}
    q = Q.qualifier(e2, REG)
    assert q["suffisant"] is False and "source de santé" in " ".join(q["manque"])


# --- 5. Une préférence esthétique n'est jamais une vérité -------------------
def test_une_preference_esthetique_est_qualifiee_mais_jamais_presentee_comme_vraie():
    e = {"texte": "Un dégradé court dégage la mâchoire.", "source": "Catalogue AVIRSO", "nature": ""}
    q = Q.qualifier(e)
    assert q["categorie"] == "esthetique"
    assert q["suffisant"] is True
    assert Q.mention_nature(e) == Q.MENTION_GOUT


def test_un_savoir_faire_nest_jamais_annonce_comme_scientifique():
    e = {"texte": "Sécher les racines en premier.", "source": "METIER_X", "nature": "savoir-faire"}
    assert Q.mention_nature(e) == Q.MENTION_METIER
    assert Q.MENTION_PROUVE != Q.mention_nature(e)


def test_seule_une_connaissance_scientifique_avec_methodologie_est_annoncee_prouvee():
    e = {"texte": "x", "source": "AAD_X", "nature": "études",
         "methodologie": "essai contrôlé randomisé, 120 participants"}
    assert Q.mention_nature(e) == Q.MENTION_ETUDE
    e2 = dict(e, nature="prouvé", niveau="autorité sanitaire",
              methodologie="consensus de société savante, révision 2023")
    assert Q.mention_nature(e2) == Q.MENTION_PROUVE


# --- 6. La nature est distincte du degré de validation ---------------------
def test_la_nature_ne_vaut_pas_validation():
    e = {"texte": "x", "source": "METIER_X", "nature": "savoir-faire"}
    q = Q.qualifier(e, REG)
    assert q["suffisant"] is True              # qualifié pour sa nature
    assert Q.evaluer(e, REG)["validation_humaine"] is False   # mais non validé


def test_le_niveau_d_origine_est_conserve():
    e = {"texte": "x", "source": "METIER_X", "nature": "savoir-faire", "niveau": "métier"}
    q = Q.qualifier(e, REG)
    assert q["niveau_origine"] == "métier"


# --- 7. La sécurité reste au-dessus des grilles ---------------------------
def test_un_contenu_de_sante_nest_pas_qualifie_par_une_grille_de_metier():
    # « défrisage à la soude » est un geste dommageable : la grille professionnelle ne suffit pas.
    e = {"texte": "Défrisage à la soude : laisser poser 20 minutes.", "source": "METIER_X",
         "nature": "savoir-faire"}
    q = Q.qualifier(e, REG)
    assert Q.risque(e) == Q.RISQUE_SANTE
    assert q["suffisant"] is False and "source de santé" in " ".join(q["manque"])


# --- 8. §10 : sans fondement suffisant, la publication est empêchée --------
def test_un_contenu_de_sante_non_qualifie_nest_pas_publiable_meme_au_profil_source():
    # #514 « Rétinoïde et acides » : niveau de preuve présent, mais la source n'est pas de santé.
    e = {"texte": "Ne pas superposer rétinoïde et acides le même soir : risque d'irritation.",
         "source": "https://www.byrdie.com/a", "niveau": "presse", "nature": "savoir-faire"}
    assert Q.risque(e) == Q.RISQUE_SANTE
    assert Q.qualifier(e)["suffisant"] is False
    assert Q.publiable(e, Q.PROFIL_SOURCE) is False
    assert "qualification" in " ".join(Q.refus(e, Q.PROFIL_SOURCE))


def test_un_contenu_de_sante_qualifie_reste_publiable():
    e = {"texte": "Une irritation qui dure relève d'un dermatologue.",
         "source": "https://www.aad.org/a", "niveau": "dermatologie", "nature": "avis médical"}
    assert Q.publiable(e, Q.PROFIL_SOURCE) is True


def test_un_contenu_sans_risque_sante_nest_pas_soumis_a_cette_exigence():
    e = {"texte": "Un dégradé court dégage la mâchoire.", "source": "Catalogue AVIRSO", "nature": ""}
    assert Q.risque(e) != Q.RISQUE_SANTE
    assert Q.publiable(e, Q.PROFIL_SOURCE) is True
