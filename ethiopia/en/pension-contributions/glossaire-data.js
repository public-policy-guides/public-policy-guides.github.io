// ppg-optimize v1 : glossaire des infobulles, externalisé (un téléchargement, mis en cache).
// Le JSON entre les bornes est identique, octet pour octet, au bloc inline retiré des pages.
// >>> glossaire-json
const SOCLE_GLOSSAIRE =
{
 "negarit-gazeta": {
  "definition": "The official gazette of the Federal Democratic Republic of Ethiopia, in which Proclamations and Regulations are published in Amharic and English.",
  "source": "Income Tax (Amendment) Proclamation No. 1395/2025, masthead",
  "terme": "Federal Negarit Gazette"
 },
 "pension-fund": {
  "definition": "A fund established to collect pension contributions and pay benefits under the pension Proclamations; the public servants' scheme has one fund for the civil service and one for the military and the police.",
  "source": "Public Servants' Pension Proclamation No. 714/2011, art. 2(19)",
  "terme": "Pension fund"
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
