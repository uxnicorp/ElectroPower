import './Location.css';
import { Link } from 'react-router-dom';
import { ZONAS } from '../../data/zonas';

const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Hip%C3%B3lito+Yrigoyen+450+Matheu+Buenos+Aires';

const MAPS_EMBED_URL =
  'https://www.google.com/maps?q=Hip%C3%B3lito+Yrigoyen+450,+Matheu,+Buenos+Aires&output=embed';

const Location = () => {
  return (
    <section className="location" id="location">
      <div className="location-container">
        <div className="location-header">
          <h2 className="location-title">Dónde estamos</h2>

          <div className="location-divider"></div>

          <p className="location-subtitle">
            Estratégicamente ubicados en Matheu para brindarte un servicio
            rápido y eficiente en toda la zona norte de Buenos Aires y CABA.
            Para obras industriales, coordinamos desplazamientos a Córdoba,
            Santa Fe, Entre Ríos y La Pampa.
          </p>
        </div>

        <div className="location-content">
          <div className="location-info">
            <div className="info-card">
              <h3 className="info-title">Nuestra Dirección</h3>
              <p className="info-text">
                <strong>ElectroPower</strong> tiene su base operativa en{" "}
                <strong>Hipólito Yrigoyen 450, Matheu, Buenos Aires</strong>.
              </p>
              <div className="info-highlights">
                <div className="highlight-item">
                  <svg
                    className="highlight-icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
                    <polyline points="9 22 9 12 15 12 15 22" />
                  </svg>
                  <div className="highlight-content">
                    <span className="highlight-title">
                      Hipólito Yrigoyen 450, Matheu, Buenos Aires
                    </span>
                    <span className="highlight-desc">
                      Base operativa y taller central en el corazón de la zona norte.
                    </span>
                  </div>
                </div>
                <div className="highlight-item">
                  <svg
                    className="highlight-icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" />
                    <circle cx="7" cy="17" r="2" />
                    <circle cx="17" cy="17" r="2" />
                  </svg>
                  <div className="highlight-content">
                    <span className="highlight-title">
                      Obras industriales en el interior
                    </span>
                    <span className="highlight-desc">
                      Córdoba, Santa Fe, Entre Ríos y La Pampa, con precalificación previa.
                    </span>
                  </div>
                </div>
                <div className="highlight-item">
                  <svg
                    className="highlight-icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                  </svg>
                  <div className="highlight-content">
                    <span className="highlight-title">
                      Desplazamiento programado para proyectos industriales
                    </span>
                    <span className="highlight-desc">
                      Coordinamos visitas y relevamientos para obras fuera del GBA.
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="info-card coverage-card">
              <h3 className="info-title">Zona de Cobertura</h3>
              <p className="info-text">
                Atendemos urgencias y obras en toda la{" "}
                <strong>zona norte de Buenos Aires</strong>:
              </p>
              <ul className="coverage-list">
                {ZONAS.map((z) => (
                  <li key={z.ciudad}>
                    <Link to={`/${z.slug}`} className="coverage-item">
                      <svg
                        className="coverage-icon"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        aria-hidden="true"
                      >
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                      {z.ciudad}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                to="/obras-electricas-industriales-en-el-interior"
                className="coverage-interior-link"
              >
                Ver obras eléctricas industriales en el interior →
              </Link>
            </div>
          </div>

          <div className="location-map">
            <iframe
              className="map-frame"
              title="Mapa de la base operativa de ElectroPower en Hipólito Yrigoyen 450, Matheu"
              src={MAPS_EMBED_URL}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="map-card">
              <span className="map-card-label">Base operativa</span>
              <strong>Hipólito Yrigoyen 450</strong>
              <span>Matheu, Buenos Aires · B1627</span>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="map-card-link"
              >
                Abrir en Google Maps →
                <span className="sr-only"> (se abre en una pestaña nueva)</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="location-bottom-divider"></div>
    </section>
  );
};

export default Location;
