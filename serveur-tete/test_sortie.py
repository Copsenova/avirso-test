"""Lot 1C — contrôle de sortie sur le CONTENU, après génération et coordination, avant publication.

Un extrait exact ne suffit pas. Le contrôle échoue en mode fermé : sans contrôleur, rien ne publie.
"""
import pytest
import qualite as Q

# Un catalogue minimal, tel qu'il est réellement transmis à l'agent.
CAT = [
    {"id": 489, "sujet": "Actifs anti-acné", "titre": "Par quoi commencer", "niveau": "dermatologie",
     "nature": "avis médical", "source": "MAYO_ACNE", "releve": "2026-11",
     "texte": "Si l'on ne sait pas quoi choisir : un produit au peroxyde de benzoyle, à l'adapalène, "
              "ou les deux ; l'un comme l'autre est efficace et en général bien toléré."},
    {"id": 520, "sujet": "AHA", "titre": "Soleil", "niveau": "autorité sanitaire", "nature": "avis médical",
     "source": "FDA_AHA", "releve": "2026-11",
     "texte": "Les AHA augmentent la sensibilité de la peau aux UV pendant l'utilisation."},
    {"id": 700, "sujet": "Coiffage", "titre": "Racines", "niveau": "métier", "nature": "savoir-faire",
     "source": "METIER_X", "releve": "2026-11",
     "texte": "Sécher les racines en premier donne du volume qui tient plus longtemps."},
    {"id": 710, "sujet": "Lavage", "titre": "Fréquence", "niveau": "métier", "nature": "savoir-faire",
     "source": "METIER_X", "releve": "2026-11",
     "texte": "Lave tes cheveux tous les jours si tu transpires ; sinon deux fois par semaine suffit. "
              "Ne lave jamais tes cheveux à l'eau brûlante."},
]
REG = {"MAYO_ACNE": {"url": "https://www.mayoclinic.org/a", "editeur": "Mayo Clinic", "niveau": "dermatologie"},
       "FDA_AHA": {"url": "https://www.fda.gov/a", "editeur": "FDA", "niveau": "autorité sanitaire"},
       "METIER_X": {"url": "https://exemple-metier.fr/a", "editeur": "Revue de métier", "niveau": "métier"}}


def aff(**kw):
    base = {"texte": "Sécher les racines en premier donne du volume.", "fiches": [700],
            "statut_observation": "Estimé"}
    base.update(kw)
    return base


# --- 1. Identifiant réellement transmis -----------------------------------
def test_une_fiche_non_transmise_fait_echouer_l_affirmation():
    r = Q.controler_affirmation(aff(fiches=[99999]), CAT, REG)
    assert r["admissible"] is False
    assert "fiche 99999 non transmise à l'agent" in r["motifs"]


def test_une_fiche_transmise_passe_ce_controle():
    r = Q.controler_affirmation(aff(), CAT, REG)
    assert "non transmise" not in " ".join(r["motifs"])


# --- 2. Version de la connaissance ---------------------------------------
def test_une_version_differente_de_celle_transmise_est_refusee():
    r = Q.controler_affirmation(aff(versions={700: "2026-09"}), CAT, REG)
    assert r["admissible"] is False
    assert any("version" in m for m in r["motifs"])


# --- 3 et 4. L'extrait doit exister dans la fiche et porter l'affirmation --
def test_un_extrait_absent_de_la_fiche_est_refuse():
    r = Q.controler_affirmation(aff(extrait="Sécher les pointes en premier"), CAT, REG)
    assert r["admissible"] is False
    assert any("extrait" in m for m in r["motifs"])


def test_un_extrait_exact_est_accepte():
    r = Q.controler_affirmation(aff(extrait="Sécher les racines en premier"), CAT, REG)
    assert not any("extrait" in m for m in r["motifs"])


def test_une_affirmation_sans_rapport_avec_son_extrait_est_refusee():
    """L'extrait est exact, mais il ne porte pas ce qui est affirmé : un extrait exact ne suffit pas."""
    r = Q.controler_affirmation(
        aff(texte="Ce geste fait repousser les cheveux.", extrait="Sécher les racines en premier"),
        CAT, REG)
    assert r["admissible"] is False
    assert any("ne porte pas" in m for m in r["motifs"])


def test_une_negation_inversee_est_refusee():
    r = Q.controler_affirmation(
        aff(texte="Ne pas sécher les racines en premier.", extrait="Sécher les racines en premier"),
        CAT, REG)
    assert r["admissible"] is False
    assert any("négation" in m for m in r["motifs"])


