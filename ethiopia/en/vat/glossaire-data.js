// ppg-optimize v1 : glossaire des infobulles, externalisé (un téléchargement, mis en cache).
// Le JSON entre les bornes est identique, octet pour octet, au bloc inline retiré des pages.
// >>> glossaire-json
const SOCLE_GLOSSAIRE =
{
 "accounting-period": {
  "definition": "The period for which a registered person accounts for value added tax: one month if its turnover reaches 70,000,000 birr, one quarter otherwise (Proclamation No. 1157/2019, art. 2(1)).",
  "source": "Value Added Tax (Amendment) Proclamation No. 1157/2019, art. 2(1)",
  "terme": "Accounting period"
 },
 "excise-tax": {
  "definition": "Tax charged on excisable goods manufactured in or imported into Ethiopia and on excisable services supplied by a licensed person, at the rates of the First Schedule (Proclamation No. 1186/2020, art. 5).",
  "source": "Excise Tax Proclamation No. 1186/2020, art. 5(1)",
  "terme": "Excise tax"
 },
 "exempt-supply": {
  "definition": "A supply listed in Schedule 2 of Proclamation No. 1341/2024 that is outside the value added tax (art. 10).",
  "source": "Value Added Tax Proclamation No. 1341/2024, art. 10",
  "terme": "Exempt supply"
 },
 "registration-threshold": {
  "definition": "The amount of taxable supplies over twelve months, 2,000,000 birr or another amount set by directive, above which a person must register for value added tax (Proclamation No. 1341/2024, art. 12).",
  "source": "Value Added Tax Proclamation No. 1341/2024, art. 12",
  "terme": "Registration threshold"
 },
 "turnover-tax": {
  "definition": "Tax on the goods supplied and the services rendered by persons not registered for value added tax, levied on gross receipts (Proclamation No. 308/2002, art. 3 and 5); its Proclamation was repealed by the Income Tax (Amendment) Proclamation No. 1395/2025, applicable from 8 July 2025.",
  "source": "Turnover Tax Proclamation No. 308/2002, art. 3",
  "terme": "Turnover tax"
 },
 "value-added-tax": {
  "acronyme": "VAT",
  "definition": "Federal tax on consumption, charged at 15% of the value of each taxable transaction by a registered person, each import of goods other than an exempt import and each import of services (Proclamation No. 285/2002, art. 7(1)).",
  "source": "Value Added Tax Proclamation No. 285/2002, art. 7(1)",
  "terme": "Value added tax"
 },
 "vat-withholding": {
  "definition": "Payment of the tax to the Authority by the buyer instead of the seller, in the cases set by directive; since 2019 the buyer withholds 50% of the tax payable (Proclamation No. 609/2008, art. 7(5); No. 1157/2019, art. 2).",
  "source": "Value Added Tax (Amendment) Proclamation No. 609/2008, art. 7(5)",
  "terme": "Withholding of value added tax"
 },
 "zero-rated-supply": {
  "definition": "A taxable supply charged at a rate of zero percent; it remains taxable, and a supply that is both zero-rated and exempt is treated as zero-rated only (Proclamation No. 1341/2024, art. 8(2)(a) and 9).",
  "source": "Value Added Tax Proclamation No. 1341/2024, art. 8(2)(a)",
  "terme": "Zero-rated supply"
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
