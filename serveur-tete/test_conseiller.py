# python3 -m pytest -q test_conseiller.py — l'IA puise dans toute la bibliothèque : besoin justifié par une fiche sourcée, meilleure option tirée de la base.
import sqlite3

import pytest

import bibliotheque as B
import cerveau
import conseiller as C


@pytest.fixture
def base(tmp_path):
    p = tmp_path / "b.db"
    c = sqlite3.connect(p)
    c.executescript("""
    create table sources_lues (id text primary key, editeur text, titre text, url text, niveau text, lu_le text);
    create table connaissances (id integer primary key, domaine text, sujet text, titre text, texte text, source text, lot text);
    create table prix_releves (type text, marque text, produit text, format text, prix real, vendeur text, url text, remarque text, releve text);
    create table exemples_produits (type text, marque text, produit text, critere text, source text, url text, coreenne integer, releve text);
    create table produits_afro (id integer, marque text, produit text, categorie text, pour_qui text, affirmation text, url text, remarque text, releve_le text);
    insert into sources_lues values ('AAD', 'American Academy of Dermatology', 'Skin care', 'https://aad.org/s', 'dermatologie', '2026-11-24');
    insert into connaissances values (590, 'peau', 'Types de peau', 'Le geste de base', 'Nettoyer avec un nettoyant doux, au plus deux fois par jour.', 'AAD', 'l');
    insert into connaissances values (523, 'actifs', 'Hydratation : les trois familles', 'Occlusifs', 'Les occlusifs : céramides, squalane.', 'AAD', 'l');
    insert into connaissances values (555, 'cheveux', 'Cheveux bouclés et crépus', 'Hydrater', 'Après-shampooing épais puis soin sans rinçage. Shampooing doux.', 'AAD', 'l');
    insert into prix_releves values ('nettoyant', 'La Roche-Posay', 'Toleriane Gel', '400 ml', 13.13, 'idealo', 'https://idealo/x', 'à partir de', '2026-11-28');
    insert into exemples_produits values ('nettoyant', 'La Roche-Posay', 'Toleriane Purifying', 'nettoyant visage sans parfum (liste INCI)', 'OBF', 'https://obf/1', 0, '2026-11-25');
    insert into exemples_produits values ('nettoyant', 'Marque P', 'Gel parfumé', 'nettoyant visage', 'OBF', 'https://obf/2', 0, '2026-11-25');
    insert into exemples_produits values ('ceramides', 'CeraVe', 'Lotion', 'contient des céramides (liste INCI)', 'OBF', 'https://obf/3', 0, '2026-11-25');
    insert into exemples_produits values ('apres-shampoing', 'OGX', 'Coco', 'après-shampooing', 'OBF', 'https://obf/4', 0, '2026-11-25');
    insert into exemples_produits values ('shampoing', 'Ducray', 'Extra-doux', 'shampooing doux', 'OBF', 'https://obf/5', 0, '2026-11-25');
    insert into produits_afro values (1, 'SheaMoisture', 'Curl Smoothie', 'crème coiffante sans rinçage', 'cheveux ondulés, bouclés, frisés', 'x', 'https://shea/1', '', '2026-11-24');
    insert into produits_afro values (2, 'Black Girl Sunscreen', 'SPF 30', 'écran solaire visage et corps', 'peaux foncées', 'x', 'https://bgs/1', '', '2026-11-24');
    """)
    c.commit(); c.close()
    return B.ouvrir(str(p))


def prof(**kw):
    d = {"cheveux": {"texture": kw.pop("texture", "raides")}, "barbe": {"presence": kw.pop("barbe", "aucune")}, "peau": {"carnation": kw.pop("carnation", "claire")}, "visage": {"forme": "ovale"}}
    return cerveau.profil(d, kw.pop("reponses", None))


def test_besoin_justifie_par_une_fiche_et_meilleure_option_de_la_base(base):
    r = C.propositions(base, prof())
    peau = {b["type"]: b for b in r["peau"]["besoins"]}
    assert peau["nettoyant"]["justification"]["fiche"] == 590 and peau["nettoyant"]["justification"]["editeur"] == "American Academy of Dermatology"
    assert peau["nettoyant"]["meilleur"]["marque"] == "La Roche-Posay" and peau["nettoyant"]["meilleur"]["prix"] == "13,13 €"
    assert peau["ceramides"]["justification"]["fiche"] == 523 and peau["ceramides"]["meilleur"]["marque"] == "CeraVe"