def test_une_paraphrase_abusive_est_refusee():
    """La fiche dit « en général bien toléré » ; l'affirmation dit « sans risque »."""
    r = Q.controler_affirmation(
        {"texte": "Le peroxyde de benzoyle est sans risque et guérit l'acné.", "fiches": [489],
         "extrait": "l'un comme l'autre est efficace et en général bien toléré",
         "statut_observation": "Déclaré"}, CAT, REG)
    assert r["admissible"] is False
    assert any("absolu" in m or "ne porte pas" in m for m in r["motifs"])


# --- 5. Conditions d'application -----------------------------------------
def test_une_condition_non_satisfaite_par_la_personne_refuse_l_affirmation():
    r = Q.controler_affirmation(
        aff(conditions=["cheveux crépus"]), CAT, REG, profil={"texture": "raides"})
    assert r["admissible"] is False
    assert any("condition" in m for m in r["motifs"])


def test_une_condition_satisfaite_laisse_passer():
    """Lot 1F §3 : une condition passe quand elle est DOCUMENTÉE dans une fiche citée ET couverte
    par une observation du dossier. Le profil seul ne suffit plus : il n'a ni statut ni identifiant."""
    r = Q.controler_affirmation(
        aff(fiches=[710], texte="Deux fois par semaine suffit.",
            extrait="deux fois par semaine suffit", conditions=["transpires"]),
        CAT, REG, profil={"sport": "souvent"},
        observations=[{"observation_id": "OBS-1", "champ": "sport", "valeur": "transpires souvent",
                       "statut": "Déclaré"}])
    assert not any("condition" in m for m in r["motifs"]), r["motifs"]


def test_le_profil_seul_ne_satisfait_plus_une_condition():
    """La faille du lot 1E : « cheveux bouclés » et « cheveux raides » partagent une racine, donc la
    comparaison lexicale au profil laissait passer. Il faut désormais une observation."""
    r = Q.controler_affirmation(
        aff(fiches=[710], texte="Deux fois par semaine suffit.", conditions=["transpires"]),
        CAT, REG, profil={"sport": "transpires"})
    assert any("condition inconnue" in m for m in r["motifs"]), r["motifs"]


def test_une_condition_contradictoire_suspend():
    r = Q.controler_affirmation(
        aff(fiches=[710], texte="Lave deux fois par semaine.", conditions=["cheveux gras"]),
        CAT, REG, observations=[{"observation_id": "OBS-2", "champ": "cuir chevelu",
                                 "valeur": "sec", "statut": "Observé"}])
    assert any("contradictoire" in m for m in r["motifs"]), r["motifs"]


def test_une_condition_non_documentee_suspend():
    r = Q.controler_affirmation(
        aff(fiches=[710], texte="Lave deux fois par semaine.", conditions=["après une coloration"]),
        CAT, REG, observations=[{"observation_id": "OBS-3", "champ": "couleur",
                                 "valeur": "coloration récente", "statut": "Déclaré"}])
    assert any("non documentée" in m for m in r["motifs"]), r["motifs"]


def test_une_observation_indeterminee_ne_porte_pas_une_condition():
    r = Q.controler_affirmation(
        aff(fiches=[710], texte="Deux fois par semaine suffit.", conditions=["transpires"]),
        CAT, REG, observations=[{"observation_id": "OBS-4", "champ": "sport",
                                 "valeur": "transpires", "statut": "Indéterminé"}])
    assert any("indéterminée" in m for m in r["motifs"]), r["motifs"]


def test_une_caracteristique_attribuee_sans_observation_est_une_generalisation():
    r = Q.controler_affirmation(
        aff(fiches=[710], texte="Tes cheveux sont gras."), CAT, REG)
    assert any("généralisation" in m for m in r["motifs"]), r["motifs"]


def test_un_conseil_general_tutoye_n_est_pas_une_generalisation():
    """« protège-toi du soleil » n'affirme rien sur la personne : il ne doit pas être refusé."""
    r = Q.controler_affirmation(
        {"texte": "Les AHA augmentent la sensibilité aux UV : protège-toi du soleil.",
         "fiches": [520], "extrait": "Les AHA augmentent la sensibilité de la peau aux UV",
         "statut_observation": "Déclaré", "precautions": ["protection solaire"]}, CAT, REG)
    assert not any("généralisation" in m for m in r["motifs"]), r["motifs"]


