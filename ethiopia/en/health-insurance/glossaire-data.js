// ppg-optimize v1 : glossaire des infobulles, externalisé (un téléchargement, mis en cache).
// Le JSON entre les bornes est identique, octet pour octet, au bloc inline retiré des pages.
// >>> glossaire-json
const SOCLE_GLOSSAIRE =
{
 "community-based-health-insurance": {
  "acronyme": "CBHI",
  "definition": "The non-profit health insurance of the informal sector, that is of everyone not covered by social health insurance; membership is by household, renewed each year, against an annual contribution matched by public subsidies.",
  "source": "Community Based Health Insurance Proclamation No. 1273/2022, art. 2(1)-(2), 13 and 15",
  "terme": "Community-based health insurance"
 },
 "general-subsidy": {
  "definition": "The annual subsidy of the federal government to community-based health insurance, equal to 25% of the total annual contribution.",
  "source": "Community Based Health Insurance Proclamation No. 1273/2022, art. 2(19) and 15(3)-(4)",
  "terme": "General subsidy"
 },
 "indigent": {
  "definition": "A household head or person whom the woreda administration finds unable to afford the annual community-based health insurance contribution, according to income criteria.",
  "source": "Community Based Health Insurance Proclamation No. 1273/2022, art. 2(11)",
  "terme": "Indigent"
 },
 "negarit-gazeta": {
  "definition": "The official gazette of the Federal Democratic Republic of Ethiopia, in which Proclamations and Regulations are published in Amharic and English.",
  "source": "Income Tax (Amendment) Proclamation No. 1395/2025, masthead",
  "terme": "Federal Negarit Gazette"
 },
 "social-health-insurance": {
  "acronyme": "SHI",
  "definition": "The health insurance scheme of employees (of public offices, public enterprises and employers of at least ten employees) and of pensioners, financed by equal percentage contributions of employee and employer on the salary, and by contributions of pensioners matched by the government.",
  "source": "Social Health Insurance Proclamation No. 690/2010, art. 2(1)-(3), 5 and 9",
  "terme": "Social health insurance"
 },
 "targeted-subsidy": {
  "definition": "The annual community-based health insurance contribution paid by the regional government, the woreda administration or both on behalf of indigent households.",
  "source": "Community Based Health Insurance Proclamation No. 1273/2022, art. 2(18) and 15(5)",
  "terme": "Targeted subsidy"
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
