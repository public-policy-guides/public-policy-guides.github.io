# public-policy-guides.github.io

Portal of the [Public Policy Guides](https://public-policy-guides.github.io/): a global page listing the
countries covered (`index.qmd`, in English) and one page per country (`countries/<country>/`), written in the
languages of its guide (first language in `index.qmd`, the others in `<lang>.qmd`; Arabic right-to-left), with
links to the guide, the Public Policy Lab (when there is one) and the repository. Mirrored daily on
tax-benefit.org from the `site` branch: the CI force-pushes the rendered site there as a single commit (flat
history; the mirror runs `git fetch --depth 1` and builds nothing).

A Quarto site with the guides' look and feel, taken from socle-socio-fiscal (not copied): theme
`[cosmo, socle:theme]`, right-to-left layout `socle:rtl`, style of the guides' home pages. The CI
(`.github/workflows/pages.yml`) deposits these `_socle_*` files (`scripts/deposer_socle.py`), renders, self-hosts the
fonts (`ppg-optimize --steps polices`), runs `ppg-acceptance` and deploys to GitHub Pages.

Local preview:

```bash
uv sync
uv run python scripts/deposer_socle.py
quarto preview
```

To add or update a country: edit `index.qmd` and the country's pages (one per guide language), and check every
language page links to the others. Portal-only rules: `portail.css`.
