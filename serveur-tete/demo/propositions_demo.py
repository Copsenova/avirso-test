#!/usr/bin/env python3
"""Calcule, sur la vraie bibliothèque, ce que le conseiller proposerait au visage fictif de la démo, et l'écrit dans demo.json de l'app.
   python3 propositions_demo.py /chemin/beaute.db /chemin/web/src/visage/demo.json
La description vient de description_demo.json (recopiée des observations de la démo). Rien n'est rédigé par un modèle ici : c'est la sélection
faite par le code, la même que celle qui est envoyée à l'IA pendant une vraie lecture."""
import json, os, sys
ICI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(ICI))
import bibliotheque, cerveau, conseiller

base, demo = sys.argv[1], sys.argv[2]
d = json.load(open(os.path.join(ICI, "description_demo.json"), encoding="utf-8"))
p = cerveau.profil(d)
p["texte_sourcils"] = d.get("sourcils", "")
props = conseiller.propositions(bibliotheque.ouvrir(base), p)
v = json.load(open(demo, encoding="utf-8"))
v["propositions"] = props
json.dump(v, open(demo, "w", encoding="utf-8"), ensure_ascii=False)
print({z: [b["type"] for b in x.get("besoins", [])] for z, x in props.items() if z != "visage"}, "pistes :", len(props["visage"]["pistes"]))
