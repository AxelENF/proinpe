import React, { useState } from 'react';
import { Microscope, ShoppingBag, Truck, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

function ModeloOperativo() {
  const [expanded, setExpanded] = useState(null);

  const toggleExpand = (idx) => {
    setExpanded(expanded === idx ? null : idx);
  };

  const models = [
    {
      title: 'Maquila Especializada B2B',
      desc: 'Formulación personalizada bajo demanda a partir de 10 toneladas. El productor suministra o aprueba la fórmula nutricional y PROINPE realiza el procesamiento, peletizado y envasado industrial.',
      icon: Microscope,
      details: 'Ideal para grandes productores agropecuarios que cuentan con su propio equipo de zootecnistas pero carecen de la infraestructura de molienda y peletizado de gran volumen. Garantizamos coeficientes de variación de mezclado menores al 5%.'
    },
    {
      title: 'Alimento Comercial de Alto Tránsito',
      desc: 'Portafolio estándar optimizado para distribuidores mayoristas y forrajeras locales en sacos de 40 kg. Stock permanente listo para despacho inmediato.',
      icon: ShoppingBag,
      details: 'Líneas especializadas para inicio, crecimiento, desarrollo y engorda final de porcinos, aves de postura y ovinos. Descuentos escalonados por volumen y facilidades de financiamiento para distribuidores aprobados.'
    },
    {
      title: 'Despacho Centralizado y Logística',
      desc: 'Entrega prioritaria directa en granja o almacén. Flota de carga coordinada desde nuestra planta matriz en Tecamachalco para cobertura regional inmediata.',
      icon: Truck,
      details: 'Garantizamos plazos de entrega menores a 48 horas en el Valle de Puebla, Tlaxcala, Veracruz y Oaxaca. Despachos a granel o consolidados en sacos sobre tarimas con estrictos controles de bioseguridad en el transporte.'
    }
  ];

  return (
    <div className="modelo-operativo">
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <span className="badge-premium">Modelos de Cooperación</span>
        <h2 className="section-title">Infraestructura y Soluciones a Tu Medida</h2>
        <p className="section-subtitle">
          Operamos bajo tres modalidades de valor diseñadas para maximizar la rentabilidad de distribuidores y productores corporativos.
        </p>
      </div>

      <div className="grid-3">
        {models.map((m, idx) => {
          const Icon = m.icon;
          const isExpanded = expanded === idx;
          return (
            <div key={idx} className="glass-card strat-card" style={{ background: '#ffffff' }}>
              <div className="strat-card-header">
                <div className="strat-icon-wrapper" style={{ background: 'rgba(30, 64, 175, 0.08)', color: 'var(--color-primary)' }}>
                  <Icon size={24} />
                </div>
                <h3 className="strat-title">{m.title}</h3>
              </div>
              <p className="strat-desc text-secondary">{m.desc}</p>
              
              <button 
                className="strat-expand-btn" 
                onClick={() => toggleExpand(idx)}
                style={{ color: 'var(--color-primary)' }}
              >
                {isExpanded ? 'Ver menos detalles' : 'Ver requisitos técnicos'}
                <ChevronRight size={14} style={{ transform: isExpanded ? 'rotate(90deg)' : 'none', transition: 'transform 0.2s' }} />
              </button>

              {isExpanded && (
                <div className="strat-details fade-in" style={{ borderTop: '1px solid var(--border-light)', marginTop: '1rem', paddingTop: '1rem', color: 'var(--text-secondary)' }}>
                  {m.details}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div style={{ textAlign: 'center', marginTop: '3rem' }}>
        <Link to="/procesos" className="btn-primary" style={{ padding: '0.85rem 2rem' }}>
          Conoce Nuestro Proceso Industrial
        </Link>
      </div>
    </div>
  );
}

export default ModeloOperativo;
