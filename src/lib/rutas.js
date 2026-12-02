import { SERVICIOS } from "../data/servicios";
import { ZONAS } from "../data/zonas";

// Cada página se importa bajo demanda: Vite genera un chunk por ruta y el
// bundle inicial solo incluye el shell. En SSR y en la hidratación inicial
// la página actual se precarga para que el componente esté disponible de
// forma sincrónica y no haya suspensión (evita mismatches de hidratación).
const pageLoaders = {
  home: () => import("../paginas/home/Home"),
  servicios: () => import("../paginas/services/Services"),
  industria: () => import("../paginas/industria/Industria"),
  variante: () => import("../paginas/variante/VarianteLanding"),
  interior: () => import("../paginas/interior/Interior"),
  servicio: () => import("../paginas/servicio/ServicioDetalle"),
  zona: () => import("../paginas/zona/ZonaLanding"),
  nosotros: () => import("../paginas/aboutus/AboutUs"),
  presupuesto: () => import("../paginas/presupuesto/Presupuesto"),
  pagina404: () => import("../paginas/pagina404/Pagina404"),
  terminos: () => import("../paginas/terms/Terms"),
  noticias: () => import("../paginas/noticias/Noticias.jsx"),
  noticia: () => import("../paginas/noticias/NoticiaDetalle.jsx"),
  consejos: () => import("../paginas/consejos/Consejos.jsx"),
};

const loaded = new Map();
const pending = new Map();

export function preload(key) {
  if (loaded.has(key)) return Promise.resolve(loaded.get(key));
  if (!pending.has(key)) {
    pending.set(
      key,
      pageLoaders[key]().then((mod) => {
        loaded.set(key, mod.default);
        return mod.default;
      })
    );
  }
  return pending.get(key);
}

export function getLoaded(key) {
  return loaded.get(key);
}

export async function preloadAll() {
  await Promise.all(Object.keys(pageLoaders).map((key) => preload(key)));
}

const STATIC_KEYS = {
  "/": "home",
  "/servicios": "servicios",
  "/industria": "industria",
  "/electricista-24-horas": "variante",
  "/obras-electricas-industriales-en-el-interior": "interior",
  "/nosotros": "nosotros",
  "/presupuesto": "presupuesto",
  "/404": "pagina404",
  "/terminos": "terminos",
  "/noticias": "noticias",
  "/consejos": "consejos",
};

export function routeKeyForPath(pathname) {
  const normalized = pathname.replace(/\/+$/, "") || "/";
  const staticKey = STATIC_KEYS[normalized];
  if (staticKey) return staticKey;

  const parts = normalized.split("/").filter(Boolean);
  if (parts.length === 2 && parts[0] === "servicios") {
    if (SERVICIOS.some((s) => s.slug === parts[1])) return "servicio";
  }
  if (parts.length === 2 && parts[0] === "noticias") return "noticia";
  if (parts.length === 1 && ZONAS.some((z) => z.slug === parts[0])) {
    return "zona";
  }
  return "pagina404";
}
