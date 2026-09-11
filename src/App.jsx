import React from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import MobileFloatingBar from './components/MobileFloatingBar';
import LandingPage from './pages/LandingPage';
import Nosotros from './pages/Nosotros';
import Procesos from './pages/Procesos';
import ProductosDetalle from './pages/ProductosDetalle';
import ContactoPage from './pages/ContactoPage';
import HerramientasPecuarias from './pages/HerramientasPecuarias';
import EmbudoCalificacion from './components/EmbudoCalificacion';
import PortalDistribuidor from './components/PortalDistribuidor';
import ScrollToTop from './components/ScrollToTop';
import { useGsapAnimations } from './hooks/useGsapAnimations';

function AppContent() {
  useGsapAnimations();
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <div className="app-container public-layout">
      <Navbar variant={isHome ? 'overlay' : 'surface'} />
      
      <main className="main-content-public">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/nosotros" element={<Nosotros />} />
          <Route path="/procesos" element={<Procesos />} />
          <Route path="/productos" element={<ProductosDetalle />} />
          <Route path="/herramientas" element={<HerramientasPecuarias />} />
          <Route path="/contacto" element={<ContactoPage />} />
          
          {/* Rutas para Distribuidores */}
          <Route path="/distribuidores" element={
            <div className="section-container" style={{ paddingTop: '8rem', paddingBottom: '4rem', minHeight: '80vh' }}>
              <EmbudoCalificacion />
            </div>
          } />
          
          <Route path="/intranet" element={
            <div className="section-container" style={{ paddingTop: '8rem', paddingBottom: '4rem', minHeight: '80vh' }}>
              <PortalDistribuidor />
            </div>
          } />
        </Routes>
      </main>

      <Footer />
      <MobileFloatingBar />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
