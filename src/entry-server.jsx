import { renderToString } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import App from "./App.jsx";
import { preloadAll } from "./lib/rutas";

export async function render(url) {
  // Preload de todas las páginas: durante el render los componentes ya están
  // resueltos, así el HTML sale plano (sin marcadores de Suspense) y la
  // hidratación del cliente coincide exactamente.
  await preloadAll();

  return renderToString(
    <MemoryRouter initialEntries={[url]}>
      <App />
    </MemoryRouter>
  );
}