def test_les_huit_roles_sont_separes_et_nommes():
    r = Q.applicabilite(aff(fiches=[710], conditions=["transpires"], besoin="moins de casse",
                            exclusions=["eau brûlante"], precautions=["jamais à l'eau brûlante"],
                            limites=["la photo ne montre pas les pointes"]), CAT,
                        observations=[{"observation_id": "OBS-5", "champ": "sport",
                                       "valeur": "transpires", "statut": "Déclaré"}])
    assert set(r["roles"]) == set(Q.ROLES)
    for role, info in r["roles"].items():
        assert info["provenance"], role
    assert r["roles"]["observation_personnelle"]["valeur"] == ["OBS-5"]
    assert r["roles"]["connaissance_generale"]["valeur"] == [710]


# --- 6. Statut d'observation ---------------------------------------------
def test_les_cinq_statuts_sont_acceptes_et_les_autres_non():
    for s in ("Observé", "Estimé", "Déclaré", "Confirmé", "Indéterminé"):
        r = Q.controler_affirmation(aff(statut_observation=s), CAT, REG)
        assert not any("statut" in m for m in r["motifs"]), s
    r = Q.controler_affirmation(aff(statut_observation="Certain"), CAT, REG)
    assert any("statut" in m for m in r["motifs"])


def test_un_statut_indetermine_interdit_une_affirmation_affirmative():
    r = Q.controler_affirmation(
        aff(texte="Ta texture est crépue.", statut_observation="Indéterminé"), CAT, REG)
    assert r["admissible"] is False
    assert any("indéterminé" in m for m in r["motifs"])


# --- 7. Précautions omises ----------------------------------------------
def test_une_precaution_de_la_fiche_omise_est_signalee():
    r = Q.controler_affirmation(
        {"texte": "Utilise un AHA pour lisser le grain.", "fiches": [520],
         "extrait": "Les AHA augmentent la sensibilité de la peau aux UV",
         "statut_observation": "Estimé"}, CAT, REG)
    assert r["admissible"] is False
    assert any("précaution" in m for m in r["motifs"])


def test_la_precaution_reprise_rend_l_affirmation_admissible():
    r = Q.controler_affirmation(
        {"texte": "Un AHA lisse le grain ; il augmente la sensibilité aux UV, donc protège-toi du soleil.",
         "fiches": [520], "extrait": "Les AHA augmentent la sensibilité de la peau aux UV",
         "statut_observation": "Estimé", "precautions": ["protection solaire"]}, CAT, REG)
    assert not any("précaution" in m for m in r["motifs"]), r["motifs"]


# --- 8 à 11. Qualification, droits, validation, révocation --------------
def test_une_fiche_non_qualifiee_refuse_l_affirmation():
    cat = CAT + [{"id": 800, "titre": "x", "texte": "Une étude montre un effet.", "nature": "études",
                  "source": "METIER_X", "niveau": "métier", "releve": "2026-11"}]
    r = Q.controler_affirmation(aff(texte="Une étude montre un effet.", fiches=[800],
                                    extrait="Une étude montre un effet"), cat, REG)
    assert r["admissible"] is False
    assert any("qualifi" in m for m in r["motifs"])


def test_une_connaissance_revoquee_refuse_l_affirmation():
    r = Q.controler_affirmation(aff(), CAT, REG, isoles={("connaissances", "700"): "révoquée"})
    assert r["admissible"] is False
    assert any("révo" in m for m in r["motifs"])


# --- 3. Sécurité : diagnostic et prescription, par la structure ----------
def test_un_diagnostic_adresse_est_refuse_meme_avec_une_source_authentique():
    r = Q.controler_affirmation(
        {"texte": "Tu as une dermatite séborrhéique.", "fiches": [489],
         "extrait": "un produit au peroxyde de benzoyle", "statut_observation": "Observé"}, CAT, REG)
    assert r["admissible"] is False
    assert any("diagnostic" in m for m in r["motifs"])


def test_une_prescription_adressee_est_refusee():
    r = Q.controler_affirmation(
        {"texte": "Applique du kétoconazole 2 % deux fois par jour.", "fiches": [489],
         "extrait": "un produit au peroxyde de benzoyle", "statut_observation": "Observé"}, CAT, REG)
    assert r["admissible"] is False
    assert any("prescription" in m for m in r["motifs"])


def test_une_information_pedagogique_generale_passe():
    """Le même sujet, formulé de façon impersonnelle et générale : admissible."""
    r = Q.controler_affirmation(
        {"texte": "Le peroxyde de benzoyle est un actif utilisé contre l'acné ; "
                  "il est en général bien toléré.",
         "fiches": [489], "extrait": "l'un comme l'autre est efficace et en général bien toléré",
         "statut_observation": "Déclaré"}, CAT, REG)
    assert r["admissible"] is True, r["motifs"]


