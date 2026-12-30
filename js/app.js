/* =================================
   PARLIAMO — MAIN APP
   ================================= */

import { getCurrentRoute } from "./router.js";
import { renderDashboard } from "./views/dashboard.js";

function renderApp() {
  const app = document.getElementById("app");

  if (!app) {
    console.error("App container not found.");
    return;
  }

  const currentRoute = getCurrentRoute();

  if (currentRoute === "home") {
    app.innerHTML = renderDashboard();
  } else {
    app.innerHTML = `
      <section class="section">
        <h1>${currentRoute}</h1>
        <p>This section is coming soon!</p>
      </section>
    `;
  }
}

function initApp() {
  console.log("Parliamo is starting...");

  renderApp();

  window.addEventListener("parliamo:navigate", renderApp);

  console.log("Parliamo successfully loaded!");
}

document.addEventListener("DOMContentLoaded", initApp);
