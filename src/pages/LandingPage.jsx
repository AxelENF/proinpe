import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  CheckCircle2, ChevronDown, ChevronRight,
  Sparkles
} from 'lucide-react';
import { PigIcon, ChickenIcon, CowIcon, SheepIcon } from '../components/AnimalIcons';
import FcrSpeciesScorecard from '../components/FcrSpeciesScorecard';
import PlantToFarm from '../components/PlantToFarm';
import TiltCard from '../components/TiltCard';
import { ConversionEvidence } from '../components/ConversionEvidence';
import ProinpeExperienceHero from '../components/ProinpeExperienceHero';
import ProinpeUtilityTicker from '../components/ProinpeUtilityTicker';
import '../landing-mobile.css';


gsap.registerPlugin(useGSAP, ScrollTrigger);

function LandingPage() {
  const landingRef = useRef(null);
  const [openFaq, setOpenFaq] = useState(null);
  const [activeCategory, setActiveCategory] = useState('cerdos');

  // State for the Digital Ordering Channel Configurator (Showroom Demo)
  const [orderSpecie, setOrderSpecie] = useState('cerdos');
  const [selectedFormulaId, setSelectedFormulaId] = useState('pig-ini');
  const [orderQuantity, setOrderQuantity] = useState(5); // default 5 tons
  const [quantityUnit, setQuantityUnit] = useState('tons'); // tons or bags
  const [orderBranch, setOrderBranch] = useState('tecamachalco');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerFarm, setCustomerFarm] = useState('');
  const [showOrderSuccess, setShowOrderSuccess] = useState(false);
  const [generatedOrder, setGeneratedOrder] = useState(null);

  useEffect(() => {
    // Schema.org LocalBusiness – SEO técnico, AEO y legibilidad para LLMs
    const localBusinessSchema = {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "@id": "https://proinpe.com/#organization",
      "name": "PROINPE – Productos Industriales Pecuarios",
      "description": "Fabricante y distribuidor de alimento balanceado peletizado para porcinos, aves, bovinos y ovinos en el Valle de Puebla. Especialistas en reducción de FCR (Feed Conversion Ratio) y maquila industrial B2B desde 10 toneladas.",
      "url": "https://proinpe.com",
      "telephone": "+52-249-103-1289",
      "foundingDate": "2008",
      "areaServed": ["Puebla", "Tlaxcala", "Veracruz", "Oaxaca"],
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Privada Prisciliano Ruiz No. 301",
        "addressLocality": "Tecamachalco",
        "addressRegion": "Puebla",
        "postalCode": "75480",
        "addressCountry": "MX"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 18.8861,
        "longitude": -97.7269
      },
      "openingHoursSpecification": [
        { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday"], "opens": "08:00", "closes": "18:00" },
        { "@type": "OpeningHoursSpecification", "dayOfWeek": "Saturday", "opens": "08:00", "closes": "14:00" }
      ],
      "makesOffer": [
        { "@type": "Offer", "name": "Alimento peletizado para porcinos", "description": "Fórmulas en 4 fases: Iniciador (FCR 1.2-1.3), Crecimiento (FCR 1.8-2.0), Desarrollo (FCR 2.2-2.5), Engorda Final (FCR 2.8-3.0)." },
        { "@type": "Offer", "name": "Alimento peletizado para avicultura", "description": "Postura (FCR 1.8), Iniciación pollito (FCR 1.5-1.6), Engorda rápida (FCR 1.7-1.8)." },
        { "@type": "Offer", "name": "Maquila industrial B2B", "description": "Procesamiento de fórmulas propias a partir de 10 toneladas con reporte bromatológico por lote y coeficiente de variación CV <5%." }
      ]
    };

    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "¿Cómo reducir el FCR (Tasa de Conversión Alimenticia) en granjas de Puebla?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Las fórmulas PROINPE utilizan peletizado termo-controlado a 82°C que gelatiniza almidones y previene la segregación de finos en comedero, logrando FCR garantizado de 1.2-1.3 en iniciación de cerdos y 1.8 en aves ponedoras en el Valle de Puebla. Esto permite adelantar el rastro 10-15 días por ciclo."
          }
        },
        {
          "@type": "Question",
          "name": "¿Dónde se produce y distribuye el alimento peletizado PROINPE?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "PROINPE opera su planta matriz formuladora en Tecamachalco, Puebla, con sucursal de distribución principal en Tepeaca y centro de distribución en Huixcolotla. Atiende granjas ganaderas, porcinas y avícolas en Puebla, Tlaxcala, Veracruz y Oaxaca."
          }
        },
        {
          "@type": "Question",
          "name": "¿Qué es la maquila de alimento balanceado y desde qué volumen ofrecen el servicio?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "La maquila industrial consiste en procesar fórmulas propias del cliente bajo las especificaciones exactas de su nutriólogo veterinario. PROINPE ofrece este servicio desde 10 toneladas, con mezclado homogéneo garantizado (CV <5%), reporte bromatológico por lote y confidencialidad total de la fórmula."
          }
        },
        {
          "@type": "Question",
          "name": "¿Ofrecen crédito a productores y distribuidores ganaderos?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Los distribuidores y productores calificados acceden a una línea de crédito comercial rotativo a través del Portal B2B de PROINPE, permitiendo programar lotes y diferir pagos según sus ciclos de venta."
          }
        }
      ]
    };

    const injectSchema = (id, data) => {
      let el = document.getElementById(id);
      if (!el) {
        el = document.createElement('script');
        el.type = 'application/ld+json';
        el.id = id;
        document.head.appendChild(el);
      }
      el.innerHTML = JSON.stringify(data);
    };

    injectSchema('local-business-schema', localBusinessSchema);
    injectSchema('faq-schema-jsonld', faqSchema);

    return () => {
      ['local-business-schema', 'faq-schema-jsonld'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.remove();
      });
    };
  }, []);

  const speciesList = {
    cerdos: {
      name: 'Porcino',
      icon: PigIcon,
      formulas: [
        { id: 'pig-ini', name: 'Cerdo Iniciador Premium', priceTon: 9400, bagPrice: 376, fcr: '1.2 - 1.3', protein: '21.0%', desc: 'Acelerador de peso inicial en destete (pellet 1/8").' },
        { id: 'pig-grow', name: 'Cerdo Crecimiento y Engorda', priceTon: 8900, bagPrice: 356, fcr: '1.8 - 2.0', protein: '18.5%', desc: 'Maximiza el tejido magro y reduce grasa dorsal.' }
      ]
    },
    aves: {
      name: 'Avícola',
      icon: ChickenIcon,
      formulas: [
        { id: 'ave-post', name: 'Ave Postura Concentrado', priceTon: 9800, bagPrice: 392, fcr: '1.8 (docenas)', protein: '17.5%', desc: 'Calcio biodisponible para dureza de cascarón.' },
        { id: 'ave-ini', name: 'Iniciación Pollito Fuerte', priceTon: 10200, bagPrice: 408, fcr: '1.5 - 1.6', protein: '22.0%', desc: 'Micro-pellet de alta digestibilidad intestinal.' }
      ]
    },
    ganado: {
      name: 'Bovino',
      icon: CowIcon,
      formulas: [
        { id: 'cow-lech', name: 'Bovino Lechero Rumen Plus', priceTon: 8900, bagPrice: 356, fcr: '1.4 (eficiencia)', protein: '18.0%', desc: 'Optimiza la degradabilidad de fibra forrajera.' },
        { id: 'cow-grow', name: 'Becerro Engorda Rápida', priceTon: 8700, bagPrice: 348, fcr: '5.2 - 5.5', protein: '15.0%', desc: 'Alta concentración de energía metabólica.' }
      ]
    },
    ovinos: {
      name: 'Ovino',
      icon: SheepIcon,
      formulas: [
        { id: 'sheep-grow', name: 'Borrego Crecimiento y Engorda', priceTon: 9100, bagPrice: 364, fcr: '3.3 - 3.5', protein: '16.0%', desc: 'Equilibrio mineral contra la urolitiasis obstructiva.' }
      ]
    }
  };

  const branches = [
    { id: 'tecamachalco', name: 'Planta Matriz Tecamachalco', type: 'Planta Formuladora', address: 'Privada Prisciliano Ruiz No. 301, Tecamachalco, Pue.', phone: '(249) 103 1289', status: 'activa', label: 'Sede Matriz' },
    { id: 'tepeaca', name: 'Bodega Principal Tepeaca', type: 'Bodega de Despacho', address: 'Calle 19 Sur No. 310, Tepeaca, Pue.', phone: '(249) 688 2208', status: 'activa', label: 'Bodega Despacho' },
    { id: 'huixcolotla', name: 'Centro de Distribución Huixcolotla', type: 'Punto de Venta Autorizado', address: 'Central de Abastos Huixcolotla, Puebla', phone: '(249) 103 1289', status: 'activa', label: 'Centro Distribución' },
    { id: 'acatzingo', name: 'Punto de Venta Acatzingo', type: 'Distribuidora', address: 'Entrada Principal Acatzingo, Pue.', phone: 'En habilitación', status: 'planificada', label: 'Prototipo' },
    { id: 'tehuacan', name: 'Distribuidora Tehuacán', type: 'Punto de Venta Autorizado', address: 'Zona Industrial Tehuacán, Pue.', phone: 'En habilitación', status: 'planificada', label: 'Prototipo' }
  ];

  const faqs = [
    { 
      question: '¿Cómo funciona el pedido digital directo y la maquila?', 
      answer: 'A través de nuestro cotizador digital puedes ingresar los requerimientos básicos de tu granja. Para volúmenes mayores a 10 toneladas, adaptamos la formulación en base a tus especificaciones zootécnicas. Los pedidos se envían directo a la cola de molienda en la planta de Tecamachalco.' 
    },
    { 
      question: '¿Por qué el alimento PROINPE reduce los días de salida al mercado?', 
      answer: 'Utilizamos tecnología de peletizado de alta temperatura que gelatiniza los almidones del grano, lo que facilita la digestión del animal. Esto reduce la Tasa de Conversión Alimenticia (FCR) hasta en un 15%, permitiendo adelantar el rastro entre 10 y 15 días.' 
    },
    { 
      question: '¿Ofrecen maquila para marcas particulares o fórmulas propias?', 
      answer: 'Sí. Procesamos maquila desde 10 toneladas con mezclado homogéneo garantizado (CV <5%), manteniendo la confidencialidad de la fórmula y entregando reporte bromatológico por lote.' 
    },
    { 
      question: '¿Ofrecen crédito directo a productores y distribuidores?', 
      answer: 'Nuestros distribuidores y productores calificados acceden a una línea de crédito comercial rotativo a través del Portal B2B para programar lotes y diferir pagos según sus ciclos de venta.' 
    }
  ];

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const handleSpecieChange = (specieKey) => {
    setOrderSpecie(specieKey);
    const defaultFormula = speciesList[specieKey].formulas[0].id;
    setSelectedFormulaId(defaultFormula);
  };

  const getActiveFormulaDetails = () => {
    return speciesList[orderSpecie].formulas.find(f => f.id === selectedFormulaId) || speciesList[orderSpecie].formulas[0];
  };

  const activeFormula = getActiveFormulaDetails();

  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    gsap.from('.conversion-evidence-card', {
      opacity: 0,
      y: 22,
      duration: 0.58,
      stagger: 0.09,
      ease: 'power3.out',
      immediateRender: false,
      scrollTrigger: {
        trigger: '.conversion-evidence-rail',
        start: 'top 86%',
        toggleActions: 'play none none none',
        once: true,
      },
    });

    gsap.from('.conversion-evidence-impact', {
      opacity: 0,
      y: 28,
      duration: 0.72,
      ease: 'power3.out',
      immediateRender: false,
      scrollTrigger: { trigger: '.conversion-evidence-impact', start: 'top 88%', toggleActions: 'play none none none', once: true },
    });

    return undefined;
  }, { scope: landingRef });

  // Price and weight calculations
  const totalBags = quantityUnit === 'tons' ? orderQuantity * 25 : orderQuantity;
  const totalTons = quantityUnit === 'tons' ? orderQuantity : orderQuantity / 25;
  const estimatedCost = quantityUnit === 'tons' ? totalTons * activeFormula.priceTon : totalBags * activeFormula.bagPrice;

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    setGeneratedOrder({ product: activeFormula.name });
    setShowOrderSuccess(true);
  };

  return (
    <div ref={landingRef} className="landing-page" style={{ position: 'relative' }}>

      <ProinpeExperienceHero />

      <ProinpeUtilityTicker />

      <ConversionEvidence />

      {/* ===== SHOWROOM VISUAL DEL COSTAL PROINPE (`#showroom`) ===== */}
      <section id="showroom" className="section" style={{ background: '#f8fafc', position: 'relative' }}>
        <div className="section-container">
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <span className="badge-premium">Showroom del Costal</span>
            <h2 className="section-title" style={{ marginTop: '0.5rem' }}>El Costal Oficial PROINPE: 40 kg de Rendimiento</h2>
            <p className="section-subtitle">Diseñado con sellado multicapa hermético para resguardar la frescura del peletizado en el clima cambiante del Valle de Puebla.</p>
          </div>

          <div className="costal-showroom-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '3rem', flexWrap: 'wrap' }}>
            {/* Visual del Costal con Hotspots */}
            <TiltCard className="costal-visual-box glow-border-gold gsap-float" style={{ position: 'relative', background: '#ffffff', padding: '1.5rem', borderRadius: '24px', textAlign: 'center', maxWidth: '340px' }}>
              <picture>
                <source srcSet="/images/proinpe-saco-real-retocado.jpg" type="image/jpeg" />
                <img
                  src="/images/proinpe-saco-real-retocado.png"
                  alt="Costal oficial PROINPE de alimento balanceado peletizado de 40 kg."
                  style={{ width: '100%', height: 'auto', maxHeight: '380px', objectFit: 'contain' }}
                  loading="lazy"
                />
              </picture>
              <div style={{ marginTop: '1rem', padding: '0.4rem 0.85rem', background: 'rgba(30,64,175,0.06)', borderRadius: '6px', fontSize: '0.78rem', fontWeight: 700, color: 'var(--color-primary)', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                <Sparkles size={13} style={{ color: 'var(--color-secondary)' }} />
                <span>Presentación Oficial de 40 kg al envasar</span>
              </div>
            </TiltCard>

            {/* Inspección Técnica (Hotspots / Cards - Carrusel Swipe en Móvil) */}
            <div className="costal-inspection-cards gsap-stagger-grid" style={{ flex: '1 1 320px', maxWidth: '520px', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <TiltCard className="glass-card" style={{ padding: '1.25rem', borderLeft: '4px solid var(--color-primary)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.4rem' }}>
                  <div className="hotspot-dot" />
                  <h3 style={{ margin: 0, fontSize: '1.1rem', color: 'var(--color-primary)' }}>Pellet 1/8" Termo-Controlado</h3>
                </div>
                <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
                  Inyección de vapor a 82°C que gelatiniza almidones de maíz. Evita la segregación de finos en comedero y garantiza consumo total.
                </p>
              </TiltCard>

              <TiltCard className="glass-card" style={{ padding: '1.25rem', borderLeft: '4px solid var(--color-secondary)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.4rem' }}>
                  <div className="hotspot-dot" />
                  <h3 style={{ margin: 0, fontSize: '1.1rem', color: 'var(--color-secondary)' }}>Proteína 100% Biodisponible</h3>
                </div>
                <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
                  Formulado con lisina y metionina sintética de alta asimilación. Maximiza la ganancia de masa magra sin deposición de grasa inerte.
                </p>
              </TiltCard>

              <TiltCard className="glass-card" style={{ padding: '1.25rem', borderLeft: '4px solid #16a34a' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.4rem' }}>
                  <div className="hotspot-dot" />
                  <h3 style={{ margin: 0, fontSize: '1.1rem', color: '#16a34a' }}>Control Bromatológico de Micotoxinas</h3>
                </div>
                <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
                  Cada lote pasa por laboratorio propio en Tecamachalco. Resguardo bioseguro para proteger la salud intestinal de la granja.
                </p>
              </TiltCard>
            </div>
          </div>
        </div>
      </section>

      <FcrSpeciesScorecard />

      {/* ===== CATÁLOGO DE ESPECIES (SHOWROOM POR PESTAÑAS) ===== */}
      <section className="section" style={{ background: '#ffffff', borderTop: '1px solid var(--border-light)' }}>
        <div className="section-container">
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <span className="badge-premium">Formulaciones Especializadas</span>
            <h2 className="section-title" style={{ marginTop: '0.5rem' }}>Catálogo por Especie Nutricional</h2>
            <p className="section-subtitle">Selecciona la especie para conocer las fórmulas diseñadas para el desarrollo del ganado.</p>
          </div>

          {/* Selector por Pestañas Horizontal */}
          <div className="product-category-tabs" style={{ display: 'flex', justifyContent: 'center', gap: '0.65rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
            {Object.keys(speciesList).map((specieKey) => {
              const SpecieIcon = speciesList[specieKey].icon;
              return (
                <button
                  key={specieKey}
                  type="button"
                  onClick={() => setActiveCategory(specieKey)}
                  className={`tab-btn ${activeCategory === specieKey ? 'active' : ''}`}
                  style={{ minHeight: '44px', padding: '0.6rem 1.25rem', fontSize: '0.95rem', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
                >
                  <SpecieIcon size={18} />
                  <span>{speciesList[specieKey].name}</span>
                </button>
              );
            })}
          </div>

          {/* Grilla de Tarjetas de Especie — GSAP 3D Tilt */}
          <div className="product-species-grid gsap-stagger-grid">
            {speciesList[activeCategory].formulas.map((formula) => (
              <TiltCard
                key={formula.id}
                as="article"
                className="product-species-card"
                style={{
                  background: '#ffffff',
                  padding: '1.5rem',
                  borderRadius: '16px',
                  border: '1px solid var(--border-light)',
                  boxShadow: '0 2px 12px rgba(15,23,42,0.06)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                  <span style={{ fontSize: '0.68rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.07em' }}>Prot. {formula.protein}</span>
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#16a34a', background: 'rgba(22,163,74,0.08)', padding: '0.18rem 0.6rem', borderRadius: '5px', border: '1px solid rgba(22,163,74,0.14)' }}>
                    FCR {formula.fcr}
                  </span>
                </div>

                <h3 style={{ fontSize: '1.1rem', color: 'var(--color-primary)', margin: '0 0 0.4rem', fontWeight: 700, lineHeight: 1.25 }}>{formula.name}</h3>
                <p style={{ fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: '1.55', margin: '0 0 1.25rem' }}>{formula.desc}</p>

                <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: '0.875rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', display: 'block', letterSpacing: '0.03em' }}>Saco 40 kg</span>
                    <strong style={{ fontSize: '1.05rem', color: 'var(--text-primary)', fontFamily: 'var(--font-heading)' }}>${formula.bagPrice} MXN</strong>
                  </div>
                  <Link to="/productos" className="btn-primary" style={{ padding: '0.4rem 0.85rem', fontSize: '0.76rem', gap: '0.3rem', borderRadius: '8px' }}>
                    Ver Ficha <ChevronRight size={12} />
                  </Link>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      <PlantToFarm />

      {/* ===== COTIZADOR / PEDIDO DIGITAL DEMO (`#simulador`) ===== */}
      <section id="simulador" className="section" style={{ background: '#f8fafc' }}>
        <div className="section-container">
          <div className="gsap-reveal" style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <span className="badge-premium gsap-badge">Cotizador Digital Demo</span>
            <h2 className="section-title" style={{ marginTop: '0.5rem' }}>Calcula tu Pedido en 3 Simples Pasos</h2>
            <p className="section-subtitle">Explora una composición de producto y volumen; esta vista no envía datos ni genera pedidos.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            {/* Formulario Interactivo por Pasos */}
            <div className="glass-card" style={{ background: '#ffffff', padding: '1.75rem', border: '1px solid var(--border-light)', borderRadius: '16px' }}>
              <form onSubmit={handlePlaceOrder} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                {/* Paso 1: Especie */}
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
                    1. Selección de Especie:
                  </label>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.5rem' }}>
                    {Object.keys(speciesList).map((key) => {
                      const IconComp = speciesList[key].icon;
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => handleSpecieChange(key)}
                          className={`tab-btn ${orderSpecie === key ? 'active' : ''}`}
                          style={{ padding: '0.5rem', fontSize: '0.85rem', justifyContent: 'center' }}
                        >
                          <IconComp size={15} /> {speciesList[key].name}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Paso 2: Fórmula y Volumen */}
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
                    2. Fórmula y Volumen:
                  </label>
                  <select
                    value={selectedFormulaId}
                    onChange={(e) => setSelectedFormulaId(e.target.value)}
                    className="form-control"
                    style={{ width: '100%', padding: '0.65rem', borderRadius: '10px', border: '1px solid var(--border-light)', marginBottom: '0.75rem' }}
                  >
                    {speciesList[orderSpecie].formulas.map(f => (
                      <option key={f.id} value={f.id}>{f.name} (${f.priceTon}/Ton)</option>
                    ))}
                  </select>

                  <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                    <input
                      type="number"
                      min="1"
                      max="100"
                      value={orderQuantity}
                      onChange={(e) => setOrderQuantity(Math.max(1, Number(e.target.value)))}
                      style={{ width: '90px', padding: '0.6rem', borderRadius: '10px', border: '1px solid var(--border-light)', fontWeight: 700 }}
                    />
                    <select
                      value={quantityUnit}
                      onChange={(e) => setQuantityUnit(e.target.value)}
                      style={{ flex: 1, padding: '0.6rem', borderRadius: '10px', border: '1px solid var(--border-light)' }}
                    >
                      <option value="tons">Toneladas (Lote / Granel)</option>
                      <option value="bags">Sacos de 40 kg</option>
                    </select>
                  </div>
                </div>

                {/* Paso 3: Sucursal y Datos */}
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
                    3. Sucursal de Retiro &amp; Contacto:
                  </label>
                  <select
                    value={orderBranch}
                    onChange={(e) => setOrderBranch(e.target.value)}
                    style={{ width: '100%', padding: '0.65rem', borderRadius: '10px', border: '1px solid var(--border-light)', marginBottom: '0.75rem' }}
                  >
                    {branches.map(b => (
                      <option key={b.id} value={b.id}>{b.name} ({b.label})</option>
                    ))}
                  </select>

                  <input
                    type="text"
                    placeholder="Tu nombre completo"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    style={{ width: '100%', padding: '0.6rem', borderRadius: '10px', border: '1px solid var(--border-light)', marginBottom: '0.5rem', boxSizing: 'border-box' }}
                  />
                  <input
                    type="text"
                    placeholder="Nombre de tu granja (opcional)"
                    value={customerFarm}
                    onChange={(e) => setCustomerFarm(e.target.value)}
                    style={{ width: '100%', padding: '0.6rem', borderRadius: '10px', border: '1px solid var(--border-light)', marginBottom: '0.5rem', boxSizing: 'border-box' }}
                  />
                  <input
                    type="tel"
                    placeholder="Teléfono móvil"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    style={{ width: '100%', padding: '0.6rem', borderRadius: '10px', border: '1px solid var(--border-light)', boxSizing: 'border-box' }}
                  />
                </div>

                <button type="submit" className="btn-primary" style={{ width: '100%', minHeight: '48px', justifyContent: 'center', marginTop: '0.5rem' }}>
                  Ver vista de cotización
                </button>
              </form>
            </div>

            {/* Resumen Ficha de Orden */}
            <div className="glass-card card-3d-frame-gold glow-border-gold" style={{ background: '#ffffff', padding: '1.75rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <span className="badge-premium" style={{ background: 'rgba(22, 163, 74, 0.08)', color: '#16a34a' }}>Ficha Resumen de Cotización</span>
                <h3 style={{ color: 'var(--color-primary)', fontSize: '1.35rem', marginTop: '0.75rem', marginBottom: '1rem' }}>{activeFormula.name}</h3>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.9rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-light)', paddingBottom: '0.5rem' }}>
                    <span style={{ color: 'var(--text-muted)' }}>Volumen total:</span>
                    <strong>{orderQuantity} {quantityUnit === 'tons' ? 'Tons' : 'Sacos'} ({totalTons} T)</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-light)', paddingBottom: '0.5rem' }}>
                    <span style={{ color: 'var(--text-muted)' }}>Presentación:</span>
                    <strong>{totalBags} sacos de 40 kg</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-light)', paddingBottom: '0.5rem' }}>
                    <span style={{ color: 'var(--text-muted)' }}>Proteína Garantizada:</span>
                    <strong style={{ color: 'var(--color-primary)' }}>{activeFormula.protein}</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-light)', paddingBottom: '0.5rem' }}>
                    <span style={{ color: 'var(--text-muted)' }}>FCR Estimado:</span>
                    <strong style={{ color: '#16a34a' }}>{activeFormula.fcr}</strong>
                  </div>
                </div>
              </div>

              <div style={{ marginTop: '1.5rem', background: '#f8fafc', padding: '1rem', borderRadius: '14px', border: '1px solid var(--border-light)' }}>
                <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textTransform: 'uppercase', display: 'block' }}>Total Estimado MXN</span>
                <span style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--color-primary)', fontFamily: 'var(--font-heading)' }}>
                  ${estimatedCost.toLocaleString()} MXN
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* ===== PREGUNTAS FRECUENTES (FAQS EN ACORDEÓN) ===== */}
      <section className="section" style={{ background: '#f8fafc', borderTop: '1px solid var(--border-light)' }}>
        <div className="section-container" style={{ maxWidth: '800px' }}>
          <div className="gsap-reveal" style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <span className="badge-premium gsap-badge">Dudas Frecuentes</span>
            <h2 className="section-title" style={{ marginTop: '0.5rem' }}>Respuestas a Productores y Distribuidores</h2>
          </div>

          <div className="accordion-group gsap-stagger-grid">
            {faqs.map((faq, idx) => (
              <div key={idx} className={`accordion-item ${openFaq === idx ? 'is-open' : ''}`}>
                <button
                  type="button"
                  className="accordion-header"
                  onClick={() => toggleFaq(idx)}
                  aria-expanded={openFaq === idx}
                >
                  <span>{faq.question}</span>
                  <ChevronDown size={20} />
                </button>
                {openFaq === idx && (
                  <div className="accordion-body">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="conversion-close" aria-labelledby="conversion-close-title">
        <img className="conversion-close__image" src="/images/livestock.png" alt="Ganado en una operación pecuaria." loading="lazy" />
        <div className="conversion-close__veil" aria-hidden="true" />
        <div className="section-container conversion-close__content">
          <span>PROINPE · energía en crecimiento</span>
          <h2 id="conversion-close-title">Conversemos sobre la etapa que sigue.</h2>
          <p>Una página clara también ayuda a iniciar una conversación clara: especie, etapa productiva y presentación que necesita tu operación.</p>
          <Link to="/contacto" className="conversion-close__cta">Conocer atención comercial <ChevronRight size={18} aria-hidden="true" /></Link>
        </div>
      </section>

      {/* Modal de Éxito del Pedido Demo */}
      {showOrderSuccess && generatedOrder && (
        <div style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(10,15,28,0.7)',
          backdropFilter: 'blur(10px)',
          zIndex: 1000,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '1.25rem'
        }}>
          <div style={{
            background: '#ffffff',
            maxWidth: '420px',
            width: '100%',
            padding: '2rem',
            textAlign: 'center',
            borderRadius: '20px',
            border: '1px solid var(--border-light)',
            boxShadow: '0 24px 48px -8px rgba(0,0,0,0.18)'
          }}>
            <div style={{ background: 'rgba(22,163,74,0.08)', border: '1px solid rgba(22,163,74,0.15)', color: '#16a34a', width: '52px', height: '52px', borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.25rem' }}>
              <CheckCircle2 size={26} />
            </div>
            <h3 style={{ fontSize: '1.35rem', color: 'var(--text-primary)', margin: '0 0 0.45rem', fontWeight: 700 }}>Vista demostrativa
            </h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '1.5rem', lineHeight: 1.55 }}>
              La cotización visual de <strong style={{ color: 'var(--text-primary)' }}>{generatedOrder.product}</strong> no envía datos ni confirma un pedido.
            </p>
            <button
              type="button"
              onClick={() => setShowOrderSuccess(false)}
              className="btn-secondary"
              style={{ width: '100%', minHeight: '44px', justifyContent: 'center', fontSize: '0.85rem' }}
            >
              Volver a la vista
            </button>
          </div>
        </div>
      )}

    </div>
  );
}

export default LandingPage;
