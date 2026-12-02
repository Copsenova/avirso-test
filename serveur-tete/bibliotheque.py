# Bibliothèque AVIRSO (beaute.db) en lecture seule, pour l'application (2/12/2026, demande de Cyrille : « toutes les données »).
# Règle de la base elle-même (LISEZ-MOI d'AVIRSO-cerveau) : « une fiche non vérifiée ne doit pas être présentée comme un conseil sûr ».
# Donc chaque élément renvoyé porte son statut réel, ramené à quatre niveaux :
#   « sourcée »  : fiche relue à partir d'une source lue (connaissances), ou donnée officielle (CosIng) ;
#   « relevé »   : donnée relevée telle quelle (Open Beauty Facts, prix, pages de marques), datée, sans valeur de preuve ;
#   « brouillon »: brouillon, à vérifier, candidat, préliminaire ou publication refusée dans la base ;
#   « interne »  : outil de travail (relectures, audits, contrôles), montré pour la transparence, jamais comme un conseil.
# Les colonnes qui recopient mot pour mot un texte de tiers (extraits, textes d'origine) ne sont jamais renvoyées.
# Module pur, sans réseau : testé par test_bibliotheque.py sur une petite base fabriquée.
import json
import re

import qualite
import sqlite3

CACHEES = {"raw_content", "texte_original", "original_text", "source_text", "source_claims", "sha256", "original_sha256", "record_json", "json_template"}
TECHNIQUES = {"sqlite_sequence", "gb_schema_migrations", "gb_import_jobs", "atlas_source_documents", "atlas_audit_history"}
TITRES = ["titre", "name_fr", "nom", "title_fr", "title", "term_fr", "style_fr", "produit", "commercial_name", "inci", "statement_fr", "exact_statement", "label_fr",
          "topic", "face_label_fr", "original_term", "check_key", "capability", "name", "editeur", "organisme", "publisher", "institution", "organization", "source_owner", "action_fr", "marque_reconnue", "issue_id", "claim_id", "id"]
TEXTES = ["texte", "description_fr", "resume", "summary", "body", "knowledge_fr", "affirmation", "description_neutre", "neutral_description", "public_definition",
          "description_candidate_fr", "safe_candidate_fr", "candidate_text", "formulation_candidate", "proposition_editoriale", "conseil_beaute_candidat", "explanation_fr",
          "action_fr", "frequency_claim", "portee_exacte", "verified_scope", "scope", "coverage", "statement", "description", "fonctions", "ingredients", "commentaire", "finding", "findings", "note", "notes", "scope_fr", "details"]
URLS = ["url", "source_url", "official_url", "cosing_url", "evidence_url", "reference_candidate"]
STATUTS = ["quality_status", "verification_status", "status", "review_status", "editorial_status", "statut_publication", "publication_state", "publication_status",
           "publication_allowed", "review_state", "state", "verdict", "approval_state", "editorial_review_state", "check_status", "verification", "usage_status"]

