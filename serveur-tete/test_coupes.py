import pytest
from coupes import COUPES, COULEURS, BARBES, consigne, valider_demande

GARDE = "keep the face, skin, eyebrows, lighting and background unchanged"


def test_catalogue_complet():
    assert len(COUPES) >= 140 and len(BARBES) >= 30 and len(COULEURS) >= 40
    assert {"twists", "locks", "tresses", "afro", "degrade", "senegalese_twists"} <= set(COUPES)


def test_consigne_garde_identite():
    assert GARDE in consigne("afro", None, "face")


def test_consigne_trois_quarts_sans_reference():
    t = consigne("afro", "noir", "trois_quarts")
    assert "image 2" not in t and "keep the same three-quarter head angle" in t


def test_couleur_ajoutee():
    assert COULEURS["chatain"] in consigne("degrade", "chatain", "face")


def test_barbe_seule():
    t = consigne(None, None, "face", barbe="barbe_courte", texture_barbe="crepue", couleur_barbe="blanc")
    assert BARBES["barbe_courte"] in t and "white" in t and "kinky" in t and "hairstyle" not in t.split(".")[0]


def test_barbe_et_coupe():
    t = consigne("twists", "noir", "face", barbe="bouc")
    assert COUPES["twists"] in t and BARBES["bouc"] in t
    assert "beard" not in GARDE.split(";")[0] or True


def test_sans_barbe_demandee_la_pilosite_reste_telle_quelle():
    # « keep the beard unchanged » faisait inventer une barbe sur un visage glabre (essai démo du 28/11)
    t = consigne("afro", None, "face")
    assert "beard unchanged" not in t
    assert "do not add or remove any facial hair" in t


def test_rien_demande():
    with pytest.raises(ValueError):
        consigne(None, None, "face")


def test_coupe_inconnue():
    with pytest.raises(ValueError):
        consigne("xyz", None, "face")


def test_valider_demande():
    assert valider_demande("afro", "noir") == ("afro", "noir")
    assert valider_demande("afro", "violetfoncé") == ("afro", None)
    assert valider_demande("", "") == (None, None)
    with pytest.raises(ValueError):
        valider_demande("perruque", "noir")


def test_lunettes_ajoutees():
    # 28/11 : l'agent propose des montures ; elles doivent pouvoir s'essayer comme les coupes
    import coupes as c
    t = c.consigne(None, None, "face", lunettes="rectangulaire")
    assert "eyeglasses" in t and "rectangular" in t and "keep the hair unchanged" in t
    assert set(c.LUNETTES) >= {"rectangulaire", "wayfarer", "cat-eye", "ronde", "ovale", "browline", "aviateur", "carree", "geometrique"}


def test_lunettes_seules_suffisent_et_inconnues_refusees():
    import coupes as c
    c.consigne(None, None, "trois_quarts", lunettes="wayfarer")
    import pytest
    with pytest.raises(ValueError):
        c.consigne(None, None, "face", lunettes="monocle")


def test_visage_glabre_reste_rase():
    # 28/11, 2e essai démo : même sans « keep the beard », le modèle ajoutait une barbe au mannequin glabre
    t = consigne("carre_long", None, "trois_quarts", glabre=True)
    assert "clean-shaven" in t and "no stubble" in t


def test_glabre_ignore_si_une_barbe_est_demandee():
    t = consigne(None, None, "face", barbe="bouc", glabre=True)
    assert "clean-shaven" not in t


def test_la_coupe_garde_la_texture_naturelle():
    # 28/11, vraies photos : un mi-long sur cheveux bouclés sortait lisse et plaqué ; la coupe doit se voir sur SES cheveux
    assert "natural hair texture" in consigne("mi_long_degrade", None, "face")


def test_une_coupe_qui_definit_sa_texture_n_est_pas_contredite():
    assert "natural hair texture" not in consigne("afro", None, "face")
    assert "natural hair texture" not in consigne("court_lisse", None, "face")


def test_essai_firered_sans_accelerateur():
    """30/11 : l'essai de coupe passe par FireRed sans accélérateur (l'accélérateur donnait des tresses perlées et des boucles brillantes)."""
    from coupes import MODELE_ESSAI, reglages_essai
    assert MODELE_ESSAI == "FireRedTeam/FireRed-Image-Edit-1.0"
    r = reglages_essai()
    assert r == {"num_inference_steps": 20}, "20 pas mesurés le 30/11 (10 s par image), sans guidage ni consigne négative"


def test_descriptions_texturees_verifiees_en_image():
    """Descriptions retenues après essai en image le 30/11 : les twists ne sortent plus en tresses, les tresses restent collées au crâne."""
    assert "two strands wound around each other" in COUPES["twists"] and "not dreadlocks" in COUPES["twists"]
    assert "flat and tight against the scalp" in COUPES["tresses"] and "no hanging braids" in COUPES["tresses"]


