// ppg-optimize v1 : glossaire des infobulles, externalisé (un téléchargement, mis en cache).
// Le JSON entre les bornes est identique, octet pour octet, au bloc inline retiré des pages.
// >>> glossaire-json
const SOCLE_GLOSSAIRE =
{
 "das": {
  "acronyme": "DAS",
  "definition": "Droit qui s'ajoute aux droits d'accises sur des produits désignés, à un taux fixé par arrêté du ministre des Finances, en pourcentage de la valeur ou en montant fixe.",
  "source": "Ordonnance-loi n° 18/002 du 13 mars 2018 portant Code des accises, art. 57 à 60",
  "terme": "Droit d'accises spécial"
 },
 "ica": {
  "acronyme": "ICA",
  "definition": "Impôt sur les ventes régi par l'ordonnance-loi n° 69/058 du 5 décembre 1969, abrogé et remplacé par la taxe sur la valeur ajoutée au 1er janvier 2012.",
  "source": "Code des impôts, mis à jour au 10 juillet 2023, ord.-loi n° 10/001, art. 77",
  "terme": "Impôt sur le chiffre d'affaires"
 },
 "pmff": {
  "acronyme": "PMFF",
  "definition": "Prix de référence des produits pétroliers à la frontière, fixé par arrêté, sur lequel sont assis les droits d'accises sur les carburants.",
  "source": "Loi n° 010/03 du 18 mars 2003 portant modification de l'ordonnance-loi n° 68/010 du 6 janvier 1968 relative aux droits d'accises et de consommation et au régime des boissons alcooliques, art. 1er",
  "terme": "Prix moyen frontière fiscal"
 },
 "tva": {
  "acronyme": "TVA",
  "definition": "Impôt général sur la consommation institué par l'ordonnance-loi n° 10/001 du 20 août 2010, appliqué depuis le 1er janvier 2012 ; l'assujetti déduit la taxe payée sur ses achats de celle qu'il facture.",
  "source": "Code des impôts, mis à jour au 10 juillet 2023, ord.-loi n° 10/001, art. 1er",
  "terme": "Taxe sur la valeur ajoutée"
 }
}
;
// <<< glossaire-json
(function () {
  if (document.getElementById("glossaire-infobulles")) return;
  const bloc = document.createElement("script");
  bloc.type = "application/json";
  bloc.id = "glossaire-infobulles";
  bloc.textContent = JSON.stringify(SOCLE_GLOSSAIRE);
  document.head.appendChild(bloc);
})();
