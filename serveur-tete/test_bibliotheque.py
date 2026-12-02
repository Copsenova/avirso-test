# python3 -m pytest -q test_bibliotheque.py — bibliothèque en lecture seule : rayons, statuts, colonnes cachées, recherche, fiche complète.
import sqlite3

import pytest

import bibliotheque as B


@pytest.fixture
def base(tmp_path):
    p = tmp_path / "beaute.db"
    c = sqlite3.connect(p)
    c.executescript("""
    create table connaissances (id integer primary key, domaine text, sujet text, titre text, texte text, source text, lot text);
    create table sources_lues (id text primary key, editeur text, titre text, url text, niveau text, lu_le text);
    create table produits (code text primary key, nom text, marques text, categorie text, ingredients text, url text, source text, releve_le text);
    create virtual table produits_fts using fts5(nom, marques, content='produits', content_rowid='rowid');
    create table beard_grooming_protocols (id integer primary key, slug text, name_fr text, description_fr text, details_json text, source_document text, source_claims text, quality_status text);
    create table avirso_p0_claim_review (claim_id text primary key, original_text text, proposed_text text, publication_state text);
    create table verifications (fiche_table text, fiche_id text, verdict text, commentaire text, source text);
    create table corrections (fiche_table text, fiche_id text, champ text, avant text, apres text, le text);
    insert into sources_lues values ('AAD', 'American Academy of Dermatology', 'Shaving tips', 'https://aad.org/x', 'dermatologie', '2026-11-24');
    insert into connaissances values (500, 'barbe', 'Rasage', 'Raser dans le sens du poil', 'Raser dans le sens du poil limite les poils incarnés.', 'AAD', 'lot');
    insert into produits values ('123', 'Huile à barbe karité', 'Marque X', 'huile', 'BUTYROSPERMUM PARKII', 'https://obf/123', 'Open Beauty Facts (licence ODbL)', '2026-11-24');
    insert into produits_fts(rowid, nom, marques) select rowid, nom, marques from produits;
    insert into beard_grooming_protocols values (1, 'arched', 'Sourcil arqué', '', '{"Nom": "Arched Brow", "Technique": "Arche au point B"}', 'doc.pdf', 'CITATION MOT POUR MOT', 'DRAFT');
    insert into avirso_p0_claim_review values ('C1', 'TEXTE D ORIGINE', 'Formulation proposée', 'NON');
    insert into verifications values ('connaissances', '500', 'conforme', 'Relu', 'AAD');
    insert into corrections values ('beard_grooming_protocols', '1', 'description_fr', 'a', 'b', '2026-11-24');
    """)
    c.commit()
    c.close()
    return B.ouvrir(str(p))


def test_chaque_table_a_un_rayon_et_les_techniques_sont_exclues(base):
    t = B.tables(base)
    assert t["connaissances"] == "fiches" and t["produits"] == "produits" and t["beard_grooming_protocols"] == "protocoles"
    assert t["avirso_p0_claim_review"] == "coulisses" and "produits_fts" not in t


def test_statuts_reels(base):
    r = {e["table"]: e for e in B.chercher(base, limite=5)["resultats"]}
    assert r["connaissances"]["niveau"] == "sourcée"
    assert r["produits"]["niveau"] == "relevé"
    assert r["beard_grooming_protocols"]["niveau"] == "brouillon" and r["beard_grooming_protocols"]["statut"] == "DRAFT"
    assert r["avirso_p0_claim_review"]["niveau"] == "interne"


def test_les_textes_de_tiers_ne_sortent_jamais(base):
    for e in B.chercher(base, limite=5)["resultats"]:
        assert "MOT POUR MOT" not in str(e) and "TEXTE D ORIGINE" not in str(e)
    f = B.lire(base, "beard_grooming_protocols", "1")
    assert "source_claims" not in f["champs"] and f["details"]["Technique"] == "Arche au point B"
    assert f["titre"] == "Sourcil arqué" and "Arche au point B" in f["texte"]


