"use strict";
const details = {"title":"Graph fraud classification experiments and a browser graph view","description":"Run two fixed fixtures through the executable browser example.","stages":["Transaction features","graph representation","classification","graph visualization"],"scope":"This sample-data demo runs entirely in the browser. The upstream project is documented separately. Use an approved synthetic graph and validate any visualization data before hosting."};
const workflow = function graphFraud(variant) {
    const edges = [["A","Phone 1"],["B","Phone 1"],["C","Phone 2"],["C","Phone 3"]];
    if (variant) edges.push(["D","Phone 1"],["E","Phone 1"]);
    const degrees = {};
    for (const [, device] of edges) degrees[device] = (degrees[device] ?? 0) + 1;
    return {edges, degrees, reviewDevices: Object.keys(degrees).filter(device=>degrees[device]>=3)};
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
