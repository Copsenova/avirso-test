import pytest
from agents import nettoyer, PICTOGRAMMES
import agents

CAT = [{"id": 1}, {"id": 2}]
def sujet(i, **k):
    s = {"pictogramme": "peau", "titre": f"Sujet {i}", "constat": "On voit une peau lumineuse.", "consequence": "Elle capte la lumière.",
         "action": "Protégez-la chaque matin.", "zone": "cheeks", "fiches": [1], "produit": "spf50"}
    s.update(k); return s
def conseil(**k):
    c = {"accroche": "Vous cherchez à vous mettre en valeur au quotidien.", "sujets": [sujet(i) for i in range(3)], "suite": "Touchez vos joues.", "selection": [{"id": 1, "pourquoi": "x"}]}
    c.update(k); return c

def test_sujets_tronques_et_limites():
    r = nettoyer(conseil(sujets=[sujet(i, constat=" ".join(["mot"] * 60)) for i in range(7)]), CAT)
    assert len(r["sujets"]) == 5
    assert all(len(s["constat"].split()) <= 25 for s in r["sujets"])

def test_pictogramme_inconnu():
    r = nettoyer(conseil(sujets=[sujet(0, pictogramme="licorne")] + [sujet(i) for i in (1, 2)]), CAT)
    assert r["sujets"][0]["pictogramme"] == "visage" and "visage" in PICTOGRAMMES

def test_fiches_hors_catalogue_retirees():
    r = nettoyer(conseil(sujets=[sujet(0, fiches=[1, 99])] + [sujet(i) for i in (1, 2)]), CAT)
    assert r["sujets"][0]["fiches"] == [1]

def test_points_derives():
    r = nettoyer(conseil(), CAT)
    assert len(r["points"]) == len(r["sujets"]) and r["points"][0]["titre"] == "Sujet 0"

def test_accroche_vide_refusee():
    with pytest.raises(ValueError):
        nettoyer(conseil(accroche="  "), CAT)

def test_produit_vide_devient_none():
    r = nettoyer(conseil(sujets=[sujet(0, produit="")] + [sujet(i) for i in (1, 2)]), CAT)
    assert r["sujets"][0]["produit"] is None

def test_texte_de_compatibilite():
    r = nettoyer(conseil(), CAT)
    assert r["texte"].startswith("Vous cherchez") and len(r["texte"]) <= 400


CAT_COMPLET = [{"id": i, "sujet": "peau", "titre": "t", "texte": "x", "niveau": "A"} for i in (1, 2)]
import json as _json, os as _os
SAVOIR = _json.load(open(_os.path.join(_os.path.dirname(__file__), "savoir.json"), encoding="utf-8"))      # la vraie bibliothèque, pour la trame


class _Rep:
    def __init__(self, texte, arret="end_turn"):
        self.stop_reason = arret
        self.content = [type("B", (), {"type": "text", "text": texte})()]


class _Client:
    """Faux client : enregistre les budgets demandés ; coupe toujours l'étape nommée dans `coupe`."""
    def __init__(self, coupe=None):
        self.budgets, self.coupe = [], coupe
        self.messages = self

    def create(self, model, max_tokens, system, messages, **k):
        etape = "analyste" if system == agents.CONSIGNE_ANALYSTE else "conseiller"
        self.budgets.append((etape, max_tokens))
        if etape == self.coupe:
            return _Rep("{", "max_tokens")
        if etape == "analyste":
            return _Rep('{"fiabilite": "bonne", "limites": []}')
        import json
        return _Rep(json.dumps(conseil()))


def test_budgets_avec_marge():
    c = _Client()
    agents.analyser(c, [], CAT_COMPLET)
    b = dict(c.budgets)
    assert b["analyste"] >= 4000 and b["conseiller"] >= 8000


def test_erreur_nomme_l_etape_coupee():
    c = _Client(coupe="conseiller")
    try:
        agents.analyser(c, [], CAT_COMPLET)
        assert False, "aurait dû échouer"
    except ValueError as e:
        assert "conseiller" in str(e)


def test_coupe_propre_titre_un_peu_long_garde():
    r = nettoyer(conseil(sujets=[sujet(0, titre="Protéger vos taches de soleil")] * 3), CAT)
    assert r["sujets"][0]["titre"] == "Protéger vos taches de soleil"