def test_recherche_plein_texte_et_simple(base):
    assert [e["titre"] for e in B.chercher(base, "karité")["resultats"]] == ["Huile à barbe karité"]
    assert [e["titre"] for e in B.chercher(base, "poil", rayon="fiches")["resultats"]] == ["Raser dans le sens du poil"]
    assert B.chercher(base, "zzz")["resultats"] == []


def test_fiche_complete_avec_source_verification_et_correction(base):
    f = B.lire(base, "connaissances", "500")
    assert f["source"]["editeur"] == "American Academy of Dermatology" and f["verifications"][0]["verdict"] == "conforme"
    assert B.lire(base, "beard_grooming_protocols", "1")["corrections"][0]["apres"] == "b"
    assert B.lire(base, "inconnue", "1") is None and B.lire(base, "connaissances", "999") is None


def test_sommaire_compte_par_rayon(base):
    s = B.sommaire(base)
    assert s["fiches"]["total"] == 1 and s["produits"]["tables"] == {"produits": 1} and s["coulisses"]["nom"].startswith("Coulisses")


def test_lecture_seule(base):
    with pytest.raises(sqlite3.OperationalError):
        base.execute("insert into produits(code) values ('x')")


def test_le_resultat_exact_d_abord(tmp_path):
    p = tmp_path / "b.db"
    c = sqlite3.connect(p)
    c.executescript("create table ingredients_inci (cle text primary key, inci text, nom_fr text, fonctions text);"
                    "insert into ingredients_inci values ('a', 'BIOTIN/NIACINAMIDE', '', ''), ('b', 'NIACINAMIDE', '', '');")
    c.commit(); c.close()
    assert B.chercher(B.ouvrir(str(p)), "niacinamide")["resultats"][0]["titre"] == "NIACINAMIDE"


@pytest.mark.parametrize("table,rayon,statut,attendu", [
    ("avirso_v12_skin_education", "savoirs", "NON_VALIDEE", "brouillon"),
    ("gb_sources", "sources", "PERPLEXITY_REPORTED_NOT_INDEPENDENTLY_VERIFIED", "brouillon"),
    ("resources", "sources", "À revalider pour la version", "brouillon"),
    ("iris_sources_v9", "sources", "BIBLIOGRAPHY_CHECKED_NOT_PROFESSIONALLY_APPROVED", "brouillon"),
    ("lip_care_protocols", "protocoles", "DIRECTLY_SUPPORTED", "sourcée"),
    ("lip_care_protocols", "protocoles", "DERIVED_PRACTICAL_NOT_EXPLICIT", "brouillon"),
    ("atlas_application_protocols", "protocoles", "SOURCE_CHECKED", "sourcée"),
    ("avirso_style_claims_v3", "savoirs", "SOURCE_CHECKED_EDITORIAL_PENDING", "brouillon"),
    ("avirso_research_sources_v2", "sources", "", "relevé"),
    ("connaissances", "fiches", "", "sourcée"),
    ("produits", "produits", "", "relevé"),
    ("haircut_catalog", "styles", "DRAFT", "brouillon"),
    ("avirso_p0_claim_review", "coulisses", "APPROVED", "interne"),
])
def test_niveau_selon_le_statut(table, rayon, statut, attendu):
    assert B.niveau(table, rayon, statut) == attendu


