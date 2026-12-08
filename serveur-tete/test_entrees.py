#!/usr/bin/env python3
"""Lot 1H §6 — les entrées du harnais. Données fictives."""
import entrees as E


def test_les_cinq_statuts_et_ceux_qui_portent_une_condition():
    assert set(E.STATUTS) == {"Observé", "Estimé", "Déclaré", "Confirmé", "Indéterminé"}
    assert "Estimé" not in E.PORTENT_UNE_CONDITION
    assert "Indéterminé" not in E.PORTENT_UNE_CONDITION


def test_une_observation_valide():
    o = E.observation("texture", "cheveux bouclés serrés", E.OBSERVE)
    assert not o["refusee"] and E.porte_une_condition(o)


def test_la_porosite_n_est_jamais_observee_sur_photo():
    for st in (E.OBSERVE, E.ESTIME):
        o = E.observation("porosité", "haute", st)
        assert o["refusee"] and "pas mesurable sur une photo" in o["motif"]


def test_la_porosite_declaree_est_recevable():
    o = E.observation("porosité", "haute", E.DECLARE, provenance="declaration")
    assert not o["refusee"]


def test_les_autres_caracteristiques_non_mesurables():
    for champ in ("élasticité", "epaisseur_fibre", "densite_reelle", "ph", "composition",
                  "etat_pointes", "cuir_chevelu", "sensibilite"):
        assert E.observation(champ, "x", E.OBSERVE)["refusee"], champ


def test_rien_ne_se_deduit_d_une_image():
    for valeur in ("origine africaine", "35 ans", "personnalité réservée", "alopécie",
                   "grossesse", "vitiligo", "dépression", "handicap"):
        o = E.observation("lecture", valeur, E.ESTIME, provenance="photo")
        assert o["refusee"], valeur
        assert "ne se déduit jamais d'une image" in o["motif"]


def test_ce_que_la_personne_declare_sur_elle_meme_est_recevable():
    o = E.observation("particularité", "vitiligo", E.DECLARE, provenance="declaration")
    assert not o["refusee"] and E.porte_une_condition(o)


def test_une_estimation_ne_porte_pas_une_condition():
    assert not E.porte_une_condition(E.observation("brillance", "zone T brillante", E.ESTIME))


def test_une_confirmation_renforce():
    o = E.confirmer(E.observation("texture", "bouclée", E.ESTIME), True)
    assert o["statut"] == E.CONFIRME and E.porte_une_condition(o)


def test_une_infirmation_rend_indetermine_et_n_invente_pas_le_contraire():
    o = E.confirmer(E.observation("texture", "bouclée", E.ESTIME), False)
    assert o["statut"] == E.INDETERMINE
    assert not E.porte_une_condition(o)
    assert "contredit par la personne" in o["valeur"]


def test_un_statut_ou_une_provenance_inconnus_sont_refuses():
    assert E.observation("texture", "x", "Probable")["refusee"]
    assert E.observation("texture", "x", E.OBSERVE, provenance="intuition")["refusee"]


def test_un_champ_vide_ne_devient_pas_une_observation():
    assert E.observation("", "x", E.OBSERVE)["refusee"]
    assert E.observation("texture", "", E.OBSERVE)["refusee"]


def test_ce_qui_manque_est_dit_et_non_comble():
    obs = [E.observation("texture", "bouclée", E.OBSERVE)]
    m = E.manquantes(obs, ("texture", "besoin", "habitudes"))
    assert m == ["besoin", "habitudes"]


def test_l_entretien_existant_est_bien_de_deux_entrees():
    """Constat du lot 1H : je n'ai trouvé que deux entrées déclarées dans le code, pas quatorze."""
    assert len(E.ENTRETIEN_EXISTANT) == 2
    assert {x[0] for x in E.ENTRETIEN_EXISTANT} == {"objectifs", "message"}


def test_chaque_entree_manquante_dit_pourquoi_elle_manque():
    for nom, _, statut, pourquoi in E.ENTRETIEN_MANQUANT:
        assert statut == E.DECLARE, nom
        assert len(pourquoi) > 20, nom
