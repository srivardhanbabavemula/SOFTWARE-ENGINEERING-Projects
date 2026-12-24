"use strict";
const details = {"title":"Desktop intent chatbot","description":"Run two fixed fixtures through the executable browser example.","stages":["Intent examples","classifier training","saved artifacts","desktop chatbot"],"scope":"This sample-data demo runs entirely in the browser. The upstream project is documented separately. Host inference behind a web adapter if the trained artifacts and input contract are available."};
const workflow = function enterpriseChat(variant) {
    const utterance = variant ? "How do I change my password?" : "Hello, good morning";
    const intents = {greeting:["hello","morning"], password:["password","change"], hours:["hours","open"]};
    const tokens = utterance.toLowerCase().match(/[a-z]+/g);
    const ranked = Object.entries(intents).map(([intent, words]) =>
      [intent, words.filter(word => tokens.includes(word)).length]).sort((a,b)=>b[1]-a[1]);
    return {utterance, intent: ranked[0][0], matchedTerms: ranked[0][1],
      reply: ranked[0][0] === "password" ? "Open your account settings to request a reset." : "Hello. How can I help?"};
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
