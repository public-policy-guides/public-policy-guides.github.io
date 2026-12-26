"""blocs_etat_pays.py — génère `_blocs/etat-pays.{en,fr}.qmd` depuis `roadmap/carte.yml`.

Seuls les pays relus (`state_en_relu: true`) et les maillons mesurés (preuve `mesuré…` ou `lu…`) sont repris, comme dans
chiffres.py. Le bloc n'écrit aucune phrase ni adresse en dur : il appelle `{{< var pays.<code>.… >}}` dans `_variables.yml`
(copie faite par scripts/importer_variables.py), et vérifie que chaque clé appelée y existe.

Limites : par défaut affichées (`phrase_en`, phrase relue entière) ; `--limites non` n'affiche que `state_en` (la partie
« limite » découpée dans `limits_en` est masquée ; les phrases non découpées restent entières).

Français : le bloc fr appelle `phrase_fr` / `state_fr` (chiffres.py les tire de `state_fr` / `limits_fr` de carte.yml, avec
repli sur l'anglais quand `state_fr` manque). Tant qu'un pays affiché n'a pas `state_fr_relu: true`, une note le signale.

Usage : uv run --with pyyaml python scripts/blocs_etat_pays.py [--carte CARTE] [--limites oui|non]
"""
from __future__ import annotations

import argparse
import re
import sys
from datetime import date
from pathlib import Path

import yaml

RACINE = Path(__file__).resolve().parents[1]
CARTE_DEFAUT = Path.home() / "projets/public-policy-guides/roadmap/carte.yml"
PREUVES_MESUREES = ("mesur", "lu")

MAILLONS = {
    "en": {"textes": "Legal texts", "statistiques": "Statistics", "microdonnees": "Microdata", "modele": "Microsimulation model",
           "explorateur": "Parameter explorer", "guide": "Guide", "lab": "Policy lab"},
    "fr": {"textes": "Textes juridiques", "statistiques": "Statistiques", "microdonnees": "Microdonnées",
           "modele": "Modèle de microsimulation", "explorateur": "Explorateur des paramètres", "guide": "Guide",
           "lab": "Lab de politiques publiques"},
}
LIENS = {
    "en": {"guide": "Guide", "lab": "Policy lab", "lab_public": "Public policy lab (no sign-in, no data)",
           "explorateur": "Parameter explorer", "portail": "Country page"},
    "fr": {"guide": "Guide", "lab": "Lab", "lab_public": "Lab public (sans compte, sans données)",
           "explorateur": "Explorateur des paramètres", "portail": "Page du pays"},
}
TEXTES = {
    "en": {"titre": "Where things stand, country by country", "maillon": "Link in the chain", "etat": "State",
           "intro": "Measured state of each link in the chain, as recorded on {date}.", "note": ""},
    "fr": {"titre": "Où en est chaque pays", "maillon": "Maillon", "etat": "État",
           "intro": "État mesuré de chaque maillon de la chaîne, relevé le {date}.",
           "note": "", "brouillon": "Traduction française des descriptions en cours de relecture."},
}


MOIS = {
    "en": ("January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November",
           "December"),
    "fr": ("janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre",
           "décembre"),
}


def date_longue(valeur: object, langue: str) -> str:
    """`2026-12-24` -> « 24 décembre 2026 » (fr) / « 24 December 2026 » (en), sans dépendre de la locale système."""
    d = valeur if isinstance(valeur, date) else date.fromisoformat(str(valeur))
    jour = "1er" if langue == "fr" and d.day == 1 else str(d.day)
    return f"{jour} {MOIS[langue][d.month - 1]} {d.year}"


def est_mesure(e: dict) -> bool:
    return str(e.get("preuve", "")).strip().lower().startswith(PREUVES_MESUREES)


def cle_existe(variables: dict, chemin: str) -> bool:
    v = variables
    for k in chemin.split("."):
        if not isinstance(v, dict) or k not in v:
            return False
        v = v[k]
    return True


