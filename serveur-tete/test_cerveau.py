import json, os
import cerveau
import chapitres

ICI = os.path.dirname(__file__)
SAVOIR = json.load(open(os.path.join(ICI, "savoir.json"), encoding="utf-8"))
CAT = json.load(open(os.path.join(ICI, "catalogue.json"), encoding="utf-8"))


def desc(texture="crépus", barbe="courte", carnation="foncée", rousseur="quelques-unes", couleur="noir", aspect="légère brillance sur le front"):
    return {"cheveux": {"texture": texture, "type_boucle": "4B", "couleur": couleur}, "barbe": {"presence": barbe, "poils_blancs": "non"},
            "peau": {"carnation": carnation, "sous_ton": "chaud", "taches_de_rousseur": rousseur, "rougeurs": "aucune", "aspect_visible": aspect, "grain": "pores visibles sur le nez"},
            "visage": {"forme": "ovale"}}


def test_cheveux_crepus_ne_recoivent_pas_les_fiches_d_une_autre_texture():
    p = cerveau.profil(desc("crépus"))
    F = cerveau.fiches_pour("cheveux", p, SAVOIR, chapitres.SUJETS)
    assert F and len(F) <= cerveau.MAX_FICHES
    for f in F:
        tex = cerveau.textures_de(f)
        assert not tex or "crepu" in tex, f["titre"]
    assert any("crepu" in cerveau.textures_de(f) for f in F[:3]), "les fiches propres à sa texture passent devant"


def test_cheveux_lisses_meme_soin():
    p = cerveau.profil(desc("raides"))
    F = cerveau.fiches_pour("cheveux", p, SAVOIR, chapitres.SUJETS)
    assert F and all(not cerveau.textures_de(f) or "lisse" in cerveau.textures_de(f) for f in F)
    assert not any(f["sujet"] in ("Coiffures protectrices", "Locks", "Définir ses boucles") for f in F)


def test_pas_de_fiche_sans_observation():
    p = cerveau.profil(desc(rousseur="aucune", aspect="peau unie, sans brillance"))
    sujets = {f["sujet"] for f in cerveau.fiches_pour("peau", p, SAVOIR, chapitres.SUJETS)}
    assert not sujets & {"Vitiligo", "Albinisme", "Actifs anti-acné", "Taches de rousseur", "Peau grasse"}
    p2 = cerveau.profil(desc(rousseur="quelques-unes"))
    assert "Taches de rousseur" in {f["sujet"] for f in cerveau.fiches_pour("peau", p2, SAVOIR, chapitres.SUJETS)}


def test_peau_claire_sans_fiche_peaux_foncees():
    p = cerveau.profil(desc(carnation="claire"))
    assert "Peaux foncées et noires" not in {f["sujet"] for f in cerveau.fiches_pour("peau", p, SAVOIR, chapitres.SUJETS)}


def test_encyclopedie_jamais_etablie():
    f = next(x for x in SAVOIR if x["id"] == 617)
    assert f["nature"] == "Établi" and cerveau.nature(f) == "Repère"


def test_aucune_coupe_lissee_sur_cheveux_crepus():
    ids = {c["id"] for c in cerveau.coupes_pour(CAT, cerveau.profil(desc("crépus")))}
    assert not ids & {"long_lisse", "mi_long", "long_crepu_etire", "sleek_back", "jheri_curl"}
    assert {"afro", "twists"} <= ids
    for c in cerveau.coupes_pour(CAT, cerveau.profil(desc("crépus"))):
        assert "crepu" in c["textures"]


def test_lissage_permis_si_la_personne_le_dit():
    p = cerveau.profil(desc("crépus"), {"objectifs": [], "message": "je fais un lissage brésilien"})
    assert "long_crepu_etire" in {c["id"] for c in cerveau.coupes_pour(CAT, p)}


def test_appui_doit_etre_recopie_de_la_fiche_citee():
    f = SAVOIR[0]; aut = {f["id"]: f}
    extrait = " ".join(f["texte"].split()[3:10])
    assert cerveau.appui_valide(extrait, f["id"], aut)
    assert not cerveau.appui_valide("une phrase inventée qui ne figure nulle part", f["id"], aut)
    assert not cerveau.appui_valide(extrait, 999999, aut)
    assert not cerveau.appui_valide(" ".join(f["texte"].split()[:2]), f["id"], aut), "trop court"


def test_negation_n_est_pas_une_observation():
    assert not cerveau._vu(r"brill", "peau unie, sans brillance") and cerveau._vu(r"brill", "légère brillance sur le front")
    assert not cerveau._vu(r"bouton", "pas de boutons visibles")


def _aut(*ids):
    return {i: next(f for f in SAVOIR if f["id"] == i) for i in ids}


def _extrait(i, a=0, b=8):
    return " ".join(next(f for f in SAVOIR if f["id"] == i)["texte"].split()[a:b])


