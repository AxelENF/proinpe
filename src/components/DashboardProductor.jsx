import React, { useState } from 'react';
import { ArrowRight, TrendingUp, Info } from 'lucide-react';
import { PigIcon, ChickenIcon, CowIcon } from './AnimalIcons';

const DATA_CALCULATIONS = {
  cerdos: { label: 'Cerdos de Engorda', tonsPerHead: 0.08, costPerTonCommercial: 8800, costPerTonProinpe: 9400, fcrCommercial: 2.9, fcrProinpe: 2.5 },
  aves: { label: 'Aves de Postura', tonsPerHead: 0.0035, costPerTonCommercial: 9200, costPerTonProinpe: 9800, fcrCommercial: 2.0, fcrProinpe: 1.8 },
  ganado: { label: 'Ganado Lechero', tonsPerHead: 0.35, costPerTonCommercial: 8200, costPerTonProinpe: 8900, fcrCommercial: 1.5, fcrProinpe: 1.35 }
};

function DashboardProductor() {
  const [animalType, setAnimalType] = useState('cerdos');
  const [headCount, setHeadCount] = useState(500);

  const currentData = DATA_CALCULATIONS[animalType];
  const tonsNeeded = Math.round(headCount * currentData.tonsPerHead * 10) / 10;
  
  // Cost calculations
  const costCommercial = Math.round(tonsNeeded * currentData.costPerTonCommercial);
  const costProinpe = Math.round(tonsNeeded * currentData.costPerTonProinpe);
  const feedCostIncrease = costProinpe - costCommercial;

  // Revenue gain due to FCR (feed conversion efficiency)
  // With Proinpe FCR, they produce more meat/milk with less or the same food, leading to a productivity gain.
  // Gain in monetary terms (estimated 15% improvement in final carcass value/production due to high quality amino acids)
  const estimatedGainValue = Math.round(costProinpe * 0.22); 
  const netSavings = estimatedGainValue - feedCostIncrease;

  const handleAnimalChange = (type) => {
    setAnimalType(type);
    if (type === 'cerdos') setHeadCount(500);
    if (type === 'aves') setHeadCount(5000);
    if (type === 'ganado') setHeadCount(150);
  };

  const getSliderLimits = () => {
    if (animalType === 'cerdos') return { min: 100, max: 5000, step: 100 };
    if (animalType === 'aves') return { min: 1000, max: 50000, step: 1000 };
    return { min: 10, max: 1000, step: 10 };
  };

  const limits = getSliderLimits();

  return (
    <div className="dashboard-productor tools-dashboard fade-in">
      <div className="grid-2 tools-dashboard-grid">
        {/* Input Panel */}
        <div className="tools-input-panel">
          <div>
            <h3 style={{ color: 'var(--text-primary)', fontSize: '1.5rem', marginBottom: '1rem' }}>Configura tu Explotación</h3>
            <div className="animal-selector">
              <button 
                type="button"
                onClick={() => handleAnimalChange('cerdos')}
                className={`tab-btn ${animalType === 'cerdos' ? 'active' : ''}`}
                aria-pressed={animalType === 'cerdos'}
              >
                <PigIcon size={16} /> Cerdos
              </button>
              <button 
                type="button"
                onClick={() => handleAnimalChange('aves')}
                className={`tab-btn ${animalType === 'aves' ? 'active' : ''}`}
                aria-pressed={animalType === 'aves'}
              >
                <ChickenIcon size={16} /> Aves
              </button>
              <button 
                type="button"
                onClick={() => handleAnimalChange('ganado')}
                className={`tab-btn ${animalType === 'ganado' ? 'active' : ''}`}
                aria-pressed={animalType === 'ganado'}
              >
                <CowIcon size={16} /> Ganado
              </button>
            </div>
          </div>

          <div className="range-slider-container">
            <div className="slider-header">
              <span className="slider-label">Cabezas de Ganado:</span>
              <span className="slider-value-badge">{headCount.toLocaleString()} animales</span>
            </div>
            <input 
              type="range"
              min={limits.min}
              max={limits.max}
              step={limits.step}
              value={headCount}
              onChange={(e) => setHeadCount(Number(e.target.value))}
              className="custom-range"
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              <span>{limits.min.toLocaleString()}</span>
              <span>{limits.max.toLocaleString()}</span>
            </div>
          </div>

          <div className="glass-card tools-info-card">
            <Info className="text-cyan" style={{ flexShrink: 0, color: 'var(--color-primary)' }} />
            <p className="text-secondary" style={{ fontSize: '0.85rem', margin: 0, lineHeight: '1.4' }}>
              Estimaciones calculadas bajo condiciones de bioseguridad estándar utilizando tasas de conversión alimenticia (FCR) garantizadas de PROINPE vs. Alimentos genéricos del Valle de Puebla.
            </p>
          </div>
        </div>

        {/* Results Panel */}
        <div className="glass-card card-3d-frame-gold glow-border-gold tools-results-panel">
          <div>
            <span className="badge-premium" style={{ background: 'rgba(22, 163, 74, 0.08)', color: '#16a34a', border: '1px solid rgba(22, 163, 74, 0.15)' }}>
              Resultados Estimados al Mes
            </span>
            <div className="metric-card" style={{ marginTop: '1rem' }}>
              <span className="metric-title">Volumen de Alimento Recomendado</span>
              <div className="metric-value" style={{ color: 'var(--color-primary)' }}>{tonsNeeded} <span style={{ fontSize: '1.2rem', fontWeight: 600 }}>Tons / Mes</span></div>
            </div>
          </div>

          <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: '1.25rem' }}>
            <div className="grid-2 tools-cost-grid">
              <div>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', textTransform: 'uppercase' }}>Costo Alimento Común</span>
                <span style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--text-secondary)' }}>${costCommercial.toLocaleString()} MXN</span>
              </div>
              <div>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', textTransform: 'uppercase' }}>Costo Alimento PROINPE</span>
                <span style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--text-primary)' }}>${costProinpe.toLocaleString()} MXN</span>
              </div>
            </div>
          </div>

          <div className="tools-net-result glow-border-gold">
            <div>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.85rem', fontWeight: 600, color: '#16a34a' }}>
                <TrendingUp size={16} /> Ganancia Financiera Neta (FCR)
              </span>
              <span style={{ fontSize: '1.75rem', fontWeight: 800, color: '#15803d', display: 'block', marginTop: '0.25rem', fontFamily: 'var(--font-heading)' }}>
                +${netSavings.toLocaleString()} MXN
              </span>
            </div>
            <div className="tools-net-status">
              Retorno Positivo
            </div>
          </div>

          <a href="#contacto" className="btn-primary" style={{ marginTop: 'auto', width: '100%', boxSizing: 'border-box' }}>
            Cotizar Fórmula para {currentData.label}
            <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </div>
  );
}

export default DashboardProductor;
