"use strict";
const details = {"title":"Healthcare KPI SQL and reporting assets","description":"Run two fixed fixtures through the executable browser example.","stages":["Healthcare sample data","SQL aggregations","KPI report"],"scope":"This sample-data demo runs entirely in the browser. The upstream project is documented separately. Avoid publishing healthcare records. Use an approved synthetic fixture."};
const workflow = function healthcare(variant) {
    const encounters = [{wait:15,returnWithin30:false},{wait:27,returnWithin30:true},
      {wait:variant ? 48 : 18,returnWithin30:false},{wait:20,returnWithin30:!!variant}];
    const wait = encounters.reduce((sum,row)=>sum+row.wait,0);
    const readmissions = encounters.filter(row=>row.returnWithin30).length;
    return {encounters:encounters.length, meanWaitMinutes:wait/encounters.length,
      readmissionPercent:100*readmissions/encounters.length};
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
