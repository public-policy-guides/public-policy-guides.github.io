// ppg-optimize v1 : glossaire des infobulles, externalisé (un téléchargement, mis en cache).
// Le JSON entre les bornes est identique, octet pour octet, au bloc inline retiré des pages.
// >>> glossaire-json
const SOCLE_GLOSSAIRE =
{
 "cash-first": {
  "definition": "The principle by which the programme gives priority to cash over food as the form of the transfer (Programme Implementation Manual 2014, p. 4-1).",
  "source": "Productive Safety Net Programme Phase IV: Programme Implementation Manual (Version 1.0), sec. 4.2.1, p. 4-1",
  "terme": "Cash first"
 },
 "core-caseload": {
  "definition": "Under the fifth phase, the 7.9 million clients of the programme in 408 woredas, as distinct from the scalable support of 3.8 million more people a year on average in response to shocks (general manual 2020, \"Scale and Scope\").",
  "source": "Productive Safety Net Programme 5: Operations Manual, Volume 1, General Programme Implementation Manual, sec. \"Scale and Scope\"",
  "terme": "Core caseload"
 },
 "household-cap": {
  "definition": "The limit on the transfer of a household: \"transfers will only be provided for up to five household members\" (Programme Implementation Manual 2014, p. 3-8).",
  "source": "Productive Safety Net Programme Phase IV: Programme Implementation Manual (Version 1.0), p. 3-8",
  "terme": "Household cap"
 },
 "permanent-direct-support": {
  "acronyme": "PDS",
  "definition": "Unconditional transfer, paid twelve months a year, to a household with no member able to do public works (Programme Implementation Manual 2014, sec. 3.5 and p. 2-1).",
  "source": "Productive Safety Net Programme Phase IV: Programme Implementation Manual (Version 1.0), sec. 3.5, p. 3-7",
  "terme": "Permanent direct support"
 },
 "psnp": {
  "acronyme": "PSNP",
  "definition": "Ethiopia's rural safety net, launched in 2005, which gives food and/or cash transfers to food-insecure households in chronically food-insecure woredas (Programme Implementation Manual 2014, sec. 2.1).",
  "source": "Productive Safety Net Programme Phase IV: Programme Implementation Manual (Version 1.0), sec. 2.1, p. 2-1",
  "terme": "Productive Safety Net Programme"
 },
 "public-works": {
  "acronyme": "PW",
  "definition": "Community projects on which the able-bodied adults of a household work, in exchange for the transfer, six months of the year; the member must be above 16 (Programme Implementation Manual 2014, sec. 3.5 and p. 2-1).",
  "source": "Productive Safety Net Programme Phase IV: Programme Implementation Manual (Version 1.0), sec. 3.5, p. 3-7",
  "terme": "Public works"
 },
 "temporary-direct-support": {
  "acronyme": "TDS",
  "definition": "Unconditional transfer to pregnant and breastfeeding women, who move from public works until their child is one year old (Programme Implementation Manual 2014, sec. 3.5).",
  "source": "Productive Safety Net Programme Phase IV: Programme Implementation Manual (Version 1.0), sec. 3.5, p. 3-7",
  "terme": "Temporary direct support"
 },
 "upsnp": {
  "acronyme": "UPSNP",
  "definition": "The urban programme created in 2016 on the design of the rural safety net, serving over 600,000 urban poor (World Bank appraisal report, para. 9).",
  "source": "Project Appraisal Document on a proposed grant to the Federal Democratic Republic of Ethiopia for an Urban Productive Safety Net and Jobs Project (Report No. PAD3553), para. 9",
  "terme": "Urban Productive Safety Net Programme"
 },
 "wage-rate": {
  "definition": "The daily rate of the cash transfer, calculated from the cost of buying 3 kg of cereal and 0.8 kg of pulses a day; it varies by woreda and is adjusted annually (Programme Implementation Manual 2014, sec. 4.4.1 and p. 3-8).",
  "source": "Productive Safety Net Programme Phase IV: Programme Implementation Manual (Version 1.0), sec. 4.4.1, p. 4-5",
  "terme": "Wage rate"
 },
 "woreda": {
  "definition": "The district in which the programme operates; the chronically food-insecure woredas, where it began, are those that received food aid annually before 2005 (Programme Implementation Manual 2014, sec. 2.1).",
  "source": "Productive Safety Net Programme Phase IV: Programme Implementation Manual (Version 1.0), sec. 2.1, p. 2-1",
  "terme": "Woreda"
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