# Rayons : ce que la personne cherche, et les tables qui y répondent (toutes les tables non techniques finissent dans un rayon).
RAYONS = {
    "fiches": ("Fiches sourcées", ["connaissances"]),
    "produits": ("Produits (Open Beauty Facts)", ["produits"]),
    "ingredients": ("Ingrédients (CosIng)", ["ingredients_inci", "gb_ingredients"]),
    "prix": ("Prix relevés et exemples de produits", ["prix_releves", "exemples_produits", "produits_afro", "produits_afro_obf"]),
    "styles": ("Coupes, barbes et styles", ["catalogue_styles", "haircut_catalog", "gb_hairstyles", "avirso_haircut_qualification_v3"]),
    "protocoles": ("Gestes et protocoles", ["beard_grooming_protocols", "skincare_protocols", "makeup_protocols", "lip_care_protocols", "facial_massage_protocols",
                                            "waves_routine", "clipper_guard_reference", "atlas_application_protocols", "atlas_protocol_steps", "atlas_daily_routines"]),
    "lunettes": ("Lunettes", ["glasses_catalog", "glasses_protocols", "avirso_glasses_taxonomy_v3", "avirso_glasses_fit_questions_v3"]),
    "visage": ("Formes et proportions du visage", ["face_analysis_details", "face_proportions", "face_cross_recommendations", "avirso_morphology_editorial_v10",
                                                   "avirso_v12_morphology_exploration", "avirso_face_options_v3"]),
    "couleurs": ("Couleurs et teintes", ["gb_colors", "gb_shades"]),
    "savoirs": ("Savoirs à vérifier", ["topics", "atlas_research_records", "iris_claims", "iris_education_cards_v8", "iris_general_cards_v9", "research_observations",
                                       "avirso_evidence_claims_v2", "avirso_style_claims_v3", "avirso_atomic_fact_v5", "avirso_approved_facts", "avirso_curated_safety_v4",
                                       "avirso_v12_skin_education", "atlas_hair_wash_frequency_claims", "avirso_beauty_content_v8", "avirso_v11_technical_review",
                                       "avirso_v9_lexicon_review", "avirso_v12_corrected_lexicon"]),
    "sources": ("Sources", ["sources_lues", "resources", "gb_sources", "iris_source_registry", "iris_sources_v9", "iris_education_sources_v8", "avirso_research_sources_v2",
                            "avirso_source_reference_v5", "avirso_style_sources_v3", "avirso_targeted_sources_v7", "avirso_v12_sources", "avirso_p0_source_registry",
                            "avirso_remaining_source_context", "atlas_evidence_registry", "gb_brands", "gb_categories"]),
}
INTERNE = "coulisses"
SOURCEES = {"connaissances", "ingredients_inci", "gb_ingredients", "sources_lues"}
RELEVES = {"produits", "prix_releves", "exemples_produits", "produits_afro", "produits_afro_obf", "catalogue_styles", "gb_colors", "gb_brands", "gb_categories", "gb_sources", "resources"}


def ouvrir(chemin: str) -> sqlite3.Connection:
    c = sqlite3.connect(f"file:{chemin}?mode=ro&immutable=1", uri=True, check_same_thread=False)
    c.row_factory = sqlite3.Row
    return c


def tables(c) -> dict:
    """Toutes les tables lisibles, avec leur rayon (celles qu'aucun rayon ne nomme vont en « coulisses »)."""
    noms = [r[0] for r in c.execute("select name from sqlite_master where type='table' order by name")]
    noms = [n for n in noms if n not in TECHNIQUES and "_fts" not in n]
    rayon_de = {t: r for r, (_, ts) in RAYONS.items() for t in ts}
    return {n: rayon_de.get(n, INTERNE) for n in noms}


def colonnes(c, t: str) -> list:
    return [r[1] for r in c.execute(f'pragma table_info("{t}")')]


def cle(c, t: str) -> str:
    cols = colonnes(c, t)
    pk = [r[1] for r in c.execute(f'pragma table_info("{t}")') if r[5]]
    if len(pk) == 1:
        return pk[0]
    for k in ("id", "code", "cle", "issue_id", "claim_id", "card_id", "source_id", "record_id", "routine_id", "protocol_id", "legacy_id", "key", "facet_key", "fact_id",
              "check_key", "capability", "evidence_id", "hairstyle_id", "note_key", "template_id", "issue_id"):
        if k in cols:
            return k
    return "rowid"


NEGATIF = re.compile(r"(^|[^a-z])(not|non|no)([^a-z]|$)|non_|pending|requires?|required|blocked|draft|a_verifier|à vérifier|candidat|préliminaire|prelim|à confirmer|à explorer|"
                     r"revalid|non sourcé|à identifier|review_required|todo|à relire|brouillon|^0$|^false$", re.I)
POSITIF = re.compile(r"approved|valid|conforme|checked|vérifi|verifi|supported|consult|^oui$|^1$|^true$", re.I)


def niveau(t: str, rayon: str, statut: str) -> str:
    """Le statut réel d'un élément. Une négation ou une attente (NON_VALIDEE, NOT_VERIFIED, PENDING, À revalider…) l'emporte toujours : brouillon."""
    if rayon == INTERNE:
        return "interne"
    if statut and NEGATIF.search(statut):
        return "brouillon"
    if t in SOURCEES or (statut and POSITIF.search(statut)):
        return "sourcée"
    if t in RELEVES or (rayon == "sources" and not statut):
        return "relevé"
    return "brouillon"