def test_coupe_propre_jamais_au_milieu():
    long = "Nettoyez avec un produit doux au plus deux fois par jour, puis hydratez avec un soin « non comédogène » (qui ne bouche pas les pores), matin et soir, sans frotter ni insister sur les zones sèches du visage."
    r = nettoyer(conseil(sujets=[sujet(0, action=long)] * 3), CAT)
    a = r["sujets"][0]["action"]
    assert a.endswith((".", "…")) and a.count("(") == a.count(")")
    assert not a.rstrip("…").split()[-1] in {"de", "les", "le", "la", "des", "du", "et", "à", "pas", "un", "une"}


STYLES = {"coupes": [{"id": "afro_court", "nom": "Afro court", "textures": ["crepu"]}], "couleurs": [{"id": "noir", "nom": "Noir naturel"}], "barbes": [{"id": "barbe_courte", "nom": "Barbe courte"}]}


class _ClientVisagiste(_Client):
    def create(self, model, max_tokens, system, messages, **k):
        self.schemas = getattr(self, "schemas", []) + [k.get("extra_body", {}).get("output_config", {}).get("format", {}).get("schema")]
        if system == agents.CONSIGNE_ANALYSTE:
            return _Rep('{"fiabilite": "bonne", "limites": [], "cheveux": {"texture": "crépus"}}')
        import json
        s = k.get("extra_body", {}).get("output_config", {}).get("format", {}).get("schema")
        if s and "visagiste" in s["properties"]:
            self.demande = messages[0]["content"][0]["text"]      # appels parallèles : on garde celui du conseiller
        c = conseil(visagiste={"coupe": {"choix": "afro_court", "pourquoi": "Vos boucles serrées.", "autres": [], "fiches": [1]},
                               "outils": [{"id": "eponge-twists", "pourquoi": "Pour définir."}]})
        return _Rep(json.dumps(c))


def test_visagiste_dans_la_reponse():
    c = _ClientVisagiste()
    r = agents.analyser(c, [], CAT_COMPLET, styles=STYLES)
    assert r["visagiste"]["coupe"]["nom"] == "Afro court"
    assert r["visagiste"]["outils"][0]["id"] == "eponge-twists"
    assert any(s and "visagiste" in s["properties"] for s in c.schemas)      # appels parallèles : ordre non garanti
    assert "afro_court" in c.demande          # le conseiller reçoit les listes où choisir


def test_sans_styles_pas_de_bloc_visagiste():
    c = _Client()
    r = agents.analyser(c, [], CAT_COMPLET)
    assert r.get("visagiste") is None


def consigne_de(messages):
    return " ".join(b.get("text", "") for b in messages[0]["content"] if isinstance(b, dict))


def _reponse_guide(system, schema, messages):
    """Réponse factice d'un appel du guide : l'ouverture, ou le chapitre nommé dans la consigne."""
    import json, re, test_chapitres
    b = test_chapitres.bloc()
    if "ouverture" in schema["properties"]:
        return json.dumps({"ouverture": b["ouverture"]})
    cid = re.search(r"uniquement le chapitre « (\w+) »", consigne_de(messages)).group(1)
    ch = {**b["chapitres"][cid], "chapitre": cid}
    if schema["properties"]["chapitre"]["properties"]["sens"]["items"].get("type") == "object":      # trame : citer la première fiche reçue
        entree = json.loads(messages[0]["content"][0]["text"]); cat = entree.get("catalogue") or []
        if cat:
            f = cat[0]; ext = " ".join(f["texte"].split()[:8])
            cite = lambda t: {"texte": t, "fiche": f["id"], "appui": ext}
            ch["sens"] = [cite(x) for x in ch["sens"]]; ch["eviter"] = cite(ch["eviter"])
            for r in ("premier", "sur", "audacieux"):
                ch[r] = {**ch[r], "fiche": f["id"], "id": ch[r].get("id", ""), "nom": ch[r].get("nom", "")}
            ch["routine"] = [{**g, "fiche": f["id"]} for g in ch["routine"]]; ch["produits"] = [{**x, "fiche": f["id"], "cle": x.get("cle", ""), "pourquoi": x.get("pourquoi", "")} for x in ch["produits"]]
            if cid == "cheveux":      # liste reçue = déjà filtrée : choisir dedans
                ids = [c["id"] for c in entree["listes"]["coupes"]][:3]
                for r, i in zip(("premier", "sur", "audacieux"), ids): ch[r]["id"] = i
    return json.dumps({"chapitre": ch})


