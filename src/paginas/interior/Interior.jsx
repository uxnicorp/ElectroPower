import './Interior.css';
import Navbar from '../../componentes/navbar/Navbar.jsx';
import Footer from '../../componentes/footer/Footer.jsx';
import WhatsAppButton from '../../componentes/whatsappbutton/WhatsAppButton.jsx';
import { Link } from 'react-router-dom';
import {
  FaIndustry,
  FaBolt,
  FaCogs,
  FaClipboardCheck,
  FaMapMarkedAlt,
  FaTruck,
  FaFileAlt,
  FaHardHat,
  FaWhatsapp,
  FaClipboardList,
} from 'react-icons/fa';
import { getWhatsAppURL } from '../../lib/analytics';
import { INTERIOR_FAQ as FAQ } from '../../data/interiorFaq';

const OBRAS = [
  {
    icon: <FaIndustry />,
    titulo: 'Instalaciones industriales',
    texto:
      'Alimentación de naves y líneas de producción, tableros de distribución y fuerza motriz, iluminación industrial y ampliaciones de potencia.',
  },
  {
    icon: <FaBolt />,
    titulo: 'Media tensión',
    texto:
      'Líneas de 13,2 kV y 33 kV, subestaciones transformadoras, celdas, mediciones y puesta en servicio con procedimientos documentados.',
  },
  {
    icon: <FaCogs />,
    titulo: 'Transformadores',
    texto:
      'Montaje, cambio y mantenimiento de transformadores, pruebas de rigidez dieléctrica y verificación de protecciones asociadas.',
  },
  {
    icon: <FaClipboardCheck />,
    titulo: 'Mantenimiento programado',
    texto:
      'Planes preventivos con termografía, torque de conexiones, ensayo de protecciones y puesta a tierra, con informes técnicos por visita.',
  },
];

const COBERTURA = [
  {
    provincia: 'Córdoba',
    detalle:
      'Córdoba Capital y Gran Córdoba, Villa María, Río Cuarto, San Francisco y parques industriales.',
  },
  {
    provincia: 'Santa Fe',
    detalle:
      'Rosario y Gran Rosario, San Lorenzo y polo petroquímico, Santa Fe Capital, Rafaela y Venado Tuerto.',
  },
  {
    provincia: 'Entre Ríos',
    detalle:
      'Paraná y San Benito, Concordia, Gualeguaychú, Concepción del Uruguay y plantas agroindustriales.',
  },
  {
    provincia: 'La Pampa',
    detalle:
      'Santa Rosa y Toay, General Pico, General Acha y establecimientos agroindustriales.',
  },
];

const CRITERIOS = [
  'Trabajos industriales o comerciales de porte: no tomamos urgencias ni reparaciones menores fuera de la zona norte.',
  'Estadía mínima de 3 días efectivos de cuadrilla en Entre Ríos y en el corredor Rosario–San Lorenzo.',
  'Estadía mínima de 5 días efectivos de cuadrilla en Córdoba, Santa Fe Capital, Rafaela y La Pampa.',
  'Alcance equivalente en complejidad cuando la obra no se mide en días de cuadrilla.',
  'Presupuesto de obra de al menos 3 veces el costo de movilización, para que el viaje no distorsione el proyecto.',
  'Precalificación remota antes de viajar: planos, fotos, mediciones y alcance definido por escrito.',
  'Excepciones para clientes con varias sedes o contratos recurrentes, evaluadas caso por caso.',
];

const PROCESO = [
  {
    numero: '01',
    titulo: 'Precalificación remota',
    texto:
      'Revisamos planos, fotos y mediciones, y definimos el alcance con el responsable técnico de la planta. Si falta información, pedimos un relevamiento previo.',
  },
  {
    numero: '02',
    titulo: 'Propuesta y cronograma',
    texto:
      'Entregamos alcance, materiales, etapas, ventanas de corte y costo de movilización por separado. La aprobación queda por escrito antes de reservar la cuadrilla.',
  },
  {
    numero: '03',
    titulo: 'Logística y permisos',
    texto:
      'Coordinamos el traslado de personal, herramientas y materiales, y gestionamos los permisos de planta y los accesos que exija cada establecimiento.',
  },
  {
    numero: '04',
    titulo: 'Ejecución en obra',
    texto:
      'Trabajamos con jefe de obra y protocolos de seguridad. Los cortes se coordinan con producción y se documenta el avance por etapa.',
  },
  {
    numero: '05',
    titulo: 'Puesta en marcha y entrega',
    texto:
      'Medimos, ensayamos y dejamos registro de la instalación. Entregamos planos, protocolos e informe final para auditorías, seguros y habilitaciones.',
  },
];

