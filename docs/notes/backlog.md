# Backlog du portail

Tenu à jour à chaque point d'arrêt. Une entrée faite sort de la liste (trace dans la PR qui la ferme).

## Prêt

(rien)

## En attente d'un autre dépôt

- **Paraguay : déclarer `[modele] explorateur`** dans `paraguay/socle.toml` (absent le 29/12), avec
  `prefixes_langue` (`/es`, `/en`). Idem SN/ML/CI une fois leurs liens publiés. Backlog du guide concerné.
- **Liste manuelle des pays en préparation** (`~/projets/candidatures/base/faits/manuels.yml`) : retirer l'Éthiopie,
  entrée dans `carte.yml` le 28/12 (sinon comptée deux fois ; PR #29 a utilisé une copie corrigée).
- **Date de l'état des pays** : `carte.yml` reste datée du 26/12 (pas de remesure depuis) ; un état « au 29/12 »
  demande d'abord une remesure de la carte par roadmap.

- **Liens explorateur Sénégal, Mali, Côte d'Ivoire** (deploy, publication des explorateurs). Le 29/12/2026,
  `parameters.{sn,ml,ci}.tax-benefit.org` répondent 200 mais ne servent qu'une page d'attente (« Première publication
  en préparation », ~200 octets ; `/parameters` en 404). Ne pas lier avant qu'une page de paramètre réponde. Ensuite :
  « Paramètres de la législation » dans `countries/{senegal,mali,cote-divoire}/index.qmd` (forme de
  `countries/morocco/index.qmd`) et « · legislation parameters » sur leur ligne de `index.qmd`. Contrôle :
  `curl -sL https://parameters.<c>.tax-benefit.org/parameters` renvoie la liste des paramètres.

## Plus tard

- **Pages ai-policy** : à la prochaine montée de ppg-core (≥ 8b7de61, core#429), régénérer `ai-policy.qmd` et
  `ai-policy.fr.qmd` par `uv run ppg-structure --page ai-policy --lang en|fr` ; le texte doit coïncider avec la
  correction de #35 (à un retour à la ligne près). Contrôle : `ppg-acceptance` (jargon interne) vert.

- Liens explorateur engendrés depuis `[modele] explorateur` des guides si le nombre de pays dépasse ~6 (option 2 de
  `plan-liens-explorateur.md`).
