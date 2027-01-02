// ppg-optimize v1 : glossaire des infobulles, externalisé (un téléchargement, mis en cache).
// Le JSON entre les bornes est identique, octet pour octet, au bloc inline retiré des pages.
// >>> glossaire-json
const SOCLE_GLOSSAIRE =
{
 "local-service-tax": {
  "acronyme": "LST",
  "definition": "A local tax levied by district and urban councils on persons in gainful employment, the self-employed and traders; for employees, a fixed annual amount by bracket of monthly income, withheld by the employer in four instalments from July to October.",
  "source": "Local Governments (Amendment) (No. 2) Act, 2008 (Act 8 of 2008), s. 1 and 2",
  "terme": "Local Service Tax"
 },
 "nssf": {
  "acronyme": "NSSF",
  "definition": "The provident fund of Ugandan employees, created in 1985, financed by a standard contribution of 15% of monthly wages, of which the employer may deduct 5% from the employee.",
  "source": "National Social Security Fund Act, Chapter 230, s. 10 and 11",
  "terme": "National Social Security Fund"
 },
 "paye": {
  "acronyme": "PAYE",
  "definition": "The withholding of income tax by the employer from each payment of employment income, under section 126 of the Income Tax Act.",
  "source": "Income Tax Act, Chapter 338, s. 126",
  "terme": "Pay as you earn"
 },
 "retirement-fund": {
  "definition": "In the Income Tax Act, a category of fund that includes a provident fund such as the National Social Security Fund; the employee's contributions to it are not deductible from chargeable income.",
  "source": "Income Tax Act, Chapter 338, s. 2",
  "terme": "Retirement fund"
 },
 "year-of-income": {
  "definition": "The period of twelve months ending on 30 June for which income tax is assessed; the finance Acts take effect on its first day, 1 July.",
  "source": "Income Tax Act, Chapter 338, s. 2",
  "terme": "Year of income"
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
