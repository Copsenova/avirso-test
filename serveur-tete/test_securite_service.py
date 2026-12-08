#!/usr/bin/env python3
"""Lot 1F §8 — tests de sécurité sur les VRAIS points de service, pas sur des fonctions isolées.

Le point de service FastAPI est instancié tel qu'il est déployé, et interrogé par HTTP.
La base est DÉDIÉE et ISOLÉE : un fichier temporaire, créé et détruit par le test.
La copie documentaire durable n'est jamais ouverte ici.
"""
import os, sqlite3, tempfile, importlib.util, pathlib, datetime
import pytest
from identite import empreinte as identite_empreinte

MIG = pathlib.Path("/home/claude/lot1/migrations")
U, U2 = "SUJ-" + "a" * 24, "SUJ-" + "b" * 24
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
def service():  # noqa: C901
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
    # clé de TEST, générée ici, jamais écrite dans le code ni dans le dépôt
    os.environ["AVIRSO_CLE_SESSION"] = __import__("secrets").token_hex(24)
    fd2, chemin_s = tempfile.mkstemp(suffix="-sessions-1G.db"); os.close(fd2); os.unlink(chemin_s)
    os.environ["AVIRSO_SESSIONS"] = chemin_s
    os.environ["AVIRSO_LIMITE_SESSIONS"] = "500"      # les autres tests ouvrent beaucoup de sessions
    os.environ.setdefault("AVEC_ANALYSE", "1")
    import avirso_tete as A
    from fastapi.testclient import TestClient
    client = TestClient(A.site._raw_f_())
    yield client
    os.environ.pop("AVIRSO_BIBLIO", None)
    os.environ.pop("AVIRSO_CLE_SESSION", None)
    os.environ.pop("AVIRSO_SESSIONS", None)
    os.environ.pop("AVIRSO_LIMITE_SESSIONS", None)
    if os.path.exists(chemin_s):
        os.unlink(chemin_s)
    os.unlink(chemin)


def ouvrir(client):
    """Ouvre une VRAIE session par le point de service. Le sujet est celui que le SERVEUR attribue :
    le test ne peut pas le choisir, et ne cherche pas à le réécrire — la signature lie le sujet,
    donc un sujet réécrit en base rend le jeton invalide, ce qui est exactement voulu."""
    r = client.post("/session").json()
    assert r["ouverte"], r
    return r["jeton"], r["sujet"]


def porter(sujet, module="miroir", dossier=D, dv=1, rid="REC-fictive00001"):
    """Pose la portée de la recommandation fictive sur le dossier de CE sujet."""
    now = datetime.datetime.now().isoformat(timespec="seconds")
    c = sqlite3.connect(os.environ["AVIRSO_BIBLIO"])
    c.execute("insert or ignore into avirso_recommandation_portee values (?,1,?,?,?,?,'OBS-F1',?,'test')",
              (rid, sujet, dossier, dv, module, now))
    c.commit(); c.close()


def reco(client, jeton=None, **kw):
    p = {"utilisateur": U, "dossier": D, "version": 1, "module": "miroir"}
    p.update(kw)
    h = {"Authorization": "Bearer %s" % jeton} if jeton else {}
    return client.get("/recommandations", params=p, headers=h).json()


def session_servie(client, module="miroir"):
    """Une session valide ET une portée posée pour elle : le cas qui doit marcher."""
    j, suj = ouvrir(client)
    porter(suj, module=module)
    return j, suj


# --- le cas qui doit marcher, sinon tous les refus ne prouvent rien ---------
def test_le_cas_admissible_passe(service):
    j, suj = session_servie(service)
    r = reco(service, j, utilisateur=suj)
    assert r["abstention"] is False, r
    assert [x["recommandation_id"] for x in r["recommandations"]] == ["REC-fictive00001"]


# --- 1. usurpation d'identité ----------------------------------------------
def test_un_identifiant_fourni_par_le_client_ne_donne_acces_a_rien_d_autre(service):
    """Le point de service ne peut PAS vérifier qui parle : il n'y a pas encore d'identité serveur.
    La seule protection est que rien n'est servi hors de la portée posée. Ce test le prouve, et il
    ne prouve PAS qu'une usurpation est impossible : voir le plan d'identité du §1."""
    j, suj = session_servie(service)
    for faux in (U2, suj + " ", suj.upper()):
        r = reco(service, j, utilisateur=faux)
        assert r["abstention"] is True and r["motif"] == "ce dossier n'est pas le tien", (faux, r)


# --- 2. accès au dossier d'une autre personne -------------------------------
def test_le_dossier_d_une_autre_personne_est_refuse(service):
    j, suj = session_servie(service)
    assert reco(service, j, utilisateur=suj, dossier=D2)["abstention"] is True
    assert reco(service, j, utilisateur=U2, dossier=D)["abstention"] is True


