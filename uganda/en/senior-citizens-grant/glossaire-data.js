// ppg-optimize v1 : glossaire des infobulles, externalisé (un téléchargement, mis en cache).
// Le JSON entre les bornes est identique, octet pour octet, au bloc inline retiré des pages.
// >>> glossaire-json
const SOCLE_GLOSSAIRE =
{
 "sage": {
  "acronyme": "SAGE",
  "definition": "The social assistance programme of the Ministry of Gender, Labour and Social Development of which the Senior Citizens' Grant is the main component; implemented since 2010 under the Expanding Social Protection programme, with first pilot payments in 2011.",
  "source": "Investing in Social Protection in Uganda: The case for the expansion of the Senior Citizens' Grant, p. 2",
  "terme": "Social Assistance Grants for Empowerment"
 },
 "senior-citizens-grant": {
  "acronyme": "SCG",
  "definition": "A monthly cash grant paid by the Government to older citizens who have reached the age of eligibility (80 nationally since the roll-out of 2019/20, 65 in the pilot districts), without contribution or means test; 25,000 shillings a month per person, paid every two months.",
  "source": "Investing in Social Protection in Uganda: The case for the expansion of the Senior Citizens' Grant, pp. 2-3",
  "terme": "Senior Citizens' Grant"
 },
 "unconditional-cash-transfer": {
  "definition": "A payment of money to an eligible person that imposes no condition on the use of the money or on the behaviour of the beneficiary, such as the Senior Citizens' Grant.",
  "source": "Investing in Social Protection in Uganda: The case for the expansion of the Senior Citizens' Grant, p. 2",
  "terme": "Unconditional cash transfer"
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
