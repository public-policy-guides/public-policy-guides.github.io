"""controle_mots.py — contrôle des textes publics du portail (blocs `_blocs/` et pages `*.qmd` de la racine).

1. Liste privée de mots interdits : lue dans la variable d'environnement PPG_MOTS_INTERDITS (secret GitHub Actions du
   même nom), une entrée par ligne, `re:` en tête pour une expression régulière, `#` pour un commentaire. La liste n'est
   jamais écrite dans ce dépôt, et le journal n'affiche jamais le mot trouvé (seulement le fichier, la ligne et le rang de
   l'entrée dans la liste) : les journaux d'Actions d'un dépôt public sont publics. Sans la variable, ce contrôle est
   sauté avec un avertissement.
2. Contrôles génériques (sans secret) : « [contact] » laissé à compléter, identifiant de chantier interne (motif
   `ABC-12`), statut inconnu dans l'en-tête d'un bloc (`<!-- bloc ... statut: ... -->`).

Code de sortie : 0 propre (ou liste absente), 1 écart trouvé.
Usage : PPG_MOTS_INTERDITS="$(cat LISTE)" python3 scripts/controle_mots.py [FICHIER_OU_DOSSIER...]
"""
from __future__ import annotations

import os
import re
import sys
from pathlib import Path

RACINE = Path(__file__).resolve().parents[1]
STATUTS = {"brouillon", "relu", "publiable"}
GENERIQUES = [
    ("« [contact] » à compléter", re.compile(r"\[contact\]", re.IGNORECASE)),
    ("identifiant de chantier interne", re.compile(r"\b[A-Z]{2,5}-\d{1,3}\b")),
]
STATUT = re.compile(r"\A\s*<!--\s*bloc\b.*?^statut:\s*(\S+)", re.DOTALL | re.MULTILINE)


def cibles(args: list[str]) -> list[Path]:
    if args:
        out: list[Path] = []
        for a in map(Path, args):
            out += sorted(a.rglob("*.qmd")) + sorted(a.rglob("*.md")) if a.is_dir() else [a]
        return out
    return sorted((RACINE / "_blocs").glob("*.qmd")) + sorted(RACINE.glob("*.qmd"))


def liste_privee(brut: str) -> list[re.Pattern]:
    out = []
    for ligne in brut.splitlines():
        ligne = ligne.strip()
        if not ligne or ligne.startswith("#"):
            continue
        if ligne.startswith("re:"):
            out.append(re.compile(ligne[3:].strip()))
        else:
            out.append(re.compile(rf"(?<!\w){re.escape(ligne)}(?!\w)", re.IGNORECASE))
    return out


def controler(fichiers: list[Path], prives: list[re.Pattern] | None) -> list[str]:
    ecarts = []
    for f in fichiers:
        texte = f.read_text(encoding="utf-8", errors="replace")
        nom = f.relative_to(RACINE) if f.is_relative_to(RACINE) else f
        m = STATUT.match(texte)
        if m and m.group(1).strip("'\"") not in STATUTS:
            ecarts.append(f"{nom}: statut de bloc inconnu : {m.group(1)!r}")
        for n, ligne in enumerate(texte.splitlines(), 1):
            for etiquette, p in GENERIQUES:
                for x in p.finditer(ligne):
                    ecarts.append(f"{nom}:{n}: {etiquette} : {x.group(0)!r}")
            for rang, p in enumerate(prives or [], 1):
                if p.search(ligne):
                    ecarts.append(f"{nom}:{n}: entrée n° {rang} de la liste privée")  # jamais le mot lui-même
    return ecarts


def main(argv: list[str] | None = None) -> int:
    argv = sys.argv[1:] if argv is None else argv
    brut = os.environ.get("PPG_MOTS_INTERDITS", "")
    prives = liste_privee(brut) if brut.strip() else None
    if prives is None:
        print("::warning::PPG_MOTS_INTERDITS absent : contrôle de la liste privée NON fait (contrôles génériques seuls)")
    fichiers = cibles(argv)
    ecarts = controler(fichiers, prives)
    for e in ecarts:
        print(f"::error::{e}")
    etat = f"{len(ecarts)} écart(s)" if ecarts else "propre"
    print(f"controle_mots.py : {len(fichiers)} fichier(s), liste privée {'lue' if prives else 'absente'} : {etat}")
    return 1 if ecarts else 0


if __name__ == "__main__":
    sys.exit(main())
