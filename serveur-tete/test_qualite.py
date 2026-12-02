"""Lot 1A — tests du contrôle central de publication. Écrits avant qualite.py."""
import qualite as Q


# --- 1. Les neuf critères sont évalués indépendamment -------------------------
def test_les_neuf_criteres_sont_tous_rendus():
    r = Q.evaluer({})
    assert list(r) == ["donnee_presente", "tracabilite_documentaire", "source_verifiee", "extrait_exact",
                       "pertinence_scientifique", "applicabilite_profil", "validation_humaine",
                       "droits_reutilisation", "autorisation_publication"]


def test_un_critere_indecidable_vaut_None_et_non_False():
    # Rien ne permet de juger la pertinence scientifique d'une fiche sans niveau : on ne tranche pas.
    assert Q.evaluer({"texte": "x", "source": "https://aad.org/a"})["pertinence_scientifique"] is None


# --- 2. DRAFT, URL et consigne IA ne valident jamais --------------------------
def test_draft_ne_vaut_jamais_validation():
    e = {"texte": "x", "source": "https://aad.org/a", "review_state": "DRAFT", "reviewer": "Cyrille Boureau"}
    assert Q.evaluer(e)["validation_humaine"] is False


def test_une_url_seule_ne_vaut_jamais_validation():
    assert Q.evaluer({"texte": "x", "source": "https://aad.org/a"})["validation_humaine"] is False


def test_une_consigne_ia_ne_vaut_jamais_validation():
    e = {"texte": "x", "source": "https://aad.org/a", "notes": "la consigne impose la trame en 5 blocs"}
    assert Q.evaluer(e)["validation_humaine"] is False


# --- 3. Aucune IA ne s'attribue une validation humaine ------------------------
def test_une_ia_ne_peut_pas_se_declarer_relecteur():
    for nom in ("Claude", "claude-opus-5", "GPT-4", "Perplexity", "assistant IA", "agent-redacteur", "bot"):
        e = {"texte": "x", "source": "https://aad.org/a", "review_state": "APPROVED",
             "reviewer": nom, "reviewed_at": "2026-12-02"}
        assert Q.evaluer(e)["validation_humaine"] is False, nom


def test_un_relecteur_humain_date_et_approuve_vaut_validation():
    e = {"texte": "x", "source": "https://aad.org/a", "review_state": "APPROVED",
         "reviewer": "Cyrille Boureau", "reviewed_at": "2026-12-02"}
    assert Q.evaluer(e)["validation_humaine"] is True


# --- 4. Source vérifiée : une déclaration non auditée ne suffit pas -----------
def test_source_declaree_non_auditee_nest_pas_verifiee():
    e = {"texte": "x", "source": "https://x.eu", "verification": "PERPLEXITY_REPORTED_NOT_INDEPENDENTLY_VERIFIED"}
    assert Q.evaluer(e)["source_verifiee"] is False


def test_un_texte_colle_en_conversation_nest_pas_une_source():
    e = {"texte": "x", "source_document": "Texte collé(20261109-104816).txt"}
    assert Q.evaluer(e)["tracabilite_documentaire"] is False
    e2 = {"texte": "x", "source_document": "message conversation : catalogue lunettes"}
    assert Q.evaluer(e2)["tracabilite_documentaire"] is False


# --- 5. Publication : un seul critère faux suffit à bloquer ------------------
def test_publiable_exige_les_criteres_bloquants():
    assert Q.publiable({}) is False


def test_une_fiche_complete_est_publiable():
    # Révisé le 02/12 : un fondement de droit et un extrait délimité sont désormais exigés pour citer.
    e = {"texte": "Commencer par les concentrations faibles.", "source": "https://www.aad.org/public/a",
         "niveau": "dermatologie", "review_state": "APPROVED", "reviewer": "Cyrille Boureau",
         "reviewed_at": "2026-12-02", "droits": "ODbL", "publication": "AUTORISEE",
         "fondement": "licence ODbL", "extrait": "Commencer par les concentrations faibles."}
    assert Q.publiable(e) is True


def test_les_116_brouillons_ne_sont_pas_publiables():
    e = {"name_fr": "Monture carrée", "description_fr": "...", "quality_status": "DRAFT",
         "source_document": "message conversation : catalogue lunettes", "source_claims": "..."}
    assert Q.publiable(e) is False


# --- 6. Quarantaine : les ingrédients isolés ne sortent jamais ---------------
def test_un_element_en_quarantaine_nest_jamais_publiable():
    e = {"texte": "x", "source": "https://ec.europa.eu/a", "niveau": "autorité sanitaire",
         "review_state": "APPROVED", "reviewer": "Cyrille Boureau", "reviewed_at": "2026-12-02",
         "droits": "ODbL", "publication": "AUTORISEE", "quarantaine": "relation cassée"}
    assert Q.publiable(e) is False


