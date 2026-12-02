import "./App.css";
import { Suspense, useEffect } from "react";
import { Routes, Route, useLocation, useNavigate } from "react-router-dom";
import { trackPageView } from "./lib/analytics";
import { getLoaded, preload } from "./lib/rutas";
import { SERVICIOS } from "./data/servicios";
import { ZONAS } from "./data/zonas";

const EXTRA_TITLES = {
  "/industria": "Instalaciones Eléctricas Industriales en Zona Norte",
  "/presupuesto": "Solicitá tu Presupuesto | ElectroPower",
  "/electricista-24-horas": "Electricista 24 Horas en Escobar y Zona Norte | ElectroPower",
  "/obras-electricas-industriales-en-el-interior":
    "Obras Eléctricas Industriales en el Interior | ElectroPower",
};

const PAGE_TITLES = {
  "/": "Electricista en Escobar y Zona Norte | ElectroPower",
  "/servicios": "Servicios Eléctricos en Zona Norte | ElectroPower",
  "/nosotros": "ElectroPower | Electricistas en Escobar y Zona Norte",
  "/noticias": "Noticias y Novedades | ElectroPower",
  "/consejos": "Consejos Eléctricos | ElectroPower",
  "/terminos": "Términos de Servicio y Política de Privacidad | ElectroPower",
  "/404": "Página no encontrada | ElectroPower",
  ...SERVICIOS.reduce((acc, s) => ({ ...acc, [`/servicios/${s.slug}`]: s.title }), {}),
  ...ZONAS.reduce((acc, z) => ({ ...acc, [`/${z.slug}`]: z.title }), {}),
  ...EXTRA_TITLES,
};

const TITLE_FALLBACK = (pathname) => {
  if (pathname.startsWith("/servicios/")) {
    const slug = pathname.split("/")[2];
    const s = SERVICIOS.find((x) => x.slug === slug);
    return s ? s.title : "Servicios Eléctricos | ElectroPower";
  }
  return "ElectroPower | Electricista en Buenos Aires | Servicios Eléctricos";
};

// Resuelve la página desde la caché de chunks. Si todavía no está cargada,
// lanza la promesa y Suspense muestra el fallback (solo en navegación cliente;
// en SSR y en la hidratación inicial el chunk ya está precargado).
function RouteView({ k, ...props }) {
  const Component = getLoaded(k);
  if (!Component) throw preload(k);
  return <Component {...props} />;
}

function App() {
  
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const title = PAGE_TITLES[location.pathname];
    if (title) {
      document.title = title;
    } else if (!location.pathname.startsWith("/noticias/")) {
      // Los artículos definen su propio title desde NoticiaDetalle.
      document.title = TITLE_FALLBACK(location.pathname);
    }
  }, [location.pathname]);

  useEffect(() => {
    trackPageView(location.pathname + location.search + location.hash);
  }, [location.pathname, location.search, location.hash]);
  

  

  useEffect(() => {
    // Manejo de hash en la URL 
    if (location.hash) {
      const targetId = location.hash.substring(1);

      // Reintenta hasta que la sección exista (Home se monta con lazy load
      // al venir desde otra página).
      let attempts = 0;

      const attemptScroll = () => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
          return;
        }
        attempts += 1;
        if (attempts < 50) {
          setTimeout(attemptScroll, 100);
        }
      };

      // Si venimos de otra página, ir al top y luego scroll suave
      if (location.pathname !== "/") {
        window.scrollTo(0, 0);
        setTimeout(attemptScroll, 150);
      } else {
        attemptScroll();
      }
    }
    // Manejo de state (para navegación desde otras páginas a sección específica)
    else if (location.state?.sectionId) {
      const targetId = location.state.sectionId;
      // Redirigir con hash para que funcione correctamente
      navigate(`${location.pathname}#${targetId}`, { replace: true });
    }
    // Scroll al top cuando cambia la ruta (sin hash ni state)
    else {
      window.scrollTo(0, 0);
    }
  }, [location, navigate]);

  return (
    <div className="app">
      <Suspense fallback={<div className="route-fallback" aria-hidden="true" />}>
        <Routes>
          <Route path="/" element={<RouteView k="home" />} />
          <Route path="/servicios" element={<RouteView k="servicios" />} />
          <Route path="/industria" element={<RouteView k="industria" />} />
          <Route path="/electricista-24-horas" element={<RouteView k="variante" slug="electricista-24-horas" />} />
          <Route
            path="/obras-electricas-industriales-en-el-interior"
            element={<RouteView k="interior" />}
          />
          {SERVICIOS.map((s) => (
            <Route
              key={s.slug}
              path={`/servicios/${s.slug}`}
              element={<RouteView k="servicio" slug={s.slug} />}
            />
          ))}
          {ZONAS.map((z) => (
            <Route
              key={z.slug}
              path={`/${z.slug}`}
              element={<RouteView k="zona" slug={z.slug} />}
            />
          ))}
          <Route path="/nosotros" element={<RouteView k="nosotros" />} />
          <Route path="/presupuesto" element={<RouteView k="presupuesto" />} />
          <Route path="/404" element={<RouteView k="pagina404" />} />
          <Route path="*" element={<RouteView k="pagina404" />} />
          <Route path="/terminos" element={<RouteView k="terminos" />} />
          <Route path="/noticias" element={<RouteView k="noticias" />} />
          <Route path="/consejos" element={<RouteView k="consejos" />} />
          <Route path="/noticias/:slug" element={<RouteView k="noticia" />} />
        </Routes>
      </Suspense>
    </div>
  );
}

export default App;
