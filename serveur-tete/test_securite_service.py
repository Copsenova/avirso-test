#!/usr/bin/env python3
"""Lot 1F §8 — tests de sécurité sur les VRAIS points de service, pas sur des fonctions isolées.

Le point de service FastAPI est instancié tel qu'il est déployé, et interrogé par HTTP.
La base est DÉDIÉE et ISOLÉE : un fichier temporaire, créé et détruit par le test.
La copie documentaire durable n'est jamais ouverte ici.
"""
import os, sqlite3, tempfile, importlib.util, pathlib, datetime
import pytest

MIG = pathlib.Path("/home/claude/lot1/migrations")
U, U2 = "FICTIF-u-A", "FICTIF-u-B"
D, D2 = "DOSSIER-FICTIF-1", "DOSSIER-FICTIF-2"
HUMAIN = "FICTIF-relectrice-humaine"
QUATRE = ("controle_technique", "qualification_documentaire", "validation_humaine", "autorisation_publication")


VUE_SERVABLES = """
create view avirso_recommandations_servables as
select p.utilisateur_id, p.dossier_id, p.dossier_version, p.module, p.observation_id,
       a.recommandation_id, a.version, a.zone, a.texte, a.cree_par
from avirso_recommandation_portee p
join avirso_recommandations_admissibles a
  on a.recommandation_id = p.recommandation_id and a.version = p.version;
"""


def _mod(f):
    s = importlib.util.spec_from_file_location(f[:4], MIG / f)
    m = importlib.util.module_from_spec(s); s.loader.exec_module(m); return m


@pytest.fixture(scope="module")
def service():
    """Base dédiée + vrai point de service. Tout est détruit à la fin."""
    fd, chemin = tempfile.mkstemp(suffix="-securite-1F.db"); os.close(fd)
    c = sqlite3.connect(chemin); c.execute("pragma foreign_keys=on")
    c.executescript("""
      create table iris_claims (claim_id text, claim_version integer, statement_fr text,
        knowledge_kind text, population_json text, inclusion_json text, exclusions_json text,
        limitations_fr text, certainty text, status text, reviewed_by text,
        primary key (claim_id, claim_version));
      create table iris_claim_sources (claim_id text, claim_version integer, source_id text,
        claim_support text, exact_reference text);
      create table sources_lues (source_id text primary key, nom text);""")
    c.executescript(_mod("007_registre_commun.py").SCHEMA)
    c.executescript(_mod("008_portee_recommandations.py").SCHEMA)
    now = datetime.datetime.now().isoformat(timespec="seconds")
    # une recommandation réellement admissible, dans la portée de U/D v1, module miroir
    c.execute("insert into avirso_recommandations values ('REC-fictive00001',1,'cheveux',"
              "'Fiction de test.',?,'serveur-fictif',null)", (now,))
    for s in QUATRE:
        c.execute("insert into avirso_recommandation_statuts values ('REC-fictive00001',1,?,'PASSE',null,?,?)",
                  (s, HUMAIN if s == "validation_humaine" else "serveur-fictif", now))
    c.execute("insert into avirso_recommandation_portee values ('REC-fictive00001',1,?,?,1,'miroir',"
              "'OBS-F1',?,'serveur-fictif')", (U, D, now))
    c.commit(); c.close()

    os.environ["AVIRSO_BIBLIO"] = chemin
    os.environ.setdefault("AVEC_ANALYSE", "1")
    import avirso_tete as A
    from fastapi.testclient import TestClient
    client = TestClient(A.site._raw_f_())
    yield client
    os.environ.pop("AVIRSO_BIBLIO", None)
    os.unlink(chemin)


def reco(client, **kw):
    p = {"utilisateur": U, "dossier": D, "version": 1, "module": "miroir"}
    p.update(kw)
    return client.get("/recommandations", params=p).json()


# --- le cas qui doit marcher, sinon tous les refus ne prouvent rien ---------
def test_le_cas_admissible_passe(service):
    r = reco(service)
    assert r["abstention"] is False, r
    assert [x["recommandation_id"] for x in r["recommandations"]] == ["REC-fictive00001"]


# --- 1. usurpation d'identité ----------------------------------------------
def test_un_identifiant_fourni_par_le_client_ne_donne_acces_a_rien_d_autre(service):
    """Le point de service ne peut PAS vérifier qui parle : il n'y a pas encore d'identité serveur.
    La seule protection est que rien n'est servi hors de la portée posée. Ce test le prouve, et il
    ne prouve PAS qu'une usurpation est impossible : voir le plan d'identité du §1."""
    assert reco(service, utilisateur=U2)["abstention"] is True
    assert reco(service, utilisateur=U + " ")["abstention"] is True
    assert reco(service, utilisateur=U.upper())["abstention"] is True