# --- 7. Abstention explicite plutôt qu'un conseil inventé -------------------
def test_abstention_nomme_le_sujet_et_ne_conseille_rien():
    t = Q.abstention("les montures de lunettes")
    assert "les montures de lunettes" in t
    assert Q.CONSEIL_INTERDIT not in t


def test_filtrer_rend_les_publiables_et_compte_les_ecartes():
    bons = [{"texte": "x", "source": "https://aad.org/a", "niveau": "dermatologie", "review_state": "APPROVED",
             "reviewer": "Cyrille Boureau", "reviewed_at": "2026-12-02", "droits": "ODbL",
             "publication": "AUTORISEE", "fondement": "licence ODbL", "extrait": "x"}]
    mauvais = [{"quality_status": "DRAFT", "source_document": "Texte collé(1).txt"}] * 3
    gardes, ecartes = Q.filtrer(bons + mauvais)
    assert len(gardes) == 1 and ecartes == 3


# --- 8. Deux profils explicites : on ne désactive pas ce qui satisfait réellement les critères -----
def test_profil_source_bloque_les_116_mais_garde_une_fiche_sourcee():
    fiche = {"texte": "Commencer par les concentrations faibles.", "source": "https://www.aad.org/public/a",
             "niveau": "dermatologie"}
    brouillon = {"name_fr": "Monture carrée", "description_fr": "...", "quality_status": "DRAFT",
                 "source_document": "message conversation : catalogue lunettes"}
    assert Q.publiable(fiche, Q.PROFIL_SOURCE) is True
    assert Q.publiable(brouillon, Q.PROFIL_SOURCE) is False


def test_profil_complet_exige_la_relecture_humaine():
    fiche = {"texte": "x", "source": "https://www.aad.org/public/a", "niveau": "dermatologie"}
    assert Q.publiable(fiche, Q.PROFIL_COMPLET) is False


def test_la_quarantaine_bloque_dans_les_deux_profils():
    e = {"texte": "x", "source": "https://ec.europa.eu/a", "quarantaine": "relation cassée"}
    assert Q.publiable(e, Q.PROFIL_SOURCE) is False
    assert Q.publiable(e, Q.PROFIL_COMPLET) is False


def test_une_source_non_auditee_est_bloquee_meme_en_profil_source():
    e = {"texte": "x", "source": "https://x.eu", "verification": "PERPLEXITY_REPORTED_NOT_INDEPENDENTLY_VERIFIED"}
    assert Q.publiable(e, Q.PROFIL_SOURCE) is False


def test_un_agent_ia_ne_peut_pas_contourner_le_controle():
    # Un élément qui se déclare lui-même validé par une IA reste bloqué dans les deux profils.
    e = {"texte": "x", "source": "https://aad.org/a", "niveau": "métier", "review_state": "APPROVED",
         "reviewer": "claude-opus-5", "reviewed_at": "2026-12-02", "droits": "ODbL", "publication": "AUTORISEE"}
    assert Q.evaluer(e)["validation_humaine"] is False
    assert Q.publiable(e, Q.PROFIL_COMPLET) is False


# --- 9. Résolution des clés de source contre le registre (sources_lues) --------
REGISTRE = {"MAYO_ACNE": {"url": "https://www.mayoclinic.org/a", "niveau": "dermatologie",
                          "editeur": "Mayo Clinic", "lu_le": "2026-11-24"}}


def test_une_cle_de_source_qui_resout_vaut_tracabilite():
    e = {"texte": "x", "source": "MAYO_ACNE"}
    assert Q.evaluer(e, REGISTRE)["tracabilite_documentaire"] is True


def test_une_cle_de_source_inconnue_ne_vaut_rien():
    e = {"texte": "x", "source": "SOURCE_FANTOME"}
    assert Q.evaluer(e, REGISTRE)["tracabilite_documentaire"] is False


def test_sans_registre_une_cle_ne_vaut_pas_tracabilite():
    # On n'invente pas une source : sans registre pour la résoudre, la clé ne prouve rien.
    assert Q.evaluer({"texte": "x", "source": "MAYO_ACNE"})["tracabilite_documentaire"] is False


def test_le_niveau_du_registre_sert_la_pertinence_scientifique():
    e = {"texte": "x", "source": "MAYO_ACNE"}
    assert Q.evaluer(e, REGISTRE)["pertinence_scientifique"] is True


