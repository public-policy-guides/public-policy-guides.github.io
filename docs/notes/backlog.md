# Backlog du portail

Tenu à jour à chaque point d'arrêt. Une entrée faite sort de la liste (trace dans la PR qui la ferme).

## Prêt

- **Liens explorateur Sénégal, Mali, Côte d'Ivoire.** `parameters.{sn,ml,ci}.tax-benefit.org` répondent en HTTP 200
  le 29/12/2026, titres « <Pays> — Paramètres de la législation ». Ajouter « Paramètres de la législation » à
  `countries/{senegal,mali,cote-divoire}/index.qmd`, même forme que `countries/morocco/index.qmd`, dans la liste (pas
  après). Vérifier avant une page de paramètre par pays (pas seulement la racine).

## En attente d'un autre dépôt

- **Paraguay : déclarer `[modele] explorateur`** dans `paraguay/socle.toml` (absent le 29/12), avec
  `prefixes_langue` (`/es`, `/en`). Idem SN/ML/CI une fois leurs liens publiés. Backlog du guide concerné.
- **Liste manuelle des pays en préparation** (`~/projets/candidatures/base/faits/manuels.yml`) : retirer l'Éthiopie,
  entrée dans `carte.yml` le 28/12 (sinon comptée deux fois ; PR #29 a utilisé une copie corrigée).
- **Date de l'état des pays** : `carte.yml` reste datée du 26/12 (pas de remesure depuis) ; un état « au 29/12 »
  demande d'abord une remesure de la carte par roadmap.

## Plus tard

- Liens explorateur engendrés depuis `[modele] explorateur` des guides si le nombre de pays dépasse ~6 (option 2 de
  `plan-liens-explorateur.md`).
