# AVIRSO — serveur « tête qui tourne » (Modal).
#
# Reçoit quelques photos d'une même personne (face, trois-quarts), fabrique la suite d'images de la tête
# qui tourne (script tete.py, validé sur Colab), et renvoie ces images. Rien n'est gardé :
# les photos et les images vivent dans un dossier temporaire, effacé à la fin du calcul.
#
# Mise en ligne :   modal deploy serveur-tete/avirso_tete.py
# Essai sans site : modal run serveur-tete/avirso_tete.py --photos "a.jpg,b.jpg,c.jpg"
#
# Aucune clé n'est écrite ici : l'accès à Modal se fait par « modal token new » sur la machine qui déploie.
import os
import re
import modal

LP_COMMIT = "main"      # à figer sur un commit précis avant l'ouverture au public
POIDS = "https://huggingface.co/KwaiVGI/LivePortrait/resolve/main/liveportrait"
FICHIERS = [
    "base_models/appearance_feature_extractor.pth",
    "base_models/motion_extractor.pth",
    "base_models/spade_generator.pth",
    "base_models/warping_module.pth",
    "retargeting_models/stitching_retargeting_module.pth",
]
DECOUPE = "https://storage.googleapis.com/mediapipe-models/image_segmenter/selfie_multiclass_256x256/float32/latest/selfie_multiclass_256x256.tflite"
ORIGINES = ["https://copsenova.github.io", "http://127.0.0.1:5173", "http://localhost:5173"]
MAX_PHOTOS, MAX_OCTETS = 5, 12 * 1024 * 1024

# Les agents (analyse par modèle de vision) ne s'activent que si la clé est rangée dans le secret Modal « anthropic »
# (variable ANTHROPIC_API_KEY) et que l'on déploie avec AVEC_ANALYSE=1. Sans cela, /analyses répond « pas encore activée ».
AVEC_ANALYSE = os.environ.get("AVEC_ANALYSE") == "1"
# TETE_ANCIENNE=1 au déploiement : l'ancienne « tête qui tourne » au lieu du portrait studio en relief (27/11)
TETE_ANCIENNE = os.environ.get("TETE_ANCIENNE") == "1"
ESSAI_ANCIEN = os.environ.get("ESSAI_ANCIEN", "0") == "1"      # 1 au déploiement : essai de coupe sur l'ancien modèle accéléré
# Nom du secret Modal : « anthropic » par défaut ; SECRET_ANTHROPIC=<nom> au déploiement si le secret porte un autre nom.
NOM_SECRET = os.environ.get("SECRET_ANTHROPIC", "anthropic")
SECRETS = [modal.Secret.from_name(NOM_SECRET, required_keys=["ANTHROPIC_API_KEY"])] if AVEC_ANALYSE else []
# Ces deux réglages sont relus dans le conteneur : on les inscrit dans l’image, sinon le serveur en marche les croirait absents.

image = (
    modal.Image.debian_slim(python_version="3.11")
    .apt_install("git", "wget", "ffmpeg", "libgl1", "libglib2.0-0")
    .pip_install(
        "torch==2.5.1", "torchvision==0.20.1", "numpy<2", "opencv-python-headless==4.10.0.84", "pyyaml", "pillow",
        "pillow-heif", "imageio[ffmpeg]", "scipy", "tqdm", "rich", "ai-edge-litert", "fastapi[standard]",
        "python-multipart", "anthropic",
    )
    .run_commands(
        "git clone https://github.com/KwaiVGI/LivePortrait /LivePortrait",
        f"cd /LivePortrait && git checkout {LP_COMMIT} && mkdir -p pw",
        *[f"wget -q -P /LivePortrait/pw {POIDS}/{f}" for f in FICHIERS],
        f"wget -q -P /LivePortrait/pw {DECOUPE}",
    )
    .env({"AVEC_ANALYSE": "1" if AVEC_ANALYSE else "0", "SECRET_ANTHROPIC": NOM_SECRET, "VERSION_SITE": "2026-11-27-portrait-relief", "TETE_ANCIENNE": "1" if TETE_ANCIENNE else "0", "ESSAI_ANCIEN": "1" if ESSAI_ANCIEN else "0"})
    .add_local_file("essai-generation/tete.py", "/LivePortrait/tete.py")
    .add_local_file("essai-generation/mise_en_scene.py", "/LivePortrait/mise_en_scene.py")
    .add_local_file("essai-generation/couleur.py", "/LivePortrait/couleur.py")
    .add_local_file("serveur-tete/agents.py", "/root/agents.py")
    .add_local_file("serveur-tete/visagiste.py", "/root/visagiste.py")
    .add_local_file("serveur-tete/chapitres.py", "/root/chapitres.py")
    .add_local_file("serveur-tete/cerveau.py", "/root/cerveau.py")      # trame (1/12) : recherche dans la bibliothèque et contrôle des citations
    .add_local_file("serveur-tete/bibliotheque.py", "/root/bibliotheque.py")      # 2/12 : lecture seule de toute la bibliothèque (beaute.db)
    .add_local_file("serveur-tete/qualite.py", "/root/qualite.py")      # lot 1A/1B : contrôle central de publication, exigé par bibliotheque.py et le point de service
    .add_local_file("serveur-tete/acces.py", "/root/acces.py")      # lot 1E : contrat UNIQUE d'accès au registre commun, pour les sept modules
    .add_local_file("serveur-tete/identite.py", "/root/identite.py")  # lot 1G : identité serveur — session signée, expirable, révocable
    .add_local_file("serveur-tete/conseiller.py", "/root/conseiller.py")      # 2/12 : l'IA puise dans toute la bibliothèque pour la meilleure option
    .add_local_file("serveur-tete/savoir.json", "/root/savoir.json")
    .add_local_file("serveur-tete/atlas.json", "/root/atlas.json")      # pistes ATLAS de la bibliothèque (exporter_atlas.py, 28/11)
    .add_local_file("serveur-tete/coupes.py", "/root/coupes.py")
    .add_local_file("serveur-tete/catalogue.json", "/root/catalogue.json")
)