# --- 2. accès au dossier d'une autre personne -------------------------------
def test_le_dossier_d_une_autre_personne_est_refuse(service):
    assert reco(service, dossier=D2)["abstention"] is True
    assert reco(service, utilisateur=U2, dossier=D)["abstention"] is True


# --- 3. modification de l'identifiant ou de la version ----------------------
def test_version_modifiee_refusee(service):
    for v in (0, 2, 99, -1):
        assert reco(service, version=v)["abstention"] is True, v


def test_identifiant_de_recommandation_force_dans_l_url_ne_sert_a_rien(service):
    """Aucun paramètre ne permet de demander une recommandation par son identifiant."""
    r = service.get("/recommandations", params={"utilisateur": U2, "dossier": D2, "version": 1,
                                                "module": "miroir",
                                                "recommandation_id": "REC-fictive00001"}).json()
    assert r["abstention"] is True


# --- 4. session expirée ou révoquée -----------------------------------------
def test_aucune_session_n_est_reconnue_aujourd_hui(service):
    """Il n'existe ni session ni jeton d'identité : un en-tête inventé ne doit rien ouvrir."""
    r = service.get("/recommandations",
                    params={"utilisateur": U, "dossier": D, "version": 1, "module": "miroir"},
                    headers={"Authorization": "Bearer faux-jeton", "Cookie": "session=faux"}).json()
    # il passe parce que la portée est la bonne, PAS parce que l'en-tête est accepté
    assert r["abstention"] is False
    r2 = service.get("/recommandations",
                     params={"utilisateur": U2, "dossier": D, "version": 1, "module": "miroir"},
                     headers={"Authorization": "Bearer faux-jeton"}).json()
    assert r2["abstention"] is True


# --- 5. accès direct aux anciennes routes -----------------------------------
def test_les_anciennes_routes_ne_servent_aucune_recommandation(service):
    assert service.get("/").status_code == 200
    for route in ("/savoir.json", "/atlas.json", "/fiches", "/conseils", "/recommandations/toutes"):
        assert service.get(route).status_code in (404, 405), route


def test_la_route_du_parcours_ne_livre_aucun_conseil(service):
    j = service.get("/parcours").json()
    assert len(j["temps"]) == 7 and "pas une norme" in j["nature"]
    assert "recommandations" not in j


# --- 6. contournement par IRIS ----------------------------------------------
def test_iris_passe_par_le_meme_contrat_et_n_a_pas_de_portee(service):
    """La recommandation est dans la portée du module « miroir » seulement : IRIS n'y accède pas."""
    assert reco(service, module="iris")["abstention"] is True
    assert reco(service, module="studio")["abstention"] is True


def test_un_module_inconnu_est_refuse(service):
    for m in ("", "tout", "admin", "iris2", "MIROIR"):
        assert reco(service, module=m)["abstention"] is True, m


# --- 7. réutilisation de conseils révoqués ----------------------------------
def test_une_revocation_coupe_l_acces_dans_tous_les_modules(service):
    c = sqlite3.connect(os.environ["AVIRSO_BIBLIO"])
    c.execute("update avirso_recommandation_statuts set valeur='REVOQUE' "
              "where recommandation_id='REC-fictive00001' and statut='autorisation_publication'")
    c.commit(); c.close()
    try:
        assert reco(service)["abstention"] is True
    finally:
        c = sqlite3.connect(os.environ["AVIRSO_BIBLIO"])
        c.execute("update avirso_recommandation_statuts set valeur='PASSE' "
                  "where recommandation_id='REC-fictive00001' and statut='autorisation_publication'")
        c.commit(); c.close()
    assert reco(service)["abstention"] is False


# --- 8. registre indisponible -----------------------------------------------
def test_registre_indisponible_echoue_en_mode_ferme(service):
    c = sqlite3.connect(os.environ["AVIRSO_BIBLIO"])
    c.execute("drop view avirso_recommandations_servables"); c.commit(); c.close()
    try:
        r = reco(service)
        assert r["abstention"] is True and r["motif"] == "registre indisponible", r
    finally:
        c = sqlite3.connect(os.environ["AVIRSO_BIBLIO"])
        c.executescript(VUE_SERVABLES); c.commit(); c.close()
    # la vue est bien revenue : sans cette vérification, le test suivant ne prouverait rien
    assert reco(service)["abstention"] is False


# --- 9. absence totale de contenu admissible --------------------------------
def test_absence_totale_donne_une_abstention_explicite(service):
    r = reco(service, dossier="DOSSIER-FICTIF-VIDE")
    assert r["abstention"] is True and r["message"] and not r["recommandations"]
