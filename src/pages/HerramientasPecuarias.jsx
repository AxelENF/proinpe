import React, { useState } from 'react';
import DashboardProductor from '../components/DashboardProductor';
import PortalDistribuidor from '../components/PortalDistribuidor';
import EmbudoCalificacion from '../components/EmbudoCalificacion';
import { Calculator, ShoppingBag, Award } from 'lucide-react';
import '../herramientas-pecuarias.css';

function HerramientasPecuarias() {
  const [activeTool, setActiveTool] = useState('simulador');

  return (
    <div className="tools-page fade-in">
      <section className="section-container tools-hero" style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <span className="badge-premium">Tecnología Agroindustrial</span>
        <h1 className="hero-title tools-hero-title" style={{ margin: '1rem 0', color: 'var(--color-primary)' }}>
          Central de Herramientas <span className="tools-hero-accent" style={{ color: 'var(--color-secondary)' }}>Nutricionales</span>
        </h1>
        <p className="text-secondary" style={{ fontSize: '1.15rem', maxWidth: '800px', margin: '0 auto', lineHeight: '1.6' }}>
          Acceda a nuestros simuladores de rentabilidad técnica, pre-calificación comercial e interfaces avanzadas diseñadas para eficientar el rendimiento zootécnico de su granja.
        </p>
      </section>

      <section className="section-container tools-shell">
        {/* Selector de Herramientas */}
        <div className="tabs-container tools-tabs" role="tablist" aria-label="Herramientas pecuarias">
          <button 
            type="button"
            onClick={() => setActiveTool('simulador')} 
            className={`tab-btn ${activeTool === 'simulador' ? 'active' : ''}`}
            role="tab"
            aria-selected={activeTool === 'simulador'}
          >
            <Calculator size={18} />
            Simulador de ROI
          </button>
          <button 
            type="button"
            onClick={() => setActiveTool('pedidos')} 
            className={`tab-btn ${activeTool === 'pedidos' ? 'active' : ''}`}
            role="tab"
            aria-selected={activeTool === 'pedidos'}
          >
            <ShoppingBag size={18} />
            Simulador B2B
          </button>
          <button 
            type="button"
            onClick={() => setActiveTool('distribuidores')} 
            className={`tab-btn ${activeTool === 'distribuidores' ? 'active' : ''}`}
            role="tab"
            aria-selected={activeTool === 'distribuidores'}
          >
            <Award size={18} />
            Precalificación Distribuidor
          </button>
        </div>

        {/* Renderizado Activo */}
        <div className="tools-card">
          {activeTool === 'simulador' && (
            <div>
              <div className="tools-card-header">
                <h2 style={{ color: 'var(--color-primary)', margin: '0 0 0.5rem 0' }}>Simulador de Retorno de Inversión (ROI)</h2>
                <p className="text-secondary" style={{ margin: 0, fontSize: '0.95rem' }}>Estime el ahorro neto mensual en base al FCR (Tasa de Conversión Alimenticia) y número de cabezas.</p>
              </div>
              <DashboardProductor />
            </div>
          )}

          {activeTool === 'pedidos' && (
            <div>
              <div className="tools-card-header">
                <h2 style={{ color: 'var(--color-primary)', margin: '0 0 0.5rem 0' }}>Portal de Despacho Rápido B2B</h2>
                <p className="text-secondary" style={{ margin: 0, fontSize: '0.95rem' }}>Explore la interfaz interactiva simulada para la colocación de pedidos directos a tolva y líneas de crédito.</p>
              </div>
              <PortalDistribuidor />
            </div>
          )}

          {activeTool === 'distribuidores' && (
            <div>
              <div className="tools-card-header">
                <h2 style={{ color: 'var(--color-primary)', margin: '0 0 0.5rem 0' }}>Embudo de Precalificación de Distribuidores</h2>
                <p className="text-secondary" style={{ margin: 0, fontSize: '0.95rem' }}>Evalúe su elegibilidad comercial y logística para distribución oficial en el centro del país.</p>
              </div>
              <EmbudoCalificacion />
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default HerramientasPecuarias;
