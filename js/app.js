/* =================================
   PARLIAMO — MAIN APP
   ================================= */

import { navigateTo, getCurrentRoute, getRoutes } from "./router.js";
import { renderDashboard } from "./views/dashboard.js";

function renderNavigation() {
  const routes = getRoutes();

  return `
    <nav class="main-navigation" aria-label="Main navigation">
      ${Object.entries(routes).map(([key, label]) => `
        <button
          class="nav-button ${getCurrentRoute() === key ? "active" : ""}"
          data-route="${key}"
          aria-current="${getCurrentRoute() === key ? "page" : "false"}"
        >
          ${label}
        </button>
      `).join("")}
    </nav>
  `;
}

function renderApp() {
  const app = document.getElementById("app");

  if (!app) {
    console.error("App container not found.");
    return;
  }

  const currentRoute = getCurrentRoute();

  let content = "";

  if (currentRoute === "home") {
    content = renderDashboard();
  } else {
    content = `
      <section class="section">
        <h1>${getRoutes()[currentRoute]}</h1>
        <p>Questa sezione arriverà presto!</p>
        <p class="text-muted">This section is coming soon!</p>
      </section>
    `;
  }

  app.innerHTML = `
    <header class="app-header">
      <h1>Parliamo</h1>
      <p>Il tuo spazio per imparare l'italiano.</p>
    </header>

    ${renderNavigation()}

    <main class="app-content">
      ${content}
    </main>
  `;
}

function initApp() {
  const app = document.getElementById("app");

  if (!app) return;

  app.addEventListener("click", (event) => {
    const button = event.target.closest("[data-route]");

    if (button) {
      navigateTo(button.dataset.route);
    }
  });

  renderApp();

  window.addEventListener("parliamo:navigate", renderApp);
}

document.addEventListener("DOMContentLoaded", initApp);