const Interior = () => {
  const whatsappURL = getWhatsAppURL(
    'Hola ElectroPower, quisiera consultar por una obra eléctrica industrial en el interior.'
  );

  return (
    <>
      <Navbar />

      <main className="interior">
        <section className="interior-hero">
          <div className="interior-hero-container">
            <nav className="interior-breadcrumb" aria-label="Breadcrumb">
              <Link to="/">Inicio</Link>
              <span className="breadcrumb-sep">/</span>
              <Link to="/industria">Industria</Link>
              <span className="breadcrumb-sep">/</span>
              <span className="breadcrumb-current">
                Obras en el interior
              </span>
            </nav>
            <span className="interior-badge-pill">OBRAS EN EL INTERIOR</span>
            <h1 className="interior-hero-title">
              Obras eléctricas industriales en el interior
            </h1>
            <div className="interior-divider">
              <span></span>
            </div>
            <p className="interior-hero-text">
              Desde nuestra base en zona norte de Buenos Aires ejecutamos obras
              eléctricas industriales en Córdoba, Santa Fe, Entre Ríos y La
              Pampa. Trabajamos con alcance definido, logística propia y
              documentación técnica de punta a punta.
            </p>
            <div className="interior-hero-badges">
              <span className="interior-badge">✓ Obras industriales</span>
              <span className="interior-badge">✓ Media tensión</span>
              <span className="interior-badge">✓ Desplazamiento coordinado</span>
            </div>
          </div>
        </section>

        <section className="interior-obras">
          <div className="interior-container">
            <span className="interior-section-badge">QUÉ HACEMOS</span>
            <h2>Obras eléctricas para plantas y establecimientos</h2>
            <div className="interior-obras-grid">
              {OBRAS.map((obra) => (
                <article className="interior-obra-card" key={obra.titulo}>
                  <span className="interior-obra-icon">{obra.icon}</span>
                  <h3>{obra.titulo}</h3>
                  <p>{obra.texto}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="interior-cobertura">
          <div className="interior-container">
            <span className="interior-section-badge">COBERTURA</span>
            <h2>Dónde trabajamos</h2>
            <p className="interior-lead">
              Cubrimos las provincias cercanas con foco en sus corredores
              industriales. La cobertura se coordina por proyecto y no incluye
              guardias de urgencia.
            </p>
            <div className="interior-cobertura-grid">
              {COBERTURA.map((item) => (
                <article className="interior-cobertura-card" key={item.provincia}>
                  <span className="interior-cobertura-icon">
                    <FaMapMarkedAlt aria-hidden="true" />
                  </span>
                  <div>
                    <h3>{item.provincia}</h3>
                    <p>{item.detalle}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="interior-criterios">
          <div className="interior-container">
            <span className="interior-section-badge">CRITERIOS</span>
            <h2>Cómo evaluamos una obra fuera de la zona norte</h2>
            <p className="interior-lead">
              No toda obra justifica un desplazamiento. Estos criterios ordenan
              la decisión y evitan propuestas que después no cierran por
              logística.
            </p>
            <ul className="interior-criterios-list">
              {CRITERIOS.map((criterio) => (
                <li key={criterio}>
                  <FaClipboardCheck
                    className="interior-check-icon"
                    aria-hidden="true"
                  />
                  <span>{criterio}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="interior-proceso">
          <div className="interior-container">
            <span className="interior-section-badge">PROCESO</span>
            <h2>De la consulta a la puesta en marcha</h2>
            <div className="interior-proceso-grid">
              {PROCESO.map((paso) => (
                <article className="interior-paso-card" key={paso.numero}>
                  <span className="interior-paso-numero">{paso.numero}</span>
                  <h3>{paso.titulo}</h3>
                  <p>{paso.texto}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="interior-documentacion">
          <div className="interior-container">
            <div className="interior-documentacion-card">
              <span className="interior-documentacion-icon">
                <FaFileAlt aria-hidden="true" />
              </span>
              <div>
                <h2>Normativa y documentación</h2>
                <p>
                  Ejecutamos bajo la reglamentación AEA 90364 y las exigencias
                  de cada jurisdicción. Entregamos planos, protocolos de
                  medición, resultados de puesta a tierra e informe de puesta en
                  marcha. Ese paquete es el que permite defender la obra ante
                  una auditoría, una aseguradora o una inspección.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="interior-faq">
          <div className="interior-container">
            <span className="interior-section-badge">FAQ</span>
            <h2>Preguntas frecuentes sobre obras en el interior</h2>
            <div className="interior-faq-list">
              {FAQ.map((item, idx) => (
                <details className="interior-faq-item" key={idx}>
                  <summary>{item.q}</summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="interior-cta">
          <div className="interior-cta-container">
            <h2>¿Tenés una obra industrial fuera de la zona norte?</h2>
            <p>
              Contanos el alcance, la ubicación y las fechas estimadas. Te
              respondemos con una precalificación técnica y una propuesta con
              logística incluida.
            </p>
            <div className="interior-cta-buttons">
              <Link to="/presupuesto" className="btn-interior-presupuesto">
                <FaClipboardList /> Solicitar presupuesto
              </Link>
              <a
                className="btn-interior-whatsapp"
                href={whatsappURL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaWhatsapp /> Consultar por WhatsApp
                <span className="sr-only"> (se abre en una pestaña nueva)</span>
              </a>
            </div>
            <div className="interior-links">
              <Link to="/industria">
                <FaIndustry aria-hidden="true" /> Soluciones para industrias
              </Link>
              <Link to="/servicios/media-tension">
                <FaBolt aria-hidden="true" /> Media tensión
              </Link>
              <Link to="/servicios/transformadores">
                <FaCogs aria-hidden="true" /> Transformadores
              </Link>
              <Link to="/servicios/instalaciones-electricas">
                <FaHardHat aria-hidden="true" /> Instalaciones eléctricas
              </Link>
              <Link to="/electricista-en-matheu">
                <FaTruck aria-hidden="true" /> Base en Matheu
              </Link>
            </div>
          </div>
        </section>
      </main>

      <WhatsAppButton />
      <Footer />
    </>
  );
};

export default Interior;