def _chap_trame(fid, faux=False):
    cite = lambda: {"texte": "Ton cheveu se casse surtout au démêlage.", "fiche": fid, "appui": ("une phrase qui n'existe pas dans la fiche" if faux else _extrait(fid))}
    ch = {"afficher": True, "vu": [{"texte": "Je vois des cheveux crépus et denses.", "etiquette": "4B"}, {"texte": "La coupe est courte.", "etiquette": ""}],
          "sens": [cite()], "objectif": "Garder tes boucles en bonne santé.",
          "premier": {"id": "afro", "nom": "", "pourquoi": "Elle garde ta texture.", "fiche": fid},
          "sur": {"id": "twists", "nom": "", "pourquoi": "Elle définit tes boucles.", "fiche": 0},
          "audacieux": {"id": "afro_degrade", "nom": "", "pourquoi": "Du volume sur le dessus.", "fiche": fid},
          "eviter": cite(),
          "routine": [{"geste": "Démêle mouillé", "detail": "à chaque lavage", "picto": "cheveux", "fiche": fid},
                      {"geste": "Dors sur du satin", "detail": "chaque nuit", "picto": "sommeil", "fiche": fid},
                      {"geste": "Geste inventé", "detail": "", "picto": "", "fiche": 123456}],
          "produits": [{"type": "Crème sans rinçage", "cle": "creme-coiffante", "pourquoi": "Pour hydrater.", "fiche": fid},
                       {"type": "Produit sans source", "cle": "", "pourquoi": "", "fiche": 0}]}
    return ch


def test_controleur_garde_ce_qui_est_cite_et_retire_le_reste():
    fid = next(f["id"] for f in SAVOIR if f["sujet"] == "Cheveux crépus")
    b = {"ouverture": ["Ton visage est ovale."], "chapitres": [{**_chap_trame(fid), "chapitre": "cheveux"}]}
    g = chapitres.nettoyer_guide(b, CAT, desc("crépus"), {}, autorises={"cheveux": _aut(fid)})
    c = g["chapitres"][0]
    assert c["sens"] and c["conseils"]["eviter"] and len(c["routine"]) == 2 and len(c["produits"]) == 1
    assert c["sources"][0]["id"] == fid and c["sources"][0]["nature"]
    assert g["controle"]["cheveux"] == {"geste sans fiche": 1, "produit sans fiche": 1}


def test_explication_dont_l_extrait_n_est_pas_dans_la_fiche_est_retiree():
    fid = next(f["id"] for f in SAVOIR if f["sujet"] == "Cheveux crépus")
    b = {"ouverture": ["Ton visage est ovale."], "chapitres": [{**_chap_trame(fid, faux=True), "chapitre": "cheveux"}]}
    g = chapitres.nettoyer_guide(b, CAT, desc("crépus"), {}, autorises={"cheveux": _aut(fid)})
    assert g is None or "cheveux" in g["ecartes"], "plus aucune explication sourcée : le chapitre ne s'affiche pas"


def test_conseil_libre_sans_fiche_laisse_sa_place():
    fid = next(f["id"] for f in SAVOIR if f["sujet"] == "Écrans solaires")
    ch = _chap_trame(fid)
    ch.update(premier={"id": "", "nom": "Écran tous les matins", "pourquoi": "Tu as des taches de rousseur.", "fiche": 0},
              sur={"id": "", "nom": "Crème hydratante", "pourquoi": "Ta peau brille peu.", "fiche": fid},
              audacieux={"id": "", "nom": "Chapeau l'été", "pourquoi": "Pour l'ombre.", "fiche": fid})
    b = {"ouverture": ["x"], "chapitres": [{**ch, "chapitre": "peau"}]}
    c = chapitres.nettoyer_guide(b, CAT, desc(), {}, autorises={"peau": _aut(fid)})["chapitres"][0]
    assert c["conseils"]["premier"]["nom"] == "Crème hydratante" and "audacieux" not in c["conseils"]


def test_cheveux_crepus_sans_boucles_laches():
    ids = {c["id"] for c in cerveau.coupes_pour(CAT, cerveau.profil(desc("crépus")))}
    assert not ids & {"long_boucle", "carre_boucle", "court_boucle", "degrade_boucles", "jheri_curl"}
    assert {"twists", "bantu_knots", "tresses", "locks", "degrade_waves", "afro", "twist_out"} <= ids


def test_cheveux_lisses_ou_ondules_gardent_leurs_coupes():
    ids = {c["id"] for c in cerveau.coupes_pour(CAT, cerveau.profil(desc("ondulés")))}
    assert "long_ondule" in ids and "afro" not in ids


def test_reponses_fermees_seulement():
    r = cerveau.filtrer_reponses({"peau": "boutons", "peau_type": "grasse", "sport": "souvent", "chimique": ["lissage", "<script>"], "message": "mon nom", "naturel": "peut-être"})
    assert r == {"peau": "boutons", "peau_type": "grasse", "sport": "souvent", "chimique": ["lissage"]}


