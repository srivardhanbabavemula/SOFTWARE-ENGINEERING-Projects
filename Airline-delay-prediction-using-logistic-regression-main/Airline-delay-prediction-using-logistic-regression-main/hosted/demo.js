"use strict";
const details = {"title":"Notebook for flight-delay classification","description":"Run two fixed fixtures through the executable browser example.","stages":["Flight data","feature preparation","logistic regression","evaluation"],"scope":"This sample-data demo runs entirely in the browser. The upstream project is documented separately. Use generated or duly licensed flight records for a hosted prediction demo."};
const workflow = function airline(variant) {
    const flight = {lateInbound: variant ? 45 : 3, visibility: variant ? 2 : 10, peak: variant};
    const margin = -2.5 + .09 * flight.lateInbound - .13 * flight.visibility + .4 * flight.peak;
    const probability = +(1 / (1 + Math.exp(-margin))).toFixed(3);
    return {flight, probability, prediction: probability >= .5 ? "Delayed" : "On time"};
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
