"""Lot 1B — le registre des sources doit être rendu. Ce test existe parce que registre() renvoyait None :
aucune clé de source ne se résolvait, et toutes les fiches de la base perdaient leur traçabilité."""
import bibliotheque as B

BASE = "/home/claude/prive/biblio/beaute.db"


def test_le_registre_est_rendu_et_non_vide():
    B._REGISTRE = {}
    r = B.registre(B.ouvrir(BASE))
    assert r is not None, "registre() ne rend rien"
    assert len(r) == 207, "207 sources attendues, %d obtenues" % len(r)


def test_une_cle_de_source_se_resout():
    B._REGISTRE = {}
    r = B.registre(B.ouvrir(BASE))
    assert "MAYO_ACNE" in r and r["MAYO_ACNE"]["url"].startswith("http")


def test_la_quarantaine_est_rendue():
    B._ISOLES = {}
    assert B.isoles(B.ouvrir(BASE)) is not None, "isoles() ne rend rien"


def test_toutes_les_fonctions_de_lecture_rendent_une_valeur():
    import inspect, re
    src = inspect.getsource(B)
    for nom in ("registre", "isoles", "tables", "colonnes", "cle", "niveau", "element", "sommaire",
                "chercher", "lire", "exercices"):
        corps = src[src.index("def %s(" % nom):]
        corps = corps[:corps.index("\ndef ") if "\ndef " in corps[1:] else len(corps)]
        assert re.search(r"\n    return |\n        return ", corps), "%s() ne rend rien" % nom


def test_aucune_fonction_nest_definie_deux_fois():
    """Ce test existe parce que isoles() et _ISOLES avaient été dupliqués, avec une ligne morte."""
    import re
    src = open("bibliotheque.py", encoding="utf-8").read()
    noms = re.findall(r"^def ([a-z_]+)\(", src, re.M)
    doublons = {n for n in noms if noms.count(n) > 1}
    assert not doublons, "définitions dupliquées : %s" % doublons
    for module in ("qualite.py", "agents.py", "chapitres.py"):
        s2 = open(module, encoding="utf-8").read()
        n2 = re.findall(r"^def ([a-z_]+)\(", s2, re.M)
        d2 = {n for n in n2 if n2.count(n) > 1}
        assert not d2, "%s : définitions dupliquées %s" % (module, d2)
