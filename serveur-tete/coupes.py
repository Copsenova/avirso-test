"""Catalogue des styles AVIRSO et consignes pour le modèle d'édition d'image (Qwen-Image-Edit-2511).

Le catalogue vient du deuxième cerveau (AVIRSO-cerveau, `python3 construire.py catalogue` → catalogue.json) :
coupes du monde entier, couleurs et teintures, barbes (styles, textures, couleurs). Aucune image de référence prise sur le web.
"""
import re
import json, os

_K = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "catalogue.json"), encoding="utf-8"))
COUPES: dict[str, str] = {e["id"]: e["description"] for e in _K["coupes"]}
COULEURS: dict[str, str] = {e["id"]: e["description"] for e in _K["couleurs"]}
BARBES: dict[str, str] = {e["id"]: e["description"] for e in _K["barbes"]}
TEXTURES_BARBE: dict[str, str] = {e["id"]: e["description"] for e in _K["textures_barbe"]}
COULEURS_BARBE: dict[str, str] = {e["id"]: e["description"] for e in _K["couleurs_barbe"]}

# montures proposées par le visagiste (visagiste.MONTURES) : description pour le modèle d'image
LUNETTES: dict[str, str] = {
    "rectangulaire": "rectangular", "carree": "square", "ronde": "round", "ovale": "oval", "aviateur": "aviator-style",
    "browline": "browline (bold upper rim, thin lower rim)", "cat-eye": "cat-eye", "wayfarer": "wayfarer-style", "geometrique": "geometric hexagonal",
}

# Essai de coupe (30/11) : FireRed-Image-Edit 1.0 (Apache 2.0), SANS accélérateur. Comparé en image sur de vraies photos :
# l'accélérateur Lightning donnait des tresses « perlées » et des boucles brillantes ; 12, 20 et 28 pas donnent le même rendu, 20 est retenu (10 s sur H100).
MODELE_ESSAI = "FireRedTeam/FireRed-Image-Edit-1.0"
PAS_ESSAI = 20
# côté le plus long de la photo retouchée (1/12 soir) : 1360 px au lieu de 1024, pour garder du détail quand l'écran zoome sur une zone
COTE_ESSAI = 1360


PIXELS_SORTIE = 1_600_000


def dimensions_sortie(w: int, h: int) -> tuple[int, int]:
    """Taille demandée au modèle : ~1,6 Mpx au format de la photo, en multiples de 32 (sans elle, il rend ~1 Mpx)."""
    k = (PIXELS_SORTIE / (w * h)) ** 0.5
    return max(32, round(w * k / 32) * 32), max(32, round(h * k / 32) * 32)


def reglages_essai() -> dict:
    """Réglages du modèle pour un essai : pas de consigne négative ni de guidage (ils doublent le calcul sans gain mesuré)."""
    return {"num_inference_steps": PAS_ESSAI}


GARDE = ("keep the face, skin, eyebrows, lighting and background unchanged; "
         "same person, same expression, photorealistic, natural texture")


# coupe demandée sur le portrait de studio (1/12) : une seule retouche de la vraie photo fait la coupe et la lumière
STUDIO = ("Lighting: high-end editorial studio portrait, soft large key light from the upper left, gentle fill, subtle rim light on the hair and shoulders. "
          "Background: plain uniform light grey seamless studio backdrop. Clothing: plain dark crew-neck top.")
GARDE_STUDIO = ("keep the face shape, eyes, eyebrows, nose and lips unchanged, same skin tone and complexion (do not lighten or darken the skin), "
                "same freckles and skin marks; same person, same expression, do not beautify, photorealistic, natural texture")


# une coupe qui nomme sa texture (afro, boucles, lisse…) la garde ; les autres se dessinent sur la texture de la personne (vraies photos du 28/11)
TEXTURE_DANS_LA_COUPE = re.compile(r"straight|curl|coil|afro|twist|braid|wave|lock|dread|slick|glossy|shav|bald|buzz|clipped", re.I)


