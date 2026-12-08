#!/usr/bin/env python3
"""Mission « bibliothèque esthétique » — la structure des actifs. Données fictives."""
import actifs as A


def bon(**kw):
    a = {"famille": "coupe", "variante": "dégradé bas", "provenance": "cree_avirso",
         "licence_ref": "AVIRSO — actif produit en interne, 2026-12-08",
         "licence_usages": ["inventaire", "exploration", "simulation"],
         "texture_compatible": ["boucle", "crepu"], "longueur_etiree_cm": 12,
         "implantation": "ligne frontale dégagée", "densite_apparente": "forte",
         "couleur": "5.0", "vues": ["face", "profil_gauche"],
         "contraintes": "tondeuse sabot 2, entretien toutes les 3 semaines",
         "statut_validation": "en attente"}
    a.update(kw)
    return a


def test_un_actif_complet_entre():
    r = A.inscrire(bon())
    assert not r["refuse"], r
    assert r["actif_id"].startswith("ACT-")


def test_aucun_statut_n_est_pose_a_l_inscription():
    assert set(A.inscrire(bon())["statuts"].values()) == {""}


def test_chaque_champ_obligatoire_manquant_est_nomme():
    for champ in A.OBLIGATOIRES:
        a = bon(); a[champ] = ""
        assert any(champ in m for m in A.refus(a)), champ


def test_une_provenance_sans_licence_ecrite_est_refusee():
    assert A.refus(bon(provenance="trouvé sur le web")), "une provenance libre doit être refusée"


def test_une_licence_affirmee_sans_reference_est_refusee():
    assert any("se cite" in m for m in A.refus(bon(licence_ref="libre")))


def test_pinterest_et_les_plateformes_fermees():
    for url in ("https://pinterest.com/pin/123", "https://www.instagram.com/p/abc",
                "https://www.tiktok.com/@x/video/1", "google images"):
        m = A.refus(bon(source_url=url))
        assert any("collecte automatisée" in x for x in m), url


def test_aucune_licence_ne_leve_l_interdiction_d_une_plateforme_fermee():
    m = A.refus(bon(source_url="https://pinterest.com/pin/1",
                    provenance="licence_achetee", licence_ref="facture n° 1234 du 8/12/2026"))
    assert any("aucune licence invoquée ne lève" in x for x in m)


def test_une_personne_identifiable_sans_cession_est_refusee():
    assert any("cession écrite" in m for m in A.refus(bon(personne_identifiable=True)))


def test_une_personne_identifiable_avec_cession_peut_entrer():
    assert not A.refus(bon(personne_identifiable=True, cession_personne="cession signée 8/12/2026",
                           provenance="cession_ecrite",
                           licence_ref="cession n° 7, auteur et modèle, 2026-12-08"))


def test_un_mineur_est_refuse_meme_avec_cession():
    assert any("mineure" in m for m in A.refus(bon(mineur=True, cession_personne="signée")))


def test_toutes_les_textures_n_est_pas_une_compatibilite():
    assert any("texture par texture" in m for m in
               A.refus(bon(texture_compatible=list(A.TEXTURES))))


def test_la_longueur_se_note_etiree():
    """Une longueur mesurée sur boucle n'est pas comparable : le champ le dit dans son nom."""
    assert "longueur_etiree_cm" in A.OBLIGATOIRES


def test_les_doublons_sont_detectes():
    a = bon(); r = A.inscrire(a)
    assert A.inscrire(a, [a])["refuse"]
    b = bon(variante="autre", empreinte_image="abc123")
    c = bon(variante="encore une autre", empreinte_image="abc123")
    assert A.inscrire(c, [b])["refuse"], "même image, deux entrées : doublon"


def test_l_identifiant_est_stable():
    assert A.identifiant(bon()) == A.identifiant(bon())


def test_un_actif_n_est_servable_qu_avec_les_quatre_statuts():
    a = dict(bon(), statuts={s: "PASSE" for s in A.STATUTS})
    assert A.servable(a, "simulation")
    for s in A.STATUTS:
        b = dict(a, statuts=dict(a["statuts"], **{s: ""}))
        assert not A.servable(b, "simulation"), s


def test_un_usage_hors_licence_n_est_pas_servable():
    a = dict(bon(), statuts={s: "PASSE" for s in A.STATUTS})
    assert not A.servable(a, "publication")      # absent de licence_usages
    assert not A.servable(a, "n_importe_quoi")


def test_le_module_ne_collecte_rien():
    src = open(__file__.replace("test_actifs", "actifs"), encoding="utf-8").read()
    for interdit in ("requests", "urllib", "httpx", "urlopen", "download", "scrape", "selenium"):
        assert interdit not in src, interdit