def _premier(d: dict, noms: list) -> str:
    for n in noms:
        v = d.get(n)
        if v not in (None, "") and n not in CACHEES:
            return str(v)
    return ""


_REGISTRE = {}
_ISOLES = {}


def isoles(c) -> dict:
    """La quarantaine lue en base (avirso_relations_isolees) : (table, clé) -> motif.
    Si la table n'existe pas encore, la quarantaine est vide : aucun élément n'est isolé par erreur."""
    global _ISOLES
    if not _ISOLES:
        try:
            _ISOLES = {(r["table_source"], str(r["cle"])): r["motif"]
                       for r in c.execute("select table_source, cle, motif from avirso_relations_isolees")}
        except sqlite3.Error:
            _ISOLES = {}
    return _ISOLES


def registre(c) -> dict:
    """Le registre des sources lues (207 lignes) : id -> editeur, titre, url, niveau, lu_le.
    Lu une fois par connexion. Sert à résoudre les clés de source sans en inventer aucune."""
    global _REGISTRE
    if not _REGISTRE:
        try:
            _REGISTRE = {r["id"]: dict(r) for r in c.execute("select id, editeur, titre, url, niveau, lu_le from sources_lues")}
        except sqlite3.Error:
            _REGISTRE = {}
_ISOLES = {}


def isoles(c) -> dict:
    """La quarantaine lue en base (avirso_relations_isolees) : (table, clé) -> motif.
    Si la table n'existe pas encore, la quarantaine est vide : aucun élément n'est isolé par erreur."""
    global _ISOLES
    if not _ISOLES:
        try:
            _ISOLES = {(r["table_source"], str(r["cle"])): r["motif"]
                       for r in c.execute("select table_source, cle, motif from avirso_relations_isolees")}
        except sqlite3.Error:
            _ISOLES = {}
    return _ISOLES
    return _REGISTRE


def element(c, t: str, rayon: str, r: sqlite3.Row, complet: bool = False) -> dict:
    d = {k: r[k] for k in r.keys()}
    k = cle(c, t)
    details = {}
    if d.get("details_json"):
        try:
            details = json.loads(d["details_json"])
        except (TypeError, ValueError):
            details = {}
    elif d.get("record_json"):      # gb_hairstyles : la fiche est rangée dans un JSON (nom et données), lu sans recopier le document source
        try:
            rj = json.loads(d["record_json"])
            details = {"Nom": rj.get("name_fr", ""), **{k: v for k, v in (rj.get("data") or {}).items() if isinstance(v, (str, int, float))}}
        except (TypeError, ValueError, AttributeError):
            details = {}
    statut = _premier(d, STATUTS)
    titre = _premier(d, TITRES) or str(details.get("Nom", "")) or f"{t} {d.get(k, '')}"
    texte = _premier(d, TEXTES) or " · ".join(f"{a} : {b}" for a, b in details.items() if a != "Nom")
    e = {"table": t, "id": str(d.get(k, r["rowid"] if "rowid" in r.keys() else "")), "rayon": rayon, "titre": titre[:160], "texte": texte[:600 if not complet else 4000],
         "statut": statut, "niveau": niveau(t, rayon, statut), "url": _premier(d, URLS)}
    if t == "connaissances":
        e["sujet"], e["domaine"] = d.get("sujet", ""), d.get("domaine", "")
    # Lot 1A : le contrôle central décide, pour chaque élément, s'il peut servir de conseil.
    # Rien n'est supprimé : un élément refusé reste consultable dans la bibliothèque, étiqueté et motivé.
    # On passe au contrôle le texte et le titre déjà résolus par la bibliothèque (ses listes de champs
    # couvrent toutes les tables), plus les champs d'origine : le contrôle ne redevine rien.
    brut = dict(d, **{"_table": t, "texte": texte, "titre": titre})
    reg, iso = registre(c), isoles(c)
    e["publiable"] = qualite.publiable(brut, qualite.PROFIL_SOURCE, reg, iso)
    if not e["publiable"]:
        e["refus"] = qualite.refus(brut, qualite.PROFIL_SOURCE, reg, iso)
    if complet:
        e["champs"] = {a: b for a, b in d.items() if a not in CACHEES and a != "details_json" and b not in (None, "")}
        if details:
            e["details"] = details
    return e


