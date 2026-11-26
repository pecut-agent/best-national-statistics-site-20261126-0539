import { overviewView, economyView, peopleView, sourcesView } from "./render.js";

const state = { range: "all" };
const view = document.getElementById("view");
const navLinks = document.querySelectorAll(".main-nav a");

function routeName() {
  const hash = window.location.hash.replace(/^#\/?/, "");
  return ["economy", "people", "sources"].includes(hash) ? hash : "overview";
}

function render() {
  const route = routeName();
  navLinks.forEach((a) => a.classList.toggle("is-active", a.dataset.route === route));
  if (route === "economy") view.innerHTML = economyView(state);
  else if (route === "people") view.innerHTML = peopleView();
  else if (route === "sources") view.innerHTML = sourcesView();
  else view.innerHTML = overviewView();
  bindControls();
}

function bindControls() {
  view.querySelectorAll("[data-range]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.range = btn.dataset.range;
      render();
    });
  });
}

window.addEventListener("hashchange", render);
render();
