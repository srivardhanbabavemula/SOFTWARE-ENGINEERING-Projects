"use strict";
const details = {"title":"Azure warehouse implementation assets","description":"Run two fixed fixtures through the executable browser example.","stages":["Source storage","Data Factory orchestration","Synapse dimensions and facts"],"scope":"This sample-data demo runs entirely in the browser. The upstream project is documented separately. Live deployment needs an authorized Azure subscription and a sample data source."};
const workflow = function warehouse(variant) {
    const raw = [{id:" C01 ",amount:"120"},{id:"C02",amount:"85"},
      {id:"C01",amount:variant?"-5":"60"}];
    const clean=raw.map(row=>({id:row.id.trim(),amount:Number(row.amount)}));
    const facts=clean.filter(row=>row.amount>=0);
    const customers=[...new Set(facts.map(row=>row.id))];
    return {extracted:raw.length,rejected:clean.length-facts.length,customers,facts};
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
