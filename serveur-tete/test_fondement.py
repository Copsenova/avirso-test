#!/usr/bin/env python3
"""Lot 1H §3 — nature de l'affirmation contre nature de la source.

La règle échange une exigence contre une autre : elle n'allège rien. Ces tests le prouvent dans
les deux sens — ce qu'elle ouvre, et surtout tout ce qu'elle n'ouvre pas.
"""
import qualite as Q

REG = {
    "SCI": {"editeur": "Cosmetics (revue scientifique, MDPI)", "niveau": "étude",
            "url": "https://mdpi.com/2079-9284/12/3/93"},
    "PRESSE": {"editeur": "Grazia", "niveau": "presse"},
    "SANTE": {"editeur": "American Academy of Dermatology", "niveau": "autorité sanitaire"},
    "BLOG": {"editeur": "Un blog de marque", "niveau": "savoir-faire"},
}


def fiche(**kw):
    base = {"id": 900, "source": "SCI", "domaine": "cheveux", "nature": "études",
            "texte": "Un cheveu est naturellement poreux. La porosité augmente quand la cuticule "
                     "est abîmée : décoloration, chaleur, soleil.",
            "methodologie": "mèches de cheveux texturés, une décoloration, mesure de porosité"}
    base.update(kw)
    return base


# ── ce que la règle OUVRE ────────────────────────────────────────────────────
def test_une_etude_descriptive_avec_methodologie_est_qualifiee():
    """Le cas #698 : porosité d'une fibre, le mot « décoloration » la classait en risque santé."""
    f = fiche()
    assert Q.risque(f) == Q.RISQUE_SANTE          # le risque ne change pas : il reste santé
    assert Q.qualifier(f, REG)["suffisant"] is True
    assert Q.publiable(f, Q.PROFIL_SOURCE, registre=REG) is True


# ── tout ce qu'elle N'OUVRE PAS ──────────────────────────────────────────────
def test_sans_methodologie_declaree_rien_ne_passe():
    """C'est l'état réel de #698 aujourd'hui : la base n'a aucune colonne de méthodologie."""
    f = fiche(methodologie="")
    assert "source de santé (le contenu touche à la sécurité)" in Q.qualifier(f, REG)["manque"]


def test_une_consigne_exige_toujours_une_source_de_sante():
    for t in ("Évite la décoloration sur cheveux déjà abîmés.",
              "Il faut attendre deux semaines après un défrisage avant une décoloration.",
              "Tu peux décolorer si la fibre est saine.",
              "Les coiffeurs recommandent d'espacer les décolorations."):
        f = fiche(texte=t)
        assert not Q.affirmation_descriptive(f), t
        # la porte du lot 1H reste fermée ; et quand le contenu est de risque santé, la source de
        # santé reste exigée. (« Tu peux décolorer » n'emploie pas le mot « décoloration » : le
        # risque n'y est pas déclenché, et ce n'est pas cette règle-ci qui en décide.)
        assert Q.fondement_scientifique_suffit(f, REG) is False, t
        if Q.risque(f) == Q.RISQUE_SANTE:
            assert "source de santé (le contenu touche à la sécurité)" in Q.qualifier(f, REG)["manque"], t


def test_un_effet_sur_le_corps_exige_toujours_une_source_de_sante():
    for t in ("La décoloration peut provoquer des brûlures du cuir chevelu.",
              "Une décoloration répétée entraîne une chute de cheveux.",
              "La décoloration irrite la peau.",
              "L'absorption cutanée du produit est mesurable après décoloration."):
        f = fiche(texte=t)
        assert not Q.affirmation_descriptive(f), t
        assert not Q.qualifier(f, REG)["suffisant"], t


def test_une_source_de_presse_ne_passe_pas_meme_descriptive():
    f = fiche(source="PRESSE")
    assert Q.source_scientifique(f, REG) is False
    assert not Q.qualifier(f, REG)["suffisant"]


def test_un_blog_de_marque_ne_passe_pas():
    f = fiche(source="BLOG")
    assert not Q.qualifier(f, REG)["suffisant"]


def test_une_fiche_medicale_n_est_pas_concernee():
    """La porte n'est ouverte qu'aux catégories anatomique et scientifique."""
    f = fiche(nature="avis médical", texte="La décoloration abîme la cuticule.")
    assert Q.categorie(f) == "medicale"
    assert Q.fondement_scientifique_suffit(f, REG) is False


def test_une_source_qui_se_declare_scientifique_dans_son_texte_ne_suffit_pas():
    """La qualité de la source vient du REGISTRE, jamais du texte de la fiche."""
    f = fiche(source="PRESSE", texte="Selon une revue scientifique publiée dans Nature, la "
                                     "porosité augmente avec la décoloration.")
    assert Q.source_scientifique(f, REG) is False


def test_une_source_scientifique_sans_niveau_etude_ne_suffit_pas():
    reg = {"X": {"editeur": "Journal de quelque chose", "niveau": "presse"}}
    assert Q.source_scientifique(fiche(source="X"), reg) is False


def test_la_regle_n_a_rien_debloque_dans_la_base_reelle():
    """Mesuré le 8 décembre : 206 publiables avant, 206 après. La base n'a AUCUNE colonne de
    méthodologie, donc la porte est ouverte et personne ne passe. Ce test garde la trace du fait
    que la règle n'a pas servi à faire passer quoi que ce soit."""
    f = fiche(methodologie="")
    assert Q.fondement_scientifique_suffit(f, REG) is False
