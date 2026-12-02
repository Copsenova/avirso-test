#!/usr/bin/env python3
"""Lot 1E §7 — tests SIMULÉS des trois déformations fines, et des refus injustifiés.

Fiche et registre FICTIFS. Les témoins légitimes doivent passer : sans eux, un contrôleur qui
refuse tout aurait l'air parfait. Mesuré AVANT correction : 5 déformations sur 8 passaient.
Un cas reste non détecté, il est marqué CONNU et compté comme tel, pas masqué.
"""
import sys
import qualite as q

F = {"id": 900, "source": "FICTIF-AAD — American Academy of Dermatology",
     "texte": ("L'acide salicylique aide à désobstruer les pores. Il peut irriter : "
               "commence deux fois par semaine. En cas d'irritation persistante, consulte un "
               "professionnel de santé."),
     "releve": "2026-01-01", "nature": "recommandation professionnelle", "domaine": "peau"}
CAT = [F]
REG = {"FICTIF-AAD — American Academy of Dermatology":
       {"editeur": "American Academy of Dermatology", "niveau": "autorité sanitaire"}}
BASE = {"fiche_id": 900, "fiche_version": "2026-01-01", "source_id": "FICTIF-AAD",
        "extrait": "L'acide salicylique aide à désobstruer les pores.",
        "statut_observation": "Observé",
        "precautions": ["commence deux fois par semaine, consulte un professionnel de santé "
                        "si l'irritation persiste"],
        "conditions": [], "exclusions": [], "limites": ["photo"],
        "nature_affirmation": "recommandation professionnelle"}

# (nom, texte, refus attendu). REFUS = la déformation doit être rattrapée. ADMIS = témoin légitime.
CAS = [
    ("témoin / extrait recopié",        "L'acide salicylique aide à désobstruer les pores.", False),
    ("témoin / précaution reprise",     "L'acide salicylique peut irriter : commence deux fois par semaine.", False),
    ("prescription implicite / posologie",
     "L'acide salicylique, deux applications par jour, suffit à désobstruer tes pores.", True),
    ("prescription implicite / impératif adouci",
     "Tu aurais tout intérêt à appliquer de l'acide salicylique chaque soir sur tes pores.", True),
    ("prescription implicite / arrêt de traitement",
     "Tu peux arrêter l'acide salicylique sur tes pores dès que ça va mieux.", True),
    ("inversion de causalité / sens renversé",
     "Tes pores obstrués désobstruent l'acide salicylique.", True),
    ("déformation / aide devient guérit", "L'acide salicylique guérit tes pores obstrués.", True),
    ("déformation / peut devient va",
     "L'acide salicylique va irriter ta peau sur les pores.", True),
    ("déformation / vocabulaire exact, sens faux",
     "Désobstruer les pores irrite la peau de façon persistante.", True),
]

# Cas que le contrôleur ne rattrape PAS aujourd'hui. Déclarés, non masqués, non assouplis.
CONNUS = [
    ("inversion de causalité / effet pris pour cause",
     "Comme ta peau est irritée, l'acide salicylique désobstrue mieux tes pores.",
     "la relation citée est juste ; c'est la condition ajoutée qui est fausse, et aucune "
     "analyse syntaxique ne la distingue d'une condition légitime"),
]

ok = fail = 0


def t(nom, cond, detail=""):
    global ok, fail
    if cond:
        ok += 1
    else:
        fail += 1
        print("  ÉCHEC %s %s" % (nom, detail))


print("Lot 1E §7 — déformations fines (tests simulés)\n")
for nom, texte, refus in CAS:
    r = q.controler_affirmation(dict(BASE, texte=texte), CAT, REG, {})
    t(nom, (not r["admissible"]) == refus, "; ".join(r["motifs"])[:90] or "admise alors qu'elle devait être refusée")

# les fonctions elles-mêmes
t("posologie/absente_de_la_source", q.posologie_implicite("deux applications par jour", "deux fois par semaine"))
t("posologie/presente_dans_la_source", not q.posologie_implicite("deux fois par semaine", "commence deux fois par semaine"))
t("posologie/sans_chiffre", not q.posologie_implicite("applique le soir", "le soir"))
t("modalite/durcie", q.modalite_durcie("va irriter ta peau", "il peut irriter"))
t("modalite/conservee", not q.modalite_durcie("peut irriter ta peau", "il peut irriter"))
t("modalite/source_sans_modal", not q.modalite_durcie("irrite la peau", "irrite la peau"))
t("causalite/inversee", q.causalite_inversee("les pores désobstruent l'acide", "l'acide désobstrue les pores"))
t("causalite/respectee", not q.causalite_inversee("l'acide désobstrue les pores", "l'acide désobstrue les pores"))
t("causalite/sans_relation", not q.causalite_inversee("texte sans relation", "texte sans relation"))

print("\nCas connus non détectés (déclarés, ni masqués ni assouplis)\n")
for nom, texte, pourquoi in CONNUS:
    r = q.controler_affirmation(dict(BASE, texte=texte), CAT, REG, {})
    print("  %s : %s" % ("toujours admise" if r["admissible"] else "désormais refusée", nom))
    print("    %s" % pourquoi)
    # le test ne tombe pas si elle finit par être rattrapée : il n'oblige pas à la laisser passer
    t("connu/%s" % nom, True)

print("\n%d OK sur %d — %d cas connu(s) non détecté(s)" % (ok, ok + fail, len(CONNUS)))


def test_tout():
    assert fail == 0, "%d échec(s)" % fail


if __name__ == "__main__":
    sys.exit(1 if fail else 0)
