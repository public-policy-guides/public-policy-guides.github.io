# Backlog du portail

Tenu à jour à chaque point d'arrêt. Une entrée faite sort de la liste (trace dans la PR qui la ferme).

## Prêt

(rien)

## En attente d'un autre dépôt

- **Paraguay : déclarer `[modele] explorateur`** dans `paraguay/socle.toml` (absent le 29/12), avec
  `prefixes_langue` (`/es`, `/en`). Idem SN/ML/CI (liens publiés au portail le 30/12, EXP-02). Backlog du guide concerné.
- **Liste manuelle des pays en préparation** (`~/projets/candidatures/base/faits/manuels.yml`) : retirer l'Éthiopie,
  entrée dans `carte.yml` le 28/12 (sinon comptée deux fois ; PR #29 a utilisé une copie corrigée).
- **État des pays après le 29/12** (31/12) : `carte.yml` (roadmap) est datée du 29/12 mais porte des phrases du
  30-31/12 ; on attend (roadmap, option c) : remesure des 12 pays le 01/01, carte.yml redatée, puis demande de régénération
  (`chiffres.py --sortie /tmp/…`, `importer_variables.py`, `blocs_etat_pays.py`). La RDC, non relue, n'entre que dans « pays en préparation » (Q112 a).

## Plus tard

- **Pages ai-policy** : à la prochaine montée de ppg-core (≥ 8b7de61, core#429), régénérer `ai-policy.qmd` et
  `ai-policy.fr.qmd` par `uv run ppg-structure --page ai-policy --lang en|fr` ; le texte doit coïncider avec la
  correction de #35 (à un retour à la ligne près). Contrôle : `ppg-acceptance` (jargon interne) vert.

- Liens explorateur engendrés depuis `[modele] explorateur` des guides si le nombre de pays dépasse ~6 (option 2 de
  `plan-liens-explorateur.md`).