app = modal.App("avirso-tete", image=image)

# ---------------------------------------------------------------- portrait studio en relief (27/11) : remplace la « tête qui tourne »
# Une seule machine : retouche studio identité gardée (Qwen-Image-Edit-2511 + accélération 4 étapes fusionnée, Apache 2.0), détourage
# (BiRefNet, MIT), profondeur (Depth Anything V2 Small, Apache 2.0), puis la suite d'images qui pivote (relief_images.py).
# Démarrage depuis un instantané mémoire GPU ; la machine s'arrête 15 s après le dernier client. TETE_ANCIENNE=1 au déploiement : ancienne tête.
image_relief = (
    modal.Image.debian_slim(python_version="3.11")
    .pip_install("torch==2.7.1", "torchvision==0.22.1", "transformers>=4.57", "accelerate", "safetensors", "sentencepiece", "peft>=0.17",
                 "timm", "kornia", "einops", "pillow", "numpy", "diffusers>=0.36", "opencv-python-headless==4.10.0.84")
    .env({"HF_HOME": "/poids/hf"})
    .add_local_file("serveur-tete/relief_images.py", "/root/relief_images.py")
    .add_local_file("serveur-tete/coupes.py", "/root/coupes.py")      # essai des styles proposés, sur le même modèle chargé
    .add_local_file("serveur-tete/catalogue.json", "/root/catalogue.json")
)
CONSIGNE_RELIEF = (
    "Professional cinematic studio portrait photograph of the person in the first image. Keep his or her face exactly identical to the reference "
    "photos: same facial structure, eyes, eyebrows, nose, lips, skin tone, skin marks, same hair texture, hair length and hairline, same facial hair "
    "if any. Do not beautify or change the features. Facing the camera. Head and shoulders, eye-level, shot on an 85mm lens (no wide-angle "
    "distortion). Soft key light from the left, gentle fill, subtle blue rim light on the hair and shoulders, deep graphite seamless studio "
    "background, plain black crew-neck t-shirt. Ultra-detailed natural skin texture, sharp focus, high-end editorial photo.")

# ---------------------------------------------------------------- essai de coupe par édition d'image (Qwen-Image-Edit-2511, Apache 2.0)
# Les poids (plusieurs dizaines de Go) sont gardés dans un volume Modal, téléchargés une seule fois. Rien d'autre n'est gardé.
MODELE_COUPE = "Qwen/Qwen-Image-Edit-2511"
MODELE_ESSAI = "FireRedTeam/FireRed-Image-Edit-1.0"      # essai de coupe depuis le 30/11 (coupes.MODELE_ESSAI) ; ESSAI_ANCIEN=1 au déploiement : ancien modèle accéléré
LORA_RAPIDE, FICHIER_RAPIDE = "lightx2v/Qwen-Image-Edit-2511-Lightning", "Qwen-Image-Edit-2511-Lightning-4steps-V1.0-bf16.safetensors"
poids = modal.Volume.from_name("avirso-poids", create_if_missing=True)
# Bibliothèque AVIRSO (beaute.db, privée) : déposée depuis le Mac par « modal volume put avirso-bibliotheque beaute.db /beaute.db --force », jamais dans le dépôt public.
biblio = modal.Volume.from_name("avirso-bibliotheque", create_if_missing=True)
# Lot 1G §1 — DÉFAUT TROUVÉ À L'AUDIT : la base des sessions vivait dans le conteneur. Elle était
# donc perdue à chaque redémarrage, et invisible des autres conteneurs : avec max_containers=4,
# une session ouverte sur l'un devenait « session inconnue » sur l'autre, au hasard des requêtes.
# Le volume la rend persistante. Il n'est créé qu'au déploiement, qui reste NO-GO.
# LIMITE CONNUE, et non résolue ici : un volume Modal n'est pas un stockage à écritures
# concurrentes. Tant que plusieurs conteneurs écrivent, SQLite n'y est pas sûr. Deux issues, à
# trancher avant tout déploiement : ramener le point de service à un seul conteneur, ou passer les
# sessions dans un vrai stockage partagé. Je ne tranche pas seul.
sessions_vol = modal.Volume.from_name("avirso-sessions", create_if_missing=True)
image_coupe = (
    modal.Image.debian_slim(python_version="3.11")
    .apt_install("git")
    .pip_install("torch==2.6.0", "torchvision==0.21.0", "transformers>=4.51", "accelerate", "peft>=0.17", "safetensors", "sentencepiece",
                 "huggingface_hub[hf_transfer]", "pillow", "pillow-heif", "git+https://github.com/huggingface/diffusers")
    .env({"HF_HOME": "/poids", "HF_HUB_ENABLE_HF_TRANSFER": "1"})
    .add_local_file("serveur-tete/coupes.py", "/root/coupes.py")
    .add_local_file("serveur-tete/catalogue.json", "/root/catalogue.json")
)


@app.function(image=image_coupe, volumes={"/poids": poids}, timeout=3600, cpu=4.0)
def precharger_coupe() -> str:
    """Télécharge les poids du modèle de coupe dans le volume (une seule fois)."""
    from huggingface_hub import snapshot_download
    chemin = snapshot_download(MODELE_COUPE)
    snapshot_download(LORA_RAPIDE, allow_patterns=[FICHIER_RAPIDE])
    snapshot_download(MODELE_ESSAI)
    poids.commit()
    return chemin


