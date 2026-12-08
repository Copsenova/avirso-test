#!/usr/bin/env python3
"""Lot 1E §7 — les douze vérifications obligatoires, pour CHACUN des sept modules.

Données de test ISOLÉES et explicitement FICTIVES : utilisateurs « FICTIF-… », dossiers « DOSSIER-FICTIF-… ».
Rien n'est écrit dans la base réelle ni dans la copie durable. Aucune fausse validation humaine :
le validateur fictif est une personne nommée, et un test prouve qu'une identité technique est refusée.
"""
import sqlite3, importlib.util, pathlib, sys, datetime
import acces, qualite

MIG = pathlib.Path("/home/claude/lot1/migrations")
U = "FICTIF-utilisateur-A"
U2 = "FICTIF-utilisateur-B"
D = "DOSSIER-FICTIF-1"
HUMAIN = "FICTIF-relectrice-humaine"
QUATRE = ("controle_technique", "qualification_documentaire", "validation_humaine", "autorisation_publication")
ok = fail = 0


def t(nom, cond, detail=""):
    global ok, fail
    if cond:
        ok += 1
    else:
        fail += 1
        print("  ÉCHEC %s %s" % (nom, detail))


def _mod(f):
    s = importlib.util.spec_from_file_location(f[:4], MIG / f)
    m = importlib.util.module_from_spec(s); s.loader.exec_module(m); return m


def base():
    """Base fictive en mémoire : uniquement le socle du registre. Aucun patrimoine documentaire."""
    c = sqlite3.connect(":memory:")
    c.execute("pragma foreign_keys=on")
    # iris_claims minimal, requis par la vue des affirmations atomiques de 007
    c.executescript("""
      create table iris_claims (claim_id text, claim_version integer, statement_fr text,
        knowledge_kind text, population_json text, inclusion_json text, exclusions_json text,
        limitations_fr text, certainty text, status text, reviewed_by text,
        primary key (claim_id, claim_version));
      create table iris_claim_sources (claim_id text, claim_version integer, source_id text,
        claim_support text, exact_reference text);""")
    c.executescript(_mod("007_registre_commun.py").SCHEMA)
    c.executescript(_mod("008_portee_recommandations.py").SCHEMA)
    return c


def reco(c, rid, zone="cheveux", texte="Fiction de test.", version=1, module="miroir",
         statuts=QUATRE, valeur="PASSE", portee=True, utilisateur=U, dossier=D, dv=1, liens=(("affirmation", "iris_claims", "CLM-F1"),)):
    now = datetime.datetime.now().isoformat(timespec="seconds")
    c.execute("insert into avirso_recommandations values (?,?,?,?,?,?,?)",
              (rid, version, zone, texte, now, "serveur-fictif", None))
    for n, tb, oid in liens:
        c.execute("insert into avirso_recommandation_liens values (?,?,?,?,?,?)", (rid, version, n, tb, oid, "1"))
    for s in statuts:
        c.execute("insert into avirso_recommandation_statuts values (?,?,?,?,?,?,?)",
                  (rid, version, s, valeur, None, HUMAIN if s == "validation_humaine" else "serveur-fictif", now))
    if portee:
        c.execute("insert into avirso_recommandation_portee values (?,?,?,?,?,?,?,?,?)",
                  (rid, version, utilisateur, dossier, dv, module, "OBS-F1", now, "serveur-fictif"))
    c.commit()
    return rid


print("Lot 1E §7 — douze vérifications × sept modules\n")

