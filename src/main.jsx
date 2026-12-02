import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import "./index.css";
import { initAnalytics, initTrackers } from "./lib/analytics";
import { preload, routeKeyForPath } from "./lib/rutas";

initAnalytics();
initTrackers();

const container = document.getElementById("root");

const app = (
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

const mount = () => {
  if (container.hasChildNodes()) {
    ReactDOM.hydrateRoot(container, app);
  } else {
    ReactDOM.createRoot(container).render(app);
  }
};

if (container.hasChildNodes()) {
  // Precargar el chunk de la ruta actual antes de hidratar: así el componente
  // se resuelve de forma sincrónica y React reutiliza el HTML del prerender.
  preload(routeKeyForPath(window.location.pathname))
    .catch(() => {})
    .finally(mount);
} else {
  mount();
}