def test_reponses_ouvrent_les_bonnes_fiches():
    p = cerveau.profil(desc(aspect="peau unie, sans brillance"), {"peau": "boutons", "peau_type": "grasse", "sport": "jamais"})
    sujets = {f["sujet"] for f in cerveau.fiches_pour("peau", p, SAVOIR, chapitres.SUJETS)}
    assert {"Actifs anti-acné", "Peau grasse"} <= sujets and "Sport et peau" not in sujets
    p2 = cerveau.profil(desc(), {"sport": "souvent"})
    assert "Sport et cheveux" in {f["sujet"] for f in cerveau.fiches_pour("cheveux", p2, SAVOIR, chapitres.SUJETS)}


def test_chaque_coupe_porte_sa_lecture_de_visagiste():
    # 1/12 soir (Cyrille) : en changeant de coupe, le texte change : ce qui marche sur ton visage, ce qui marche moins, l'allure, l'entretien
    fid = next(f["id"] for f in SAVOIR if f["sujet"] == "Cheveux crépus")
    ch = _chap_trame(fid)
    ch["premier"].update(marche="Le volume rond équilibre ton visage long.", limite="Il cache un peu ta mâchoire.", allure="Naturel et assumé.", entretien="Hydrate tous les deux jours.")
    ch["autres"] = [{"id": "locks", "pourquoi": "Du caractère.", "fiche": fid, "marche": "Les locks encadrent ton visage.", "limite": "Elles allongent un peu le visage.", "allure": "Du caractère.", "entretien": "Resserrer les racines toutes les 6 semaines."}]
    b = {"ouverture": ["x"], "chapitres": [{**ch, "chapitre": "cheveux"}]}
    c = chapitres.nettoyer_guide(b, CAT, desc("crépus"), {}, autorises={"cheveux": _aut(fid)}, permises=None)["chapitres"][0]
    p = c["conseils"]["premier"]
    assert p["marche"].startswith("Le volume rond") and p["limite"] and p["allure"] and p["entretien"]
    a = [x for x in c.get("autres", []) if x["id"] == "locks"]
    assert a and a[0]["limite"] == "Elles allongent un peu le visage."
    s = chapitres.schema_chapitre_trame(CAT)["properties"]["chapitre"]["properties"]
    assert {"marche", "limite", "allure", "entretien"} <= set(s["premier"]["properties"]) and {"marche", "limite"} <= set(s["autres"]["items"]["properties"])
    assert "ce qui marche moins" in chapitres.CONSIGNE_TRAME


def test_barbe_clairsemee_pas_de_barbe_pleine():
    # 1/12 soir : « s'il y a des trous dans la barbe », on ne propose pas une barbe qui demande une pousse pleine
    d = desc(); d["barbe"]["densite"] = "clairsemée sur les joues, trous visibles"
    ids = {b["id"] for b in cerveau.barbes_pour(CAT, cerveau.profil(d))}
    assert not ids & {"barbe_longue", "barbe_garibaldi", "barbe_viking", "barbe_boxed", "collier"}
    assert {"trois_jours", "bouc", "bouc_moustache", "moustache"} <= ids
    d["barbe"]["densite"] = "pleine"
    assert "barbe_longue" in {b["id"] for b in cerveau.barbes_pour(CAT, cerveau.profil(d))}


def test_cheveux_degarnis_pas_de_coupe_qui_demande_du_volume_sur_le_dessus():
    d = desc("raides"); d["cheveux"]["ligne_frontale"] = "golfes marqués, ligne frontale reculée"
    ids = {c["id"] for c in cerveau.coupes_pour(CAT, cerveau.profil(d))}
    assert "pompadour" not in ids and "buzz" in ids
    assert "pompadour" in {c["id"] for c in cerveau.coupes_pour(CAT, cerveau.profil(desc("raides")))}


def test_analyste_decrit_la_densite_de_la_barbe():
    import agents
    assert "densite" in agents.SCHEMA_ANALYSTE["properties"]["barbe"]["properties"]


def test_style_et_temps_du_matin_passent_le_filtre():
    # 1/12 soir : « il faut connaître le style de la personne » ; valeurs fermées seulement
    r = cerveau.filtrer_reponses({"style": "soigne", "temps": "peu", "demelage": "casse", "style2": "x", "temps_libre": "texte libre"})
    assert r == {"style": "soigne", "temps": "peu", "demelage": "casse"}
    assert cerveau.filtrer_reponses({"style": "n'importe quoi"}) == {}
    assert "« style »" in chapitres.CONSIGNE_TRAME


def test_objectifs_choisis_sur_les_cartes_passent_le_filtre():
    r = cerveau.filtrer_reponses({"objectifs": ["coupe", "barbe", "pirater"], "peau": "boutons"})
    assert r == {"peau": "boutons", "objectifs": ["coupe", "barbe"]}