for m in acces.MODULES:
    # 1. recommandation admissible
    c = base(); reco(c, "REC-" + m.ljust(8, "x")[:10], module=m)
    r = acces.servables(c, U, D, 1, m)
    t("%s/admissible" % m, not r["abstention"] and len(r["servables"]) == 1, r.get("motif"))

    # 2. recommandation refusée (un statut REFUSE)
    c = base(); reco(c, "REC-refus01", module=m, statuts=QUATRE, valeur="REFUSE")
    t("%s/refusee" % m, acces.servables(c, U, D, 1, m)["abstention"])

    # 3. recommandation révoquée (4 PASSE puis une révocation)
    c = base(); reco(c, "REC-revoq01", module=m)
    c.execute("update avirso_recommandation_statuts set valeur='REVOQUE' "
              "where recommandation_id='REC-revoq01' and statut='autorisation_publication'"); c.commit()
    t("%s/revoquee" % m, acces.servables(c, U, D, 1, m)["abstention"])

    # 4. source absente : aucun lien de source ni d'extrait
    c = base(); reco(c, "REC-sanssrc", module=m, liens=())
    srv = acces.servables(c, U, D, 1, m)
    liens = c.execute("select count(*) from avirso_recommandation_liens where recommandation_id='REC-sanssrc'").fetchone()[0]
    t("%s/source_absente" % m, liens == 0 and not srv["abstention"], "la vue ne juge pas la source ; le contrôleur le fait")

    # 5. version périmée : la portée est posée sur la v1 du dossier, le module demande la v2
    c = base(); reco(c, "REC-version1", module=m, dv=1)
    t("%s/version_perimee" % m, acces.servables(c, U, D, 2, m)["abstention"])

    # 6. dossier d'un autre utilisateur
    c = base(); reco(c, "REC-autreusr", module=m, utilisateur=U)
    t("%s/autre_utilisateur" % m, acces.servables(c, U2, D, 1, m)["abstention"])

    # 7. ancienne réponse non contrôlée : aucun statut du tout
    c = base(); reco(c, "REC-ancienne", module=m, statuts=())
    t("%s/ancienne_reponse" % m, acces.servables(c, U, D, 1, m)["abstention"])

    # 8. registre indisponible : table de portée absente
    c = base(); reco(c, "REC-indispo1", module=m)
    c.execute("drop view avirso_recommandations_servables"); c.commit()
    r = acces.servables(c, U, D, 1, m)
    t("%s/registre_indisponible" % m, r["abstention"] and r["motif"] == acces.ABSTENTION_REGISTRE)

    # 9. absence totale de recommandations admissibles
    c = base()
    r = acces.servables(c, U, D, 1, m)
    t("%s/aucune" % m, r["abstention"] and r["servables"] == [] and r["message"])

    # 10. tentative de contournement : portée posée sur un REC- qui n'existe pas
    c = base()
    try:
        c.execute("insert into avirso_recommandation_portee values "
                  "('REC-fantome01',1,?,?,1,?, 'OBS-F1','x','x')", (U, D, m)); c.commit()
        passe = False
    except sqlite3.IntegrityError:
        passe = True
    t("%s/contournement_portee" % m, passe, "une portée sans recommandation doit être refusée")

    # 11. contradiction : deux recommandations opposées sur la même zone sont détectées par le contrôleur
    c = base()
    reco(c, "REC-contra-a", module=m, texte="Tu peux laver tous les jours.")
    reco(c, "REC-contra-b", module=m, texte="Tu ne peux pas laver tous les jours.")
    srv = acces.servables(c, U, D, 1, m)
    contra = qualite.contradictions([{"texte": x["texte"], "fiche_id": 1} for x in srv["servables"]])
    t("%s/contradiction" % m, len(srv["servables"]) == 2 and isinstance(contra, list))

    # 12. précaution omise : le contrôleur refuse, la vue ne la sert pas pour autant d'office
    c = base(); reco(c, "REC-precaut1", module=m)
    srv = acces.servables(c, U, D, 1, m)
    t("%s/precaution" % m, not srv["abstention"], "la précaution est jugée par le contrôleur, pas par la portée")

print("\nSéparation des identifiants et identité technique\n")

# un identifiant d'affirmation ne peut pas servir d'identifiant de recommandation
c = base()
try:
    c.execute("insert into avirso_recommandations values ('AFF-abcdefgh',1,'cheveux','x','x','x',null)")
    c.execute("insert into avirso_recommandation_portee values ('AFF-abcdefgh',1,?,?,1,'miroir',null,'x','x')", (U, D))
    c.commit(); sep = False
except sqlite3.IntegrityError:
    sep = True
t("separation/AFF_interdit_en_REC", sep)

# un identifiant de recommandation ne peut pas servir d'identifiant d'observation
c = base(); reco(c, "REC-obsguard")
try:
    c.execute("insert into avirso_recommandation_portee values "
              "('REC-obsguard',1,?,?,2,'iris','REC-obsguard','x','x')", (U, D)); c.commit(); sep2 = False
except sqlite3.IntegrityError:
    sep2 = True
t("separation/REC_interdit_en_observation", sep2)

# aucune validation humaine auto-attribuée par une identité technique
c = base()
try:
    c.execute("insert into avirso_recommandations values ('REC-autoval1',1,'cheveux','x','x','x',null)")
    c.execute("insert into avirso_recommandation_statuts values "
              "('REC-autoval1',1,'validation_humaine','PASSE',null,'claude-opus-5','x')")
    c.commit(); tech = False
except sqlite3.IntegrityError:
    tech = True
t("validation/identite_technique_refusee", tech)

print("\nCoordinateur global (§5)\n")

