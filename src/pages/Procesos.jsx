import React from 'react';
import { Settings, CheckCircle2, ShieldCheck, Microscope, Database, FileSpreadsheet } from 'lucide-react';
import '../procesos-mobile.css';

function Procesos() {
  const steps = [
    { 
      title: 'Sourcing e Ingreso de Granos', 
      desc: 'Seleccionamos únicamente granos de maíz, sorgo y soya de grado Premium. Cada camión ingresa a análisis bromatológico rápido para descartar presencia de aflatoxinas y micotoxinas que afecten al ganado.',
      icon: Database 
    },
    { 
      title: 'Molienda de Precisión', 
      desc: 'El grano es procesado a un tamaño de partícula milimétrico específico para asegurar la digestibilidad óptima por especie. La homogeneidad evita la segregación del alimento.',
      icon: Settings 
    },
    { 
      title: 'Dosificación por Software Zootécnico', 
      desc: 'Sistemas automatizados pesan los macro y micro-ingredientes (aminoácidos, vitaminas, minerales) según la fórmula. La precisión evita desbalances nutricionales.',
      icon: FileSpreadsheet 
    },
    { 
      title: 'Mezclado de Alta Calidad', 
      desc: 'El mezclador homogeniza los ingredientes. Logramos un coeficiente de variación menor al 5%, garantizando que cada pellet o porción de harina tenga la receta exacta.',
      icon: ShieldCheck 
    },
    { 
      title: 'Acondicionamiento y Peletizado', 
      desc: 'Aplicación de vapor a alta temperatura para pasteurizar el alimento (destruyendo Salmonella y Coliformes) y compactado por extrusión para dar consistencia al pellet, evitando mermas en comederos.',
      icon: Microscope 
    }
  ];

  return (
    <div className="procesos-page fade-in" style={{ paddingTop: '8rem', paddingBottom: '4rem' }}>
      {/* Hero Procesos */}
      <section className="section-container" style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <span className="badge-premium">Ingeniería Nutricional</span>
        <h1 className="hero-title" style={{ fontSize: '3rem', margin: '1rem 0', color: 'var(--color-primary)' }}>
          Cómo producimos el <span style={{ color: 'var(--color-secondary)' }}>alimento líder del mercado</span>
        </h1>
        <p className="text-secondary" style={{ fontSize: '1.2rem', maxWidth: '800px', margin: '0 auto', lineHeight: '1.6' }}>
          En Tecamachalco no hacemos forrajes a granel, diseñamos ingeniería biológica. Controlamos rigurosamente cada fase del proceso de producción para asegurar la reducción del FCR.
        </p>
      </section>

      {/* Flujo de Producción */}
      <section className="section-container" style={{ marginBottom: '4rem' }}>
        <h2 style={{ color: 'var(--text-primary)', fontSize: '2rem', marginBottom: '2.5rem', textAlign: 'center' }}>
          Nuestra Línea de Producción Automatizada
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div key={idx} className="glass-card process-step-card" style={{ display: 'flex', gap: '2rem', alignItems: 'center', flexWrap: 'wrap', background: '#ffffff' }}>
                <div style={{ 
                  background: 'rgba(30, 64, 175, 0.08)', 
                  color: 'var(--color-primary)', 
                  width: '64px', 
                  height: '64px', 
                  borderRadius: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  <Icon size={32} />
                </div>
                <div className="process-step-copy" style={{ flex: 1, minWidth: 0 }}>
                  <span style={{ color: 'var(--color-secondary)', fontSize: '0.85rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    Paso {idx + 1}
                  </span>
                  <h3 style={{ color: 'var(--text-primary)', fontSize: '1.4rem', margin: '0.25rem 0' }}>{step.title}</h3>
                  <p className="text-secondary" style={{ fontSize: '0.95rem', lineHeight: '1.6', margin: 0 }}>{step.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Control de Calidad en Laboratorio */}
      <section className="section-container">
        <div className="glass-card process-quality-card" style={{ display: 'flex', gap: '3rem', alignItems: 'center', flexWrap: 'wrap', padding: '3rem', background: '#ffffff' }}>
          <div className="process-quality-copy" style={{ flex: 1, minWidth: 0 }}>
            <span className="badge-premium" style={{ background: 'rgba(22, 163, 74, 0.08)', color: '#16a34a' }}>
              Laboratorio Bromatológico
            </span>
            <h2 style={{ color: 'var(--text-primary)', fontSize: '2rem', margin: '1rem 0 1.5rem' }}>
              Validación Científica del Alimento
            </h2>
            <p className="text-secondary" style={{ fontSize: '1rem', lineHeight: '1.6', marginBottom: '1.5rem' }}>
              Nuestro laboratorio analiza periódicamente muestras aleatorias de alimento terminado. Aseguramos el porcentaje preciso de:
            </p>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-primary)', fontSize: '0.95rem' }}>
                <CheckCircle2 size={16} className="text-emerald" style={{ color: '#16a34a' }} /> Proteína Cruda (Aminoácidos esenciales de lisina y metionina)
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-primary)', fontSize: '0.95rem' }}>
                <CheckCircle2 size={16} className="text-emerald" style={{ color: '#16a34a' }} /> Extracto Etéreo (Grasa como fuente de energía metabolizable)
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-primary)', fontSize: '0.95rem' }}>
                <CheckCircle2 size={16} className="text-emerald" style={{ color: '#16a34a' }} /> Fibra Detergente Neutra (Digestibilidad del rumen)
              </li>
            </ul>
          </div>
          <div className="process-quality-visual" style={{ flex: 1, minWidth: 0, display: 'flex', justifyContent: 'center' }}>
            <img 
              src="/images/laboratory.png" 
              alt="Laboratorio bromatológico de control de calidad" 
              style={{ width: '100%', borderRadius: '24px', boxShadow: '0 15px 30px rgba(0,0,0,0.1)' }}
            />
          </div>
        </div>
      </section>
    </div>
  );
}

export default Procesos;
