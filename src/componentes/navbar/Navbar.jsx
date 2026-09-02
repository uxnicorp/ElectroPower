import { useState, useEffect } from 'react';
import { useLocation, Link } from "react-router-dom";
import './Navbar.css';
import logo from '../../assets/logo.png';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setIsMobileMenuOpen(false);

  const handleHome = () => {
    closeMenu();
    if (location.pathname === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handlePage = (pathname) => () => {
    closeMenu();
    if (location.pathname === pathname) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleSection = (sectionId) => () => {
    closeMenu();
    if (location.pathname === "/") {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className={`navbar ${isScrolled ? "navbar-scrolled" : ""}`}>
      <div className="navbar-container">
        <Link to="/" className="navbar-brand" onClick={handleHome}>
          <img src={logo} alt="ElectroPower Logo" className="brand-logo" />
          <span className="brand-name">ElectroPower</span>
        </Link>

        <button
          className={`mobile-menu-toggle ${isMobileMenuOpen ? "active" : ""}`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <ul className={`navbar-menu ${isMobileMenuOpen ? "active" : ""}`}>
          <div className="mobile-menu-header">
            <img
              src={logo}
              alt="ElectroPower Logo"
              className="mobile-menu-logo"
            />
            <span className="mobile-menu-brand">ElectroPower</span>
          </div>

          <li>
            <Link to="/nosotros" onClick={handlePage("/nosotros")}>Nosotros</Link>
          </li>

          <li>
            <Link to="/servicios" onClick={handlePage("/servicios")}>Servicios</Link>
          </li>

          <li>
            <Link to="/#howwework" onClick={handleSection("howwework")}>¿Cómo Trabajamos?</Link>
          </li>

          <li>
            <Link to="/#whychoose" onClick={handleSection("whychoose")}>¿Por Qué Elegirnos?</Link>
          </li>

          <li>
            <Link to="/#gallery" onClick={handleSection("gallery")}>Galería</Link>
          </li>

          <li>
            <Link to="/noticias" onClick={handlePage("/noticias")}>Noticias</Link>
          </li>

          <li>
            <Link to="/#location" onClick={handleSection("location")}>Ubicación</Link>
          </li>

          <li>
            <Link to="/#contact" onClick={handleSection("contact")} className="btn-contact">
              Contacto
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
