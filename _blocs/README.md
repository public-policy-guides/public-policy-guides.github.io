# Blocs de présentation (non rendus, non liés)

Blocs réutilisables pour présenter le projet, en anglais (`<nom>.en.qmd`) et en français (`<nom>.fr.qmd`) : `pitch-50`,
`pitch-150`, `chaine`, `methode`, `ouverture`, `contribuer`, `etat-pays`. Le préfixe `_` les exclut du rendu du site ; ils
s'incluent dans une page par le shortcode `include` de Quarto. Aucun n'est lié depuis la navigation.

- Chiffres : `{{< var ... >}}` dans `_variables.yml` (copie générée, jamais éditée à la main) ; aucun chiffre tapé ici.
- `etat-pays.*.qmd` est généré : `uv run --with pyyaml python scripts/blocs_etat_pays.py [--limites non]`.
- Mise à jour : `chiffres.py` (base de contenus) → `scripts/importer_variables.py` → `scripts/blocs_etat_pays.py`.
- Contrôle des interdits avant toute publication : `controle.py _blocs` (base de contenus), code 0 attendu.
