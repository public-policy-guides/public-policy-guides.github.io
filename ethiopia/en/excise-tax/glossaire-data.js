// ppg-optimize v1 : glossaire des infobulles, externalisé (un téléchargement, mis en cache).
// Le JSON entre les bornes est identique, octet pour octet, au bloc inline retiré des pages.
// >>> glossaire-json
const SOCLE_GLOSSAIRE =
{
 "ad-valorem-rate": {
  "definition": "An excise rate expressed as a percentage of the excisable value of the good, as opposed to a specific rate; the only kind of rate in the Proclamation of 2002.",
  "source": "Excise Tax Proclamation No. 1186/2020, art. 10(2), First Schedule",
  "terme": "Ad valorem rate"
 },
 "cost-of-production": {
  "definition": "Under the repealed Excise Tax Proclamation No. 307/2002, the base of the tax on goods made in Ethiopia: direct labour and raw material cost, cost of indirect inputs and overhead costs, excluding depreciation of machinery.",
  "source": "Excise Tax Proclamation No. 307/2002, art. 2(8)",
  "terme": "Cost of production"
 },
 "ex-factory-selling-price": {
  "definition": "The base of the excise tax on goods made in Ethiopia: the price paid by the purchaser where the manufacturer sells in an arm's length transaction, and otherwise the open market value of the goods when they leave the factory (art. 9(3) and 11).",
  "source": "Excise Tax Proclamation No. 1186/2020, art. 11(1)",
  "terme": "Ex-factory selling price"
 },
 "excisable-goods": {
  "definition": "The goods specified in Part I of the First Schedule to the Excise Tax Proclamation No. 1186/2020 (art. 2(7)).",
  "source": "Excise Tax Proclamation No. 1186/2020, art. 2(7)",
  "terme": "Excisable goods"
 },
 "excisable-services": {
  "definition": "The services specified in Part II of the First Schedule to the Excise Tax Proclamation No. 1186/2020 (art. 2(8)).",
  "source": "Excise Tax Proclamation No. 1186/2020, art. 2(8)",
  "terme": "Excisable services"
 },
 "excise-stamp": {
  "definition": "A mark or an object affixed on excisable goods to indicate that the excise tax has been paid on them (art. 2(16); the goods concerned are set by directive under art. 29).",
  "source": "Excise Tax Proclamation No. 1186/2020, art. 2(16)",
  "terme": "Excise stamp"
 },
 "excise-tax": {
  "definition": "Tax charged on excisable goods manufactured in or imported into Ethiopia and on excisable services supplied by a licensed person, at the rates of the First Schedule (Proclamation No. 1186/2020, art. 5).",
  "source": "Excise Tax Proclamation No. 1186/2020, art. 5(1)",
  "terme": "Excise tax"
 },
 "licensed-manufacturer": {
  "definition": "A person licensed to manufacture excisable goods (Proclamation No. 1186/2020, art. 2(20); the licence is required by art. 15).",
  "source": "Excise Tax Proclamation No. 1186/2020, art. 2(20)",
  "terme": "Licensed manufacturer"
 },
 "negarit-gazeta": {
  "definition": "The official gazette of the Federal Democratic Republic of Ethiopia, in which Proclamations and Regulations are published in Amharic and English.",
  "source": "Income Tax (Amendment) Proclamation No. 1395/2025, masthead",
  "terme": "Federal Negarit Gazette"
 },
 "new-vehicle": {
  "definition": "A vehicle not used beyond a set age and mileage since its year of manufacture, including vehicles imported in knocked-down form for local assembly; for built-up vehicles of certain tariff headings, at most three calendar years and 4,000 km driven abroad (art. 2(24) as inserted in 2023).",
  "source": "Excise Tax (Amendment) Proclamation No. 1287/2023, art. 2(1), inserting art. 2(24)",
  "terme": "New vehicle"
 },
 "specific-rate": {
  "definition": "An excise rate fixed in birr per unit of quantity (litre, kilogram or pack) rather than as a percentage of value; the Authority adjusts it at least once a year for inflation (art. 10(2)).",
  "source": "Excise Tax Proclamation No. 1186/2020, art. 10(2), 12",
  "terme": "Specific rate"
 },
 "turnover-tax": {
  "definition": "Tax on the goods supplied and the services rendered by persons not registered for value added tax, levied on gross receipts (Proclamation No. 308/2002, art. 3 and 5); its Proclamation was repealed by the Income Tax (Amendment) Proclamation No. 1395/2025, applicable from 8 July 2025.",
  "source": "Turnover Tax Proclamation No. 308/2002, art. 3",
  "terme": "Turnover tax"
 },
 "used-vehicle": {
  "definition": "Any vehicle that is not a new vehicle; its age is counted from its manufacturing calendar year to the calendar year of its arrival at the Ethiopian customs territory (art. 2(25) as inserted in 2023).",
  "source": "Excise Tax (Amendment) Proclamation No. 1287/2023, art. 2(1), inserting art. 2(25)",
  "terme": "Used vehicle"
 },
 "value-added-tax": {
  "acronyme": "VAT",
  "definition": "Federal tax on consumption, charged at 15% of the value of each taxable transaction by a registered person, each import of goods other than an exempt import and each import of services (Proclamation No. 285/2002, art. 7(1)).",
  "source": "Value Added Tax Proclamation No. 285/2002, art. 7(1)",
  "terme": "Value added tax"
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