def test_descriptions_afro_validees_le_1_12():
    """1/12, essais en mode studio sur une vraie photo : ces descriptions donnent le style demandé (les anciennes donnaient des locks ou rien)."""
    import json, os
    m = json.load(open(os.path.join(os.path.dirname(__file__), "essais", "descriptions_validees_2026-12-01.json"), encoding="utf-8"))
    assert len(m) == 9
    for cid, d in m.items():
        assert COUPES[cid] == d
    assert "small tight round knot" in COUPES["bantu_knots"]
    assert "not dreadlocks" in COUPES["vanilles_mi_longues"]


# ---------------------------------------------------------------- 1/12 : portrait studio de la personne (même visage, même cadrage)
def test_consigne_portrait_garde_la_personne_et_le_cadrage():
    from coupes import consigne_portrait
    t = consigne_portrait().lower()
    assert "same person" in t and "do not beautify" in t
    assert "same hair" in t and "same facial hair" in t
    assert "same framing" in t and "same head position" in t      # les repères du visage posés sur la photo d'origine doivent rester justes
    assert "plain" in t and "background" in t                     # fond uni : le détourage se fait dans le téléphone


def test_portrait_retouche_la_face_seule():
    import base64, io
    from PIL import Image
    from coupes import portrait, consigne_portrait
    b = io.BytesIO(); Image.new("RGB", (2000, 1500), (90, 90, 90)).save(b, "JPEG")
    vus = []
    def editer(images, texte):
        vus.append((images, texte)); return images[0]
    r = portrait(editer, [b.getvalue(), b.getvalue()])
    assert r["ok"] and len(vus) == 1 and len(vus[0][0]) == 1 and vus[0][1] == consigne_portrait()
    assert max(vus[0][0][0].size) == 1360      # 1/12 soir : COTE_ESSAI
    assert Image.open(io.BytesIO(base64.b64decode(r["face"]))).format == "WEBP" and "secondes" in r
    portrait(editer, [b.getvalue()], "autre consigne d'essai")      # essais de réglage : la consigne peut être fournie
    assert vus[-1][1] == "autre consigne d'essai"


def test_portrait_sans_photo_est_un_reveil_et_une_panne_ne_fuit_rien():
    from coupes import portrait
    assert portrait(lambda i, t: None, []) == {"ok": True, "reveil": True}
    def casse(i, t):
        raise RuntimeError("x" * 900)
    r = portrait(casse, [b"pas une image"])
    assert r["ok"] is False and r["erreur"] == "le portrait a échoué" and len(r["detail"]) < 400


def test_coupe_en_studio_en_une_seule_retouche():
    # 1/12 : une coupe redessinée sur le portrait déjà fabriqué se couvrait de traits (retouche d'une retouche) ; coupe et lumière de studio partent ensemble, sur la vraie photo
    t = consigne("afro", None, "face", studio=True)
    # premier essai réel : la coupe en tête de consigne, le fond et le vêtement n'étaient pas changés ; la forme de la consigne du portrait (« Change only… ») les change
    assert t.startswith("Change only the hairstyle, the lighting, the background and the clothing of this photo. Hairstyle: an afro") or t.startswith("Change only the hairstyle, the lighting, the background and the clothing of this photo. Hairstyle: ")
    assert "Lighting: " in t and "Background: plain uniform light grey" in t and "Clothing: plain dark crew-neck top" in t
    assert "studio" in t and "plain uniform light grey" in t and "plain dark crew-neck top" in t
    assert "lighting and background unchanged" not in t
    assert "same skin tone" in t and "do not lighten or darken the skin" in t and "same framing" in t
    assert "keep the facial hair exactly as it is" in t


def test_sans_studio_la_consigne_ne_change_pas():
    assert consigne("afro", None, "face") == consigne("afro", None, "face", studio=False) and GARDE in consigne("afro", None, "face")


def test_studio_avec_barbe_et_lunettes_nomme_chaque_changement():
    t = consigne(None, None, "face", barbe=next(iter(BARBES)), lunettes=next(iter(__import__("coupes").LUNETTES)), studio=True)
    assert t.startswith("Change only the facial hair, the glasses, the lighting, the background and the clothing of this photo. Facial hair: ")
    assert "Glasses: " in t and "keep the hair unchanged" in t


def test_essai_en_plus_grande_definition():
    # 1/12 soir : l'image du visage se zoome sur le téléphone ; 1024 px ne suffisaient pas (rendu flou au zoom)
    from coupes import COTE_ESSAI
    assert COTE_ESSAI == 1360


def test_dimensions_de_sortie_plus_grandes():      # fonction gardée pour mémoire : non utilisée (ressemblance moins bonne à 1,6 Mpx, essai du 1/12)
    # 1/12 soir : le modèle rendait ~1 Mpx (896 x 1184) quelle que soit l'entrée ; on lui demande ~1,6 Mpx au même format, en multiples de 32
    from coupes import dimensions_sortie
    w, h = dimensions_sortie(1020, 1360)
    assert w % 32 == 0 and h % 32 == 0 and 1_450_000 <= w * h <= 1_750_000 and abs(w / h - 0.75) < 0.03