@app.cls(image=image_coupe, gpu="H100", volumes={"/poids": poids}, timeout=900, scaledown_window=120, max_containers=1)
class Retoucheur:
    @modal.enter()
    def charger(self):
        import torch
        from diffusers import QwenImageEditPlusPipeline
        # 30/11 : FireRed sans accélérateur (même famille de pipeline) ; COUPE_RAPIDE=1 remet l'ancien modèle accéléré
        self.rapide = os.environ.get("COUPE_RAPIDE", "0") == "1"
        self.pipe = QwenImageEditPlusPipeline.from_pretrained(MODELE_COUPE if self.rapide else MODELE_ESSAI, torch_dtype=torch.bfloat16).to("cuda")
        self.pipe.set_progress_bar_config(disable=True)
        if self.rapide:
            self.pipe.load_lora_weights(LORA_RAPIDE, weight_name=FICHIER_RAPIDE)

    def _editer(self, images, texte: str):
        import torch
        import sys
        if self.rapide:
            return self.pipe(image=images, prompt=texte, negative_prompt=" ", true_cfg_scale=1.0, guidance_scale=1.0,
                             num_inference_steps=int(os.environ.get("PAS_COUPE", "8")), generator=torch.manual_seed(0)).images[0]
        sys.path.insert(0, "/root")
        from coupes import reglages_essai
        # 1/12 soir : essayé à ~1,6 Mpx (dimensions_sortie) sur une vraie photo : le visage ressemblait moins et les vanilles sortaient en tresses ; on garde ~1 Mpx
        return self.pipe(image=images, prompt=texte, generator=torch.manual_seed(0), **reglages_essai()).images[0]

    @modal.method()
    def retoucher(self, photos: list[bytes], coupe: str | None = None, couleur: str | None = None, barbe: str | None = None,
                  texture_barbe: str | None = None, couleur_barbe: str | None = None, lunettes: str | None = None, glabre: bool = False, studio: bool = False) -> dict:
        """photos : [face, trois-quarts...]. Renvoie la face retouchée puis les autres vues (WebP base64)."""
        return _retoucher(self._editer, photos, coupe, couleur, barbe, texture_barbe, couleur_barbe, lunettes, glabre, studio)

    @modal.method()
    def portrait(self, photos: list[bytes], texte: str | None = None) -> dict:
        """Portrait studio de la photo de face (1/12) : même personne, même cadrage ; lumière, vêtement et fond de studio. Rien n'est gardé."""
        import sys
        sys.path.insert(0, "/root")
        from coupes import portrait
        return portrait(self._editer, photos, texte)


def _retoucher(editer, photos: list[bytes], coupe, couleur, barbe, texture_barbe, couleur_barbe, lunettes=None, glabre=False, studio=False) -> dict:
    """Essai d'un style sur les photos de la personne (face puis trois-quarts, chacune retouchée seule)."""
    import base64, io, sys, time
    from PIL import Image, ImageOps
    sys.path.insert(0, "/root")
    from coupes import consigne
    if not photos:
        return {"ok": True, "reveil": True}
    t0 = time.time()
    try:
        def ouvrir(b):
            try:
                from pillow_heif import register_heif_opener
                register_heif_opener()
            except Exception:
                pass
            im = ImageOps.exif_transpose(Image.open(io.BytesIO(b))).convert("RGB")
            from coupes import COTE_ESSAI
            im.thumbnail((COTE_ESSAI, COTE_ESSAI))
            return im
        def webp(im):
            f = io.BytesIO(); im.save(f, "WEBP", quality=92); return base64.b64encode(f.getvalue()).decode()
        ims = [ouvrir(b) for b in photos[:3]]
        face = editer([ims[0]], consigne(coupe, couleur, "face", barbe, texture_barbe, couleur_barbe, lunettes, glabre, studio))
        t_face = time.time() - t0
        # chaque trois-quarts est retouché seul (avec la face en référence, le modèle remettait la tête de face)
        vues = [editer([im], consigne(coupe, couleur, "trois_quarts", barbe, texture_barbe, couleur_barbe, lunettes, glabre, studio)) for im in ims[1:]]
        return {"ok": True, "face": webp(face), "vues": [webp(v) for v in vues], "secondes": round(time.time() - t0, 1), "secondes_face": round(t_face, 1)}
    except ValueError as e:
        return {"ok": False, "erreur": str(e)}
    except Exception as e:
        return {"ok": False, "erreur": "la retouche a échoué", "detail": f"{type(e).__name__}: {str(e)[:300]}"}


@app.cls(image=image_relief, gpu="H100", volumes={"/poids": poids}, timeout=600, scaledown_window=15,
         enable_memory_snapshot=True, experimental_options={"enable_gpu_snapshot": True})
