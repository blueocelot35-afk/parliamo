// Hash routing, so refresh and Safari's Back button keep your place.
const routes = { home: "Home", learn: "Learn", tutor: "Tutor", words: "Words", notebook: "Notebook" };

export function getRoutes() {
  return routes;
}

export function getCurrentRoute() {
  const route = window.location.hash.replace("#/", "");
  return Object.hasOwn(routes, route) ? route : "home";
}

export function navigateTo(route) {
  if (!Object.hasOwn(routes, route)) return console.error("Unknown route:", route);
  window.location.hash = `/${route}`;
}

window.addEventListener("hashchange", () => {
  window.dispatchEvent(new CustomEvent("parliamo:navigate", { detail: { route: getCurrentRoute() } }));
});