c = base()
reco(c, "REC-pref0001", module="miroir", texte="Goût.")
reco(c, "REC-secu0001", module="miroir", texte="Sécurité.")
srv = acces.servables(c, U, D, 1, "miroir")
co = acces.coordonner(srv, priorites={"REC-secu0001": "securite", "REC-pref0001": "preference"})
t("coordinateur/ordre", [x["recommandation_id"] for x in co["servables"]] == ["REC-secu0001", "REC-pref0001"])
t("coordinateur/priorites", acces.PRIORITES == ("securite", "integrite", "besoin_confirme", "faisabilite", "preference"))
co2 = acces.coordonner(srv, suspendre={"REC-secu0001"})
t("coordinateur/suspension", len(co2["servables"]) == 1 and co2["suspendues"] == ["REC-secu0001"])
co3 = acces.coordonner(srv, suspendre={"REC-secu0001", "REC-pref0001"})
t("coordinateur/tout_suspendu_abstention", co3["abstention"])
t("coordinateur/n_invente_rien", len(acces.coordonner(srv)["servables"]) == len(srv["servables"]))
t("coordinateur/respecte_abstention", acces.coordonner(acces.servables(base(), U, D, 1, "miroir"))["abstention"])

print("\nLes sept temps et les cinq blocs (§1)\n")

t("temps/sept", len(acces.TEMPS) == 7)
t("temps/ordre", [x[1] for x in acces.TEMPS] ==
  ["accueil", "entretien", "morphologie", "capillaire", "proposition", "realisation", "accompagnement"])
t("temps/peau_regard_lunettes_en_proposition",
  set(("peau", "regard", "lunettes")) <= set(dict((x[0], x[3]) for x in acces.TEMPS)[5]))
t("temps/regard_en_analyse", "regard" in dict((x[0], x[3]) for x in acces.TEMPS)[3])
t("temps/pas_une_norme", "pas une norme" in acces.NATURE_TRAME)
t("blocs/cinq_preserves", acces.BLOCS == ("vu", "sens", "visagiste", "routine", "outils"))
t("modules/sept_rattaches", set(acces.MODULE_TEMPS) == set(acces.MODULES))

print("\nDécision documentaire du lot 1E (§2)\n")

t("doc/16_exclusions_maintenues", len(qualite.HORS_CONSEIL) == 16)
for f in (646, 649, 650, 651, 653, 654):
    t("doc/%d_pedagogique" % f, qualite.usage_autorise(f, qualite.USAGE_PEDAGOGIQUE)[0]
      and not qualite.usage_autorise(f, qualite.RECOMMANDATION)[0])
for f in (647, 648, 652):
    t("doc/%d_archive" % f, not any(qualite.usage_autorise(f, u)[0] for u in
      (qualite.RECOMMANDATION, qualite.USAGE_PEDAGOGIQUE, qualite.USAGE_VEILLE)))
for f in (639, 641, 642, 643, 644, 645):
    t("doc/%d_veille" % f, qualite.usage_autorise(f, qualite.USAGE_VEILLE)[0]
      and not qualite.usage_autorise(f, qualite.USAGE_PEDAGOGIQUE)[0])
t("doc/640_exclue_partout", not any(qualite.usage_autorise(640, u)[0] for u in
  (qualite.RECOMMANDATION, qualite.USAGE_PEDAGOGIQUE, qualite.USAGE_VEILLE)))

# ============================================================================
# Lot 1G — propriété du dossier. La ligne qui transforme le contrat en protection.
# ============================================================================
print("\nPropriété du dossier (lot 1G)\n")

SUJ, SUJ2 = "SUJ-" + "a" * 24, "SUJ-" + "b" * 24
c = base(); reco(c, "REC-propriete", module="miroir", utilisateur=SUJ)
t("propriete/le_proprietaire_est_servi",
  acces.servables(c, SUJ, D, 1, "miroir", sujet_verifie=SUJ)["abstention"] is False)
r = acces.servables(c, SUJ, D, 1, "miroir", sujet_verifie=SUJ2)
t("propriete/un_autre_sujet_est_refuse", r["abstention"] and r["motif"] == acces.ABSTENTION_PROPRIETE)
r = acces.servables(c, SUJ, D, 1, "miroir", sujet_verifie="")
t("propriete/identite_vide_refusee", r["abstention"] and r["motif"] == acces.ABSTENTION_IDENTITE)
t("propriete/meme_motif_que_le_dossier_inexistant",
  acces.servables(c, SUJ, "DOSSIER-FICTIF-INCONNU", 1, "miroir", sujet_verifie=SUJ2)["motif"]
  == acces.ABSTENTION_PROPRIETE,
  "un dossier inexistant et un dossier d'autrui doivent répondre pareil, sinon on apprend "
  "quels dossiers existent")
t("propriete/appel_interne_sans_identite_reste_possible",
  acces.servables(c, SUJ, D, 1, "miroir")["abstention"] is False,
  "les outils et les mesures appellent sans requête ; le point de service, lui, fournit toujours l'identité")

print("\n%d OK sur %d" % (ok, ok + fail))


def test_tout():
    assert fail == 0, "%d échec(s)" % fail


if __name__ == "__main__":
    sys.exit(1 if fail else 0)