def test_les_116_restent_bloques_malgre_le_registre():
    e = {"name_fr": "Ambre", "description_fr": "Nom cité dans le catalogue envoyé par l'utilisateur",
         "source_document": "message conversation : catalogue lunettes", "quality_status": "DRAFT"}
    assert Q.publiable(e, Q.PROFIL_SOURCE, REGISTRE) is False


# --- 10. La quarantaine est effective, pas seulement enregistrée --------------
def test_la_quarantaine_lue_en_base_bloque_l_element():
    isoles = {("gb_ingredients", "7"): "clé de source absente de gb_sources"}
    e = {"texte": "HYDROGENATED POLYISOBUTENE", "source": "https://cosmileeurope.eu/a",
         "_table": "gb_ingredients", "id": 7}
    assert Q.publiable(e, Q.PROFIL_SOURCE, None, isoles) is False
    assert "quarantaine" in Q.refus(e, Q.PROFIL_SOURCE, None, isoles)[0]


def test_un_ingredient_hors_quarantaine_nest_pas_bloque_par_elle():
    isoles = {("gb_ingredients", "7"): "x"}
    e = {"texte": "GLYCERIN", "source": "https://ec.europa.eu/a", "_table": "gb_ingredients", "id": 99}
    assert Q.publiable(e, Q.PROFIL_SOURCE, None, isoles) is True


# ============ Arbitrage du 02/12 : profil progressif, usages, défaillance fermée ============

REG = {"MAYO_ACNE": {"url": "https://www.mayoclinic.org/a", "niveau": "dermatologie"}}


# --- 11. Les quatre usages ne demandent pas la même preuve -------------------
def test_un_inventaire_est_autorise_avec_provenance_et_droits():
    coupe = {"name_fr": "Fade", "texte": "Dégradé court sur les côtés", "table": "catalogue_styles",
             "source": "Catalogue AVIRSO", "droits": "original"}
    assert Q.publiable(coupe, usage=Q.INVENTAIRE) is True


def test_le_meme_element_nest_pas_autorise_en_recommandation():
    coupe = {"name_fr": "Fade", "texte": "Dégradé court sur les côtés", "table": "catalogue_styles",
             "source": "Catalogue AVIRSO", "droits": "original"}
    assert Q.publiable(coupe, usage=Q.RECOMMANDATION) is False


def test_exploration_et_simulation_suivent_l_inventaire():
    coupe = {"name_fr": "Fade", "texte": "x", "source": "Catalogue AVIRSO", "droits": "original"}
    assert Q.publiable(coupe, usage=Q.EXPLORATION) is True
    assert Q.publiable(coupe, usage=Q.SIMULATION) is True


def test_un_inventaire_sans_provenance_est_refuse():
    # Révisé le 02/12 après arbitrage : un inventaire FACTUEL (un nom de coupe) n'exige pas de licence,
    # seulement une provenance. Ce qui est refusé, c'est l'inventaire sans provenance du tout.
    assert Q.publiable({"name_fr": "Fade", "texte": "x"}, usage=Q.INVENTAIRE) is False
    assert Q.publiable({"name_fr": "Fade", "texte": "x", "source": "Catalogue AVIRSO"}, usage=Q.INVENTAIRE) is True


def test_un_inventaire_qui_affirme_sans_preuve_est_refuse():
    # « cette coupe affine le visage » est une affirmation, pas un inventaire.
    e = {"name_fr": "Fade", "texte": "Cette coupe affine le visage et corrige une mâchoire lourde.",
         "source": "Catalogue AVIRSO", "droits": "original"}
    assert Q.publiable(e, usage=Q.INVENTAIRE) is False


# --- 12. Le risque décide du niveau d'exigence ------------------------------
def test_le_risque_est_reconnu_sur_les_sujets_de_sante():
    assert Q.risque({"texte": "une irritation persistante du cuir chevelu"}) == "sante"
    assert Q.risque({"texte": "contre-indication en cas de grossesse"}) == "sante"
    assert Q.risque({"nature": "Avis médical", "texte": "x"}) == "sante"
    assert Q.risque({"texte": "défrisage à la soude", "niveau": "métier"}) == "sante"


def test_le_risque_courant_et_esthetique_sont_distingues():
    assert Q.risque({"texte": "fréquence de lavage des cheveux", "niveau": "dermatologie"}) == "courant"
    assert Q.risque({"name_fr": "Fade", "texte": "Dégradé court", "table": "catalogue_styles"}) == "esthetique"


