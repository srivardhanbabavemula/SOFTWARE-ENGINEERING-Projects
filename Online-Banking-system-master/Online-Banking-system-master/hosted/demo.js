"use strict";
const details = {"title":"PHP and MySQL banking demonstration","description":"Run two fixed fixtures through the executable browser example.","stages":["Browser","PHP role-specific application","MySQL schema"],"scope":"This sample-data demo runs entirely in the browser. The upstream project is documented separately. Public hosting requires remediation of legacy authentication and data handling. The original banking database should stay isolated."};
const workflow = function banking(variant) {
    const balances = {savings:10000, checking:2500};
    const cents = variant ? 14000 : 3500;
    const completed = cents <= balances.savings;
    if(completed){ balances.savings -= cents; balances.checking += cents; }
    return {requestedCents:cents, status:completed ? "Posted" : "Insufficient funds",
      endingBalancesCents:balances, totalCents:balances.savings+balances.checking};
  };
document.title = details.title;
const element = id => document.getElementById(id);
for (const id of ["title","description","scope"]) element(id).textContent = details[id];
for (const stage of details.stages) {
  const item = document.createElement("li");
  item.textContent = stage;
  element("flow").append(item);
}
element("code").textContent = workflow.toString();
const buttons = Array.from(document.querySelectorAll("[data-variant]"));
for (const button of buttons) {
  button.addEventListener("click", () => {
    for (const choice of buttons) choice.setAttribute("aria-pressed", String(choice === button));
    element("result").textContent = JSON.stringify(workflow(Number(button.dataset.variant)), null, 2);
  });
}