class _ClientGuide(_Client):
    """Analyste : pas de barbe, cheveux raides ; conseiller : visagiste ; guide : ouverture et un chapitre par appel."""
    def create(self, model, max_tokens, system, messages, **k):
        import threading, json
        schema = k.get("extra_body", {}).get("output_config", {}).get("format", {}).get("schema")
        with getattr(self, "_verrou", threading.Lock()):
            self.appels = getattr(self, "appels", []) + [(system, schema, max_tokens)]
            self.messages_recus = getattr(self, "messages_recus", []) + [messages]
            self.budgets.append(max_tokens)
        if system == agents.CONSIGNE_ANALYSTE:
            return _Rep('{"fiabilite": "bonne", "limites": [], "cheveux": {"texture": "raides"}, "barbe": {"presence": "aucune"}, "lunettes": "portées"}')
        if schema and ({"chapitre", "ouverture"} & set(schema["properties"])):
            return _Rep(_reponse_guide(system, schema, messages))
        return _Rep(json.dumps(conseil(visagiste={})))


def _appels_chapitre(c):
    return [a for a in c.appels if a[1] and "chapitre" in a[1]["properties"]]


def test_analyser_renvoie_le_guide():
    import test_chapitres
    c = _ClientGuide()
    r = agents.analyser(c, [], CAT_COMPLET, None, styles=test_chapitres.CAT)
    ids = [x["id"] for x in r["guide"]["chapitres"]]
    assert ids == ["harmonie", "cheveux", "peau", "grain", "regard", "lunettes", "couleurs", "soins"]      # pas de barbe visible
    assert r["guide"]["ecartes"] == {"barbe": "pas de barbe visible ni demandée"}
    chap = _appels_chapitre(c)
    assert len(chap) == 8                       # 8 chapitres depuis le 28/11 ; le chapitre barbe n'est même pas demandé
    for systeme, schema, budget in chap:
        assert set(schema["properties"]) == {"chapitre"} and "TUTOIEMENT" in systeme and budget >= 3000


def test_guide_dans_des_appels_separes():
    # l'API refuse conseiller + visagiste + guide dans un seul schéma ; le guide entier prenait 188 s (vrai essai du 27/11)
    import test_chapitres
    c = _ClientGuide()
    agents.analyser(c, [], CAT_COMPLET, None, styles=test_chapitres.CAT)
    for _, schema, _ in c.appels:
        if schema and "visagiste" in schema["properties"]:
            assert not ({"guide", "chapitre", "ouverture"} & set(schema["properties"]))
    assert sum(1 for _, s, _ in c.appels if s and "ouverture" in s["properties"]) == 1


def test_un_chapitre_en_echec_n_ecarte_que_lui():
    import test_chapitres

    class C(_ClientGuide):
        def create(self, model, max_tokens, system, messages, **k):
            if "uniquement le chapitre « lunettes »" in consigne_de(messages):
                raise RuntimeError("panne")
            return super().create(model, max_tokens, system, messages, **k)
    r = agents.analyser(C(), [], CAT_COMPLET, None, styles=test_chapitres.CAT)
    assert "lunettes" not in [x["id"] for x in r["guide"]["chapitres"]]
    assert r["guide"]["ecartes"]["lunettes"].startswith("appel en échec : RuntimeError")


def test_guide_en_echec_ne_bloque_pas_l_analyse():
    import test_chapitres

    class C(_ClientGuide):
        def create(self, model, max_tokens, system, messages, **k):
            s = k.get("extra_body", {}).get("output_config", {}).get("format", {}).get("schema")
            if s and "ouverture" in s["properties"]:
                raise RuntimeError("panne du guide")
            return super().create(model, max_tokens, system, messages, **k)
    r = agents.analyser(C(), [], CAT_COMPLET, None, styles=test_chapitres.CAT)
    assert r["ok"] is True and r["guide"] is None and r["accroche"]
    assert r["guide_erreur"].startswith("RuntimeError")      # diagnostic sans donnée personnelle