# --- 3. modification de l'identifiant ou de la version ----------------------
def test_version_modifiee_refusee(service):
    j, suj = session_servie(service)
    for v in (0, 2, 99, -1):
        assert reco(service, j, utilisateur=suj, version=v)["abstention"] is True, v


def test_identifiant_de_recommandation_force_dans_l_url_ne_sert_a_rien(service):
    """Aucun paramètre ne permet de demander une recommandation par son identifiant."""
    r = service.get("/recommandations",
                    params={"utilisateur": U2, "dossier": D2, "version": 1, "module": "miroir",
                            "recommandation_id": "REC-fictive00001"},
                    headers={"Authorization": "Bearer %s" % ouvrir(service)[0]}).json()
    assert r["abstention"] is True


# --- 4. session expirée ou révoquée -----------------------------------------
def test_sans_jeton_rien_n_est_servi(service):
    r = reco(service)
    assert r["abstention"] is True and r["motif"] == "aucune session", r


def test_un_jeton_invente_n_ouvre_rien(service):
    for faux in ("faux-jeton", "Bearer", "SUJ-" + "a" * 24 + ".9999999999." + "0" * 64, "", "   "):
        r = reco(service, faux)
        assert r["abstention"] is True, faux
        assert r["motif"] in ("session invalide", "aucune session", "session inconnue"), (faux, r)


def test_un_jeton_falsifie_est_refuse(service):
    """Une signature modifiée d'un seul caractère doit tomber."""
    j, _ = ouvrir(service)
    faux = j[:-1] + ("0" if j[-1] != "0" else "1")
    r = reco(service, faux)
    assert r["abstention"] is True and r["motif"] == "session invalide", r


def test_un_jeton_signe_pour_un_autre_sujet_ne_donne_pas_ce_dossier(service):
    """L'usurpation, enfin testable : une session valide, mais celle de quelqu'un d'autre."""
    j, suj = session_servie(service)              # le propriétaire légitime
    autre, suj2 = ouvrir(service)                 # quelqu'un d'autre, session parfaitement valide
    r = reco(service, autre, utilisateur=suj)
    assert r["abstention"] is True and r["motif"] == "ce dossier n'est pas le tien", r
    # et son propre dossier ne lui donne rien : la portée appartient au premier
    assert reco(service, autre, utilisateur=suj2)["abstention"] is True
    # tandis que le propriétaire, lui, est servi
    assert reco(service, j, utilisateur=suj)["abstention"] is False


def test_une_session_revoquee_ne_sert_plus_rien(service):
    j, suj = session_servie(service)
    assert reco(service, j, utilisateur=suj)["abstention"] is False
    n = service.post("/session/fin", headers={"Authorization": "Bearer %s" % j}).json()
    assert n["revoquees"] == 1
    r = reco(service, j, utilisateur=suj)
    assert r["abstention"] is True and r["motif"] == "session révoquée", r


def test_une_session_expiree_ne_sert_plus_rien(service):
    """L'expiration est portée par la SIGNATURE : elle tient même si la ligne en base dit autre
    chose. La base refuse d'ailleurs d'enregistrer une session déjà expirée (contrainte CHECK),
    donc le test fabrique le jeton directement, comme le ferait un jeton vieilli."""
    import identite, datetime as dt, sqlite3 as s3
    suj = "SUJ-" + "c" * 24
    passe = int(dt.datetime.now(dt.timezone.utc).timestamp()) - 60
    corps = "%s.%d.%s" % (suj, passe, "0" * 16)
    jeton = "%s.%s" % (corps, identite._signer(corps, os.environ["AVIRSO_CLE_SESSION"].encode()))
    c = s3.connect(os.environ["AVIRSO_SESSIONS"])
    c.execute("insert into avirso_sessions values (?,?,?,?,null,'anonyme')",
              (identite.empreinte(jeton), suj, "2026-12-08T00:00:00+00:00", "2026-12-08T00:00:01+00:00"))
    c.commit(); c.close()
    rep = reco(service, jeton, utilisateur=suj)
    assert rep["abstention"] is True and rep["motif"] == "session expirée", rep


def test_la_base_refuse_une_session_deja_expiree(service):
    import identite, sqlite3 as s3
    base = s3.connect(os.environ["AVIRSO_SESSIONS"])
    r = identite.emettre(base, duree=-1)
    base.close()
    assert "erreur" in r, r


def test_le_jeton_n_est_jamais_accepte_dans_l_url(service):
    """Une URL finit dans les journaux, l'historique et le référent : le jeton n'y est pas lu."""
    j, suj = session_servie(service)
    r = service.get("/recommandations", params={"utilisateur": suj, "dossier": D, "version": 1,
                                                "module": "miroir", "jeton": j,
                                                "access_token": j}).json()
    assert r["abstention"] is True and r["motif"] == "aucune session", r


