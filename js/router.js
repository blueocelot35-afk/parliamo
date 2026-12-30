
/* =================================
   PARLIAMO — APP ROUTER
   ================================= */

const routes = {
  home: "Home",
  learn: "Learn",
  tutor: "Tutor",
  words: "Words",
  notebook: "Notebook"
};

let currentRoute = "home";

export function navigateTo(route) {
  if (!routes[route]) {
    console.error("Unknown route:", route);
    return;
  }

  currentRoute = route;

  window.dispatchEvent(
    new CustomEvent("parliamo:navigate", {
      detail: { route: currentRoute }
    })
  );
}

export function getCurrentRoute() {
  return currentRoute;
}

export function getRoutes() {
  return routes;
}
