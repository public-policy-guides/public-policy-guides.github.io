# Plan — liens vers l'explorateur de paramètres dans les pages pays

Worktree : `~/projets/public-policy-guides/wt-portail-explorateur`, branche `liens-explorateur` (depuis `origin/main` 69ad2be).
Établi le 2026-12-24.

**Clos le 29/12/2026 : fait.** TN et MA (fr, ar) et PY (en, es) ont leur lien dans `countries/*/` (constaté sur main). Les
suites (Paraguay `[modele] explorateur`, liens SN/ML/CI) sont dans `docs/notes/backlog.md`. Le reste de cette note est
historique.

## Objectif

Sur chaque page pays du portail (`countries/<pays>/*.qmd`), ajouter une entrée « Explorateur de paramètres » dans
`.sommaire-parties`, **seulement quand un explorateur public existe**, dans la langue de la page. Le signaler aussi
sur la page globale (`index.qmd`), comme le Public Policy Lab.

## Faits établis (vérifiés le 2026-12-24, `curl -L`)

| Pays | Explorateur | Déclaré dans le guide | HTTP | Langues |
|---|---|---|---|---|
| Tunisie | `https://parameters.tn.tax-benefit.org/` | oui, `tunisia/socle.toml` `[modele] explorateur`, `prefixes_langue = { ar = "/ar" }` | 200 ; `/ar/` 200 | fr (racine), ar (`/ar/`) |
| Maroc | `https://parameters.ma.tax-benefit.org/` | oui, `morocco/socle.toml`, idem `/ar` | 200 ; `/ar/` 200 | fr, ar |
| Paraguay | `https://parameters.py.tax-benefit.org/` | **non** (pas d'`explorateur` dans `paraguay/socle.toml`) | 200 ; `/es/`, `/en/` 200 (`/zz` 404, donc préfixes réels) ; page mentionne « Paraguay » | en, es (à confirmer : langue de la racine) |
| Sénégal, Mali, Côte d'Ivoire, Égypte, Jordanie | aucun trouvé (`parameters.{sn,ml,ci,eg,jo}` : pas de DNS) | non | — | — |

La racine redirige vers `/parameters` (script JS + meta refresh) ; lien à la racine de langue, pas à `/parameters`, pour
suivre l'application si sa route change. Accès libre (pas de connexion, contrairement au Lab).

## Choix de fond (à trancher ; recommandation retenue par défaut)

**Source des liens.**
1. *Écrits à la main dans les pages* (comme le Lab et le JORT aujourd'hui). + Simple, cohérent avec le portail,
   aucune dépendance. − Peut diverger des `socle.toml` des guides.
2. *Engendrés depuis `[modele] explorateur` des guides* (script au rendu, lisant les dépôts). + Une seule source.
   − Le CI du portail ne clone pas les guides (seulement leur branche `site`) ; ajoute du code pour 3 liens ;
   le gabarit `{chemin}/table/` vise un paramètre, pas la racine.
**Recommandation : 1**, avec une vérification dans le backlog (option 2 si le nombre de pays dépasse ~6).

**Paraguay non déclaré.** Ajouter le lien au portail maintenant (le site répond et porte sur le Paraguay) et noter au
backlog du guide `paraguay` de déclarer `[modele] explorateur`. Changerait si l'explorateur py est un prototype non
destiné au public → ne pas le lier (question à poser à l'utilisateur au moindre doute).

## Étapes

1. **Libellés** (une entrée par page, placée après le Lab, avant le catalogue/dépôt) :
   - fr : `[Explorateur de paramètres](https://parameters.tn.tax-benefit.org/)` — « Les paramètres de la législation
     (taux, seuils, barèmes) et leur évolution, avec les références aux textes. Accès libre. »
   - ar : `[مستكشف المعايير](https://parameters.tn.tax-benefit.org/ar/)` — formulation à aligner sur le vocabulaire
     des guides arabes (vérifier le terme utilisé dans `tunisia/site/ar` et `morocco/site/ar` : « المعايير » ou
     « المعلمات »).
   - en : `[Parameter explorer](https://parameters.py.tax-benefit.org/en/)` — « The legislation's parameters (rates,
     thresholds, scales) and how they changed, with references to the texts. Open access. »
   - es : `[Explorador de parámetros](https://parameters.py.tax-benefit.org/es/)` — « Los parámetros de la
     legislación (tasas, umbrales, escalas) y su evolución, con las referencias a los textos. Acceso libre. »
2. **Pages à modifier** : `countries/tunisia/{index,ar}.qmd`, `countries/morocco/{index,ar}.qmd`,
   `countries/paraguay/{index,es}.qmd`. Pour fr/ar, langue de la racine : fr = sans préfixe.
3. **Page globale** `index.qmd` : ajouter « · Parameter explorer » aux lignes Tunisie, Maroc, Paraguay ; compléter la
   phrase d'introduction (« Some countries also have … a parameter explorer: … open access »).
4. **README** : mentionner l'explorateur dans la liste des liens d'une page pays.
5. **Vérification** : `uv sync && uv run python scripts/deposer_socle.py && quarto render` puis
   `uv run ppg-acceptance --site _site` ; contrôle visuel fr/ar (RTL) d'une page ; `curl` des 6 URL.
6. **PR** sur `public-policy-guides/public-policy-guides.github.io`, fusion si CI verte (mode autonome).
7. **Backlog** : guide `paraguay` → déclarer `[modele] explorateur` (+ `prefixes_langue = { es = "/es", en = "/en" }`
   selon la langue racine) ; portail → option 2 si plus de pays ; rajouter Sénégal/Mali/CI quand leurs explorateurs
   seront en ligne.

## Points ouverts

- Langue servie à la racine de `parameters.py` (en ou es ?) — détermine les préfixes à déclarer côté guide.
- Terme arabe consacré pour « paramètres » dans les guides.
- L'explorateur py est-il public et à jour (version du modèle) ?

## État (2026-12-24)

Décisions de l'utilisateur : Paraguay lié ; racine de `parameters.py` = anglais (page en → `/`, page es → `/es/`) ;
terme arabe laissé au choix → « معايير التشريع », déjà employé par la page Maroc et cohérent avec les guides
(« المعايير » ×70 dans le guide tunisien ; l'interface de l'explorateur dit « المعلمات »).
Le Maroc avait déjà ses liens (« Paramètres de la législation ») : Tunisie et Paraguay alignés sur cette formulation.
Fait : 4 pages pays, `index.qmd`, README ; `_quarto.yml` exclut `docs/` du rendu ; `ppg-acceptance` OK.

Reports :
- guide `paraguay` : déclarer `[modele] explorateur` (racine en, `prefixes_langue = { es = "/es" }`) ;
- pages Paraguay et Maroc du portail : le Lab est public depuis le 22/12 (policy-lab-deploy/README), or les pages
  disent encore « Connexion requise » / « Requiere iniciar sesión » — à corriger (et la phrase « sign-in required »
  de `index.qmd`) ;
- explorateurs Sénégal, Mali, Côte d'Ivoire : voir la procédure (réponse du 24/12), à lier quand ils seront en ligne.
