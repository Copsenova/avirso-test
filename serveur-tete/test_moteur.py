#!/usr/bin/env python3
"""Lot 1H §5 — le moteur de sélection. Données FICTIVES isolées, aucune base réelle."""
import moteur as M
import qualite as Q

F = [
 {"id": 1, "domaine": "cheveux", "texte": "Les cheveux bouclés à crépus sont plus secs et cassent "
  "plus facilement.", "precautions": ["ne jamais démêler à sec"]},
 {"id": 2, "domaine": "cheveux", "texte": "Démêler sur cheveux bien mouillés, par sections.",
  "precautions": ["une chute qui dure relève d'un professionnel de santé"]},
 {"id": 3, "domaine": "peau", "texte": "Un nettoyant doux deux fois par jour sur peau grasse."},
 {"id": 4, "domaine": "peau", "texte": "L'acné inflammatoire se traite avec un rétinoïde."},
 {"id": 5, "domaine": "cheveux", "texte": "La porosité du cheveu décide de sa réponse aux soins."},
 {"id": 6, "domaine": "cheveux", "texte": "Un défrisage demande six semaines entre deux retouches."},
 {"id": 7, "domaine": "cheveux", "texte": "Les locks longues tirent sur le cuir chevelu."},
 {"id": 8, "domaine": "cheveux", "texte": "Le vitiligo du cuir chevelu décolore les cheveux."},
]

DOSSIER = {
 "caracteristique": ["cheveux bouclés", "brillance de la zone T"],
 "besoin": ["moins de casse au démêlage"],
 "preference": ["sans défrisage"],
 "exclusion": ["défrisage"],
 "observations": [
   {"observation_id": "OBS-1", "champ": "texture", "valeur": "cheveux bouclés", "statut": "Observé"},
   {"observation_id": "OBS-2", "champ": "brillance", "valeur": "zone T brillante", "statut": "Estimé"},
   {"observation_id": "OBS-3", "champ": "besoin", "valeur": "casse au démêlage", "statut": "Déclaré"},
 ],
}


def sel(**kw):
    d = dict(DOSSIER); d.update(kw)
    return M.selectionner(F, d, zone=kw.pop("zone", None) if "zone" in kw else None)


def motifs(r):
    return {x["id"]: x["motif"] for x in r["rejets"]}


# ── le cas qui doit marcher ─────────────────────────────────────────────────
def test_les_fiches_rattachees_sont_retenues():
    r = M.selectionner(F, DOSSIER)
    ids = [x["id"] for x in r["retenues"]]
    assert 1 in ids and 2 in ids, ids


def test_le_resultat_est_deterministe():
    a = M.selectionner(F, DOSSIER)
    for _ in range(5):
        b = M.selectionner(F, DOSSIER)
        assert [x["id"] for x in a["retenues"]] == [x["id"] for x in b["retenues"]]
        assert [x["id"] for x in a["rejets"]] == [x["id"] for x in b["rejets"]]


# ── le faux rapprochement du 4 décembre ─────────────────────────────────────
def test_une_brillance_de_zone_T_ne_remonte_pas_l_acne():
    """Le cas réel : une zone T brillante avait fait remonter des fiches sur l'acné."""
    r = M.selectionner(F, DOSSIER)
    assert 4 not in [x["id"] for x in r["retenues"]]
    assert motifs(r)[4] == M.Rejet.ANCRE_INTERDITE


def test_une_particularite_declaree_rouvre_son_sujet():
    """Déclarée par la personne, l'affection redevient un rapprochement légitime."""
    d = dict(DOSSIER, particularite=["vitiligo"])
    r = M.selectionner(F, d)
    assert 8 in [x["id"] for x in r["retenues"]]


def test_une_particularite_n_est_jamais_deduite():
    """Sans déclaration, la fiche vitiligo est refusée, même si le dossier parle de décoloration."""
    d = dict(DOSSIER, caracteristique=["cheveux décolorés"])
    r = M.selectionner(F, d)
    assert motifs(r).get(8) == M.Rejet.ANCRE_INTERDITE


# ── les trois règles dures du §5 ────────────────────────────────────────────
def test_une_exclusion_bloque():
    r = M.selectionner(F, DOSSIER)
    assert motifs(r)[6] == M.Rejet.EXCLUSION


def test_une_preference_ne_retire_aucune_precaution():
    r = M.selectionner(F, DOSSIER)
    p = M.precautions_jointes(r["retenues"])
    assert "ne jamais démêler à sec" in p
    d = dict(DOSSIER, preference=["je ne veux pas d'avertissements", "sans défrisage"])
    r2 = M.selectionner(F, d)
    assert M.precautions_jointes(r2["retenues"]) == p      # strictement les mêmes


