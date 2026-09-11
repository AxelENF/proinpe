import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import './proinpe-editorial-header.css';
import '../navbar-mobile.css';

const navigationItems = [
  { to: '/', label: 'Inicio' },
  { to: '/nosotros', label: 'Nosotros' },
  { to: '/procesos', label: 'Procesos' },
  { to: '/productos', label: 'Catálogo' },
  { to: '/herramientas', label: 'Herramientas' },
  { to: '/contacto', label: 'Contacto' },
];

function Navbar({ variant = 'surface' }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const location = useLocation();
  const mobileMenuId = 'mobile-navigation';

  React.useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const toggleMenu = () => setIsMobileMenuOpen((isOpen) => !isOpen);
  const closeMenu = () => setIsMobileMenuOpen(false);
  const isActive = (path) => location.pathname === path ? 'active' : '';

  return (
    <header className={`navbar navbar--editorial navbar--${variant}`}>
      <div className="navbar__frame">
        <div className="navbar__shell">
          <Link to="/" className="navbar__brand" aria-label="Ir al inicio de PROINPE">
            <img className="navbar__brand-symbol" src="/images/proinpe-brand-logo-blue-gold.png" alt="" width="48" height="48" />
            <span className="navbar__brand-copy">
              <strong>PROINPE</strong>
              <small>Insumos pecuarios</small>
            </span>
          </Link>

          <nav className="navbar__desktop-links" aria-label="Navegación principal">
            {navigationItems.map(({ to, label }) => (
              <Link key={to} to={to} className={`navbar__link ${isActive(to)}`}>
                {label}
              </Link>
            ))}
          </nav>

          <button
            type="button"
            className="navbar__menu-toggle mobile-menu-btn"
            onClick={toggleMenu}
            aria-label={isMobileMenuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
            aria-expanded={isMobileMenuOpen}
            aria-controls={mobileMenuId}
          >
            {isMobileMenuOpen ? <X size={21} strokeWidth={2.4} /> : <Menu size={21} strokeWidth={2.4} />}
          </button>
        </div>

        <Link to="/distribuidores" className="navbar__b2b-cta">
          <span>Distribuidores</span>
          <strong>B2B</strong>
          <ArrowUpRight size={16} strokeWidth={2.6} aria-hidden="true" />
        </Link>
      </div>

      {isMobileMenuOpen && (
        <nav id={mobileMenuId} className="mobile-menu fade-in" aria-label="Navegación principal móvil">
          {navigationItems.map(({ to, label }) => (
            <Link key={to} to={to} onClick={closeMenu} className={`navbar__drawer-link ${isActive(to)}`}>
              {label}
            </Link>
          ))}
          <Link to="/distribuidores" onClick={closeMenu} className="navbar__drawer-cta">
            Distribuidores B2B
            <ArrowUpRight size={17} strokeWidth={2.5} aria-hidden="true" />
          </Link>
        </nav>
      )}
    </header>
  );
}

export default Navbar;
