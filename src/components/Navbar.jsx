import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import '../navbar-mobile.css';

function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const location = useLocation();
  const mobileMenuId = 'mobile-navigation';

  const toggleMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <header className="navbar">
      <div className="navbar-container">
        <Link to="/" className="brand-logo">
          <img
            className="brand-logo-image"
            src="/images/proinpe-brand-logo-blue-gold.png"
            alt="Símbolo oficial PROINPE"
            width="56"
            height="56"
          />
          <div className="brand-copy">
            <span className="brand-title">PROINPE</span>
            <span className="brand-subtitle">Proveedora de Insumos Pecuarios</span>
            <span className="navbar-geo-sub">Tecamachalco, Puebla · Est. 2008</span>
          </div>
        </Link>

        {/* Desktop Menu */}
        <nav className="desktop-menu">
          <Link to="/" className={`nav-link ${isActive('/')}`}>Inicio</Link>
          <Link to="/nosotros" className={`nav-link ${isActive('/nosotros')}`}>Nosotros</Link>
          <Link to="/procesos" className={`nav-link ${isActive('/procesos')}`}>Procesos</Link>
          <Link to="/productos" className={`nav-link ${isActive('/productos')}`}>Catálogo</Link>
          <Link to="/herramientas" className={`nav-link ${isActive('/herramientas')}`}>Herramientas</Link>
          <Link to="/contacto" className={`nav-link ${isActive('/contacto')}`}>Contacto</Link>
          <Link to="/distribuidores" className="btn-primary" style={{ padding: '0.5rem 1.25rem', fontSize: '0.85rem' }}>
            Distribuidores B2B
          </Link>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          className="mobile-menu-btn"
          onClick={toggleMenu}
          aria-label={isMobileMenuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
          aria-expanded={isMobileMenuOpen}
          aria-controls={mobileMenuId}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <nav id={mobileMenuId} className="mobile-menu fade-in" aria-label="Navegación principal móvil">
          <Link to="/" onClick={toggleMenu} className={`nav-link ${isActive('/')}`}>Inicio</Link>
          <Link to="/nosotros" onClick={toggleMenu} className={`nav-link ${isActive('/nosotros')}`}>Nosotros</Link>
          <Link to="/procesos" onClick={toggleMenu} className={`nav-link ${isActive('/procesos')}`}>Procesos</Link>
          <Link to="/productos" onClick={toggleMenu} className={`nav-link ${isActive('/productos')}`}>Catálogo</Link>
          <Link to="/herramientas" onClick={toggleMenu} className={`nav-link ${isActive('/herramientas')}`}>Herramientas</Link>
          <Link to="/contacto" onClick={toggleMenu} className={`nav-link ${isActive('/contacto')}`}>Contacto</Link>
          <Link to="/distribuidores" onClick={toggleMenu} className="btn-primary" style={{ textAlign: 'center' }}>Distribuidores B2B</Link>
        </nav>
      )}
    </header>
  );
}

export default Navbar;