class PortraitRelief:
    @modal.enter(snap=True)
    def charger(self):
        import torch
        from diffusers import QwenImageEditPlusPipeline
        from transformers import AutoModelForImageSegmentation, pipeline
        p = QwenImageEditPlusPipeline.from_pretrained(MODELE_COUPE, torch_dtype=torch.bfloat16)
        p.load_lora_weights("lightx2v/Qwen-Image-Edit-2511-Lightning", weight_name="Qwen-Image-Edit-2511-Lightning-4steps-V1.0-bf16.safetensors")
        p.fuse_lora(); p.unload_lora_weights()
        self.pipe = p.to("cuda")
        self.seg = AutoModelForImageSegmentation.from_pretrained("ZhengPeng7/BiRefNet", trust_remote_code=True,
                                                                 revision="e2bf8e4460fc8fa32bba5ea4d94b3233d367b0e4").float().to("cuda").eval()
        self.prof = pipeline("depth-estimation", model="depth-anything/Depth-Anything-V2-Small-hf", device=0)

    def _editer(self, images, texte: str):
        import torch
        return self.pipe(image=images, prompt=texte, negative_prompt=" ", true_cfg_scale=1.0, guidance_scale=1.0,
                         num_inference_steps=8, generator=torch.manual_seed(0)).images[0]

    @modal.method()
    def retoucher(self, photos: list[bytes], coupe: str | None = None, couleur: str | None = None, barbe: str | None = None,
                  texture_barbe: str | None = None, couleur_barbe: str | None = None, lunettes: str | None = None, glabre: bool = False, studio: bool = False) -> dict:
        """Essai d'un style proposé par l'agent : même modèle déjà chargé que le portrait (démarrage rapide par instantané), 8 pas."""
        return _retoucher(self._editer, photos, coupe, couleur, barbe, texture_barbe, couleur_barbe, lunettes, glabre, studio)

    @modal.method()
    def tournee(self, photos: list[bytes], pas: int = 8) -> dict:
        """Même réponse que l'ancienne tête qui tourne (angles, images WebP transparentes, cote), avec relief=True."""
        import base64, io, time
        import numpy as np, torch
        from PIL import Image, ImageOps
        from torchvision import transforms
        import relief_images
        if not photos:
            return {"ok": True, "reveil": True}
        t0 = time.time()
        try:
            ims = []
            for b in photos[:3]:
                im = ImageOps.exif_transpose(Image.open(io.BytesIO(b))).convert("RGB"); im.thumbnail((1024, 1024)); ims.append(im)
            portrait = self.pipe(image=ims, prompt=CONSIGNE_RELIEF, negative_prompt=" ", num_inference_steps=pas, true_cfg_scale=1.0, guidance_scale=1.0,
                                 generator=torch.manual_seed(0), height=1024, width=816).images[0]
            tf = transforms.Compose([transforms.Resize((1024, 1024)), transforms.ToTensor(), transforms.Normalize([0.485, 0.456, 0.406], [0.229, 0.224, 0.225])])
            with torch.no_grad():
                m = self.seg(tf(portrait).unsqueeze(0).to("cuda"))[-1].sigmoid().cpu()[0, 0].numpy()
            masque = np.asarray(Image.fromarray((m * 255).astype(np.uint8)).resize(portrait.size))
            d = np.asarray(self.prof(portrait)["depth"].resize(portrait.size)).astype(np.float32)
            d = ((d - d.min()) / (d.max() - d.min() + 1e-6) * 255).astype(np.uint8)
            v = relief_images.vues(np.asarray(portrait), masque, d, cote=1024)
            return {"ok": True, "relief": True, "transparent": True, "cote": 1024, "angles": [float(a) for a, _ in v],
                    "images": [base64.b64encode(relief_images.webp(im)).decode() for _, im in v], "secondes": round(time.time() - t0, 1)}
        except Exception as e:      # rien n'est gardé ; la personne peut réessayer
            return {"ok": False, "erreur": "le calcul a échoué", "detail": str(e)[:300]}


@app.function(gpu="T4", cpu=8.0, memory=8192, timeout=900, max_containers=1, scaledown_window=150)
def fabriquer(photos: list[bytes], cote: int = 960) -> dict:
    """Fabrique la suite d'images. `photos` : contenu des fichiers. Renvoie les images (WebP) et leurs angles."""
    import base64, glob, os, re, shutil, subprocess, tempfile, time
    import cv2
    if not photos:      # simple réveil : la machine démarre pendant que la personne prend ses photos
        return {"ok": True, "reveil": True}
    t0 = time.time()
    dossier = tempfile.mkdtemp(prefix="avirso_")
    try:
        chemins = []
        for n, contenu in enumerate(photos):
            ch = os.path.join(dossier, f"photo{n}")
            with open(ch, "wb") as f:
                f.write(contenu)
            chemins.append(ch)
        r = subprocess.run(
            ["python", "tete.py", os.path.join(dossier, "t"), *chemins],
            cwd="/LivePortrait", capture_output=True, text=True, env={**os.environ, "TAILLE": "1024", "COTE": str(cote), "LEGER": "1", "FILS": "8", "DEMI": "1"},
        )
        journal = [l for l in r.stdout.splitlines() if l.strip()]
        if r.returncode != 0:
            return {"ok": False, "erreur": "le calcul a échoué", "detail": (r.stderr or "")[-800:], "journal": journal[-12:]}
        fichiers = sorted(glob.glob(os.path.join(dossier, "t_[0-9]*.webp"))) or sorted(glob.glob(os.path.join(dossier, "t_[0-9]*.jpg")))
        bornes = None
        for l in journal:
            m = re.search(r"de ([+-][\d.]+)° à ([+-][\d.]+)°", l)
            if m and "images de" in l:
                bornes = (float(m.group(1)), float(m.group(2)))
        if not fichiers or bornes is None:
            return {"ok": False, "erreur": "aucune image produite", "journal": journal[-12:]}
        images = []
        for f in fichiers:
            images.append(base64.b64encode(open(f, "rb").read()).decode())      # déjà à la bonne taille, transparence gardée
        n = len(images)
        angles = [bornes[0] + (bornes[1] - bornes[0]) * k / max(n - 1, 1) for k in range(n)]
        return {"ok": True, "angles": angles, "images": images, "cote": cote, "transparent": bool(images) and fichiers[0].endswith(".webp"), "secondes": round(time.time() - t0, 1),
                "journal": [l for l in journal if "photo" in l or "inclinaison" in l or "hochement" in l][-8:],
                "temps": [l for l in journal if l.startswith("temps") or "s par image" in l]}
    finally:
        shutil.rmtree(dossier, ignore_errors=True)      # rien n'est gardé


REPONSES = modal.Dict.from_name("avirso-reponses", create_if_missing=True)      # réponses en transit (valeurs fermées), effacées dès la lecture
def filtrer_reponses(d) -> dict:
    import sys
    sys.path.insert(0, "/root")
    from cerveau import filtrer_reponses as f
    return f(d)


