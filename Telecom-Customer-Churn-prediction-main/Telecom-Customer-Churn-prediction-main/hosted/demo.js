"use strict";
const details = {"title":"Telecom churn prediction notebook","description":"Run two fixed fixtures through the executable browser example.","stages":["Customer features","preprocessing","classifier","churn result"],"scope":"This sample-data demo runs entirely in the browser. The upstream project is documented separately. A hosted prediction demo needs a reviewed model and approved synthetic input."};
const workflow = function telecom(variant) {
    const customer={tenure:variant?3:48,monthlyCharge:variant?97:64,monthToMonth:!!variant};
    const margin=-.2-.057*customer.tenure+.016*customer.monthlyCharge+1.15*Number(customer.monthToMonth);
    const risk=+(1/(1+Math.exp(-margin))).toFixed(3);
    return {customer,risk,review:risk>=.65};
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
