// ppg-optimize v1 : glossaire des infobulles, externalisé (un téléchargement, mis en cache).
// Le JSON entre les bornes est identique, octet pour octet, au bloc inline retiré des pages.
// >>> glossaire-json
const SOCLE_GLOSSAIRE =
{
 "base-salary": {
  "definition": "The monthly salary of a grade on the federal civil service scale, rising by steps within the grade (Regulation No. 455/2019, annex).",
  "source": "Council of Ministers Federal Civil Servants Position Rating, Grading and Salary Scale Regulation No. 455/2019, annex",
  "terme": "Base salary"
 },
 "civil-service-salary-scale": {
  "definition": "The scale of base salaries by grade for the federal civil service, annexed to Council of Ministers Regulation No. 455/2019; grade I starts at 1,100 birr a month.",
  "source": "Council of Ministers Federal Civil Servants Position Rating, Grading and Salary Scale Regulation No. 455/2019, annex",
  "terme": "Civil service salary scale"
 },
 "exempt-income": {
  "definition": "Income exempt from tax under Schedule E of the Federal Income Tax Proclamation No. 979/2016; it is not part of employment income. The list includes, within limits, employer pension contributions and some allowances.",
  "source": "Federal Income Tax Proclamation No. 979/2016, art. 2(10) and 65",
  "terme": "Exempt income"
 },
 "minimum-wage": {
  "definition": "The lowest wage that may be paid to an employee; the Labour Proclamation No. 1156/2019 provides that a Wage Board revises minimum wages periodically but sets no amount (art. 55(2)).",
  "source": "Labour Proclamation No. 1156/2019, art. 55(2)",
  "terme": "Minimum wage"
 },
 "negarit-gazeta": {
  "definition": "The official gazette of the Federal Democratic Republic of Ethiopia, in which Proclamations and Regulations are published in Amharic and English.",
  "source": "Income Tax (Amendment) Proclamation No. 1395/2025, masthead",
  "terme": "Federal Negarit Gazette"
 },
 "pagumen": {
  "definition": "The short thirteenth month of the Ethiopian calendar; for the tax on employment income, its income is added to that of Nehassie and taxed as a single month.",
  "source": "Federal Income Tax Proclamation No. 979/2016, art. 10(4)",
  "terme": "Pagumen"
 },
 "per-diem": {
  "definition": "An allowance paid for lodging, food, drink and related expenses to an employee who travels more than 25 km outside the town of the regular workplace to perform the work.",
  "source": "Ministry of Finance Directive No. 200/2013 on the implementation of income exempt from income tax, art. 3(c)",
  "terme": "Per diem"
 },
 "schedule-a": {
  "definition": "The schedule of the Federal Income Tax Proclamation No. 979/2016 that taxes employment income, month by month, on the total income of the month, withheld by the employer.",
  "source": "Federal Income Tax Proclamation No. 979/2016, art. 10 and 11",
  "terme": "Schedule A"
 },
 "wage-board": {
  "definition": "Body of representatives of the Government, employees, trade unions and other stakeholders that is to revise minimum wages periodically; its powers are left to a Council of Ministers Regulation (Labour Proclamation No. 1156/2019, art. 55(2)).",
  "source": "Labour Proclamation No. 1156/2019, art. 55(2)",
  "terme": "Wage Board"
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
