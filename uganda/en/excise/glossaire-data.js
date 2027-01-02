// ppg-optimize v1 : glossaire des infobulles, externalisé (un téléchargement, mis en cache).
// Le JSON entre les bornes est identique, octet pour octet, au bloc inline retiré des pages.
// >>> glossaire-json
const SOCLE_GLOSSAIRE =
{
 "excise-duty": {
  "definition": "A tax on the goods and services listed in Schedule 2 of the Excise Duty Act 2014, charged at the amount per unit or the percentage of value written against each item.",
  "source": "Excise Duty Act, 2014 (Act 11 of 2014), s. 4; Schedule 2",
  "terme": "Excise duty"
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
