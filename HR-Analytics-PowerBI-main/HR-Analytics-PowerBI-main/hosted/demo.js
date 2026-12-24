"use strict";
const details = {"title":"HR analytics Power BI report","description":"Run two fixed fixtures through the executable browser example.","stages":["HR input","Power Query and semantic model","Power BI report"],"scope":"This sample-data demo runs entirely in the browser. The upstream project is documented separately. Requires a Power BI workspace or a sanitized sample export for browser sharing."};
const workflow = function hr(variant) {
    const people = [["Sales",true],["Sales",false],["Sales",variant===1],["Ops",false],["Ops",false]];
    const output = {};
    for (const [department,left] of people) {
      const group = output[department] ??= {staff:0, departures:0, attrition:0};
      group.staff++; group.departures += Number(left);
      group.attrition = +(100 * group.departures / group.staff).toFixed(1);
    }
    return {departments:output};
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