def test_un_contenu_de_sante_exige_la_validation_complete():
    e = {"texte": "Une irritation qui dure relève d'un dermatologue.", "source": "MAYO_ACNE", "niveau": "dermatologie"}
    # sourcé mais non relu : refusé en progressif parce que c'est un sujet de santé
    assert Q.publiable(e, Q.PROFIL_PROGRESSIF, REG, usage=Q.RECOMMANDATION) is False
    e2 = dict(e, review_state="APPROVED", reviewer="Cyrille Boureau", reviewed_at="2026-12-02",
              droits="AAD", publication="AUTORISEE", fondement="exception de citation",
              extrait="Une irritation qui dure relève d'un dermatologue.")
    assert Q.publiable(e2, Q.PROFIL_PROGRESSIF, REG, usage=Q.RECOMMANDATION) is True


def test_une_fiche_sourcee_nest_jamais_presentee_comme_validee():
    e = {"texte": "x", "source": "MAYO_ACNE", "niveau": "dermatologie"}
    assert Q.mention(e, REG) == Q.MENTION_SOURCEE
    e2 = dict(e, review_state="APPROVED", reviewer="Cyrille Boureau", reviewed_at="2026-12-02")
    assert Q.mention(e2, REG) == Q.MENTION_VALIDEE


# --- 13. Défaillance fermée : pas de quarantaine, pas d'exploitation --------
def test_absence_de_quarantaine_refuse_les_donnees_concernees():
    e = {"texte": "GLYCERIN", "source": "https://ec.europa.eu/a", "_table": "gb_ingredients", "id": 99}
    assert Q.publiable(e, Q.PROFIL_SOURCE, None, Q.QUARANTAINE_INDISPONIBLE) is False
    assert "quarantaine indisponible" in Q.refus(e, Q.PROFIL_SOURCE, None, Q.QUARANTAINE_INDISPONIBLE)[0]


def test_absence_de_quarantaine_ne_bloque_pas_les_tables_non_concernees():
    e = {"texte": "x", "source": "MAYO_ACNE", "_table": "connaissances", "id": 489}
    assert Q.publiable(e, Q.PROFIL_SOURCE, REG, Q.QUARANTAINE_INDISPONIBLE) is True


# --- 14. Validation humaine : identité authentifiée et historique -----------
def test_une_validation_sans_identite_authentifiee_est_refusee():
    e = {"texte": "x", "source": "MAYO_ACNE", "review_state": "APPROVED",
         "reviewer": "Cyrille Boureau", "reviewed_at": "2026-12-02"}
    assert Q.evaluer(e, REG)["validation_humaine"] is True          # compatibilité : relecture déclarée
    assert Q.validation_authentifiee(e) is False                    # mais non authentifiée


def test_une_validation_authentifiee_est_reconnue():
    e = {"texte": "x", "source": "MAYO_ACNE", "review_state": "APPROVED", "reviewer": "Cyrille Boureau",
         "reviewed_at": "2026-12-02", "reviewer_id": "cb-001", "approval_history": "2026-12-02 APPROVED cb-001"}
    assert Q.validation_authentifiee(e) is True


def test_une_ia_ne_peut_pas_fournir_une_identite_authentifiee():
    e = {"texte": "x", "source": "MAYO_ACNE", "review_state": "APPROVED", "reviewer": "Cyrille Boureau",
         "reviewed_at": "2026-12-02", "reviewer_id": "claude-opus-5", "approval_history": "auto"}
    assert Q.validation_authentifiee(e) is False


# --- 15. Les animations non relues ne peuvent pas être activées -------------
def test_une_animation_non_relue_nest_pas_activable_en_explication():
    assert Q.animation_activable({"id": "CHE-1", "relue": False, "relecteurs": []}) is False


def test_une_animation_relue_par_une_ia_nest_pas_activable():
    assert Q.animation_activable({"id": "CHE-1", "relue": True, "relecteurs": ["claude-opus-5"]}) is False


def test_une_animation_relue_par_un_humain_est_activable():
    a = {"id": "CHE-1", "relue": True, "relecteurs": ["Cyrille Boureau"], "relue_le": "2026-12-02"}
    assert Q.animation_activable(a) is True


# --- 16. Contrôle après génération : l'agent ne peut rien ajouter -----------
def test_le_controle_apres_generation_retire_une_fiche_non_autorisee():
    autorisees = {489, 490}
    conseil = {"fiches": [489, 999], "texte": "x"}
    propre, retires = Q.controler_sortie(conseil, autorisees)
    assert propre["fiches"] == [489] and retires == [999]


def test_le_controle_apres_generation_signale_une_validation_auto_attribuee():
    conseil = {"fiches": [], "validation": "validé par l'assistant", "texte": "x"}
    propre, retires = Q.controler_sortie(conseil, set())
    assert "validation" not in propre
