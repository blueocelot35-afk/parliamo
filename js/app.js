import { getCurrentRoute, getRoutes } from "./router.js";
import { renderDashboard } from "./views/dashboard.js";
import { renderLearn } from "./views/learn.js";
import { renderTutor } from "./views/tutor.js";
import { renderWords } from "./views/words.js";
import { renderNotebook } from "./views/notebook.js";

const views = {
  home: renderDashboard,
  learn: renderLearn,
  tutor: renderTutor,
  words: renderWords,
  notebook: renderNotebook
};

// The header and navigation are built once; only the main content changes.
function renderShell(app) {
  const links = Object.entries(getRoutes())
    .map(([key, label]) => `<a class="nav-button" data-route="${key}" href="#/${key}">${label}</a>`)
    .join("");

  app.innerHTML = `
    <header class="app-header">
      <p class="brand">Parliamo</p>
      <p lang="it">Il tuo spazio per imparare l'italiano.</p>
    </header>
    <nav class="main-navigation" aria-label="Main navigation">${links}</nav>
    <main class="app-content" tabindex="-1"></main>`;
}

function renderView() {
  const route = getCurrentRoute();
  document.querySelector(".app-content").innerHTML = views[route]();

  document.querySelectorAll(".nav-button").forEach((link) => {
    if (link.dataset.route === route) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });

  document.title = `${getRoutes()[route]} · Parliamo`;
}

const app = document.getElementById("app");
renderShell(app);
renderView();

window.addEventListener("parliamo:navigate", () => {
  renderView();
  window.scrollTo({ top: 0, behavior: "instant" });
  document.querySelector(".app-content").focus({ preventScroll: true });
});
