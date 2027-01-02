// ppg-optimize v1 : glossaire des infobulles, externalisé (un téléchargement, mis en cache).
// Le JSON entre les bornes est identique, octet pour octet, au bloc inline retiré des pages.
// >>> glossaire-json
const SOCLE_GLOSSAIRE =
{
 "category-of-taxpayer": {
  "definition": "The class, set by annual turnover, that decides how a business is taxed and what books it keeps: since 8 July 2025, category A for bodies and for persons with a turnover of 2,000,000 birr or more, category B for the others; until then, also a category C of the smallest businesses.",
  "source": "Income Tax (Amendment) Proclamation No. 1395/2025, art. 2(2)",
  "terme": "Category of taxpayer"
 },
 "minimum-alternative-tax": {
  "acronyme": "MAT",
  "definition": "A minimum of 2.5% of turnover (of net banking income for banks, of gross premiums for insurers), due from 8 July 2025 when the tax on business profits is lower, and reduced by the business income tax paid.",
  "source": "Income Tax (Amendment) Proclamation No. 1395/2025, art. 2(11), new art. 23",
  "terme": "Minimum alternative tax"
 },
 "schedule-c": {
  "definition": "The schedule of the income tax that taxes business income each tax year: 30% of the taxable business income of a body, and a progressive annual schedule for an individual.",
  "source": "Federal Income Tax Proclamation No. 979/2016, art. 18 and 19",
  "terme": "Schedule C"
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
