// ppg-optimize v1 : glossaire des infobulles, externalisé (un téléchargement, mis en cache).
// Le JSON entre les bornes est identique, octet pour octet, au bloc inline retiré des pages.
// >>> glossaire-json
const SOCLE_GLOSSAIRE =
{
 "nssf": {
  "acronyme": "NSSF",
  "definition": "The provident fund of Ugandan employees, created in 1985, financed by a standard contribution of 15% of monthly wages, of which the employer may deduct 5% from the employee.",
  "source": "National Social Security Fund Act, Chapter 230, s. 10 and 11",
  "terme": "National Social Security Fund"
 },
 "pensionable-office": {
  "definition": "A public service post whose holder earns a pension under the Pensions Act, paid by the Government without contribution, until the Public Service Pension Fund Act 2025 replaces it with a contributory fund.",
  "source": "Pensions Act, Chapter 286, First Schedule, reg. 4",
  "terme": "Pensionable office"
 },
 "retirement-fund": {
  "definition": "In the Income Tax Act, a category of fund that includes a provident fund such as the National Social Security Fund; the employee's contributions to it are not deductible from chargeable income.",
  "source": "Income Tax Act, Chapter 338, s. 2",
  "terme": "Retirement fund"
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
