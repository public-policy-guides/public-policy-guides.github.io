# Backlog du portail

Tenu à jour à chaque point d'arrêt. Une entrée faite sort de la liste (trace dans la PR qui la ferme).

## Prêt

(rien)

## En attente (autre dépôt ou feu vert de l'auteur)

- **Lab RDC sur la page pays** (02/01/2027) — **attend le feu vert de l'auteur** (roadmap, option b) :
  `https://lab-dr-congo.tax-benefit.org/` (200, cas types sans microdonnées, sans compte) n'est pas lié depuis
  `countries/dr-congo/`. Question à lui poser avec celle des labs publics : distingue-t-il les labs « pays » (un par
  pays, comme le Maroc, déjà lié) des doublons « -public » (TN, SN, ML, CI, PY) ? Si oui, le lab RDC se lie comme le
  Maroc ; sinon il attend avec les labs publics.
- **Labs publics sur les pages pays** (01/01/2027) — **attend le feu vert de l'auteur** (labs jugés encore expérimentaux, 31/12 ; pas plus de visibilité que le bloc d'état) : `carte.yml` déclare `liens.lab_public` pour TN, SN, ML, CI, PY
  (`lab-<pays>-public.tax-benefit.org`, 200 le 01/01) ; le bloc `etat-pays` les lie (#42), pas les pages
  `countries/*`. Ajouter une entrée « Lab public (sans compte, sans données) » après le Lab, dans chaque langue de
  page, et sur la ligne du pays dans `index.qmd`.
- **Paraguay : déclarer `[modele] explorateur`** dans `paraguay/socle.toml` (absent le 29/12), avec
  `prefixes_langue` (`/es`, `/en`). Idem SN/ML/CI (liens publiés au portail le 30/12, EXP-02). Backlog du guide concerné.

## Plus tard

- **Pages ai-policy** : à la prochaine montée de ppg-core (≥ 8b7de61, core#429), régénérer `ai-policy.qmd` et
  `ai-policy.fr.qmd` par `uv run ppg-structure --page ai-policy --lang en|fr` ; le texte doit coïncider avec la
  correction de #35 (à un retour à la ligne près). Contrôle : `ppg-acceptance` (jargon interne) vert.

- Liens explorateur engendrés depuis `[modele] explorateur` des guides si le nombre de pays dépasse ~6 (option 2 de
  `plan-liens-explorateur.md`).
