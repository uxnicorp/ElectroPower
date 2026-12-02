import './ZonaLanding.css';
import Navbar from '../../componentes/navbar/Navbar.jsx';
import Footer from '../../componentes/footer/Footer.jsx';
import WhatsAppButton from '../../componentes/whatsappbutton/WhatsAppButton.jsx';
import { getZona } from '../../data/zonas';
import { getZonaDetalle } from '../../data/zonasDetalle';
import { Link } from 'react-router-dom';
import {
  FaClipboardList,
  FaClipboardCheck,
  FaWhatsapp,
  FaMapMarkerAlt,
} from 'react-icons/fa';
import { ICONOS_SERVICIO } from '../servicio/servicioAssets';
import { getWhatsAppURL } from '../../lib/analytics';

const ZONA_BADGES_DEFAULT = [
  'Urgencias 24 hs',
  'Presupuesto sin cargo',
  'Media tensión',
];

const SERVICIOS_ZONA = [
  {
    href: '/servicios/instalaciones-electricas',
    nombre: 'Instalaciones eléctricas',
    descripcion: 'Domiciliarias, comerciales e industriales con normativa AEA.',
  },
  {
    href: '/servicios/media-tension',
    nombre: 'Media tensión',
    descripcion: 'Líneas 13,2 kV y 33 kV, subestaciones y mantenimiento.',
  },
  {
    href: '/servicios/transformadores',
    nombre: 'Transformadores',
    descripcion: 'Instalación, mantenimiento y pruebas de rigidez dieléctrica.',
  },
  {
    href: '/servicios/climatizacion',
    nombre: 'Climatización',
    descripcion: 'Split, multisplit y refrigeración industrial.',
  },
  {
    href: '/servicios/construccion',
    nombre: 'Construcción',
    descripcion: 'Remodelaciones y obras con eléctrica integrada.',
  },
  {
    href: '/servicios/venta-materiales',
    nombre: 'Venta de materiales',
    descripcion: 'Cables, protecciones y accesorios de primeras marcas.',
  },
];

const ZonaLanding = ({ slug }) => {
  const zona = getZona(slug);
  const detalle = getZonaDetalle(slug);

  if (!zona) return null;

  const titulo = `Electricista en ${zona.ciudad}`;
  const badges = zona.badges || ZONA_BADGES_DEFAULT;
  const sinSufijo = ['Zona Norte', 'Capital Federal'].includes(zona.ciudad);
  const intro = `${zona.intro.replace(/[.\s]+$/, '')}.`;
  const faqs = [...zona.faq, ...((detalle && detalle.faqExtra) || [])];
  const whatsappURL = getWhatsAppURL(
    `Hola ElectroPower, necesito un electricista en ${zona.ciudad}.`
  );
  const iconoServicio = (href) =>
    ICONOS_SERVICIO[href.split('/').pop()] ||
    ICONOS_SERVICIO['instalaciones-electricas'];

  return (
    <>
      <Navbar />

      <main className="zona">
        <section className="zona-hero">
          <div className="zona-hero-container">
            <nav className="zona-breadcrumb" aria-label="Breadcrumb">
              <Link to="/">Inicio</Link>
              <span className="breadcrumb-sep">/</span>
              <span className="breadcrumb-current">{titulo}</span>
            </nav>
            <span className="zona-badge-pill">ZONA NORTE</span>
            <h1 className="zona-hero-title">
              {titulo}
              {!sinSufijo && ' y alrededores'}
            </h1>
            <div className="zona-divider">
              <span></span>
            </div>
            <p className="zona-hero-text">{intro}</p>
            <div className="zona-hero-badges">
              {badges.map((badge) => (
                <span className="zona-badge" key={badge}>
                  ✓ {badge}
                </span>
              ))}
            </div>
            {detalle && (
              <p className="zona-updated">
                Contenido actualizado en noviembre de 2026
              </p>
            )}
          </div>
        </section>

        <section className="zona-areas">
          <div className="zona-areas-container">
            <span className="zona-section-badge">COBERTURA</span>
            <h2>Cobertura en {zona.ciudad}</h2>
            <ul className="zona-areas-grid">
              {zona.areas.map((area, idx) => (
                <li key={idx}>
                  <FaMapMarkerAlt className="zona-area-pin" aria-hidden="true" />
                  <span>{area}</span>
                </li>
              ))}
            </ul>
            <div className="zona-puntos-card">
              <span className="zona-puntos-icon">
                <FaClipboardCheck aria-hidden="true" />
              </span>
              <p>{zona.puntos}</p>
            </div>
          </div>
        </section>

        {detalle && (
          <section className="zona-contexto">
            <div className="zona-contexto-container">
              <span className="zona-section-badge">LA ZONA</span>
              <h2>Trabajar en {zona.ciudad}</h2>
              {detalle.contexto.map((parrafo, idx) => (
                <p key={idx}>{parrafo}</p>
              ))}
            </div>
          </section>
        )}

        {detalle && (
          <section className="zona-obras">
            <div className="zona-obras-container">
              <span className="zona-section-badge">OBRAS FRECUENTES</span>
              <h2>Qué hacemos en {zona.ciudad}</h2>
              <div className="zona-obras-grid">
                {detalle.obras.map((obra) => (
                  <article className="zona-obra-card" key={obra.titulo}>
                    <h3>{obra.titulo}</h3>
                    <p>{obra.texto}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="zona-servicios">
          <div className="zona-servicios-container">
            <span className="zona-section-badge">SERVICIOS</span>
            <h2>Servicios disponibles en {zona.ciudad}</h2>
            <div className="zona-servicios-grid">
              {SERVICIOS_ZONA.map((servicio) => (
                <Link
                  className="zona-servicio-card"
                  to={servicio.href}
                  key={servicio.nombre}
                >
                  <span className="zona-servicio-icon">
                    {iconoServicio(servicio.href)}
                  </span>
                  <h3>{servicio.nombre}</h3>
                  <p>{servicio.descripcion}</p>
                  <span className="zona-servicio-link">Ver servicio →</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="zona-faq">
          <div className="zona-faq-container">
            <span className="zona-section-badge">FAQ</span>
            <h2>Preguntas frecuentes en {zona.ciudad}</h2>
            <div className="zona-faq-list">
              {faqs.map((item, idx) => (
                <details className="zona-faq-item" key={idx}>
                  <summary>{item.q}</summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {detalle && (
          <section className="zona-interior-link">
            <div className="zona-interior-link-container">
              <p>
                ¿La obra está fuera de la zona norte? Coordinamos obras
                industriales en el interior del país.
              </p>
              <Link to="/obras-electricas-industriales-en-el-interior">
                Ver obras eléctricas industriales en el interior →
              </Link>
            </div>
          </section>
        )}

        <section className="zona-cta">
          <div className="zona-cta-container">
            <h2>¿Necesitás un electricista en {zona.ciudad}?</h2>
            <div className="zona-cta-buttons">
              <Link to="/presupuesto" className="btn-zona-presupuesto">
                <FaClipboardList /> Solicitar presupuesto
              </Link>
              <a
                className="btn-zona-whatsapp"
                href={whatsappURL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaWhatsapp /> Consultar por WhatsApp
                <span className="sr-only"> (se abre en una pestaña nueva)</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <WhatsAppButton />
      <Footer />
    </>
  );
};

export default ZonaLanding;