def generer(carte: dict, variables: dict, langue: str, limites: bool) -> str:
    t = TEXTES[langue]
    champ = ("phrase_" if limites else "state_") + langue
    manquantes: list[str] = []

    def var(chemin: str) -> str:
        if not cle_existe(variables, chemin):
            manquantes.append(chemin)
        return "{{< var " + chemin + " >}}"

    # En-tête de bloc (contrôle par niveau) ; statut publiable constaté (bloc publié), sans empreinte : le corps suit carte.yml.
    note = ("Généré par scripts/blocs_etat_pays.py depuis roadmap/carte.yml : ne pas éditer à la main. "
            f"Limites {'affichées' if limites else 'masquées'}.")
    date_txt = date_longue(variables["date_carte"], langue)
    admis = ", ".join(dict.fromkeys(re.findall(r"\d+", date_txt)))  # nombres de la date : seuls nombres tapés admis
    L = ["<!-- bloc", "theme: etat-pays", "longueur: page", "publics: [tous]", "niveau: public", "statut: publiable",
         'origine: "généré depuis roadmap/carte.yml"', "max: {mots: 1500}", f"nombres_admis: [{admis}]", f'note: "{note}"', "-->",
         "", f"## {t['titre']}", "",
         t["intro"].format(date=date_txt)]
    if t["note"]:
        L += ["", t["note"]]
    affiches = [p for p in (carte.get("pays") or {}).values() if p.get("state_en_relu") is True]
    if t.get("brouillon") and any(p.get("state_fr_relu") is not True for p in affiches):
        L += ["", t["brouillon"]]
    # Classe `etat-pays` (portail.css) : tableaux pays resserrés ; colonnes 25/75 (largeurs relatives tirées des tirets).
    L += ["", "::: {.etat-pays}"]
    for code, p in (carte.get("pays") or {}).items():
        if p.get("state_en_relu") is not True:
            continue
        L += ["", f"### {var(f'pays.{code}.nom_{langue}')}", ""]
        liens = p.get("liens") or {}
        morceaux = [f"[{lib}]({var(f'pays.{code}.liens.{k}')})" for k, lib in LIENS[langue].items() if liens.get(k)]
        if morceaux:
            L += [" · ".join(morceaux), ""]
        L += [f"| {t['maillon']} | {t['etat']} |", "|----|------------|"]
        for m in carte["maillons"]:
            e = p.get(m) or {}
            if e and est_mesure(e) and e.get("state_en"):
                L.append(f"| {MAILLONS[langue][m]} | {var(f'pays.{code}.maillons.{m}.{champ}')} |")
    L += ["", ":::"]
    if manquantes:
        raise SystemExit("blocs_etat_pays.py : clés absentes de _variables.yml (relancer chiffres.py puis importer_variables.py) : "
                         + ", ".join(manquantes))
    return "\n".join(L) + "\n"


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("--carte", type=Path, default=CARTE_DEFAUT)
    ap.add_argument("--variables", type=Path, default=RACINE / "_variables.yml")
    ap.add_argument("--limites", choices=["oui", "non"], default="oui")
    a = ap.parse_args(argv)
    carte = yaml.safe_load(a.carte.read_text(encoding="utf-8"))
    variables = yaml.safe_load(a.variables.read_text(encoding="utf-8"))
    if a.limites == "oui" and variables.get("limites") != "oui":
        raise SystemExit("blocs_etat_pays.py : _variables.yml a été généré avec --limites non ; phrase_en n'y porte pas les limites")
    for langue in ("en", "fr"):
        sortie = RACINE / "_blocs" / f"etat-pays.{langue}.qmd"
        sortie.parent.mkdir(exist_ok=True)
        sortie.write_text(generer(carte, variables, langue, a.limites == "oui"), encoding="utf-8")
        print(sortie)
    return 0


if __name__ == "__main__":
    sys.exit(main())