def attente_reponses(jeton: str, limite: float = 35.0):      # 1/12 soir : dix cartes de questions
    """Renvoie une fonction qui attend les réponses de ce jeton (au plus `limite` secondes), puis les efface."""
    import time
    def attendre():
        if not jeton:
            return {}
        debut = time.time()
        while time.time() - debut < limite:
            try:
                d = REPONSES.get(jeton)
            except Exception:
                d = None
            if d is not None:
                try: REPONSES.pop(jeton)
                except Exception: pass
                return filtrer_reponses(d)
            time.sleep(1)
        return {}
    return attendre


@app.function(timeout=600, max_containers=4, secrets=SECRETS,
              volumes={"/biblio": biblio, "/sessions": sessions_vol})      # 199 s mesurés à chaud le 27/11 : marge
def analyser_photos(photos: list[bytes], reponses: dict | None = None, guide_seul: bool = False, vues: list | None = None, jeton: str = "") -> dict:
    """Analyste, chercheur et conseiller : description de l'apparence, choix des fiches sourcées, analyse à afficher. Rien n'est gardé."""
    import json, sys, time
    sys.path.insert(0, "/root")
    t0 = time.time()
    try:
        import anthropic, agents, os
        base = None
        if os.path.exists("/biblio/beaute.db"):      # toute la bibliothèque, en lecture seule, pour la sélection faite par le code
            import bibliotheque
            base = bibliotheque.ouvrir("/biblio/beaute.db")
        # Lot 1A : contrôle central et obligatoire avant que le moindre contenu nourrisse un conseil.
        # Les fiches et l'atlas passent par qualite.publiable ; ce qui n'a pas de preuve admissible est écarté
        # du conseil (rien n'est supprimé de la base, l'élément reste consultable et motivé dans la bibliothèque).
        import qualite
        reg = bibliotheque.registre(base) if base is not None else {}
        # Deux régimes, pour une raison mesurable et non arbitraire :
        #  - savoir.json : chaque fiche a une clé résolue dans le registre sources_lues (207 sources).
        #    Dispositif transitoire PROFIL_SOURCE, en attendant la relecture humaine.
        #  - atlas.json : aucune source dans le registre, et les 88 éléments se déclarent « non vérifié ».
        #    Profil cible PROFIL_PROGRESSIF, usage recommandation : les deux fiches « rasage » sont des
        #    gestes de risque santé, donc refusées sans dérogation possible.
        fiches, ecartees = qualite.filtrer(json.load(open("/root/savoir.json", encoding="utf-8")),
                                           qualite.PROFIL_SOURCE, reg, usage=qualite.RECOMMANDATION)
        atlas, atlas_ecartes = qualite.filtrer(json.load(open("/root/atlas.json", encoding="utf-8")),
                                               qualite.PROFIL_PROGRESSIF, reg, usage=qualite.RECOMMANDATION)
        r = agents.analyser(anthropic.Anthropic(), photos, fiches, reponses,
                            styles=json.load(open("/root/catalogue.json", encoding="utf-8")), atlas=atlas,
                            guide_seul=guide_seul, vues=vues, attendre_reponses=attente_reponses(jeton) if jeton else None, biblio=base)
        r["secondes"] = round(time.time() - t0, 1)
        r["controle_publication"] = {"fiches": {"profil": "source", "ecartees": ecartees},
                                     "atlas": {"profil": "progressif", "ecartes": atlas_ecartes}}
        return r
    except Exception as e:
        return {"ok": False, "erreur": "l'analyse a échoué", "detail": f"{type(e).__name__}: {str(e)[:300]}"}


