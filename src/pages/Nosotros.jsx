import React from 'react';
import { Shield, Target, Landmark, Award } from 'lucide-react';
import '../nosotros-mobile.css';

function Nosotros() {
  const values = [
    { title: 'Bioseguridad Estricta', desc: 'Control total de patógenos en el ingreso de materias primas para proteger el estatus sanitario de las granjas.', icon: Shield },
    { title: 'Nutrición Científica', desc: 'Formulaciones exactas basadas en los últimos requerimientos nutricionales para cada etapa biológica.', icon: Target },
    { title: 'Transparencia de Sourcing', desc: 'Granos certificados libres de micotoxinas y sin subproductos de baja digestibilidad.', icon: Award }
  ];

  return (
    <div className="nosotros-page fade-in" style={{ paddingTop: '8rem', paddingBottom: '4rem' }}>
      {/* Hero Nosotros */}
      <section className="section-container" style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <span className="badge-premium">Identidad y Liderazgo</span>
        <h1 className="hero-title" style={{ fontSize: '3rem', margin: '1rem 0', color: 'var(--color-primary)' }}>
          Desde 2008 transformando el <span style={{ color: 'var(--color-secondary)' }}>rendimiento pecuario</span>
        </h1>
        <p className="text-secondary" style={{ fontSize: '1.2rem', maxWidth: '800px', margin: '0 auto', lineHeight: '1.6' }}>
          Ubicados en el corazón de la zona agropecuaria del Valle de Puebla, somos el pilar de nutrición para cientos de productores avícolas, porcícolas y ganaderos en el centro y sur del país.
        </p>
      </section>

      {/* Misión y Visión */}
      <section className="section-container grid-2" style={{ marginBottom: '4rem' }}>
        <div className="glass-card" style={{ background: '#ffffff' }}>
          <h2 style={{ color: 'var(--color-primary)', fontSize: '1.5rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Target className="text-cyan" style={{ color: 'var(--color-primary)' }} />
            Nuestra Misión
          </h2>
          <p className="text-secondary" style={{ fontSize: '1rem', lineHeight: '1.6' }}>
            Asegurar la máxima conversión alimenticia de los animales mediante nutrición científica avanzada, reduciendo los costos operativos de los productores pecuarios y garantizando la viabilidad económica del campo mexicano.
          </p>
        </div>

        <div className="glass-card" style={{ background: '#ffffff' }}>
          <h2 style={{ color: 'var(--color-primary)', fontSize: '1.5rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Landmark className="text-cyan" style={{ color: 'var(--color-primary)' }} />
            Nuestra Visión
          </h2>
          <p className="text-secondary" style={{ fontSize: '1rem', lineHeight: '1.6' }}>
            Consolidarnos como el referente tecnológico, logístico y de maquila de alimento balanceado (Contract Manufacturing) del Valle de Puebla y del sur del país para el año 2030, liderando la adopción de procesos sustentables y digitales.
          </p>
        </div>
      </section>

      {/* Historia y Autoridad Regional */}
      <section className="section-container" style={{ marginBottom: '4rem' }}>
        <div className="glass-card" style={{ padding: '3rem', background: '#ffffff' }}>
          <h2 style={{ color: 'var(--text-primary)', fontSize: '2rem', marginBottom: '1.5rem', textAlign: 'center' }}>
            Liderazgo Regional Comprobado
          </h2>
          <div className="grid-3" style={{ textAlign: 'center', gap: '2rem', marginTop: '2rem' }}>
            <div>
              <span style={{ color: 'var(--color-primary)', fontSize: '3rem', fontWeight: 800, fontFamily: 'var(--font-heading)' }}>+15</span>
              <p style={{ color: 'var(--text-primary)', fontWeight: 600, margin: '0.5rem 0' }}>Años de Experiencia</p>
              <p className="text-secondary" style={{ fontSize: '0.85rem' }}>Fundados en 2008 en Tecamachalco, Puebla, superando las crisis sanitarias y logísticas del sector.</p>
            </div>
            <div>
              <span style={{ color: 'var(--color-primary)', fontSize: '3rem', fontWeight: 800, fontFamily: 'var(--font-heading)' }}>+150k</span>
              <p style={{ color: 'var(--text-primary)', fontWeight: 600, margin: '0.5rem 0' }}>Toneladas Despachadas</p>
              <p className="text-secondary" style={{ fontSize: '0.85rem' }}>Nutriendo la cadena alimentaria regional con despachos eficientes de alta capacidad.</p>
            </div>
            <div>
              <span style={{ color: 'var(--color-primary)', fontSize: '3rem', fontWeight: 800, fontFamily: 'var(--font-heading)' }}>100%</span>
              <p style={{ color: 'var(--text-primary)', fontWeight: 600, margin: '0.5rem 0' }}>Cumplimiento Nutricional</p>
              <p className="text-secondary" style={{ fontSize: '0.85rem' }}>Verificación bromatológica en lote para garantizar que no existan mermas metabólicas.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Valores */}
      <section className="section-container">
        <h2 className="section-title text-center" style={{ marginBottom: '3rem' }}>Los Pilares que nos Sostienen</h2>
        <div className="grid-3">
          {values.map((val, idx) => {
            const Icon = val.icon;
            return (
              <div key={idx} className="glass-card text-center" style={{ padding: '2.5rem 1.5rem', background: '#ffffff' }}>
                <div className="strat-icon-wrapper" style={{ margin: '0 auto 1.5rem', background: 'rgba(30, 64, 175, 0.08)', color: 'var(--color-primary)' }}>
                  <Icon size={24} />
                </div>
                <h3 style={{ color: 'var(--text-primary)', fontSize: '1.25rem', marginBottom: '0.75rem' }}>{val.title}</h3>
                <p className="text-secondary" style={{ fontSize: '0.9rem', lineHeight: '1.5' }}>{val.desc}</p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export default Nosotros;