def conseillables(elements: list) -> list:
    """Les seuls éléments qui peuvent nourrir un conseil. Appelé par tout module qui produit du conseil."""
    return [e for e in elements if e.get("publiable")]


def sommaire(c) -> dict:
    ts = tables(c)
    out = {}
    for t, r in ts.items():
        n = c.execute(f'select count(*) from "{t}"').fetchone()[0]
        if not n:
            continue
        nom = RAYONS[r][0] if r in RAYONS else "Coulisses (outils de travail)"
        out.setdefault(r, {"nom": nom, "tables": {}, "total": 0})
        out[r]["tables"][t] = n
        out[r]["total"] += n
    return out


def _fts(c, t: str, q: str, limite: int, decalage: int):
    mots = " ".join(f'"{m}"*' for m in re.findall(r"\w+", q)[:6])
    if not mots:
        return []
    return list(c.execute(f'select t.rowid, t.* from "{t}" t join "{t}_fts" f on f.rowid = t.rowid where "{t}_fts" match ? limit ? offset ?', (mots, limite, decalage)))


def chercher(c, q: str = "", rayon: str = "", table: str = "", limite: int = 20, decalage: int = 0) -> dict:
    """Cherche dans tout ou partie de la bibliothèque. Sans texte : les premiers éléments de chaque table du rayon."""
    ts = tables(c)
    cibles = [t for t, r in ts.items() if (not table or t == table) and (not rayon or r == rayon)]
    fts = {r[0][:-4] for r in c.execute("select name from sqlite_master where type='table' and name like '%_fts'")}
    res, total = [], 0
    for t in cibles:
        r_ = ts[t]
        cols = [x for x in colonnes(c, t) if x not in CACHEES]
        if q.strip() and t in fts:
            try:
                lignes = _fts(c, t, q, limite, decalage)
            except sqlite3.OperationalError:
                lignes = []
        elif q.strip():
            texte = [x for x in cols if x in TITRES + TEXTES + ["sujet", "marques", "marque", "categorie", "nom_fr", "domaine", "famille", "editeur", "type"]] or cols[:4]
            mots = re.findall(r"\w+", q.lower())[:6]
            cond = " and ".join("(" + " or ".join(f'lower(coalesce("{x}", \'\')) like ?' for x in texte) + ")" for _ in mots)
            args = [f"%{m}%" for m in mots for _ in texte]
            lignes = list(c.execute(f'select rowid, * from "{t}" where {cond} limit ? offset ?', (*args, limite, decalage))) if cond else []
        else:
            lignes = list(c.execute(f'select rowid, * from "{t}" limit ? offset ?', (limite, decalage)))
        total += len(lignes)
        res += [element(c, t, r_, x) for x in lignes]
    ordre = {"sourcée": 0, "relevé": 1, "brouillon": 2, "interne": 3}
    ql = q.strip().lower()
    proche = lambda e: 0 if e["titre"].lower() == ql else 1 if e["titre"].lower().startswith(ql) else 2 if ql in e["titre"].lower() else 3
    res.sort(key=lambda e: (ordre[e["niveau"]], proche(e) if ql else 0))
    return {"q": q, "rayon": rayon, "table": table, "resultats": res[: max(limite, 1) * (1 if table else 3)], "trouves": total}


