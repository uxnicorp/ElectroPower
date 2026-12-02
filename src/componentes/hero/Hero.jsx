import { useEffect, useRef } from 'react';
import './Hero.css';
import { Link } from "react-router-dom";
import { trackEvent } from '../../lib/analytics';
import { FaBolt, FaClipboardList } from 'react-icons/fa';
import logoAkapol from '../../assets/logoakapol.png';
import logoEdenor from '../../assets/logoedenor.png';
import logoEdesur from '../../assets/logoedesur.png';
import logoElena from '../../assets/logoelena.webp';
import logoGrundfos from '../../assets/logoGrundfos.webp';
import logoNovapaking from '../../assets/logonovapaking.webp';
import logoPraga from '../../assets/logopraga.webp';
import logoQuest from '../../assets/logoquest.webp';
import logoSmata from '../../assets/logosmata.png';
import logoTerranova from '../../assets/logoterranova.webp';
import logoWoodbridge from '../../assets/logowoodbridge.webp';
import logoYpf from '../../assets/logoypg.webp';
import logoDilegno from '../../assets/logodilegno.webp';
import logoCampagnoni from '../../assets/CAMPAGNONI.webp';

const clientLogos = [
  { src: logoAkapol, alt: 'Akapol', w: 73, h: 28 },
  { src: logoEdenor, alt: 'Edenor', w: 91, h: 28 },
  { src: logoEdesur, alt: 'Edesur', w: 119, h: 28 },
  { src: logoElena, alt: 'Elena Dardas Administraciones', grayscale: true, w: 49, h: 28 },
  { src: logoGrundfos, alt: 'Grundfos', invert: true, w: 190, h: 28 },
  { src: logoNovapaking, alt: 'Novapaking', w: 56, h: 28 },
  { src: logoPraga, alt: 'Praga', w: 134, h: 28 },
  { src: logoQuest, alt: 'Quest School', w: 88, h: 28 },
  { src: logoSmata, alt: 'SMATA', w: 88, h: 28 },
  { src: logoTerranova, alt: 'Terranova', w: 41, h: 28 },
  { src: logoWoodbridge, alt: 'Woodbridge', w: 144, h: 28 },
  { src: logoYpf, alt: 'YPF', w: 111, h: 28 },
  { src: logoDilegno, alt: 'Dilegno', w: 64, h: 28 },
  { src: logoCampagnoni, alt: 'Campagnoni', w: 83, h: 28 },
];

const isPrerendered =
  typeof document !== 'undefined' &&
  document.getElementById('root')?.childElementCount > 0;

const Hero = () => {
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const urgenciasRef = useRef(null);
  const phraseRef = useRef(null);
  const buttonsRef = useRef(null);

  useEffect(() => {
    if (isPrerendered) return;

    let ctx;
    let cancelled = false;

    import('gsap').then(({ gsap }) => {
      if (cancelled) return;

      ctx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        tl.from(titleRef.current, {
          y: 60,
          opacity: 0,
          duration: 0.8,
        })
          .from(
            subtitleRef.current,
            {
              y: 40,
              opacity: 0,
              duration: 0.7,
            },
            "-=0.4"
          )
          .from(
            urgenciasRef.current,
            {
              y: 30,
              opacity: 0,
              duration: 0.6,
            },
            "-=0.35"
          )
          .from(
            [phraseRef.current, buttonsRef.current],
            {
              y: 30,
              opacity: 0,
              duration: 0.6,
              stagger: 0.1,
            },
            "-=0.3"
          );
      }, heroRef);
    });

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, []);

  return (
    <section className="hero" ref={heroRef}>
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <h1 className="hero-title" ref={titleRef}>
          Electricista en Escobar y Zona Norte <br />
          <span className="hero-title-highlight">Energía, potencia y confianza para tu proyecto</span>
        </h1>

        <p className="hero-subtitle" ref={subtitleRef}>
          En ElectroPower brindamos soluciones integrales en electricidad,
          refrigeración y construcción, acompañando a particulares y empresas
          con tecnología, seguridad y compromiso.
        </p>

        <div className="hero-urgencias" ref={urgenciasRef}>
          <span className="hero-urgencias-icon" aria-hidden="true"><FaBolt /></span>
          Urgencias eléctricas 24 hs · Escobar y Zona Norte
        </div>

        <div className="hero-clients" ref={phraseRef}>
          <p className="hero-clients-label">Algunas empresas con las que trabajamos</p>
          <div className="hero-clients-track-wrapper">
            <div className="hero-clients-track">
              {clientLogos.map((logo, i) => (
                <img key={i} src={logo.src} alt={logo.alt} width={logo.w} height={logo.h} loading="lazy" decoding="async" className={logo.invert ? 'logo-invert' : logo.grayscale ? 'logo-grayscale' : ''} />
              ))}
              {clientLogos.map((logo, i) => (
                <img key={`dup-${i}`} src={logo.src} alt="" aria-hidden="true" width={logo.w} height={logo.h} loading="lazy" decoding="async" className={logo.invert ? 'logo-invert' : logo.grayscale ? 'logo-grayscale' : ''} />
              ))}
            </div>
          </div>
        </div>

        <div className="hero-buttons" ref={buttonsRef}>
          <Link
            to="/presupuesto"
            className="btn btn-primary"
            onClick={() => trackEvent('cta_click', { cta: 'solicitar_presupuesto', page: 'home' })}
          >
            <FaClipboardList /> Solicitar presupuesto
          </Link>
          <Link
            to="/servicios"
            className="btn btn-secondary"
            onClick={() => trackEvent('cta_click', { cta: 'ver_servicios', page: 'home' })}
          >
            <FaBolt /> Ver nuestros servicios
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;
