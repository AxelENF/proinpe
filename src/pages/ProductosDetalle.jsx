import React, { useState } from 'react';
import { Check, ClipboardList, Zap, ArrowRight, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PigIcon, ChickenIcon, CowIcon, SheepIcon } from '../components/AnimalIcons';
import '../productos-mobile.css';

const DETAILED_PRODUCTS = {
  cerdos: [
    { name: 'Iniciador Premium (Fase 1)', protein: '21.0%', stage: 'Destete temprano (6-9 kg)', dosage: 'A libre acceso', FCR: '1.2 - 1.3', benefits: ['Alta digestibilidad láctea', 'Prevención de diarreas por estrés', 'Rápida estimulación de vellosidades intestinales'] },
    { name: 'Cerdo Crecimiento (Fase 2)', protein: '18.5%', stage: 'Desarrollo muscular (15-30 kg)', dosage: 'A libre acceso', FCR: '1.8 - 2.0', benefits: ['Maximiza el crecimiento de tejido magro', 'Reforzado con lisina y metionina sintética', 'Excelente palatabilidad'] },
    { name: 'Cerdo Desarrollo (Fase 3)', protein: '16.0%', stage: 'Engorda media (30-60 kg)', dosage: 'A libre acceso', FCR: '2.2 - 2.5', benefits: ['Desarrollo eficiente y simétrico', 'Alta energía metabolizable', 'Estructura ósea óptima'] },
    { name: 'Cerdo Engorda Final (Fase 4)', protein: '14.0%', stage: 'Finalización (60-110 kg)', dosage: 'A libre acceso', FCR: '2.8 - 3.0', benefits: ['Baja deposición de grasa dorsal', 'Consistencia óptima en canal', 'Salida rápida al rastro en 145 días'] }
  ],
  aves: [
    { name: 'Ave Iniciación Peletizado', protein: '22.0%', stage: 'Polla de reemplazo (1-6 semanas)', dosage: 'A libre acceso', FCR: '1.5 - 1.6', benefits: ['Pellet ultra-fino de fácil deglución', 'Reforzado con coccidiostato', 'Excelente viabilidad de parvada'] },
    { name: 'Ave Postura Fase Única', protein: '17.5%', stage: 'Aves ponedoras en producción', dosage: '110-120g diarios por ave', FCR: '1.8 (docenas)', benefits: ['Calcio biodisponible para cascarón fuerte', 'Yema con pigmentación óptima y homogénea', 'Alta persistencia de la postura'] },
    { name: 'Pollo Engorda Final', protein: '19.0%', stage: 'Engorda rápida (4 semanas a mercado)', dosage: 'A libre acceso', FCR: '1.7 - 1.8', benefits: ['Ganancia diaria superior a 70g', 'Rápido desarrollo de pechuga', 'Cero mermas metabólicas'] }
  ],
  ganado: [
    { name: 'Becerro Engorda Rumen', protein: '15.0%', stage: 'Desarrollo y engorda en corral', dosage: '2.5% del peso corporal', FCR: '5.2 - 5.5', benefits: ['Prevención de acidosis ruminal', 'Alta concentración de energía neta de ganancia', 'Excelente asimilación de fibra'] },
    { name: 'Vaca Lechera Premium', protein: '18.0%', stage: 'Producción de alta lactación', dosage: '1kg por cada 3L de leche producida', FCR: '1.4 (eficiencia)', benefits: ['Incrementa sólidos totales en leche', 'Alta energía para prevenir cetosis posparto', 'Reforzado con levaduras vivas'] }
  ],
  ovinos: [
    { name: 'Borrego Engorda Premium', protein: '16.0%', stage: 'Crecimiento y engorda en corral', dosage: 'A libre acceso con rastrojo', FCR: '3.3 - 3.5', benefits: ['Fórmula libre de cobre para evitar toxicidad', 'Contiene cloruro de amonio para prevenir urolitiasis', 'Excelente conversión en canal'] }
  ]
};

