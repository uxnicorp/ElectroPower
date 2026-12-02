import './Compromiso.css';
import {
  FaClipboardCheck,
  FaShieldAlt,
  FaComments,
  FaTools,
} from 'react-icons/fa';

const PILARES = [
  {
    icon: <FaClipboardCheck />,
    titulo: 'Alcance claro, por escrito',
    texto:
      'Cada propuesta detalla qué se hace, con qué materiales y qué no incluye. Sin sorpresas al cierre de la obra.',
  },
  {
    icon: <FaShieldAlt />,
    titulo: 'Seguridad y normativa',
    texto:
      'Trabajamos bajo la reglamentación AEA 90364, con protecciones, puesta a tierra y verificación final en cada instalación.',
  },
  {
    icon: <FaComments />,
    titulo: 'Comunicación directa',
    texto:
      'Un referente técnico por obra, disponible para responder dudas y coordinar avances con el cliente o la administración.',
  },
  {
    icon: <FaTools />,
    titulo: 'Continuidad y seguimiento',
    texto:
      'Planificamos los trabajos para no frenar la actividad y dejamos registro de lo ejecutado para el futuro mantenimiento.',
  },
];

const Compromiso = () => {
  return (
    <section className="compromiso" id="compromiso">
      <div className="compromiso-container">
        <div className="compromiso-header">
          <span className="compromiso-badge">Nuestro compromiso</span>
          <h2 className="compromiso-title">
            Cómo trabajamos, más allá del presupuesto
          </h2>
          <p className="compromiso-intro">
            La electricidad no admite improvisaciones. Estos son los criterios
            que aplicamos en cada obra, desde una vivienda hasta una planta
            industrial.
          </p>
        </div>

        <div className="compromiso-grid">
          {PILARES.map((pilar) => (
            <article className="compromiso-card" key={pilar.titulo}>
              <span className="compromiso-icon">{pilar.icon}</span>
              <h3>{pilar.titulo}</h3>
              <p>{pilar.texto}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Compromiso;
