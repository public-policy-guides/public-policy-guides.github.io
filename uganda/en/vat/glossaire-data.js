// ppg-optimize v1 : glossaire des infobulles, externalisé (un téléchargement, mis en cache).
// Le JSON entre les bornes est identique, octet pour octet, au bloc inline retiré des pages.
// >>> glossaire-json
const SOCLE_GLOSSAIRE =
{
 "exempt-supply": {
  "definition": "A supply of goods or services listed in Schedule 3 of the Value Added Tax Act (formerly the Second Schedule), on which no tax is charged and for which no credit for input tax is allowed.",
  "source": "Value Added Tax Act, Chapter 344, s. 19(1); Schedule 3",
  "terme": "Exempt supply"
 },
 "input-tax": {
  "definition": "The value added tax charged on the goods and services that a registered person buys for the purposes of its business, which section 28(1) of the Value Added Tax Act allows it to deduct from the tax collected on its sales.",
  "source": "Value Added Tax Act, Chapter 344, s. 28(1)",
  "terme": "Input tax"
 },
 "registration-threshold": {
  "definition": "The annual value of taxable supplies, net of tax, written in section 7(2) of the Value Added Tax Act, above which a person must register for value added tax; registration is due when the supplies of three calendar months exceed, or are expected to exceed, one-quarter of it.",
  "source": "Value Added Tax Act, Chapter 344, s. 7(1)-(2)",
  "terme": "Registration threshold"
 },
 "zero-rated-supply": {
  "definition": "A taxable supply listed in Schedule 4 of the Value Added Tax Act (formerly the Third Schedule), on which the rate of tax is zero; the supplier charges no tax but keeps the credit for the input tax borne on its purchases.",
  "source": "Value Added Tax Act, Chapter 344, s. 24(4); Schedule 4",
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
