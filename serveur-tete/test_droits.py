"""Lot 1B — une attribution n'est pas une autorisation. Neuf usages, chacun avec son fondement."""
import qualite as Q

REG = {"MAYO_ACNE": {"url": "https://www.mayoclinic.org/a", "niveau": "dermatologie"}}


# --- 1. Les neuf usages, adaptation et traduction comprises -----------------
def test_les_neuf_usages_de_droits():
    assert set(Q.USAGES_DROITS) == {"referencement", "citation", "reproduction", "adaptation",
                                    "traduction", "donnees", "image", "animation", "inventaire_factuel"}


# --- 2. Révision du 02/12 : une attribution ne suffit pas pour citer --------
def test_le_referencement_se_contente_d_une_source_identifiee():
    # Renvoyer vers une source ne reproduit rien : c'est le seul usage qu'une URL suffit à fonder.
    assert Q.droits_suffisants({"texte": "x", "source": "https://www.aad.org/a"}, "referencement") is True


def test_une_citation_exige_desormais_un_fondement_et_un_extrait_borne():
    # Avant : une source identifiée suffisait. Révisé : il faut un fondement de droit déclaré
    # (licence, exception de citation invoquée) ET un extrait délimité.
    e = {"texte": "x", "source": "https://www.aad.org/a"}
    assert Q.droits_suffisants(e, "citation") is False
    assert Q.droits_suffisants(dict(e, fondement="exception de citation", extrait="une phrase"), "citation") is True


def test_un_extrait_sans_fondement_ne_suffit_pas():
    e = {"texte": "x", "source": "https://www.aad.org/a", "extrait": "une phrase"}
    assert Q.droits_suffisants(e, "citation") is False


def test_un_fondement_sans_extrait_ne_suffit_pas():
    e = {"texte": "x", "source": "https://www.aad.org/a", "fondement": "exception de citation"}
    assert Q.droits_suffisants(e, "citation") is False


def test_reproduction_adaptation_traduction_exigent_une_licence_nommee():
    e = {"texte": "x", "source": "https://www.aad.org/a", "fondement": "exception de citation", "extrait": "x"}
    for usage in ("reproduction", "adaptation", "traduction", "donnees", "image", "animation"):
        assert Q.droits_suffisants(e, usage) is False, usage
        assert Q.droits_suffisants(dict(e, droits="CC BY 4.0"), usage) is True, usage


def test_unknown_nest_jamais_une_autorisation_pour_aucun_usage():
    for usage in Q.USAGES_DROITS:
        e = {"texte": "x", "source": "https://x.eu", "source_rights": "UNKNOWN",
             "fondement": "exception de citation", "extrait": "x"}
        assert Q.droits_suffisants(e, usage) is False, usage


def test_un_inventaire_factuel_reste_fonde_sur_la_provenance():
    assert Q.droits_suffisants({"name_fr": "Fade", "texte": "Dégradé", "source": "Catalogue AVIRSO"},
                               "inventaire_factuel") is True


# --- 3. Conséquence mesurée sur les 200 fiches ------------------------------
def test_les_200_fiches_ne_satisfont_plus_automatiquement_les_droits():
    import json
    import bibliotheque as B
    c = B.ouvrir("/home/claude/prive/biblio/beaute.db")
    reg = B.registre(c)
    fiches = json.load(open("savoir.json", encoding="utf-8"))
    ok = [f for f in fiches if Q.evaluer(f, reg, usage=Q.RECOMMANDATION)["droits_reutilisation"] is True]
    assert len(ok) == 0, "aucune fiche ne porte de fondement de droit : %d en portent" % len(ok)


# --- 4. Le fondement et son justificatif sont conservés ---------------------
def test_le_fondement_est_restitue_avec_son_justificatif():
    e = {"texte": "x", "source": "https://www.aad.org/a", "fondement": "exception de citation",
         "extrait": "une phrase", "justificatif": "https://www.aad.org/conditions"}
    f = Q.fondement_droits(e, "citation")
    assert f["usage"] == "citation" and f["fondement"] == "exception de citation"
    assert f["justificatif"] == "https://www.aad.org/conditions" and f["suffisant"] is True


def test_sans_fondement_le_motif_est_explicite():
    f = Q.fondement_droits({"texte": "x", "source": "https://www.aad.org/a"}, "citation")
    assert f["suffisant"] is False
    assert "fondement" in " | ".join(f["manque"]) and "extrait" in " | ".join(f["manque"])