def test_le_jeton_n_est_pas_stocke_en_base(service):
    """Une copie de la base ne doit pas permettre de se faire passer pour quelqu'un."""
    j, _ = ouvrir(service)
    c = sqlite3.connect(os.environ["AVIRSO_SESSIONS"])
    lignes = c.execute("select * from avirso_sessions").fetchall(); c.close()
    plat = " ".join(str(x) for l in lignes for x in l)
    assert j not in plat
    assert identite_empreinte(j) in plat


def test_sans_cle_de_session_rien_n_est_servi(service):
    """Clé absente : échec en mode fermé, jamais un laissez-passer."""
    import identite
    j, suj = session_servie(service)
    garde = os.environ.pop("AVIRSO_CLE_SESSION")
    try:
        assert reco(service, j, utilisateur=suj)["motif"] == "clé de session absente"
        assert "erreur" in identite.emettre(None)
    finally:
        os.environ["AVIRSO_CLE_SESSION"] = garde
    assert reco(service, j, utilisateur=suj)["abstention"] is False


def test_le_sujet_est_attribue_par_le_serveur(service):
    """Le client ne choisit pas son identité, et deux sessions ne partagent pas la même."""
    a = service.post("/session").json(); b = service.post("/session").json()
    assert a["sujet"] != b["sujet"]
    assert a["sujet"].startswith("SUJ-") and len(a["sujet"]) == 28
    assert a["jeton"] != b["jeton"]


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
    j, suj = session_servie(service)
    assert reco(service, j, utilisateur=suj, module="iris")["abstention"] is True
    assert reco(service, j, utilisateur=suj, module="studio")["abstention"] is True


def test_un_module_inconnu_est_refuse(service):
    j, suj = session_servie(service)
    for m in ("", "tout", "admin", "iris2", "MIROIR"):
        assert reco(service, j, utilisateur=suj, module=m)["abstention"] is True, m


# --- 7. réutilisation de conseils révoqués ----------------------------------
def test_une_revocation_coupe_l_acces_dans_tous_les_modules(service):
    c = sqlite3.connect(os.environ["AVIRSO_BIBLIO"])
    c.execute("update avirso_recommandation_statuts set valeur='REVOQUE' "
              "where recommandation_id='REC-fictive00001' and statut='autorisation_publication'")
    c.commit(); c.close()
    j, suj = session_servie(service)
    try:
        assert reco(service, j, utilisateur=suj)["abstention"] is True
    finally:
        c = sqlite3.connect(os.environ["AVIRSO_BIBLIO"])
        c.execute("update avirso_recommandation_statuts set valeur='PASSE' "
                  "where recommandation_id='REC-fictive00001' and statut='autorisation_publication'")
        c.commit(); c.close()
    assert reco(service, j, utilisateur=suj)["abstention"] is False


# --- 8. registre indisponible -----------------------------------------------
def test_registre_indisponible_echoue_en_mode_ferme(service):
    c = sqlite3.connect(os.environ["AVIRSO_BIBLIO"])
    c.execute("drop view avirso_recommandations_servables"); c.commit(); c.close()
    try:
        j, suj = session_servie(service)
        r = reco(service, j, utilisateur=suj)
        assert r["abstention"] is True and r["motif"] == "registre indisponible", r
    finally:
        c = sqlite3.connect(os.environ["AVIRSO_BIBLIO"])
        c.executescript(VUE_SERVABLES); c.commit(); c.close()
    # la vue est bien revenue : sans cette vérification, le test suivant ne prouverait rien
    j2, suj2 = session_servie(service)
    assert reco(service, j2, utilisateur=suj2)["abstention"] is False


# --- 9. absence totale de contenu admissible --------------------------------
def test_absence_totale_donne_une_abstention_explicite(service):
    j, suj = session_servie(service)
    r = reco(service, j, utilisateur=suj, dossier="DOSSIER-FICTIF-VIDE")
    assert r["abstention"] is True and r["message"] and not r["recommandations"]


# ============================================================================
# Lot 1G §1 — ce que l'audit de l'identité a trouvé, et qui ne doit pas revenir
# ============================================================================

def test_deux_sessions_du_meme_sujet_ont_des_jetons_differents(service):
    """DÉFAUT TROUVÉ À L'AUDIT : sans nonce, deux sessions ouvertes dans la même seconde pour le
    même sujet produisaient le MÊME jeton, et révoquer l'une révoquait l'autre."""
    import identite
    base = sqlite3.connect(os.environ["AVIRSO_SESSIONS"])
    a = identite.emettre(base)
    b = identite.emettre(base, sujet=a["sujet"])
    base.close()
    assert "jeton" in b, b
    assert a["jeton"] != b["jeton"]
    base = sqlite3.connect(os.environ["AVIRSO_SESSIONS"])
    assert identite.revoquer(base, jeton=a["jeton"]) == 1
    assert identite.verifier(base, a["jeton"])["erreur"] == "session révoquée"
    assert identite.verifier(base, b["jeton"])["sujet"] == a["sujet"]   # l'autre survit
    base.close()


