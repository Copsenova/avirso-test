"""Lot 1D §1 — chaque affirmation est individualisée et porte de quoi être contrôlée.

L'agent ne s'attribue ni statut ni validation : il référence une observation, et le SERVEUR
résout son statut et sa provenance. Aucune valeur manquante n'est fabriquée pour rendre une
ancienne réponse compatible : elle est refusée.
"""
import pytest
import agents, qualite as Q


# --- 1. Le schéma exige les dix éléments ---------------------------------
def test_le_schema_exige_les_dix_elements_par_affirmation():
    champs = agents.SCHEMA_CONSEILLER["properties"]["affirmations"]["items"]["properties"]
    for attendu in ("observation_id", "fiche_id", "fiche_version", "source_id", "extrait",
                    "conditions", "precautions", "exclusions", "limites", "nature_affirmation"):
        assert attendu in champs, attendu


def test_l_agent_ne_fournit_ni_identifiant_d_affirmation_ni_statut():
    """L'identifiant stable et le statut sont attribués par le serveur, jamais par l'agent."""
    champs = agents.SCHEMA_CONSEILLER["properties"]["affirmations"]["items"]["properties"]
    for interdit in ("affirmation_id", "statut_observation", "provenance_observation",
                     "validation", "certitude", "approuve"):
        assert interdit not in champs, interdit


def test_les_quatre_provenances_sont_definies():
    assert set(agents.PROVENANCES) == {"photo", "declaration", "documentaire", "preference"}


def test_la_consigne_decrit_les_affirmations_et_interdit_l_auto_attribution():
    c = agents.CONSIGNE_CONSEILLER if hasattr(agents, "CONSIGNE_CONSEILLER") else ""
    src = c or open("agents.py", encoding="utf-8").read()
    assert "affirmations" in src
    assert "n'attribue" in src or "ne t'attribue" in src


# --- 2. Le serveur attribue l'identifiant stable et résout le statut ----
def test_le_serveur_attribue_un_identifiant_stable_et_versionne():
    a = {"observation_id": "OBS-cheveux-1", "fiche_id": 700, "fiche_version": "2026-11",
         "source_id": "METIER_X", "extrait": "Sécher les racines en premier",
         "conditions": [], "precautions": [], "exclusions": [], "limites": [],
         "nature_affirmation": "recommandation_professionnelle",
         "texte": "Sécher les racines en premier donne du volume."}
    obs = {"OBS-cheveux-1": {"statut": "Estimé", "provenance": "photo"}}
    r = agents.identifier_affirmations([a], obs)
    assert r[0]["affirmation_id"].startswith("AFF-")
    assert r[0]["affirmation_version"] == 1
    # même contenu, même identifiant : il est stable
    assert agents.identifier_affirmations([a], obs)[0]["affirmation_id"] == r[0]["affirmation_id"]


def test_le_statut_vient_de_l_observation_pas_de_l_agent():
    a = {"observation_id": "OBS-1", "fiche_id": 700, "fiche_version": "2026-11",
         "source_id": "METIER_X", "extrait": "x", "conditions": [], "precautions": [],
         "exclusions": [], "limites": [], "nature_affirmation": "x", "texte": "y",
         "statut_observation": "Confirmé"}          # l'agent tente de se l'attribuer
    obs = {"OBS-1": {"statut": "Estimé", "provenance": "photo"}}
    r = agents.identifier_affirmations([a], obs)[0]
    assert r["statut_observation"] == "Estimé", "le statut de l'agent doit être écrasé par celui du serveur"
    assert r["provenance_observation"] == "photo"


def test_une_observation_inconnue_rend_le_statut_indetermine():
    a = {"observation_id": "OBS-FANTOME", "fiche_id": 700, "fiche_version": "2026-11",
         "source_id": "METIER_X", "extrait": "x", "conditions": [], "precautions": [],
         "exclusions": [], "limites": [], "nature_affirmation": "x", "texte": "y"}
    r = agents.identifier_affirmations([a], {})[0]
    assert r["statut_observation"] == "Indéterminé"
    assert r["provenance_observation"] == "indeterminee"


# --- 3. Aucune valeur manquante n'est fabriquée -------------------------
def test_une_affirmation_incomplete_est_refusee_et_non_completee():
    incomplete = {"texte": "Sécher les racines.", "fiche_id": 700}
    r = agents.identifier_affirmations([incomplete], {})
    assert r == [] or r[0].get("refusee"), "une affirmation incomplète ne doit pas être complétée"
    if r:
        assert "champs manquants" in r[0].get("motif", "")


def test_une_ancienne_reponse_sans_affirmations_est_signalee():
    """Les anciennes réponses n'ont pas d'affirmations : on le dit, on ne fabrique rien."""
    c = {"accroche": "Voici.", "suite": "Suite.",
         "sujets": [{"pictogramme": "visage", "titre": "Cheveux", "constat": "Fibre fine",
                     "consequence": "x", "action": "y", "zone": "cheeks", "fiches": [700]}]}
    r = agents.nettoyer(c, [{"id": 700, "titre": "Racines", "texte": "Sécher les racines en premier.",
                             "niveau": "métier", "nature": "savoir-faire", "source": "METIER_X",
                             "releve": "2026-11"}])
    assert r["controle_contenu"]["affirmations"] == [], "aucune affirmation ne doit être fabriquée"
    assert "ancienne réponse" in " ".join(r["controle_contenu"]["motifs"])


# --- 4. Les cinq blocs sont préservés -----------------------------------
def test_les_cinq_blocs_restent_dans_la_consigne():
    src = open("chapitres.py", encoding="utf-8").read()
    assert "cinq blocs" in src
    for bloc in ("Constat", "Mécanisme", "Harmonie", "Routine", "Outils"):
        assert bloc.lower() in src.lower(), bloc