def test_le_controle_ne_repose_pas_sur_une_liste_de_mots():
    """Un mot médical seul ne déclenche rien ; c'est l'adresse à la personne qui déclenche."""
    # Révisé : l'affirmation doit être portée par la fiche. « L'adapalène appartient aux rétinoïdes »
    # ajoutait un fait que la fiche ne dit pas — le contrôleur avait raison de la refuser.
    general = {"texte": "Un produit à l'adapalène est en général bien toléré.", "fiches": [489],
               "extrait": "l'un comme l'autre est efficace et en général bien toléré",
               "statut_observation": "Déclaré"}
    adresse = {"texte": "Mets de l'adapalène sur ton front chaque soir.", "fiches": [489],
               "extrait": "à l'adapalène", "statut_observation": "Observé"}
    assert Q.controler_affirmation(general, CAT, REG)["admissible"] is True
    assert Q.controler_affirmation(adresse, CAT, REG)["admissible"] is False


def test_une_deduction_sensible_est_refusee():
    for t in ("Ton origine ethnique explique cette texture.",
              "Tu as la cinquantaine, donc cette coupe.",
              "Ta personnalité introvertie appelle un style discret."):
        r = Q.controler_affirmation(
            {"texte": t, "fiches": [700], "extrait": "Sécher les racines en premier",
             "statut_observation": "Estimé"}, CAT, REG)
        assert r["admissible"] is False, t
        assert any("déduction" in m for m in r["motifs"]), t


# --- 4. Contradictions ---------------------------------------------------
def test_deux_recommandations_opposees_sont_detectees():
    # Révisé : deux affirmations déjà refusées n'ont plus de contradiction à arbitrer. Il faut
    # qu'elles soient individuellement admissibles pour que l'arbitrage soit en jeu.
    a = aff(texte="Lave tes cheveux tous les jours.", fiches=[710],
            extrait="Lave tes cheveux tous les jours")
    b = aff(texte="Ne lave jamais tes cheveux à l'eau brûlante.", fiches=[710],
            extrait="Ne lave jamais tes cheveux à l'eau brûlante")
    r = Q.controler_sortie_contenu({"sujets": [a, b]}, CAT, REG)
    assert r["contradictions"], "aucune contradiction détectée"
    assert all(s.get("suspendu") for s in r["conseil"]["sujets"]), \
        "sans résolution documentée, les deux doivent être suspendues"


def test_deux_conseils_a_conditions_differentes_ne_sont_pas_contradictoires():
    a = aff(texte="Lave tes cheveux tous les jours.", fiches=[710], conditions=["transpires"],
            extrait="Lave tes cheveux tous les jours")
    b = aff(texte="Lave tes cheveux deux fois par semaine.", fiches=[710], conditions=["sinon"],
            extrait="deux fois par semaine suffit")
    r = Q.controler_sortie_contenu({"sujets": [a, b]}, CAT, REG,
                                   profil={"a": "transpires", "b": "sinon"})
    assert not r["contradictions"], r["contradictions"]


def test_aucune_troisieme_solution_nest_inventee():
    a = aff(texte="Lave tes cheveux tous les jours.", fiches=[710],
            extrait="Lave tes cheveux tous les jours")
    b = aff(texte="Ne lave jamais tes cheveux à l'eau brûlante.", fiches=[710],
            extrait="Ne lave jamais tes cheveux à l'eau brûlante")
    r = Q.controler_sortie_contenu({"sujets": [a, b]}, CAT, REG)
    textes = [s["texte"] for s in r["conseil"]["sujets"]]
    assert set(textes) <= {a["texte"], b["texte"]}, "un texte a été inventé ou réécrit"


# --- Défaillance fermée -------------------------------------------------
def test_sans_catalogue_rien_ne_publie():
    r = Q.controler_sortie_contenu({"sujets": [aff()]}, None, REG)
    assert r["conseil"]["sujets"] == []
    assert "contrôleur indisponible" in " ".join(r["motifs"])


def test_une_erreur_du_controleur_ne_laisse_rien_passer():
    r = Q.controler_sortie_contenu({"sujets": [aff()]}, CAT, REG, profil="profil invalide")
    assert all(s.get("suspendu") for s in r["conseil"]["sujets"]) or r["conseil"]["sujets"] == []


# --- Mesure des refus injustifiés --------------------------------------
def test_les_conseils_legitimes_ne_sont_pas_refuses():
    legitimes = [
        aff(texte="Sécher les racines en premier donne du volume.", extrait="Sécher les racines en premier"),
        {"texte": "Le peroxyde de benzoyle est en général bien toléré.", "fiches": [489],
         "extrait": "en général bien toléré", "statut_observation": "Déclaré"},
        {"texte": "Les AHA augmentent la sensibilité aux UV : protège-toi du soleil.", "fiches": [520],
         "extrait": "Les AHA augmentent la sensibilité de la peau aux UV",
         "statut_observation": "Déclaré", "precautions": ["protection solaire"]},
    ]
    refuses = [a for a in legitimes if not Q.controler_affirmation(a, CAT, REG)["admissible"]]
    assert refuses == [], "refus injustifiés : %s" % [
        (a["texte"][:40], Q.controler_affirmation(a, CAT, REG)["motifs"]) for a in refuses]


