"use strict";
const details = {"title":"Retail warehouse and Power BI reporting assets","description":"Run two fixed fixtures through the executable browser example.","stages":["Retail source data","warehouse model","Power BI report"],"scope":"This sample-data demo runs entirely in the browser. The upstream project is documented separately. Hosted refresh and sharing require an approved data source and report workspace."};
const workflow = function bicycles(variant) {
    const products = {11:{type:"Mountain",price:450},12:{type:"Road",price:600}};
    const facts = [{product:11,units:3},{product:12,units:4},{product:11,units:variant?4:1}];
    const revenue = {};
    for(const fact of facts){
      const product=products[fact.product];
      revenue[product.type]=(revenue[product.type]??0)+product.price*fact.units;
    }
    return {dimensionRows:Object.keys(products).length,factRows:facts.length,revenue};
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
