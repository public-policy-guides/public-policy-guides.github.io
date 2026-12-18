# public-policy-guides.github.io

Portal of the [Public Policy Guides](https://public-policy-guides.github.io/): a global page listing the
countries covered (`index.html`, in English) and one page per country (`countries/<country>/`), written in the
languages of its guide (first language in `index.html`, the others in `<lang>.html`), with links to the guide,
the Public Policy Lab (when there is one) and the repository. Plain HTML, served by GitHub Pages from `main`;
mirrored daily on tax-benefit.org.

Look and feel: the same as the guides' home pages. `assets/guide.css` (Bootstrap “cosmo” compiled by Quarto,
colour `#1b6b4f`) and `assets/polices/` (Source Sans Pro) are copies of a guide's stylesheet and fonts;
`assets/portail.css` holds the rules of the guides' home pages (`.objet-precis`, `.sommaire-parties`,
`.lien-langue`, `.etiquette-compte`) and a few rules of the portal.

To add or update a country: edit `index.html` and the country's pages (one per guide language), then check
every language page links to the others.
