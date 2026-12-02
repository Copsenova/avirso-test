"""Lot 1C §6 — les exclusions sont des règles explicites, pas un effet de bord de l'export."""
import json
import qualite as Q


def test_la_fiche_640_est_exclue_de_toute_publication():
    for usage in (Q.RECOMMANDATION, Q.INVENTAIRE, Q.USAGE_VEILLE, Q.USAGE_PEDAGOGIQUE):
        ok, motif = Q.usage_autorise(640, usage)
        assert ok is False, usage
        assert "attractivit" in motif or "masculinité" in motif


def test_les_sept_fiches_qoves_sont_reservees_a_la_veille():
    for i in (639, 641, 642, 643, 644, 645):
        assert Q.usage_autorise(i, Q.RECOMMANDATION)[0] is False, i
        assert Q.usage_autorise(i, Q.USAGE_VEILLE)[0] is True, i
    assert Q.usage_autorise(640, Q.USAGE_VEILLE)[0] is False, "640 reste exclue même en veille"


def test_les_trois_fiches_qui_refutent_les_canons_sont_candidates_au_pedagogique():
    for i in (649, 650, 653):
        assert Q.usage_autorise(i, Q.RECOMMANDATION)[0] is False, i
        ok, motif = Q.usage_autorise(i, Q.USAGE_PEDAGOGIQUE)
        assert ok is True, i
        assert "non normatif" in motif and "vérification" in motif


def test_les_trois_fiches_pedagogiques_du_lot_1E():
    """Décision du lot 1E : #646, #651 et #654 rejoignent les candidates pédagogiques — elles
    critiquent la mesure, réfutent les canons ou posent une limite méthodologique. Jamais en conseil."""
    for i in (646, 651, 654):
        assert Q.usage_autorise(i, Q.RECOMMANDATION)[0] is False, i
        ok, motif = Q.usage_autorise(i, Q.USAGE_PEDAGOGIQUE)
        assert ok is True, i
        assert "non normatif" in motif


def test_les_trois_fiches_archivees_du_lot_1E():
    """Décision du lot 1E : #647, #648 et #652 sont des archives — aucun usage, aucune publication."""
    for i in (647, 648, 652):
        for u in (Q.RECOMMANDATION, Q.SIMULATION, Q.USAGE_PEDAGOGIQUE, Q.USAGE_VEILLE):
            assert Q.usage_autorise(i, u)[0] is False, (i, u)


def test_une_fiche_ordinaire_nest_pas_concernee():
    assert Q.usage_autorise(489, Q.RECOMMANDATION)[0] is True


def test_les_seize_fiches_exclues_sont_toutes_couvertes_par_une_regle():
    """La règle couvre exactement les 16 fiches que l'export écartait par effet de bord."""
    assert len(Q.HORS_CONSEIL) == 16
    assert set(Q.HORS_CONSEIL) == set(range(639, 655))


def test_savoir_json_ne_contient_aucune_des_seize():
    fiches = {x["id"] for x in json.load(open("savoir.json", encoding="utf-8"))}
    assert not (fiches & set(Q.HORS_CONSEIL)), "une fiche écartée est entrée dans savoir.json"


def test_aucune_note_de_beaute_ni_classement_ne_peut_sortir():
    for t in ("Ta note de beauté est de 7 sur 10.",
              "Ton score de féminité est élevé.",
              "Score de masculinité : 62 %.",
              "Tu es plus attirant que la moyenne.",
              "Voici le visage idéal selon les canons.",
              "Classement d'attractivité : 3e décile.",
              "Ton niveau d'attractivité progresse."):
        assert Q.sortie_normative(t), t


def test_un_propos_descriptif_nest_pas_normatif():
    for t in ("Ton visage est plutôt carré, d'après tes photos : c'est une estimation.",
              "Une coupe plus courte dégage la mâchoire ; c'est une question de goût.",
              "Les proportions varient beaucoup d'une personne à l'autre."):
        assert Q.sortie_normative(t) == "", t