@app.function(max_containers=2)
@modal.concurrent(max_inputs=20)
@modal.asgi_app()
def site():
    import os
    from fastapi import FastAPI, Request, File, Form, HTTPException, UploadFile
    from fastapi.middleware.cors import CORSMiddleware

    web = FastAPI(title="AVIRSO tête", docs_url=None, redoc_url=None)
    web.add_middleware(CORSMiddleware, allow_origins=ORIGINES, allow_methods=["GET", "POST"], allow_headers=["*"])

    @web.get("/")
    def accueil():
        return {"service": "avirso-tete", "etat": "en marche", "analyse": AVEC_ANALYSE, "portrait": True, "guide_seul": True}

    # Le chemin de la bibliothèque est une constante surchargeable : les tests de sécurité du lot 1F
    # visent les VRAIS points de service, avec une base dédiée et isolée, jamais la copie durable.
    CHEMIN_BIBLIO = os.environ.get("AVIRSO_BIBLIO", "/biblio/beaute.db")

    def _base():
        """La bibliothèque documentaire : LECTURE SEULE et immuable. Le point de service n'y écrit
        jamais, et ne peut pas y écrire."""
        import sys, os
        sys.path.insert(0, "/root")
        import bibliotheque
        return bibliotheque.ouvrir(CHEMIN_BIBLIO) if os.path.exists(CHEMIN_BIBLIO) else None

    # Les sessions sont des données PERSONNELLES : elles vivent dans leur propre base, séparée de
    # la bibliothèque documentaire, qui n'en contient aucune. Supprimer les données d'une personne
    # ne touche donc jamais le patrimoine documentaire.
    CHEMIN_SESSIONS = os.environ.get("AVIRSO_SESSIONS", "/sessions/avirso_sessions.db")

    def _sessions():
        """Ouvre (et crée au besoin) la base des sessions, en écriture. Rend None si impossible :
        échec en mode fermé, jamais de session en mémoire qui survivrait au redémarrage sans trace."""
        import sqlite3, sys, pathlib
        sys.path.insert(0, "/root")
        try:
            pathlib.Path(CHEMIN_SESSIONS).parent.mkdir(parents=True, exist_ok=True)
            c = sqlite3.connect(CHEMIN_SESSIONS, check_same_thread=False)
            c.execute("""create table if not exists avirso_sessions (
              jeton_empreinte text primary key, sujet text not null, emise_le text not null,
              expire_le text not null, revoquee_le text, origine text not null default 'anonyme',
              check (sujet glob 'SUJ-*'),
              check (not (sujet glob 'REC-*') and not (sujet glob 'AFF-*')),
              check (origine in ('anonyme','compte')), check (expire_le > emise_le),
              check (length(jeton_empreinte) = 64))""")
            c.execute("create index if not exists idx_sessions_sujet on avirso_sessions (sujet)")
            c.commit()
            import identite
            return identite.preparer(c)
        except Exception:
            return None

    @web.post("/session")
    def session(request: Request):
        """Ouvre une session ANONYME : aucune inscription, aucune donnée personnelle.
        L'identité (« sujet ») est attribuée ici, par le serveur, et n'est jamais choisie par le
        client. Le jeton n'est rendu qu'une fois ; en base, seule son empreinte est gardée."""
        import sys
        sys.path.insert(0, "/root")
        import identite
        if _trop_de_sessions(request):
            return {"ouverte": False, "motif": "trop d'ouvertures de session"}
        r = identite.emettre(_sessions())
        if "erreur" in r:
            return {"ouverte": False, "motif": r["erreur"]}
        return {"ouverte": True, "jeton": r["jeton"], "sujet": r["sujet"], "expire_le": r["expire_le"]}

    @web.post("/session/fin")
    def session_fin(request: Request):
        """Révoque la session en cours. Effet immédiat sur TOUS les modules."""
        import sys
        sys.path.insert(0, "/root")
        import identite
        n = identite.revoquer(_sessions(), jeton=identite.jeton_de_l_entete(request.headers))
        return {"revoquees": n}

    # Limitation simple des ouvertures de session, par adresse : une mémoire de conteneur, donc
    # imparfaite (elle ne traverse ni les redémarrages ni les conteneurs). Elle freine un abus
    # ordinaire ; elle n'arrête pas un abus distribué, et on ne prétend pas le contraire.
    _OUVERTURES = {}

    def _trop_de_sessions(request) -> bool:
        import time
        # lue à chaque appel : la limite peut être ajustée sans reconstruire l'image
        limite = int(os.environ.get("AVIRSO_LIMITE_SESSIONS", "20"))        # par heure et par adresse
        ip = (request.client.host if request.client else "?") or "?"
        maintenant = time.time()
        recentes = [t for t in _OUVERTURES.get(ip, []) if maintenant - t < 3600]
        if len(recentes) >= limite:
            _OUVERTURES[ip] = recentes
            return True
        recentes.append(maintenant)
        _OUVERTURES[ip] = recentes
        if len(_OUVERTURES) > 5000:                      # borne la mémoire
            for k in list(_OUVERTURES)[:1000]:
                _OUVERTURES.pop(k, None)
        return False

    @web.get("/mes-donnees")
    def mes_donnees(request: Request):
        """Export des données personnelles détenues par le serveur, pour la session en cours."""
        import sys
        sys.path.insert(0, "/root")
        import identite
        base = _sessions()
        id_ = identite.verifier(base, identite.jeton_de_l_entete(request.headers))
        if "erreur" in id_:
            return {"erreur": id_["erreur"]}
        return identite.exporter(base, id_["sujet"])

    @web.post("/supprimer")
    def supprimer(request: Request):
        """Effacement : toutes les sessions de ce sujet sont supprimées, pas anonymisées.
        Le dossier de visagisme vit sur l'appareil : il s'efface depuis l'application."""
        import sys
        sys.path.insert(0, "/root")
        import identite
        base = _sessions()
        id_ = identite.verifier(base, identite.jeton_de_l_entete(request.headers))
        if "erreur" in id_:
            return {"erreur": id_["erreur"]}
        r = identite.oublier(base, id_["sujet"])
        return dict(r, note="Le dossier de visagisme est sur ton appareil : efface-le depuis l'application.")

    @web.get("/recommandations")
    def recommandations(request: Request, utilisateur: str = "", dossier: str = "", version: int = 0,
                        module: str = "", zone: str = ""):
        """Lot 1E §3 — la SEULE porte par laquelle un module obtient des recommandations.

        Échec en mode fermé : registre absent, dossier inconnu, version inconnue, portée absente →
        abstention explicite. Aucun contenu de repli, aucun retour silencieux vers savoir.json."""
        import sys
        sys.path.insert(0, "/root")
        import acces, identite
        base = _base()
        # L'identité vient du jeton signé, jamais du paramètre `utilisateur`. Sans jeton valide,
        # rien n'est servi : échec en mode fermé.
        id_ = identite.verifier(_sessions(), identite.jeton_de_l_entete(request.headers))
        if "erreur" in id_:
            return {"module": module, "zone": zone, "abstention": True, "motif": id_["erreur"],
                    "message": "Je ne peux rien te conseiller ici pour l'instant : %s." % id_["erreur"],
                    "recommandations": []}
        r = acces.servables(base, utilisateur or id_["sujet"], dossier, version, module,
                            zone or None, sujet_verifie=id_["sujet"])
        # le registre n'est jamais renvoyé en entier : seulement la portée demandée
        return {"module": module, "zone": zone, "temps": acces.MODULE_TEMPS.get(module),
                "abstention": r["abstention"], "motif": r["motif"], "message": r["message"],
                "recommandations": r["servables"]}

    @web.get("/parcours")
    def parcours():
        """Les sept temps du visagiste et les cinq blocs de restitution. La trame est une
        méthodologie fonctionnelle d'AVIRSO, pas une norme professionnelle validée."""
        import sys
        sys.path.insert(0, "/root")
        import acces
        return {"temps": [{"rang": r, "cle": c, "titre": t, "zones": list(z)} for r, c, t, z in acces.TEMPS],
                "zones_complementaires": list(acces.ZONES_ANALYSE_COMPLEMENTAIRES),
                "blocs": list(acces.BLOCS), "nature": acces.NATURE_TRAME}

    @web.post("/reveil")
    async def reveil():
        # portrait en relief : pas de réveil anticipé (la carte graphique attendrait à vide pendant la prise de vue) ;
        # il démarre en 30 à 45 s depuis son instantané au moment de l'envoi
        if TETE_ANCIENNE:
            await fabriquer.spawn.aio([])      # aucune donnée envoyée : sert seulement à démarrer la machine de calcul
        return {"ok": True}

    @web.post("/reveil-coupes")
    async def reveil_coupes():
        await (PortraitRelief() if ESSAI_ANCIEN else Retoucheur()).retoucher.spawn.aio([], None)      # le modèle de coupe (GPU coûteux) ne démarre que si la personne ouvre l'essai de style
        return {"ok": True}

    @web.post("/taches")
    async def creer(photos: list[UploadFile] = File(...)):
        if not 1 <= len(photos) <= MAX_PHOTOS:
            raise HTTPException(400, f"envoyez de 1 à {MAX_PHOTOS} photos")
        contenus = []
        for p in photos:
            c = await p.read()
            if len(c) > MAX_OCTETS:
                raise HTTPException(413, "photo trop lourde (12 Mo au plus)")
            if not (c[:3] == b"\xff\xd8\xff" or c[:8] == b"\x89PNG\r\n\x1a\n" or c[4:12] in (b"ftypheic", b"ftypheix", b"ftypmif1", b"ftypheif") or c[:4] == b"RIFF"):
                raise HTTPException(415, "format de photo non reconnu (JPEG, PNG, HEIC ou WebP)")
            contenus.append(c)
        appel = await (fabriquer.spawn.aio(contenus) if TETE_ANCIENNE else PortraitRelief().tournee.spawn.aio(contenus))
        return {"id": appel.object_id}

    @web.post("/analyses")
    async def creer_analyse(photos: list[UploadFile] = File(...), reponses: str = Form("{}"), guide_seul: str = Form(""), vues: str = Form(""), jeton: str = Form("")):
        import json
        if not AVEC_ANALYSE:
            raise HTTPException(503, "analyse pas encore activée")
        if not 1 <= len(photos) <= MAX_PHOTOS:
            raise HTTPException(400, f"envoyez de 1 à {MAX_PHOTOS} photos")
        contenus = []
        for p in photos:
            c = await p.read()
            if len(c) > MAX_OCTETS:
                raise HTTPException(413, "photo trop lourde (12 Mo au plus)")
            contenus.append(c)
        try:
            rep = json.loads(reponses) if reponses else {}
        except Exception:
            rep = {}
        # seules deux clés passent : les objectifs choisis dans une liste fermée, et un message court de la personne
        rep = rep if isinstance(rep, dict) else {}
        rep_brut = rep
        permis = {"valeur", "coupe", "barbe", "peau", "maquillage", "lunettes", "decouvrir"}
        rep = {"objectifs": [o for o in rep.get("objectifs", []) if isinstance(o, str) and o in permis][:7],
               "message": rep.get("message", "")[:300] if isinstance(rep.get("message"), str) else ""}
        rep.update(filtrer_reponses(rep_brut))
        # vues : nom de chaque photo, dans une liste fermée (face, cote, menton_leve, tete_baissee) ; sans elle, trois photos comme avant
        noms = [v for v in vues.split(",")][:MAX_PHOTOS] if vues else None
        if noms and (len(noms) != len(contenus) or any(v not in ("face", "cote", "menton_leve", "tete_baissee") for v in noms)):
            raise HTTPException(400, "vues inconnues ou en nombre différent des photos")
        jeton = jeton if re.fullmatch(r"[a-f0-9]{32}", jeton or "") else ""
        appel = await analyser_photos.spawn.aio(contenus, rep, guide_seul == "1", noms, jeton)
        return {"id": appel.object_id}

    @web.post("/coupes")
    async def creer_coupe(photos: list[UploadFile] = File(...), coupe: str = Form(""), couleur: str = Form(""), barbe: str = Form(""),
                          texture_barbe: str = Form(""), couleur_barbe: str = Form(""), lunettes: str = Form(""), glabre: str = Form(""), studio: str = Form("")):
        import sys
        sys.path.insert(0, "/root")
        from coupes import valider_demande, BARBES, TEXTURES_BARBE, COULEURS_BARBE, LUNETTES
        try:
            coupe, teinte = valider_demande(coupe, couleur)
        except ValueError:
            raise HTTPException(400, "coupe inconnue")
        barbe = barbe if barbe in BARBES else None
        texture_barbe = texture_barbe if texture_barbe in TEXTURES_BARBE else None
        couleur_barbe = couleur_barbe if couleur_barbe in COULEURS_BARBE else None
        lunettes = lunettes if lunettes in LUNETTES else None
        if not (coupe or teinte or barbe or texture_barbe or couleur_barbe or lunettes):
            raise HTTPException(400, "rien à changer")
        if not 1 <= len(photos) <= 3:
            raise HTTPException(400, "envoyez de 1 à 3 photos (la face d'abord)")
        contenus = []
        for p in photos:
            c = await p.read()
            if len(c) > MAX_OCTETS:
                raise HTTPException(413, "photo trop lourde (12 Mo au plus)")
            contenus.append(c)
        appel = await (PortraitRelief() if ESSAI_ANCIEN else Retoucheur()).retoucher.spawn.aio(contenus, coupe, teinte, barbe, texture_barbe, couleur_barbe, lunettes, glabre == "1", studio == "1")      # serveur rapide (instantané)
        return {"id": appel.object_id}

    @web.post("/reponses/{jeton}")
    async def deposer_reponses(jeton: str, corps: dict):
        if not re.fullmatch(r"[a-f0-9]{32}", jeton):
            raise HTTPException(400, "jeton invalide")
        await REPONSES.put.aio(jeton, filtrer_reponses(corps))
        return {"ok": True}

    @web.post("/portraits")
    async def creer_portrait(photos: list[UploadFile] = File(...)):
        if len(photos) != 1:
            raise HTTPException(400, "envoyez la photo de face seule")
        c = await photos[0].read()
        if len(c) > MAX_OCTETS:
            raise HTTPException(413, "photo trop lourde (12 Mo au plus)")
        appel = await Retoucheur().portrait.spawn.aio([c])
        return {"id": appel.object_id}

    @web.get("/portraits/{ident}")
    async def lire_portrait(ident: str):
        return await lire(ident)

    @web.get("/coupes/{ident}")
    async def lire_coupe(ident: str):
        return await lire(ident)

    @web.get("/analyses/{ident}")
    async def lire_analyse(ident: str):
        return await lire(ident)

    @web.get("/taches/{ident}")
    async def lire(ident: str):
        from fastapi.responses import JSONResponse
        try:
            appel = modal.FunctionCall.from_id(ident)
            return await appel.get.aio(timeout=0)
        except TimeoutError:
            return JSONResponse({"etat": "en cours"}, status_code=202)
        except Exception:
            raise HTTPException(404, "tâche inconnue ou expirée")

    return web