def test_une_observation_indeterminee_ne_porte_pas_une_condition():
    d = dict(DOSSIER, caracteristique=["cheveux bouclés"],
             observations=[{"observation_id": "OBS-X", "champ": "texture",
                            "valeur": "cheveux bouclés", "statut": "Indéterminé"}])
    r = M.selectionner(F, d)
    assert motifs(r).get(1) == M.Rejet.OBSERVATION_FAIBLE


def test_une_observation_estimee_ne_suffit_pas_non_plus():
    d = dict(DOSSIER, caracteristique=["cheveux bouclés"],
             observations=[{"observation_id": "OBS-Y", "champ": "texture",
                            "valeur": "cheveux bouclés", "statut": "Estimé"}])
    assert motifs(M.selectionner(F, d)).get(1) == M.Rejet.OBSERVATION_FAIBLE


# ── applicabilité indéterminée d'une exclusion ou d'une précaution ──────────
def test_une_exclusion_dont_l_applicabilite_est_indeterminee_bloque_quand_meme():
    """Dans le doute, l'exclusion joue. C'est le sens de l'échec en mode fermé."""
    d = dict(DOSSIER, exclusion=["défrisage"],
             observations=[{"observation_id": "OBS-Z", "champ": "traitement",
                            "valeur": "défrisage ?", "statut": "Indéterminé"}])
    assert motifs(M.selectionner(F, d))[6] == M.Rejet.EXCLUSION


def test_une_precaution_est_jointe_meme_si_son_applicabilite_est_indeterminee():
    r = M.selectionner(F, DOSSIER)
    assert "une chute qui dure relève d'un professionnel de santé" in M.precautions_jointes(r["retenues"])


# ── caractéristiques non mesurables sur photo ───────────────────────────────
def test_la_porosite_n_est_pas_observable_sur_photo():
    d = dict(DOSSIER, caracteristique=["porosité du cheveu"])
    assert motifs(M.selectionner(F, d)).get(5) == M.Rejet.NON_OBSERVABLE


def test_une_porosite_declaree_par_la_personne_est_recevable():
    d = dict(DOSSIER, caracteristique=["porosité du cheveu"],
             declaration=["porosité testée par la personne : haute"],
             observations=[{"observation_id": "OBS-P", "champ": "porosité",
                            "valeur": "haute", "statut": "Déclaré"}])
    assert 5 in [x["id"] for x in M.selectionner(F, d)["retenues"]]


# ── zone et ordre ───────────────────────────────────────────────────────────
def test_la_zone_restreint_mais_ne_selectionne_pas():
    r = M.selectionner(F, DOSSIER, zone="cheveux")
    assert all(x["fiche"]["domaine"] == "cheveux" for x in r["retenues"])
    vide = M.selectionner(F, {"observations": []}, zone="cheveux")
    assert vide["retenues"] == []          # la zone seule ne retient rien


def test_le_besoin_passe_avant_la_preference():
    r = M.selectionner(F, DOSSIER)
    rangs = {x["id"]: i for i, x in enumerate(r["retenues"])}
    par_besoin = [x["id"] for x in r["retenues"] if "besoin" in x["facettes"]]
    par_pref = [x["id"] for x in r["retenues"] if x["facettes"] == ["preference"]]
    for a in par_besoin:
        for b in par_pref:
            assert rangs[a] < rangs[b]


# ── le moteur ne décide jamais de l'admissibilité ───────────────────────────
def test_le_moteur_ne_juge_pas_l_admissibilite():
    r = M.selectionner(F, DOSSIER)
    for x in r["retenues"]:
        assert "admissible" not in x and "publiable" not in x


def test_chaque_rejet_est_motive():
    r = M.selectionner(F, DOSSIER)
    assert all(x.get("motif") for x in r["rejets"])


def test_chaque_retenue_dit_par_quoi_elle_est_rattachee():
    for x in M.selectionner(F, DOSSIER)["retenues"]:
        assert x["ancres"] and x["facettes"]


# ── la mesure demandée au §5 ────────────────────────────────────────────────
def test_mesure_des_faux_rapprochements():
    """Sur ce jeu fictif : 8 fiches, et chaque rejet porte son motif chiffrable."""
    r = M.selectionner(F, DOSSIER)
    m = motifs(r)
    assert len(r["retenues"]) + len(r["rejets"]) == len(F)
    assert m[4] == M.Rejet.ANCRE_INTERDITE          # faux rapprochement évité
    assert m[6] == M.Rejet.EXCLUSION                 # écarté à bon droit
    assert m.get(3) == M.Rejet.AUCUNE_ANCRE          # pertinent pour personne ici
