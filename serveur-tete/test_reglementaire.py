"""Lot 1B — un avertissement réglementaire n'est pas un résultat d'étude : ses critères diffèrent.

Une autorité sanitaire qui publie un avertissement ne publie pas une étude : exiger d'elle une
méthodologie expérimentale est une faute de catégorie. Inversement, son avertissement ne devient pas
une preuve d'efficacité.
"""
import qualite as Q

REG = {"FDA_AHA": {"url": "https://www.fda.gov/cosmetics/ingredients/alpha-hydroxy-acids",
                   "editeur": "Food and Drug Administration (États-Unis)", "niveau": "autorité sanitaire"},
       "PORES_2016": {"url": "https://pubmed.ncbi.nlm.nih.gov/26918966/",
                      "editeur": "Lee SJ et al. Dermatologic Surgery 2016", "niveau": "étude"}}


def test_un_avertissement_reglementaire_est_reconnu():
    e = {"texte": "La FDA recommande de limiter la concentration et de protéger la peau du soleil.",
         "source": "FDA_AHA", "nature": "avis médical"}
    assert Q.type_affirmation(e, REG) == "avertissement_reglementaire"


def test_un_resultat_d_etude_est_reconnu():
    e = {"texte": "Une revue dermatologique retient trois causes aux pores visibles.",
         "source": "PORES_2016", "nature": "études"}
    assert Q.type_affirmation(e, REG) == "resultat_etude"


def test_un_avertissement_reglementaire_nexige_pas_de_methodologie():
    e = {"texte": "La FDA recommande de limiter la concentration et de protéger du soleil.",
         "source": "FDA_AHA", "nature": "avis médical"}
    q = Q.qualifier(e, REG)
    assert "méthodologie déclarée" not in (q["manque"] or []), \
        "une autorité sanitaire ne publie pas une étude : pas de méthodologie à exiger"
    assert q["suffisant"] is True


def test_un_resultat_d_etude_exige_toujours_sa_methodologie():
    e = {"texte": "Trois causes sont retenues.", "source": "PORES_2016", "nature": "études"}
    q = Q.qualifier(e, REG)
    assert "méthodologie déclarée" in (q["manque"] or [])


def test_un_avertissement_ne_devient_pas_une_preuve_d_efficacite():
    e = {"texte": "La FDA recommande de limiter la concentration.", "source": "FDA_AHA",
         "nature": "avis médical"}
    m = Q.mention_nature(e).lower()
    for mot in ("prouv", "démontr", "efficac"):
        assert mot not in m, mot


def test_la_securite_ne_derogate_pas_pour_un_avertissement():
    # un avertissement réglementaire reste un contenu de santé : il lui faut une source de santé
    e = {"texte": "Limiter la concentration pour éviter les brûlures.", "source": "METIER_INCONNU",
         "nature": "avis médical"}
    assert Q.risque(e) == Q.RISQUE_SANTE
    assert Q.publiable(e, Q.PROFIL_SOURCE, REG) is False


def test_une_information_d_autorite_sanitaire_nest_pas_un_resultat_d_etude():
    """Une autorité qui énonce un fait n'a pas publié une étude : pas de méthodologie à exiger."""
    e = {"texte": "La couleur de l'iris va du bleu très clair au marron foncé selon la mélanine.",
         "source": "MEDLINE", "nature": "prouvé"}
    reg = {"MEDLINE": {"url": "https://medlineplus.gov/a", "editeur": "MedlinePlus Genetics",
                       "niveau": "autorité sanitaire"}}
    assert Q.type_affirmation(e, reg) == "information_autorite_sanitaire"
    assert "méthodologie déclarée" not in (Q.qualifier(e, reg)["manque"] or [])


def test_les_deux_types_d_autorite_sont_distingues():
    reg = {"FDA": {"url": "https://www.fda.gov/a", "editeur": "FDA", "niveau": "autorité sanitaire"}}
    garde = {"texte": "Éviter le soleil pendant l'utilisation.", "source": "FDA", "nature": "avis médical"}
    info = {"texte": "Les AHA se trouvent dans de nombreux cosmétiques.", "source": "FDA", "nature": "prouvé"}
    assert Q.type_affirmation(garde, reg) == "avertissement_reglementaire"
    assert Q.type_affirmation(info, reg) == "information_autorite_sanitaire"