@app.local_entrypoint()
def essai(photos: str, sortie: str = "essai_tete"):
    """Essai direct, sans le site : modal run serveur-tete/avirso_tete.py --photos "a.jpg,b.jpg,c.jpg" """
    import base64, os
    r = fabriquer.remote([open(p, "rb").read() for p in photos.split(",")])
    print({k: v for k, v in r.items() if k != "images"})
    if r.get("ok"):
        os.makedirs(sortie, exist_ok=True)
        for n, im in enumerate(r["images"]):
            open(os.path.join(sortie, f"{n:03d}.webp"), "wb").write(base64.b64decode(im))
        print(len(r["images"]), "images écrites dans", sortie)


essais = modal.Volume.from_name("avirso-essais", create_if_missing=True)


@app.function(image=image_coupe, volumes={"/essais": essais}, timeout=7200)
def essai_coupes_distant(contenus: list[bytes], demandes: list[dict], dossier: str) -> None:
    """Essai mené entièrement sur Modal (le poste peut se déconnecter). Résultats dans le volume avirso-essais, à effacer après lecture."""
    import base64, json, os, time
    os.makedirs(f"/essais/{dossier}", exist_ok=True); journal = []
    def noter(l):
        journal.append(l); open(f"/essais/{dossier}/journal.txt", "w").write("\n".join(journal)); essais.commit()
    noter(f"poids : {precharger_coupe.remote()}")
    r = Retoucheur()
    for d in demandes:
        t0 = time.time(); res = r.retoucher.remote(contenus, **d); nom = "_".join(str(v) for v in d.values() if v) or "rien"
        if not res.get("ok"):
            noter(f"{nom} ÉCHEC {json.dumps(res)[:400]}"); continue
        for k, b in enumerate([res["face"], *res["vues"]]):
            open(f"/essais/{dossier}/{nom}_{k}.webp", "wb").write(base64.b64decode(b))
        noter(f"{nom} face {res['secondes_face']} s ; total {res['secondes']} s ; aller-retour {round(time.time() - t0, 1)} s")
    noter("FIN")


