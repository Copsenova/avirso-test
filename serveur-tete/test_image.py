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


def test_acces_est_dans_l_image():
    """Lot 1E : sans acces.py dans l'image, les points /recommandations et /parcours échouent
    à l'exécution, et aucun module ne peut consulter le registre. Le défaut de l'image du lot 1A
    ne doit pas se reproduire."""
    assert '.add_local_file("serveur-tete/acces.py", "/root/acces.py")' in SRC


def test_le_point_de_service_passe_par_le_contrat_unique():
    """Aucun module ne lit la base lui-même : le point de service appelle acces.servables."""
    assert "acces.servables(" in SRC
    assert "/recommandations" in SRC and "/parcours" in SRC


def test_identite_est_dans_l_image_et_les_sessions_persistent():
    """Lot 1G : sans identite.py dans l'image, aucune session ; sans volume monté, les sessions
    meurent avec le conteneur et ne sont pas vues des autres."""
    assert '.add_local_file("serveur-tete/identite.py", "/root/identite.py")' in SRC
    assert '"/sessions": sessions_vol' in SRC
    assert 'modal.Volume.from_name("avirso-sessions"' in SRC


def test_le_point_de_service_ne_lit_jamais_le_jeton_dans_l_url():
    """Une URL finit dans les journaux, l'historique et l'en-tête de référence."""
    assert "jeton_de_l_entete(request.headers)" in SRC
    # on ne regarde que le point /recommandations : le « jeton » d'analyse, lui, est un autre objet,
    # de 32 caractères, qui ne vaut aucune identité et existait avant.
    bloc = SRC[SRC.index('@web.get("/recommandations")'):]
    bloc = bloc[:bloc.index("@web.", 40)] if "@web." in bloc[40:] else bloc
    for interdit in ("jeton:", "access_token", "token:"):
        assert interdit not in bloc, interdit
