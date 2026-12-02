import { useEffect } from "react";
import { Link } from "react-router-dom";
import { getWhatsAppURL } from "../../lib/analytics";
import Navbar from "../../componentes/navbar/Navbar";
import Footer from "../../componentes/footer/Footer";
import WhatsAppButton from "../../componentes/whatsappbutton/WhatsAppButton";
import "./Pagina404.css";

const Pagina404 = () => {
  useEffect(() => {
    const prev = document.title;
    document.title = "404 | ElectroPower";
    return () => {
      document.title = prev;
    };
  }, []);

  const whatsappURL = getWhatsAppURL(
    'Hola! Necesito una urgencia eléctrica y llegué desde la página de error.'
  );

  return (
    <>
      <Navbar />
      <main>
      <section className="notfound" aria-labelledby="nf-title">
        {/* Fondo con patrón y viñeta */}
        <div className="nf-bg" aria-hidden="true" />

        {/* Icono rayito */}
        <div className="nf-bolt" aria-hidden="true">
        <svg
          width="40"
          height="40"
          viewBox="0 0 24 24"
          className="nf-bolt-svg"
          role="img"
        >
          <path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z" />
        </svg>
      </div>

      {/* Número 404 con glow y chispa */}
      <h1 id="nf-title" className="nf-404" aria-label="Error 404">
        <span className="nf-4">4</span>
        <span className="nf-0" aria-hidden="true">
          0
        </span>
        <span className="nf-4">4</span>
      </h1>

      {/* Subtítulo */}
      <p className="nf-subtitle">Ups, esta línea quedó sin energía.</p>

      {/* Botonera */}
      <div className="nf-actions">
        <Link to="/" className="nf-btn nf-btn--primary">
          Volver al inicio
        </Link>
        <Link to="/servicios" className="nf-btn nf-btn--ghost">
          Servicios
        </Link>
        <a
          className="nf-btn nf-btn--ghost"
          href={whatsappURL}
          target="_blank"
          rel="noopener noreferrer"
        >
          Urgencias 24h
          <span className="sr-only"> (se abre en una pestaña nueva)</span>
        </a>
        </div>
      </section>
      </main>

      <WhatsAppButton />
      <Footer />
    </>
  );
};

export default Pagina404;