def consigne(coupe: str | None, couleur: str | None, vue: str, barbe: str | None = None,
             texture_barbe: str | None = None, couleur_barbe: str | None = None, lunettes: str | None = None, glabre: bool = False, studio: bool = False) -> str:
    """Consigne anglaise. studio : la même retouche pose aussi la lumière, le vêtement et le fond du portrait de studio. vue : "face" ou "trois_quarts" (chaque photo est retouchée seule, sans image de référence)."""
    if coupe is not None and coupe not in COUPES:
        raise ValueError(f"coupe inconnue : {coupe}")
    if barbe is not None and barbe not in BARBES:
        raise ValueError(f"barbe inconnue : {barbe}")
    if lunettes is not None and lunettes not in LUNETTES:
        raise ValueError(f"monture inconnue : {lunettes}")
    if coupe is None and barbe is None and couleur is None and couleur_barbe is None and texture_barbe is None and lunettes is None:
        raise ValueError("rien à changer")
    if vue not in ("face", "trois_quarts"):
        raise ValueError(f"vue inconnue : {vue}")
    changer, garder = [], [GARDE_STUDIO if studio else GARDE]
    parties = {}      # studio : chaque changement sous son nom, dans la forme de consigne qui a fait ses preuves pour le portrait
    teinte = COULEURS.get(couleur) if couleur else None
    if coupe:
        texture = "" if TEXTURE_DANS_LA_COUPE.search(COUPES[coupe]) else ", keeping the person's natural hair texture (same curl or wave pattern)"
        changer.append(f"change the hairstyle to {COUPES[coupe]}{texture}" + (f", hair color {teinte}" if teinte else ""))
        parties["hairstyle"] = f"{COUPES[coupe]}{texture}" + (f", hair color {teinte}" if teinte else "")
    elif teinte:
        changer.append(f"keep the same haircut but dye the hair {teinte}")
        parties["hair color"] = f"same haircut, hair dyed {teinte}"
    else:
        garder.append("keep the hair unchanged")
    if barbe or texture_barbe in TEXTURES_BARBE or couleur_barbe in COULEURS_BARBE:
        style = BARBES[barbe] if barbe else "the same beard shape"
        tx = f", {TEXTURES_BARBE[texture_barbe]}" if texture_barbe in TEXTURES_BARBE else ""
        cb = f", beard color {COULEURS_BARBE[couleur_barbe]}" if couleur_barbe in COULEURS_BARBE else ""
        changer.append(f"change the facial hair to {style}{tx}{cb}")
        parties["facial hair"] = f"{style}{tx}{cb}"
    elif glabre:      # visage sans barbe : le dire, sinon le modèle en ajoute une (essais démo du 28/11)
        garder.append("the person is clean-shaven: keep a smooth clean-shaven face, no beard, no moustache, no stubble")
    else:
        garder.append("keep the facial hair exactly as it is, do not add or remove any facial hair")
    if lunettes:
        changer.append(f"add a pair of {LUNETTES[lunettes]} eyeglasses with thin frames and clear lenses, resting naturally on the nose")
        parties["glasses"] = f"a pair of {LUNETTES[lunettes]} eyeglasses with thin frames and clear lenses, resting naturally on the nose"
    angle = "keep the same three-quarter head angle and pose as the photo" if vue == "trois_quarts" else "keep the same head pose"
    if studio:
        noms = [f"the {n}" for n in parties] + ["the lighting", "the background", "the clothing"]
        detail = " ".join(f"{n[0].upper()}{n[1:]}: {d}." for n, d in parties.items())
        return (f"Change only {', '.join(noms[:-1])} and {noms[-1]} of this photo. {detail} {STUDIO} Everything else stays exactly as in the photo: "
                f"{'; '.join(garder)}; {angle}, same camera distance, same head size in the frame, same framing as the original photo.")
    texte = " and ".join(changer)
    return f"{texte[0].upper()}{texte[1:]}. {'; '.join(garder)}; {angle}."


def valider_demande(coupe: str | None, couleur: str | None) -> tuple[str | None, str | None]:
    """Contrôle une demande venue de l'app : coupe du catalogue (ou aucune), couleur hors nuancier ignorée."""
    coupe = coupe or None
    if coupe is not None and coupe not in COUPES:
        raise ValueError(f"coupe inconnue : {coupe}")
    return coupe, (couleur if couleur in COULEURS else None)


# ---------------------------------------------------------------- portrait studio (1/12) : la photo de la personne, éclairée comme en studio
# Une seule retouche de la photo de face : lumière, vêtement et fond. Le visage, les cheveux, la pose et le cadrage restent ceux de la photo,
# pour que les repères posés sur la photo d'origine (zones, contours) restent justes. Le fond est uni : le détourage se fait dans le téléphone.
def consigne_portrait() -> str:
    # consigne « v2 » retenue le 1/12 sur une vraie photo : repères du visage déplacés de 1,6 % de la largeur du visage en moyenne (3,3 % au plus)
    return ("Change only the lighting, the background and the clothing of this photo. Lighting: high-end editorial studio portrait, soft large key light from the upper left, gentle fill, subtle rim light on the hair and shoulders. Background: plain uniform light grey seamless studio backdrop. Clothing: plain dark crew-neck top. Everything else stays exactly as in the photo: same person, same face shape and width, same eyes, eyebrows, nose, lips, same skin tone and complexion (do not lighten or darken the skin), same freckles and skin marks, same pores, same hair shape, hairline, length and texture, same facial hair, same expression. Do not beautify, do not smooth, do not slim the face. Same camera distance, same head size in the frame, same head position, same pose, same framing as the original photo. Photorealistic.")


def portrait(editer, photos: list, texte: str | None = None) -> dict:
    """Portrait studio de la photo de face (les autres photos ne servent pas). Renvoie l'image en WebP base64. Rien n'est gardé."""
    import base64, io, time
    if not photos:
        return {"ok": True, "reveil": True}
    t0 = time.time()
    try:
        from PIL import Image, ImageOps
        try:
            from pillow_heif import register_heif_opener
            register_heif_opener()
        except Exception:
            pass
        im = ImageOps.exif_transpose(Image.open(io.BytesIO(photos[0]))).convert("RGB")
        im.thumbnail((COTE_ESSAI, COTE_ESSAI))
        sortie = editer([im], texte or consigne_portrait())
        f = io.BytesIO(); sortie.save(f, "WEBP", quality=92)
        return {"ok": True, "face": base64.b64encode(f.getvalue()).decode(), "largeur": sortie.size[0], "hauteur": sortie.size[1], "secondes": round(time.time() - t0, 1)}
    except Exception as e:
        return {"ok": False, "erreur": "le portrait a échoué", "detail": f"{type(e).__name__}: {str(e)[:300]}"}