@app.local_entrypoint()
def essai_coupes(photos: str, demandes: str = '[{"coupe": "degrade"}]', dossier: str = "essai"):
    """modal run --detach serveur-tete/avirso_tete.py::essai_coupes --photos "face.jpg,g.jpg,d.jpg" --demandes '[{"coupe": "afro", "couleur": "noir"}]'
    puis : modal volume get avirso-essais <dossier> ; modal volume rm -r avirso-essais <dossier>"""
    contenus = [open(p, "rb").read() for p in photos.split(",")]
    import json
    appel = essai_coupes_distant.spawn(contenus, json.loads(demandes), dossier)
    print("essai lancé :", appel.object_id)


@app.function(image=image_coupe, volumes={"/essais": essais}, timeout=3600)
def essai_portraits_distant(contenu: bytes, consignes: dict, dossier: str) -> None:
    """Réglage du portrait studio : plusieurs consignes sur la même photo, résultats dans le volume avirso-essais (à effacer après lecture)."""
    import base64, os
    os.makedirs(f"/essais/{dossier}", exist_ok=True); journal = []
    r = Retoucheur()
    for nom, texte in consignes.items():
        res = r.portrait.remote([contenu], texte or None)
        journal.append(f"{nom} : {res.get('secondes')} s {res.get('largeur')}x{res.get('hauteur')}" if res.get("ok") else f"{nom} ÉCHEC {str(res)[:300]}")
        if res.get("ok"):
            open(f"/essais/{dossier}/{nom}.webp", "wb").write(base64.b64decode(res["face"]))
        open(f"/essais/{dossier}/journal.txt", "w").write("\n".join(journal + ["FIN" if nom == list(consignes)[-1] else ""])); essais.commit()


@app.local_entrypoint()
def essai_portraits(photo: str, consignes: str, dossier: str = "portraits"):
    """modal run --detach serveur-tete/avirso_tete.py::essai_portraits --photo face.jpg --consignes consignes.json"""
    import json
    appel = essai_portraits_distant.spawn(open(photo, "rb").read(), json.load(open(consignes, encoding="utf-8")), dossier)
    print("essai lancé :", appel.object_id)