def test_rien_sans_fiche_qui_le_justifie(base):
    r = C.propositions(base, prof())
    assert "spf50" not in {b["type"] for b in r["peau"]["besoins"]}      # aucune fiche sur la protection solaire dans cette petite base


def test_peau_sensible_produit_sans_parfum_d_abord(base):
    p = prof(reponses={"peau": "sensible", "message": "peau sensible"})
    best = {b["type"]: b for b in C.propositions(base, p)["peau"]["besoins"]}["nettoyant"]
    assert "sans parfum" in best["meilleur"]["critere"] and all("parfumé" != a["produit"] for a in [best["meilleur"]])


def test_cheveux_boucles_produit_pour_leur_texture(base):
    r = C.propositions(base, prof(texture="bouclés"))
    ch = {b["type"]: b for b in r["cheveux"]["besoins"]}
    assert ch["creme-coiffante"]["meilleur"]["marque"] == "SheaMoisture" and ch["creme-coiffante"]["justification"]["fiche"] == 555
    assert "creme-coiffante" not in {b["type"] for b in C.propositions(base, prof(texture="raides"))["cheveux"]["besoins"]}


def test_ecran_pour_peau_foncee_seulement_si_peau_foncee(base):
    assert not any(x["marque"] == "Black Girl Sunscreen" for x in C.candidats_produit(base, "spf50", prof(carnation="claire")))
    assert C.candidats_produit(base, "spf50", prof(carnation="foncée"))[0]["marque"] == "Black Girl Sunscreen"


def test_pas_de_barbe_pas_de_besoin_barbe(base):
    assert C.propositions(base, prof(barbe="aucune"))["barbe"]["besoins"] == []


def test_une_fiche_sport_ne_justifie_rien_sans_sport(base):
    base_sql = base  # la petite base n'a pas de fiche sport : on vérifie la règle directement
    fiches = [{"id": 688, "domaine": "peau", "sujet": "Sport et peau", "titre": "Sport", "texte": "nettoyant doux après le sport"},
              {"id": 590, "domaine": "peau", "sujet": "Types de peau", "titre": "Base", "texte": "un nettoyant doux"}]
    assert C.justification(fiches, r"nettoyant doux", ("peau",), prof(), "nettoyant")["id"] == 590
    assert C.justification(fiches[:1], r"nettoyant doux", ("peau",), prof(), "nettoyant") is None
    assert C.justification(fiches[:1], r"nettoyant doux", ("peau",), prof(reponses={"sport": "souvent", "message": "je fais du sport"}), "nettoyant")["id"] == 688


def test_fiche_pellicules_seulement_si_pellicules():
    f = [{"id": 699, "domaine": "cheveux", "sujet": "Cuir chevelu et pellicules", "titre": "x", "texte": "un shampoing antipelliculaire"}]
    assert C.justification(f, r"shampo", ("cheveux",), prof(), "shampoing") is None
    assert C.justification(f, r"shampo", ("cheveux",), prof(reponses={"message": "j'ai des pellicules"}), "shampoing")["id"] == 699


def test_les_exercices_choisis_sont_complets(tmp_path):
    p = tmp_path / "e.db"
    c = sqlite3.connect(p)
    c.executescript("""create table connaissances (id integer primary key, domaine text, sujet text, titre text, texte text, source text, lot text);
      create table sources_lues (id text primary key, editeur text, titre text, url text, niveau text, lu_le text);
      create table prix_releves (type text, marque text, produit text, format text, prix real, vendeur text, url text, remarque text, releve text);
      create table exemples_produits (type text, marque text, produit text, critere text, source text, url text, coreenne integer, releve text);
      create table produits_afro (id integer, marque text, produit text, categorie text, pour_qui text, affirmation text, url text, remarque text, releve_le text);
      create table atlas_application_protocols (id integer primary key, slug text, title_fr text, category text, protocol_type text, precautions text, source_name text, source_url text, quality_status text);
      create table atlas_protocol_steps (id integer primary key, protocol_id integer, step_number integer, action_fr text, wait_after text, technique text, source_url text);
      insert into atlas_application_protocols values (3, 's', 'Protection solaire — application générale', 'spf', 'a', '', 'AAD', 'https://aad.org/s', 'SOURCE_CHECKED');
      insert into atlas_protocol_steps values (1, 3, 1, 'Appliquer SPF 30', '15 minutes avant de sortir', null, null);""")
    c.commit(); c.close()
    e = C.propositions(B.ouvrir(str(p)), prof())["peau"]["exercices"][0]
    assert e["titre"].startswith("Protection solaire") and e["etapes"][0]["action"] == "Appliquer SPF 30" and e["niveau"] == "sourcée"
