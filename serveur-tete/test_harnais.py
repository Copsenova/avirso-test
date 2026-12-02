"""Harnais de réponse en 5 blocs (02/12) : statut de chaque constat, limites de la capture, critères de composition tirés des fiches."""
import chapitres
from test_cerveau import CAT, SAVOIR, _aut, _chap_trame, desc


def _guide(fid, **modif):
    ch = {**_chap_trame(fid), **modif, "chapitre": "cheveux"}
    return chapitres.nettoyer_guide({"ouverture": ["x"], "chapitres": [ch]}, CAT, desc("crépus"), {}, autorises={"cheveux": _aut(fid)})["chapitres"][0]


FID = next(f["id"] for f in SAVOIR if f["sujet"] == "Cheveux crépus")


def test_chaque_constat_garde_son_statut_observe_estime_ou_declare():
    c = _guide(FID, vu=[{"texte": "Je vois des cheveux crépus.", "etiquette": "", "statut": "estimé"},
                        {"texte": "La coupe est courte.", "etiquette": "", "statut": "observé"},
                        {"texte": "Tu m'as dit faire un défrisage.", "etiquette": "", "statut": "déclaré"},
                        {"texte": "Ta texture est fine.", "etiquette": "", "statut": "certain"}])
    assert [v["statut"] for v in c["vu"]] == ["estimé", "observé", "déclaré", "estimé"], "statut inconnu : prudence, estimé"


def test_constat_sans_statut_est_estime():
    c = _guide(FID)
    assert all(v["statut"] == "estimé" for v in c["vu"])


def test_limites_de_la_capture_gardees():
    c = _guide(FID, limites="Lumière de côté : la couleur et le volume sont à confirmer.")
    assert c["limites"] == "Lumière de côté : la couleur et le volume sont à confirmer."
    assert "limites" not in _guide(FID)


def test_criteres_de_composition_seulement_s_ils_sont_dans_la_fiche_citee():
    fiche = next(f for f in SAVOIR if f["id"] == FID)
    mot = next(m for m in fiche["texte"].replace(",", " ").split() if len(m) > 6)
    c = _guide(FID, produits=[{"type": "Crème sans rinçage", "cle": "creme-coiffante", "pourquoi": "Pour hydrater.", "fiche": FID,
                               "criteres": f"{mot}, unobtainium"}])
    assert c["produits"][0]["criteres"] == mot, "un ingrédient absent de la fiche est retiré"
    c = _guide(FID, produits=[{"type": "Crème sans rinçage", "cle": "creme-coiffante", "pourquoi": "Pour hydrater.", "fiche": FID, "criteres": "unobtainium"}])
    assert "criteres" not in c["produits"][0]


def test_schema_demande_statut_limites_et_criteres():
    s = chapitres.schema_chapitre_trame(CAT)["properties"]["chapitre"]["properties"]
    assert "statut" in s["vu"]["items"]["properties"] and "limites" in s and "criteres" in s["produits"]["items"]["properties"]


def test_consigne_contient_le_harnais_en_cinq_blocs():
    t = chapitres.CONSIGNE_TRAME
    for mot in ("CONSTAT FACTUEL", "MÉCANISME", "HARMONIE", "ROUTINE", "OUTILS", "observé", "estimé", "déclaré",
                "matin", "soir", "semaine", "sans marque", "aucun diagnostic", "professionnel de santé", "abstention"):
        assert mot in t, mot
    assert "1 à 3 min" not in t, "aucune durée imposée sans fiche"
