import "./App.css";
import { useEffect } from "react";
import { Routes, Route, useLocation, useNavigate } from "react-router-dom";
import Home from "./paginas/home/Home";
import Services from "./paginas/services/Services";
import AboutUs from "./paginas/aboutus/AboutUs";
import Pagina404 from "./paginas/pagina404/Pagina404";
import Terms from "./paginas/terms/Terms"
import Noticias from "./paginas/noticias/Noticias.jsx";

const PAGE_TITLES = {
  "/": "ElectroPower | Electricista en Buenos Aires | Servicios Eléctricos",
  "/servicios": "Servicios Eléctricos | Electricista en Buenos Aires y Zona Norte",
  "/nosotros": "ElectroPower | Electricistas en Escobar y Zona Norte",
  "/noticias": "ElectroPower + Grupo Galán | Grupos Electrógenos 7 a 500 kVA",
  "/terminos": "Términos de Servicio y Política de Privacidad | ElectroPower",
};

function App() {
  
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    document.title =
      PAGE_TITLES[location.pathname] ??
      "ElectroPower | Electricista en Buenos Aires | Servicios Eléctricos";
  }, [location.pathname]);
  

  

  useEffect(() => {
    // Manejo de hash en la URL 
    if (location.hash) {
      const targetId = location.hash.substring(1);
      
      // Si ya estamos en la página home (/) solo hacer scroll suave
      if (location.pathname === "/") {
        const scrollToSection = () => {
          const el = document.getElementById(targetId);
          if (el) {
            el.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        };
        const timeoutId = setTimeout(scrollToSection, 100);
        return () => clearTimeout(timeoutId);
      } 
      // Si venimos de otra página, ir al top y luego scroll suave
      else {
        window.scrollTo(0, 0);
        const scrollToSection = () => {
          const el = document.getElementById(targetId);
          if (el) {
            el.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        };
        const timeoutId = setTimeout(scrollToSection, 500);
        return () => clearTimeout(timeoutId);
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
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/servicios" element={<Services />} />
        <Route path="/nosotros" element={<AboutUs />} />
        <Route path="/404" element={<Pagina404 />} />
        <Route path="*" element={<Pagina404 />} />
        <Route path="/terminos" element={<Terms />} />
        <Route path="/noticias" element={<Noticias />} />
      </Routes>
    </div>
  );
}

export default App;