function ProductosDetalle() {
  const [activeCategory, setActiveCategory] = useState('cerdos');
  const [expandedProduct, setExpandedProduct] = useState(0);

  const changeCategory = (category) => {
    setActiveCategory(category);
    setExpandedProduct(0);
  };

  return (
    <div className="productos-page fade-in" style={{ paddingTop: '8rem', paddingBottom: '4rem' }}>
      {/* Hero Productos */}
      <section className="section-container" style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <span className="badge-premium">Fichas Técnicas</span>
        <h1 className="hero-title" style={{ fontSize: '3rem', margin: '1rem 0', color: 'var(--color-primary)' }}>
          Portafolio Nutricional <span style={{ color: 'var(--color-secondary)' }}>PROINPE</span>
        </h1>
        <p className="text-secondary" style={{ fontSize: '1.2rem', maxWidth: '800px', margin: '0 auto', lineHeight: '1.6' }}>
          Consulte las especificaciones garantizadas de nuestras fórmulas desarrolladas por especialistas zootecnistas para acelerar el desarrollo metabólico de su granja.
        </p>
      </section>

      {/* Selectores de Categoría */}
      <section className="section-container" style={{ marginBottom: '3rem' }}>
        <p className="product-tabs-hint" id="product-tabs-hint">Desliza para explorar las especies disponibles.</p>
        <div className="tabs-container product-category-tabs" aria-describedby="product-tabs-hint" style={{ justifyContent: 'center', display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <button 
            onClick={() => changeCategory('cerdos')} 
            className={`tab-btn ${activeCategory === 'cerdos' ? 'active' : ''}`} 
            style={{ fontSize: '1.05rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
          >
            <PigIcon size={16} /> Porcinos (Cerdos)
          </button>
          <button 
            onClick={() => changeCategory('aves')} 
            className={`tab-btn ${activeCategory === 'aves' ? 'active' : ''}`} 
            style={{ fontSize: '1.05rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
          >
            <ChickenIcon size={16} /> Avicultura (Aves)
          </button>
          <button 
            onClick={() => changeCategory('ganado')} 
            className={`tab-btn ${activeCategory === 'ganado' ? 'active' : ''}`} 
            style={{ fontSize: '1.05rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
          >
            <CowIcon size={16} /> Ganado Mayor (Bovinos)
          </button>
          <button 
            onClick={() => changeCategory('ovinos')} 
            className={`tab-btn ${activeCategory === 'ovinos' ? 'active' : ''}`} 
            style={{ fontSize: '1.05rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
          >
            <SheepIcon size={16} /> Ovinos (Borregos)
          </button>
        </div>
      </section>

      {/* Grid de Productos Técnicos */}
      <section className="section-container">
        <div className="product-detail-list gsap-stagger-grid" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {DETAILED_PRODUCTS[activeCategory].map((prod, idx) => (
            <div key={idx} className={`glass-card card-3d-frame product-detail-card ${expandedProduct === idx ? 'is-expanded glow-border-gold' : ''}`} style={{ borderLeft: '5px solid var(--color-primary)', background: '#ffffff' }}>
              <div className="product-detail-header" style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-light)', paddingBottom: '1rem' }}>
                <div>
                  <h3 className="product-detail-title" style={{ color: 'var(--color-primary)', fontSize: '1.5rem', margin: 0 }}>{prod.name}</h3>
                  <span className="text-secondary" style={{ fontSize: '0.9rem' }}>Etapa: {prod.stage}</span>
                </div>
                <div className="product-detail-stats" style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
                  <div className="product-detail-stat" style={{ background: 'rgba(0,0,0,0.02)', padding: '0.5rem 1rem', borderRadius: '8px', border: '1px solid var(--border-light)', textAlign: 'center' }}>
                    <span style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)' }}>Proteína Cruda</span>
                    <strong style={{ color: 'var(--color-primary)', fontSize: '1.1rem' }}>{prod.protein}</strong>
                  </div>
                  <div className="product-detail-stat" style={{ background: 'rgba(22, 163, 74, 0.08)', padding: '0.5rem 1rem', borderRadius: '8px', border: '1px solid rgba(22, 163, 74, 0.15)', textAlign: 'center' }}>
                    <span style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)' }}>Tasa FCR Estimada</span>
                    <strong style={{ color: '#16a34a', fontSize: '1.1rem' }}>{prod.FCR}</strong>
                  </div>
                </div>
              </div>

              <button
                type="button"
                className="product-detail-toggle"
                aria-expanded={expandedProduct === idx}
                aria-controls={`product-detail-${activeCategory}-${idx}`}
                onClick={() => setExpandedProduct((current) => current === idx ? -1 : idx)}
              >
                <span>{expandedProduct === idx ? 'Ocultar ficha' : 'Ver ficha completa'}</span>
                <ChevronDown size={18} aria-hidden="true" />
              </button>

              <div id={`product-detail-${activeCategory}-${idx}`} className="grid-2 product-detail-body">
                <div>
                  <h4 style={{ color: 'var(--text-primary)', fontSize: '1.1rem', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                    <ClipboardList size={16} className="text-cyan" style={{ color: 'var(--color-primary)' }} />
                    Beneficios Clave
                  </h4>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {prod.benefits.map((b, bIdx) => (
                      <li key={bIdx} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                        <Check size={14} className="text-emerald" style={{ flexShrink: 0, color: '#16a34a' }} />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 style={{ color: 'var(--text-primary)', fontSize: '1.1rem', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                    <Zap size={16} className="text-cyan" style={{ color: 'var(--color-primary)' }} />
                    Dosificación y Consumo
                  </h4>
                  <p className="text-secondary" style={{ fontSize: '0.95rem', lineHeight: '1.6' }}>
                    {prod.dosage}. Consulte a nuestros veterinarios de campo para un plan de alimentación específico según el peso y genética de sus animales.
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA de Solicitud */}
      <section className="section-container text-center product-cta" style={{ marginTop: '4rem' }}>
        <div className="glass-card product-cta-card" style={{ background: 'var(--color-primary)', border: 'none', color: '#fff', padding: '3rem' }}>
          <h2 style={{ color: '#fff', fontSize: '2rem', marginBottom: '1rem' }}>¿Necesitas una Fórmula Personalizada B2B?</h2>
          <p style={{ maxWidth: '600px', margin: '0 auto 2rem', opacity: 0.9, lineHeight: 1.5 }}>
            A partir de 10 toneladas fabricamos maquila bajo demanda con las especificaciones y aditivos exactos recomendados por su nutriólogo veterinario.
          </p>
          <Link to="/contacto" className="btn-primary" style={{ background: 'var(--color-secondary)', color: '#fff', padding: '0.85rem 2rem' }}>
            Solicitar Cotización de Maquila
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  );
}

export default ProductosDetalle;