@pytest.fixture
def base_ex(tmp_path):
    p = tmp_path / "ex.db"
    c = sqlite3.connect(p)
    c.executescript("""
    create table facial_massage_protocols (id integer primary key, slug text, name_fr text, description_fr text, details_json text, source_document text, source_claims text, quality_status text);
    create table atlas_application_protocols (id integer primary key, slug text, title_fr text, category text, protocol_type text, precautions text, source_name text, source_url text, quality_status text);
    create table atlas_protocol_steps (id integer primary key, protocol_id integer, step_number integer, action_fr text, wait_after text, technique text, source_url text);
    create table lip_care_protocols (protocol_id integer, routine_time text, step_number integer, action_fr text, detail_fr text, wait_time text, precautions text, source_name text, source_url text, quality_status text);
    insert into facial_massage_protocols values (1, 'drainage', 'Drainage lymphatique du visage', '', '{"Description": "Déplacer doucement le fluide.", "Etapes": [["1", "Cou", "Masser les ganglions", "Vers le bas", "Légère", "30 secondes", ""], ["2", "Joues", "Balayer du nez vers les oreilles", "Vers les oreilles", "Légère", "30 secondes", ""]], "Source": "Cleveland Clinic"}', 'x', 'CITATION', 'DRAFT');
    insert into atlas_application_protocols values (7, 'serum', 'Sérum hydratant', 'serum', 'application', 'Arrêter si picotement', 'La Roche-Posay', 'https://lrp/x', 'SOURCE_CHECKED');
    insert into atlas_protocol_steps values (1, 7, 2, 'Tapoter le sérum', null, 'Tapoter, ne pas frotter', null), (2, 7, 1, 'Nettoyer le visage', null, null, null);
    insert into lip_care_protocols values (1, 'morning', 1, 'Appliquer un baume', 'Sans parfum', null, '["Ne pas mordre les lèvres."]', 'AAD', 'https://aad.org/l', 'DIRECTLY_SUPPORTED'),
                                          (2, 'before_going_out', 2, 'Baume SPF 30', 'Oxyde de zinc', null, '["Ne pas mordre les lèvres."]', 'AAD', 'https://aad.org/l', 'DIRECTLY_SUPPORTED');
    """)
    c.commit(); c.close()
    return B.ouvrir(str(p))


def test_exercices_depuis_les_etapes_de_la_base(base_ex):
    ex = {e["titre"]: e for e in B.exercices(base_ex)}
    d = ex["Drainage lymphatique du visage"]
    assert d["categorie"] == "Massage" and d["niveau"] == "brouillon" and [s["titre"] for s in d["etapes"]] == ["Cou", "Joues"]
    assert d["etapes"][0]["duree"] == "30 secondes" and d["etapes"][0]["action"] == "Masser les ganglions" and "Vers le bas" in d["etapes"][0]["detail"]
    s = ex["Sérum hydratant"]
    assert s["categorie"] == "Application des soins" and s["niveau"] == "sourcée" and [x["action"] for x in s["etapes"]] == ["Nettoyer le visage", "Tapoter le sérum"]
    assert s["precautions"] == ["Arrêter si picotement"] and s["source"]["url"] == "https://lrp/x"
    l = ex["Routine lèvres"]
    assert l["categorie"] == "Lèvres" and l["niveau"] == "sourcée" and len(l["etapes"]) == 2 and l["precautions"] == ["Ne pas mordre les lèvres."]
    assert all("CITATION" not in str(e) for e in ex.values())


def test_aucune_duree_inventee(base_ex):
    for e in B.exercices(base_ex):
        for s in e["etapes"]:
            assert s.get("duree", "") in ("", "30 secondes")


def test_une_source_se_nomme_par_son_organisme(tmp_path):
    p = tmp_path / "s.db"
    c = sqlite3.connect(p)
    c.executescript("create table avirso_targeted_sources_v7 (source_id text primary key, organisme text, url text, portee_exacte text, usage text, revue_date text);"
                    "insert into avirso_targeted_sources_v7 values ('AAD_BEARD', 'American Academy of Dermatology', 'https://aad.org/b', 'Soins de la barbe', 'contexte', '2026-11-20');")
    c.commit(); c.close()
    e = B.chercher(B.ouvrir(str(p)), "barbe")["resultats"][0]
    assert e["titre"] == "American Academy of Dermatology" and e["texte"] == "Soins de la barbe"