def lire(c, table: str, ident: str) -> dict | None:
    ts = tables(c)
    if table not in ts:
        return None
    k = cle(c, table)
    r = c.execute(f'select rowid, * from "{table}" where "{k}" = ?', (ident,)).fetchone()
    if r is None and ident.isdigit():
        r = c.execute(f'select rowid, * from "{table}" where "{k}" = ?', (int(ident),)).fetchone()
    if r is None:
        return None
    e = element(c, table, ts[table], r, complet=True)
    if table == "connaissances" and r["source"]:
        s = c.execute("select * from sources_lues where id = ?", (r["source"],)).fetchone()
        if s:
            e["source"] = {"editeur": s["editeur"], "titre": s["titre"], "url": s["url"], "niveau": s["niveau"], "lu_le": s["lu_le"]}
    if "verifications" in ts:
        e["verifications"] = [dict(v) for v in c.execute("select verdict, commentaire, source from verifications where fiche_table = ? and fiche_id = ?", (table, ident))]
    if "corrections" in ts:
        e["corrections"] = [dict(v) for v in c.execute("select champ, avant, apres, le from corrections where fiche_table = ? and fiche_id = ?", (table, ident))]
    return e


# Écran 12 du cahier (exercices et tutoriels guidés) : seulement des étapes écrites dans la base, avec le statut de leur table.
# Aucune durée, fréquence ou niveau n'est ajouté : une durée n'apparaît que si la base l'écrit (et la fiche dit alors si c'est un brouillon).
def _tables_presentes(c) -> set:
    return {r[0] for r in c.execute("select name from sqlite_master where type='table'")}


def exercices(c) -> list:
    t = _tables_presentes(c)
    out = []
    if "facial_massage_protocols" in t:
        for r in c.execute("select * from facial_massage_protocols order by id"):
            try:
                d = json.loads(r["details_json"] or "{}")
            except ValueError:
                d = {}
            etapes = [{"titre": str(x[1]), "action": str(x[2]), "detail": " · ".join(str(v) for v in x[3:5] if v), "duree": str(x[5]) if len(x) > 5 and x[5] else ""}
                      for x in d.get("Etapes", []) if isinstance(x, list) and len(x) >= 3]
            if etapes:
                out.append({"cle": f"facial_massage_protocols:{r['id']}", "categorie": "Massage", "titre": r["name_fr"], "description": str(d.get("Description", "")),
                            "statut": r["quality_status"] or "", "niveau": niveau("facial_massage_protocols", "protocoles", r["quality_status"] or ""),
                            "etapes": etapes, "precautions": [], "source": {"titre": str(d.get("Source", "")), "url": ""}})
    if "atlas_application_protocols" in t and "atlas_protocol_steps" in t:
        for r in c.execute("select * from atlas_application_protocols order by id"):
            et = [{"titre": f"Étape {s['step_number']}", "action": s["action_fr"], "detail": " · ".join(v for v in (s["technique"], s["wait_after"]) if v), "duree": ""}
                  for s in c.execute("select * from atlas_protocol_steps where protocol_id = ? order by step_number", (r["id"],))]
            if et:
                out.append({"cle": f"atlas_application_protocols:{r['id']}", "categorie": "Application des soins", "titre": r["title_fr"], "description": "",
                            "statut": r["quality_status"] or "", "niveau": niveau("atlas_application_protocols", "protocoles", r["quality_status"] or ""),
                            "etapes": et, "precautions": [r["precautions"]] if r["precautions"] else [], "source": {"titre": r["source_name"] or "", "url": r["source_url"] or ""}})
    if "lip_care_protocols" in t:
        L = list(c.execute("select * from lip_care_protocols order by step_number"))
        if L:
            try:
                prec = json.loads(L[0]["precautions"] or "[]")
            except ValueError:
                prec = []
            statuts = {x["quality_status"] or "" for x in L}
            pire = next((s for s in statuts if NEGATIF.search(s)), sorted(statuts)[0])
            out.append({"cle": "lip_care_protocols", "categorie": "Lèvres", "titre": "Routine lèvres", "description": "",
                        "statut": " / ".join(sorted(statuts)), "niveau": niveau("lip_care_protocols", "protocoles", pire),
                        "etapes": [{"titre": f"Étape {x['step_number']}", "action": x["action_fr"], "detail": " · ".join(v for v in (x["detail_fr"], x["wait_time"]) if v), "duree": ""} for x in L],
                        "precautions": [str(p) for p in prec], "source": {"titre": L[0]["source_name"] or "", "url": L[0]["source_url"] or ""}})
    return out
