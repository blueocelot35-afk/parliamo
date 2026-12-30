
/* =================================
   PARLIAMO — MAIN APPLICATION
   ================================= */

function initApp() {
  console.log("Parliamo is starting...");

  const app = document.getElementById("app");

  if (!app) {
    console.error("App container not found.");
    return;
  }

  console.log("Parliamo successfully loaded!");
}

document.addEventListener("DOMContentLoaded", initApp);