def test_jetons_comptes_par_etape():
    import test_chapitres

    class C(_ClientGuide):
        def create(self, *a, **k):
            r = super().create(*a, **k)
            r.usage = type("U", (), {"input_tokens": 100, "output_tokens": 10, "cache_read_input_tokens": 0, "cache_creation_input_tokens": 0})()
            return r
    r = agents.analyser(C(), [], CAT_COMPLET, None, styles=test_chapitres.CAT)
    assert r["jetons"]["entree"] == 100 * 11 and r["jetons"]["sortie"] == 10 * 11      # analyste, conseiller, ouverture, 8 chapitres (28/11 : + harmonie, grain, soins)


def test_guide_invalide_donne_none():
    import json

    class C(_ClientGuide):
        def create(self, model, max_tokens, system, messages, **k):
            if system == agents.CONSIGNE_ANALYSTE:
                return _Rep('{"fiabilite": "bonne", "limites": []}')
            return _Rep(json.dumps(conseil(visagiste={}, guide={"ouverture": [], "chapitres": {}})))
    r = agents.analyser(C(), [], CAT_COMPLET, None, styles=STYLES)
    assert r["guide"] is None and r["ok"] is True


def test_temps_par_etape():
    import test_chapitres
    r = agents.analyser(_ClientGuide(), [], CAT_COMPLET, None, styles=test_chapitres.CAT)
    assert set(r["temps"]) == {"analyste", "conseiller", "guide"} and all(isinstance(v, float) for v in r["temps"].values())


def _donnees(messages):
    import json
    return json.loads(messages[0]["content"][0]["text"])


def test_chaque_chapitre_recoit_ses_fiches_et_sa_liste():
    # vrai essai du 27/11 : 373 000 jetons d'entrée, les 169 fiches et toutes les listes étant renvoyées à chaque appel
    import test_chapitres
    cat = [{"id": 1, "sujet": "Forme de monture", "titre": "t", "texte": "x", "niveau": "A"},
           {"id": 2, "sujet": "Écrans solaires", "titre": "t", "texte": "x", "niveau": "A"},
           {"id": 3, "sujet": "Sujet inconnu", "titre": "t", "texte": "x", "niveau": "A"}]
    c = _ClientGuide()
    agents.analyser(c, [], cat, None, styles=test_chapitres.CAT)
    par_chapitre = {}
    for (s, schema, _), m in zip(c.appels, c.messages_recus):
        if schema and "chapitre" in schema["properties"]:
            import re
            cid = re.search(r"chapitre « (\w+) »", consigne_de(m)).group(1)
            par_chapitre[cid] = _donnees(m)
    lun, peau = par_chapitre["lunettes"], par_chapitre["peau"]
    assert {f["id"] for f in lun["catalogue"]} == {1, 3}          # un sujet inconnu va partout plutôt que nulle part
    assert {f["id"] for f in peau["catalogue"]} == {2, 3}
    assert set(lun["listes"]) == {"montures"} and "listes" not in peau
    assert set(par_chapitre["cheveux"]["listes"]) == {"coupes"}


def test_tous_les_sujets_de_la_bibliotheque_ont_un_chapitre():
    import json, os, chapitres
    s = json.load(open(os.path.join(os.path.dirname(__file__), "savoir.json"), encoding="utf-8"))
    connus = set().union(*chapitres.SUJETS.values())
    assert {f["sujet"] for f in s} <= connus


def test_appels_du_guide_rappellent_le_tutoiement():
    # vrai essai du 27/11 : « beaucoup de coupes vous vont » dans l'ouverture (la consigne du conseiller est au vouvoiement)
    import test_chapitres
    c = _ClientGuide()
    agents.analyser(c, [], CAT_COMPLET, None, styles=test_chapitres.CAT)
    notes = [consigne_de(m) for (_, s, _), m in zip(c.appels, c.messages_recus) if s and ({"chapitre", "ouverture"} & set(s["properties"]))]
    assert notes and all("jamais « vous »" in n for n in notes)


def test_analyste_decrit_proportions_et_grain():
    # 28/11 : sans ces deux descriptions, les chapitres Harmonie et Grain de peau n'auraient rien de vrai à dire
    import agents
    v = agents.SCHEMA_ANALYSTE["properties"]["visage"]["properties"]
    assert {"etages", "largeur_hauteur", "symetrie"} <= set(v)
    assert "grain" in agents.SCHEMA_ANALYSTE["properties"]["peau"]["properties"]
    assert "jamais comparées à un idéal" in agents.CONSIGNE_ANALYSTE