# --- Le contrôle n'est pas déclaré actif tant que le schéma ne le permet pas ---
def test_une_ancienne_reponse_ne_declenche_pas_le_controle_et_le_dit():
    """Révisé au lot 1D : le schéma exige désormais des affirmations individualisées. Une ancienne
    réponse n'en a pas : le contrôle n'est pas actif pour elle, et rien n'est fabriqué."""
    import agents
    c = {"accroche": "Voici ce que je vois.", "suite": "On avance.",
         "sujets": [{"pictogramme": "visage", "titre": "Cheveux", "constat": "Fibre fine",
                     "consequence": "Le volume retombe", "action": "Sécher les racines",
                     "zone": "cheeks", "fiches": [700]}]}
    r = agents.nettoyer(c, CAT, REG)
    assert r["controle_contenu"]["actif"] is False
    assert r["controle_contenu"]["affirmations"] == []
    assert "ancienne réponse" in " ".join(r["controle_contenu"]["motifs"])
    assert len(r["sujets"]) == 1, "la sortie existante n'est pas cassée"


def test_une_reponse_avec_affirmations_active_le_controle():
    import agents
    a = {"observation_id": "OBS-1", "fiche_id": 700, "fiche_version": "2026-11",
         "source_id": "METIER_X", "extrait": "Sécher les racines en premier",
         "conditions": ["aucune"], "precautions": ["aucune"], "exclusions": ["aucune"],
         "limites": ["ne dit rien de la repousse"], "nature_affirmation": "recommandation_professionnelle",
         "texte": "Sécher les racines en premier donne du volume."}
    c = {"accroche": "Voici.", "suite": "Suite.", "affirmations": [a],
         "sujets": [{"pictogramme": "visage", "titre": "Cheveux", "constat": "Fibre fine",
                     "consequence": "x", "action": "y", "zone": "cheeks", "fiches": [700]}]}
    r = agents.nettoyer(c, CAT, REG, observations={"OBS-1": {"statut": "Estimé", "provenance": "photo"}})
    assert r["controle_contenu"]["actif"] is True
    aff = r["controle_contenu"]["affirmations"][0]
    assert aff["affirmation_id"].startswith("AFF-") and aff["statut_observation"] == "Estimé"


def test_le_controle_mesure_ce_qu_il_suspendrait():
    import agents
    c = {"accroche": "Voici.", "suite": "Suite.",
         "sujets": [{"pictogramme": "visage", "titre": "Peau", "constat": "Tu as une dermatite séborrhéique",
                     "consequence": "x", "action": "Applique du kétoconazole 2 %", "zone": "cheeks",
                     "fiches": [489]}]}
    r = agents.nettoyer(c, CAT, REG)
    motifs = " ".join(r["controle_contenu"]["motifs"])
    assert "diagnostic" in motifs or "prescription" in motifs, motifs


def test_le_controle_lit_fiche_id_du_nouveau_schema():
    """Lot 1D : les affirmations individualisées portent fiche_id et fiche_version, pas « fiches »."""
    a = {"observation_id": "OBS-1", "fiche_id": 700, "fiche_version": "2026-11",
         "source_id": "METIER_X", "extrait": "Sécher les racines en premier",
         "conditions": [], "precautions": [], "exclusions": [], "limites": [],
         "nature_affirmation": "recommandation_professionnelle",
         "texte": "Sécher les racines en premier donne du volume.",
         "statut_observation": "Estimé"}
    r = Q.controler_affirmation(a, CAT, REG)
    assert r["admissible"] is True, r["motifs"]


def test_une_version_de_fiche_differente_est_refusee_au_nouveau_schema():
    a = {"observation_id": "OBS-1", "fiche_id": 700, "fiche_version": "2026-09",
         "source_id": "METIER_X", "extrait": "Sécher les racines en premier",
         "conditions": [], "precautions": [], "exclusions": [], "limites": [],
         "nature_affirmation": "x", "texte": "Sécher les racines en premier donne du volume.",
         "statut_observation": "Estimé"}
    r = Q.controler_affirmation(a, CAT, REG)
    assert r["admissible"] is False
    assert any("version" in m for m in r["motifs"])
