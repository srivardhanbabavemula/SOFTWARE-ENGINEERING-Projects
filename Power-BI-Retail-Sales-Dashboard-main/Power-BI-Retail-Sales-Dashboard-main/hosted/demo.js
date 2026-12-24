"use strict";
const details = {"title":"Power BI retail sales report","description":"Run two fixed fixtures through the executable browser example.","stages":["Retail sales data","model and measures","Power BI visuals"],"scope":"This sample-data demo runs entirely in the browser. The upstream project is documented separately. Use Power BI Service with an authorized workspace or a sanitized browser export."};
const workflow = function retailSales(variant) {
    const orders = [{region:"West",sales:240,cost:180},{region:"East",sales:180,cost:90},
      {region:"West",sales:variant ? 330 : 120,cost:70}];
    const selected = orders.filter(row=>row.region === (variant ? "East" : "West"));
    const sales = selected.reduce((sum,row)=>sum+row.sales,0);
    const profit = selected.reduce((sum,row)=>sum+row.sales-row.cost,0);
    return {region:variant ? "East" : "West", rows:selected.length,sales,profit,marginPercent:+(100*profit/sales).toFixed(1)};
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
