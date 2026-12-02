"""Lot 1B — tout module importé au point de service doit être embarqué dans l'image Modal.
Ce test existe parce que qualite.py avait été déployé sans être embarqué : l'analyse aurait planté."""
import re

SRC = open("avirso_tete.py", encoding="utf-8").read()
EMBARQUES = set(re.findall(r'add_local_file\("serveur-tete/([^"]+)"', SRC))


def test_les_modules_du_controle_sont_embarques():
    for module in ("qualite.py", "bibliotheque.py", "agents.py", "chapitres.py"):
        assert module in EMBARQUES, "%s n'est pas embarqué dans l'image Modal" % module


def test_tout_import_local_du_point_de_service_est_embarque():
    # les imports faits à l'intérieur de analyser_photos
    bloc = SRC[SRC.index("def analyser_photos"):SRC.index("def analyser_photos") + 3000]
    locaux = set()
    for ligne in bloc.splitlines():
        m = re.match(r"\s*import ([a-z_, ]+)$", ligne)
        if m:
            locaux |= {x.strip() for x in m.group(1).split(",")}
    standard = {"json", "sys", "time", "os", "io", "base64", "re", "math", "pathlib", "typing", "anthropic"}
    for mod in locaux - standard:
        assert mod + ".py" in EMBARQUES, "%s importé au point de service mais non embarqué" % mod
