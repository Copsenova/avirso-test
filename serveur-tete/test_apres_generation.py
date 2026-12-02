"""Lot 1A — le contrôle existe AVANT et APRÈS la génération des agents."""
import agents, qualite as Q

CATALOGUE = [{"id": 489, "sujet": "Actifs", "titre": "A", "texte": "x"},
             {"id": 490, "sujet": "Actifs", "titre": "B", "texte": "y"}]

# Un conseil minimal mais complet : nettoyer() refuse une analyse vide, c'est son rôle.
def conseil(**extra):
    base = {"accroche": "Voici ce que je vois sur tes photos.",
            "suite": "On peut avancer zone par zone.",
            "sujets": [{"pictogramme": "visage", "titre": "Cheveux", "constat": "Fibre fine",
                        "consequence": "Le volume retombe", "action": "Sécher racines en premier",
                        "zone": "cheeks", "fiches": [489]}]}
    base.update(extra)
    return base


def test_avant_generation_seules_les_fiches_filtrees_entrent():
    # Le filtre d'entrée est qualite.filtrer : une fiche sans provenance n'atteint pas l'agent.
    brut = [{"id": 1, "texte": "x", "source_document": "Texte collé(1).txt"},
            {"id": 2, "texte": "y", "source": "https://www.aad.org/a"}]
    gardes, ecartes = Q.filtrer(brut, Q.PROFIL_SOURCE)
    assert [g["id"] for g in gardes] == [2] and ecartes == 1


def test_apres_generation_une_fiche_inventee_est_retiree():
    r = agents.nettoyer(conseil(selection=[{"id": 489, "pourquoi": "ok"},
                                           {"id": 999, "pourquoi": "inventée"}]), CATALOGUE)
    assert [s["id"] for s in r.get("selection", [])] == [489]


def test_apres_generation_un_agent_ne_peut_pas_se_declarer_valide():
    r = agents.nettoyer(conseil(validation="validé par l'assistant",
                                relecture="relu automatiquement", approbation="oui"), CATALOGUE)
    for champ in ("validation", "relecture", "approbation"):
        assert champ not in r, champ


def test_apres_generation_un_agent_ne_peut_pas_ajouter_une_mention_validee():
    r = agents.nettoyer(conseil(mention=Q.MENTION_VALIDEE), CATALOGUE)
    assert r.get("mention") != Q.MENTION_VALIDEE


def test_le_point_de_service_applique_deux_regimes():
    """atlas.json au profil cible (aucune source au registre), savoir.json au dispositif transitoire."""
    src = open("avirso_tete.py", encoding="utf-8").read()
    assert 'qualite.PROFIL_PROGRESSIF, reg, usage=qualite.RECOMMANDATION' in src
    assert 'qualite.PROFIL_SOURCE, reg, usage=qualite.RECOMMANDATION' in src


def test_les_deux_fiches_rasage_sont_ecartees():
    import json, qualite as Q, bibliotheque as B
    c = B.ouvrir("/home/claude/prive/biblio/beaute.db")
    reg = B.registre(c)
    atlas = json.load(open("atlas.json", encoding="utf-8"))
    rasage = [x for x in atlas if "asage" in str(x.get("titre", ""))]
    assert len(rasage) == 2
    for x in rasage:
        assert Q.risque(x) == Q.RISQUE_SANTE
        assert Q.publiable(x, Q.PROFIL_PROGRESSIF, reg, usage=Q.RECOMMANDATION) is False
    gardes, ecartes = Q.filtrer(atlas, Q.PROFIL_PROGRESSIF, reg, usage=Q.RECOMMANDATION)
    assert ecartes == 88 and gardes == []