def test_les_ecritures_concurrentes_ne_se_perdent_pas(service):
    """DÉFAUT TROUVÉ À L'AUDIT : sans WAL ni attente, des écritures simultanées échouaient."""
    import identite, threading
    res = []

    def f():
        c = sqlite3.connect(os.environ["AVIRSO_SESSIONS"])
        identite.preparer(c)
        for _ in range(15):
            res.append("jeton" in identite.emettre(c))
        c.close()

    ts = [threading.Thread(target=f) for _ in range(4)]
    [t.start() for t in ts]; [t.join() for t in ts]
    assert all(res) and len(res) == 60, (sum(res), len(res))


def test_une_rotation_de_cle_invalide_tous_les_jetons(service):
    """Comportement voulu, et conséquence à connaître : il n'y a pas de fenêtre de rotation.
    Changer la clé déconnecte tout le monde d'un coup."""
    j, suj = session_servie(service)
    assert reco(service, j, utilisateur=suj)["abstention"] is False
    garde = os.environ["AVIRSO_CLE_SESSION"]
    os.environ["AVIRSO_CLE_SESSION"] = __import__("secrets").token_hex(24)
    try:
        assert reco(service, j, utilisateur=suj)["motif"] == "session invalide"
    finally:
        os.environ["AVIRSO_CLE_SESSION"] = garde
    assert reco(service, j, utilisateur=suj)["abstention"] is False


def test_une_cle_trop_courte_vaut_pas_de_cle(service):
    import identite
    garde = os.environ["AVIRSO_CLE_SESSION"]
    os.environ["AVIRSO_CLE_SESSION"] = "trop-courte"
    try:
        assert "erreur" in identite.emettre(None)
        assert reco(service, "peu importe")["motif"] == "clé de session absente"
    finally:
        os.environ["AVIRSO_CLE_SESSION"] = garde


def test_l_export_des_donnees_personnelles(service):
    j, suj = session_servie(service)
    r = service.get("/mes-donnees", headers={"Authorization": "Bearer %s" % j}).json()
    assert r["sujet"] == suj and len(r["sessions"]) >= 1
    # aucune empreinte de jeton dans l'export
    assert "empreinte" not in str(r) and j not in str(r)


def test_la_suppression_efface_vraiment(service):
    j, suj = session_servie(service)
    r = service.post("/supprimer", headers={"Authorization": "Bearer %s" % j}).json()
    assert r["supprimees"] >= 1
    c = sqlite3.connect(os.environ["AVIRSO_SESSIONS"])
    reste = c.execute("select count(*) from avirso_sessions where sujet=?", (suj,)).fetchone()[0]
    c.close()
    assert reste == 0                      # supprimé, pas anonymisé
    assert reco(service, j, utilisateur=suj)["motif"] == "session inconnue"


def test_l_export_et_la_suppression_exigent_une_session(service):
    assert "erreur" in service.get("/mes-donnees").json()
    assert "erreur" in service.post("/supprimer").json()
    assert "erreur" in service.post("/supprimer", headers={"Authorization": "Bearer faux"}).json()


def test_les_ouvertures_de_session_sont_limitees(service):
    """Limitation par adresse. Imparfaite et assumée : elle ne traverse ni les redémarrages ni les
    conteneurs, et n'arrête pas un abus distribué."""
    garde = os.environ["AVIRSO_LIMITE_SESSIONS"]
    os.environ["AVIRSO_LIMITE_SESSIONS"] = "3"
    try:
        vues = [service.post("/session").json() for _ in range(6)]
        refusees = [v for v in vues if not v["ouverte"]]
        assert refusees, "aucune ouverture refusée"
        assert refusees[0]["motif"] == "trop d'ouvertures de session"
    finally:
        os.environ["AVIRSO_LIMITE_SESSIONS"] = garde
    assert service.post("/session").json()["ouverte"] is True


def test_aucun_jeton_dans_les_reponses_de_service(service):
    """Un jeton ne doit apparaître que dans la réponse de /session, nulle part ailleurs."""
    j, suj = session_servie(service)
    for chemin, params in (("/recommandations", {"utilisateur": suj, "dossier": D, "version": 1,
                                                 "module": "miroir"}),
                           ("/mes-donnees", {}), ("/parcours", {})):
        t = service.get(chemin, params=params, headers={"Authorization": "Bearer %s" % j}).text
        assert j not in t, chemin
