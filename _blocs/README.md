# Blocs de présentation (non rendus, non liés)

Blocs réutilisables pour présenter le projet, en anglais (`<nom>.en.qmd`) et en français (`<nom>.fr.qmd`) : `pitch-50`,
`pitch-150`, `chaine`, `methode`, `ouverture`, `contribuer`, `etat-pays`. Le préfixe `_` les exclut du rendu du site ; ils
s'incluent dans une page par le shortcode `include` de Quarto. Aucun n'est lié depuis la navigation.

- Chiffres : `{{< var ... >}}` dans `_variables.yml` (copie générée, jamais éditée à la main) ; aucun chiffre tapé ici.
- `etat-pays.*.qmd` est généré : `uv run --with pyyaml python scripts/blocs_etat_pays.py [--limites non]`.
- Mise à jour : `chiffres.py` (base de contenus) → `scripts/importer_variables.py` → `scripts/blocs_etat_pays.py`.
- Contrôle des interdits avant toute publication : `controle.py _blocs` (base de contenus), code 0 attendu.

## Blocs à en-tête (brouillons, décembre 2026)

Blocs atomiques de présentation, un fichier par thème et par longueur, en français d'abord. Chacun commence par un
en-tête YAML dans un commentaire `<!-- bloc ... -->` (sans effet sur le rendu Quarto) : `longueur` (1-phrase, 5-lignes,
demi-page, page), `publics`, `niveau` (toujours `public` ici), `statut` (`brouillon` ; seul l'auteur pose `relu` ou
`publiable`), `origine`, `max` (mots) et `nombres_admis` (aucun nombre tapé hors de cette liste : les chiffres viennent de
`_variables.yml`).

| Bloc | Longueur |
|---|---|
| `projet-demi-page` | demi-page |
| `projet-5-lignes` | 5 lignes (sans chiffres ; `chiffres-cles` les apporte) |
| `phrase-administration`, `phrase-chercheur` | 1 phrase |
| `chiffres-cles` | 5 lignes (rangée de chiffres) |
| `trois-formes`, `socle`, `ce-que-ce-n-est-pas`, `comment-voir` | demi-page |
| `usages` | page |
| `usages-limite`, `etat-projet` | 5 lignes |

Les blocs plus anciens (`pitch-50`, `pitch-150`, `chaine`, `methode`, `ouverture`, `contribuer`, `etat-pays`) portent le
même en-tête : niveau `public`, statut `publiable` constaté (déjà publiés), sans empreinte de relecture (`relu_empreinte`,
posée par l'auteur seul) ; l'en-tête de `etat-pays` est écrit par `scripts/blocs_etat_pays.py`.

Les blocs à l'état de brouillon ne sont inclus dans aucune page. Un document privé peut les assembler et les
rendre en PDF hors Quarto (outil qui résout `include` et `var` à partir de ce dossier, en local).

Contrôle : `python3 scripts/controle_mots.py` (CI : `.github/workflows/controle-blocs.yml`) ; la liste privée de mots
interdits vient du secret `PPG_MOTS_INTERDITS`, jamais du dépôt ; sans elle, seuls les contrôles génériques tournent.
