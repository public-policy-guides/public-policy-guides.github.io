"""importer_variables.py — copie `_variables.yml` (généré par chiffres.py, dépôt de la base de contenus) à la racine du portail.

Les blocs de présentation (`_blocs/`) lisent leurs chiffres par `{{< var ... >}}` dans ce fichier ; aucun chiffre n'y est
tapé à la main. Relancer après chaque mise à jour de `roadmap/carte.yml` (puis `chiffres.py`) :

    uv run --with pyyaml python ~/projets/candidatures/base/chiffres.py
    uv run python scripts/importer_variables.py [SOURCE]
    uv run --with pyyaml python scripts/blocs_etat_pays.py
"""
from __future__ import annotations

import sys
from pathlib import Path

SOURCE_DEFAUT = Path.home() / "projets/candidatures/base/_variables.yml"
CIBLE = Path(__file__).resolve().parents[1] / "_variables.yml"


def main(argv: list[str] | None = None) -> int:
    argv = sys.argv[1:] if argv is None else argv
    source = Path(argv[0]) if argv else SOURCE_DEFAUT
    texte = source.read_text(encoding="utf-8")
    lignes = [l for l in texte.splitlines() if not l.startswith("# Généré par chiffres.py")]
    entete = ("# Copie de _variables.yml (généré par chiffres.py depuis roadmap/carte.yml), faite par scripts/importer_variables.py :\n"
              "# ne pas éditer à la main. Lu par les blocs de présentation (_blocs/) via {{< var ... >}}.\n")
    CIBLE.write_text(entete + "\n".join(lignes) + "\n", encoding="utf-8")
    print(f"{CIBLE} : copié depuis {source}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