def test_atlas_va_aux_chapitres_pas_au_conseiller():
    import json
    import test_chapitres
    c = _ClientGuide()
    atlas = [{"id": "A-9", "sujet": "Routine type : hair", "titre": "Routine cheveux lavage", "texte": "1. Pré-poo."},
             {"id": "A-8", "sujet": "Massage et gua sha : étapes", "titre": "Gua sha étapes", "texte": "1. Cou."}]
    agents.analyser(c, [], CAT_COMPLET, None, styles=test_chapitres.CAT, atlas=atlas)
    textes = [json.dumps(m, ensure_ascii=False) for m in c.messages_recus]
    avec = [t for t in textes if "Routine cheveux lavage" in t]
    assert len(avec) == 1 and "uniquement le chapitre « cheveux »" in avec[0]       # le seul appel du chapitre cheveux
    assert sum("Gua sha étapes" in t for t in textes) == 1                           # et le chapitre soins


# ---------------------------------------------------------------- 1/12 : guide seul (sans l'appel du conseiller) et cinq poses nommées
def _photo(couleur=(120, 120, 120)):
    import io
    from PIL import Image
    b = io.BytesIO(); Image.new("RGB", (40, 50), couleur).save(b, "JPEG")
    return b.getvalue()


def test_trame_le_redacteur_ne_recoit_que_les_fiches_choisies_et_tout_est_cite():
    import test_chapitres
    c = _ClientGuide()
    r = agents.analyser(c, [], SAVOIR, None, styles=test_chapitres.CAT, guide_seul=True)
    assert "TRAME DU VISAGISTE" in c.appels[-1][0]
    for (sys_, schema, _), m in zip(c.appels, c.messages_recus):
        if schema and "chapitre" in schema["properties"]:
            import json
            cat = json.loads(m[0]["content"][0]["text"])["catalogue"]
            assert len(cat) <= agents.cerveau.MAX_FICHES and "atlas" not in json.loads(m[0]["content"][0]["text"])
    assert r["cerveau"]["cheveux"] and all(ch.get("sources") for ch in r["guide"]["chapitres"])


def test_guide_seul_n_appelle_pas_le_conseiller():
    # le nouvel écran n'affiche que la description et le guide : l'appel du conseiller (60 s mesurés le 1/12) ne sert plus
    import test_chapitres
    c = _ClientGuide()
    r = agents.analyser(c, [], SAVOIR, None, styles=test_chapitres.CAT, guide_seul=True)
    assert r["ok"] and r["description"]["cheveux"]["texture"] == "raides"
    assert not [s for _, s, _ in c.appels if s and "visagiste" in s["properties"]], "aucun appel du conseiller"
    assert [x["id"] for x in r["guide"]["chapitres"]][:2] == ["harmonie", "cheveux"]
    assert "conseiller" not in r["temps"] and "guide" in r["temps"]
    assert r["guide_seul"] is True


def test_sans_guide_seul_le_conseiller_reste_appele():
    import test_chapitres
    c = _ClientGuide()
    r = agents.analyser(c, [], CAT_COMPLET, None, styles=test_chapitres.CAT)
    assert [s for _, s, _ in c.appels if s and "visagiste" in s["properties"]] and "guide_seul" not in r


def test_cinq_poses_envoyees_et_nommees_a_l_analyste():
    import test_chapitres
    c = _ClientGuide()
    agents.analyser(c, [_photo()] * 5, SAVOIR, None, styles=test_chapitres.CAT, guide_seul=True,
                    vues=["face", "cote", "cote", "menton_leve", "tete_baissee"])
    contenu = next(m for (s, _, _), m in zip(c.appels, c.messages_recus) if s == agents.CONSIGNE_ANALYSTE)[0]["content"]
    assert sum(1 for b in contenu if b.get("type") == "image") == 5
    texte = " ".join(b.get("text", "") for b in contenu)
    assert "photo 4 : menton levé" in texte and "photo 5 : tête baissée" in texte and "photo 1 : face" in texte


def test_sans_noms_de_vues_trois_photos_comme_avant():
    import test_chapitres
    c = _ClientGuide()
    agents.analyser(c, [_photo()] * 5, CAT_COMPLET, None, styles=test_chapitres.CAT)
    contenu = next(m for (s, _, _), m in zip(c.appels, c.messages_recus) if s == agents.CONSIGNE_ANALYSTE)[0]["content"]
    assert sum(1 for b in contenu if b.get("type") == "image") == 3


