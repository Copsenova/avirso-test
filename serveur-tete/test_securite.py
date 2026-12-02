"""Arbitrage final — la sécurité ne connaît aucune dérogation, et les droits dépendent de l'usage réel."""
import qualite as Q

REG = {"MAYO_ACNE": {"url": "https://www.mayoclinic.org/a", "niveau": "dermatologie"}}


# --- 1. Aucune dérogation à la sécurité, dans AUCUN profil ------------------
def test_un_contenu_de_sante_sans_niveau_reconnu_est_bloque_au_profil_source():
    # Les deux fiches « rasage » de l'atlas : URL de l'AAD, mais niveau déclaré « non vérifié ».
    e = {"titre": "Rasage : gestes généraux", "texte": "Rasage des poils du visage.",
         "source": "https://www.aad.org/public/everyday-care/skin-care-basics/hair/how-to-shave",
         "niveau": "non vérifié", "nature": "Savoir-faire"}
    assert Q.risque(e) == Q.RISQUE_SANTE
    assert Q.publiable(e, Q.PROFIL_SOURCE, REG) is False
    assert "pertinence_scientifique" in Q.refus(e, Q.PROFIL_SOURCE, REG)


def test_une_fiche_de_sante_avec_niveau_reconnu_passe_au_profil_source():
    # Les 96 fiches « dermatologie » de savoir.json : niveau de la hiérarchie de preuve.
    e = {"texte": "Si une irritation dure, voir un dermatologue.", "source": "MAYO_ACNE", "niveau": "dermatologie"}
    assert Q.risque(e) == Q.RISQUE_SANTE
    assert Q.publiable(e, Q.PROFIL_SOURCE, REG) is True


def test_la_securite_ne_derogate_pas_non_plus_en_inventaire():
    e = {"name_fr": "Cire chaude", "texte": "Épilation à la cire chaude du visage",
         "source": "Catalogue AVIRSO", "droits": "original"}
    assert Q.risque(e) == Q.RISQUE_SANTE
    assert Q.publiable(e, usage=Q.INVENTAIRE) is False


def test_un_inventaire_esthetique_reste_autorise():
    e = {"name_fr": "Fade", "texte": "Dégradé court sur les côtés", "source": "Catalogue AVIRSO", "droits": "original"}
    assert Q.publiable(e, usage=Q.INVENTAIRE) is True


# --- 2. Les droits dépendent de la nature de l'usage -----------------------
def test_les_usages_de_droits_sont_distingues():
    # Révisé le 02/12 : adaptation et traduction ajoutées, neuf usages au total (voir test_droits.py).
    assert len(Q.USAGES_DROITS) == 9
    assert {"adaptation", "traduction"} <= set(Q.USAGES_DROITS)


def test_un_fait_brut_ne_demande_pas_de_droits():
    # Un fait factuel (le nom d'une coupe, l'existence d'un ingrédient) n'est pas protégeable.
    e = {"name_fr": "Fade", "texte": "Dégradé court", "source": "Catalogue AVIRSO"}
    assert Q.droits_suffisants(e, "inventaire_factuel") is True


def test_un_referencement_demande_seulement_une_source_identifiee():
    e = {"texte": "x", "source": "https://www.aad.org/a"}
    assert Q.droits_suffisants(e, "referencement") is True


def test_une_reproduction_exige_des_droits_explicites():
    e = {"texte": "x", "source": "https://www.aad.org/a"}
    assert Q.droits_suffisants(e, "reproduction") is False
    assert Q.droits_suffisants(dict(e, droits="CC0"), "reproduction") is True


def test_une_image_et_une_animation_exigent_des_droits_explicites():
    e = {"texte": "x", "source": "https://polyhaven.com/a"}
    assert Q.droits_suffisants(e, "image") is False
    assert Q.droits_suffisants(e, "animation") is False
    assert Q.droits_suffisants(dict(e, droits="CC0 1.0"), "image") is True


def test_unknown_nest_jamais_une_autorisation_implicite():
    for usage in Q.USAGES_DROITS:
        e = {"texte": "x", "source": "https://x.eu", "source_rights": "UNKNOWN"}
        assert Q.droits_suffisants(e, usage) is False, usage


def test_une_citation_exige_un_fondement_en_plus_de_l_extrait():
    # Révisé le 02/12 : une attribution n'est pas une autorisation. L'extrait seul ne suffit plus.
    e = {"texte": "x", "source": "https://www.aad.org/a", "extrait": "x"}
    assert Q.droits_suffisants(e, "citation") is False
    assert Q.droits_suffisants(dict(e, fondement="exception de citation"), "citation") is True


def test_une_exploitation_de_donnees_exige_une_licence_de_base():
    e = {"texte": "x", "source": "https://ec.europa.eu/a"}
    assert Q.droits_suffisants(e, "donnees") is False
    assert Q.droits_suffisants(dict(e, droits="ODbL"), "donnees") is True


# --- 3. Les droits par usage sont branchés sur le critère bloquant ----------
def test_une_fiche_sans_fondement_ne_satisfait_pas_les_droits_de_citation():
    # Révisé le 02/12 : je m'étais trompé en concluant que citer suffisait. Il faut le fondement.
    e = {"texte": "x", "source": "MAYO_ACNE", "niveau": "dermatologie"}
    assert Q.evaluer(e, REG, usage=Q.RECOMMANDATION)["droits_reutilisation"] is False
    e2 = dict(e, fondement="exception de citation", extrait="x")
    assert Q.evaluer(e2, REG, usage=Q.RECOMMANDATION)["droits_reutilisation"] is True


def test_la_meme_fiche_ne_satisfait_pas_les_droits_pour_une_image():
    e = {"texte": "x", "source": "MAYO_ACNE", "niveau": "dermatologie"}
    assert Q.evaluer(e, REG, usage="image")["droits_reutilisation"] is False


def test_atlas_non_verifie_reste_bloque_en_recommandation():
    e = {"titre": "Balbo", "texte": "Barbe Balbo", "source": "10trim, Balding Beards", "niveau": "non vérifié"}
    assert Q.publiable(e, Q.PROFIL_PROGRESSIF, REG, usage=Q.RECOMMANDATION) is False