def test_vue_inconnue_ignoree():
    assert agents.noms_des_vues(["face", "n'importe quoi", "menton_leve"], 3) == ["face", "autre vue", "menton levé"]
    assert agents.noms_des_vues(None, 3) is None and agents.noms_des_vues(["face"], 3) is None      # liste incomplète : comme avant


def test_analyste_decrit_ce_que_montrent_les_poses_en_plus():
    p = agents.SCHEMA_ANALYSTE["properties"]
    assert {"ligne_frontale", "dessus"} <= set(p["cheveux"]["properties"]) and "sous_menton" in p["barbe"]["properties"]
    assert "menton levé" in agents.CONSIGNE_ANALYSTE and "tête baissée" in agents.CONSIGNE_ANALYSTE
    assert "jamais de diagnostic" in agents.CONSIGNE_ANALYSTE


def test_reponses_arrivees_pendant_la_lecture_vont_aux_chapitres():
    import json, test_chapitres
    c = _ClientGuide()
    agents.analyser(c, [], SAVOIR, {"objectifs": []}, styles=test_chapitres.CAT, guide_seul=True, attendre_reponses=lambda: {"peau": "boutons", "sport": "souvent"})
    chap = [json.loads(m[0]["content"][0]["text"]) for (s, sch, _), m in zip(c.appels, c.messages_recus) if sch and "chapitre" in sch["properties"]]
    assert chap and all(e["reponses"].get("peau") == "boutons" for e in chap)
    peau = next(e for e in chap if any(f["sujet"] == "Actifs anti-acné" for f in e["catalogue"]))
    assert peau


def test_trame_les_chapitres_recoivent_les_candidats_de_toute_la_bibliotheque(tmp_path):
    # 2/12 : l'IA puise dans toute la bibliothèque ; le code lui donne, par chapitre, les besoins justifiés et la meilleure option tirée de la base
    import json, sqlite3, test_chapitres, bibliotheque
    db = tmp_path / "b.db"
    k = sqlite3.connect(db)
    k.executescript("""create table sources_lues (id text primary key, editeur text, titre text, url text, niveau text, lu_le text);
      create table connaissances (id integer primary key, domaine text, sujet text, titre text, texte text, source text, lot text);
      create table prix_releves (type text, marque text, produit text, format text, prix real, vendeur text, url text, remarque text, releve text);
      create table exemples_produits (type text, marque text, produit text, critere text, source text, url text, coreenne integer, releve text);
      create table produits_afro (id integer, marque text, produit text, categorie text, pour_qui text, affirmation text, url text, remarque text, releve_le text);
      insert into sources_lues values ('AAD', 'AAD', 't', 'https://aad.org', 'dermatologie', '2026-11-24');
      insert into connaissances values (590, 'peau', 'Types de peau', 'Base', 'Nettoyer avec un nettoyant doux.', 'AAD', 'l');
      insert into prix_releves values ('nettoyant', 'La Roche-Posay', 'Toleriane', '400 ml', 13.13, 'idealo', 'https://i/x', '', '2026-11-28');""")
    k.commit(); k.close()
    c = _ClientGuide()
    r = agents.analyser(c, [], SAVOIR, None, styles=test_chapitres.CAT, guide_seul=True, biblio=bibliotheque.ouvrir(str(db)))
    recu = {}
    for (sys_, schema, _), m in zip(c.appels, c.messages_recus):
        if schema and "chapitre" in schema["properties"]:
            e = json.loads(m[0]["content"][0]["text"]); recu[m[0]["content"][1]["text"]] = e
    peau = next(e for note, e in recu.items() if "« peau »" in note)
    assert peau["candidats"][0]["cle"] == "nettoyant" and peau["candidats"][0]["meilleure_option"] == "La Roche-Posay Toleriane" and peau["candidats"][0]["fiche"] == 590
    assert any(f["id"] == 590 for f in peau["catalogue"]), "la fiche qui justifie le besoin peut être citée"
    assert r["propositions"]["peau"]["besoins"][0]["meilleur"]["prix"] == "13,13 €"


def test_trame_sans_bibliotheque_rien_ne_change():
    import test_chapitres
    r = agents.analyser(_ClientGuide(), [], SAVOIR, None, styles=test_chapitres.CAT, guide_seul=True)
    assert "propositions" not in r and r["guide"]
