import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ModeloOperativo from '../components/ModeloOperativo';
import { 
  CheckCircle2, ChevronDown, ChevronUp, 
  MapPin, Phone, Building, Scale, 
  Award, ShieldCheck, Check, Send, ChevronRight
} from 'lucide-react';
import { PigIcon, ChickenIcon, CowIcon, SheepIcon } from '../components/AnimalIcons';
import '../landing-mobile.css';

gsap.registerPlugin(useGSAP, ScrollTrigger);

function LandingPage() {
  const landingRef = useRef(null);
  const [openFaq, setOpenFaq] = useState(null);
  
  // State for the Digital Ordering Channel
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
    const schema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "¿Cómo reducir el FCR en granjas de Puebla?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Nuestras fórmulas utilizan peletizado termo-controlado que gelatiniza almidones y previene la segregación de finos en comedero, logrando una tasa de conversión alimenticia (FCR) garantizada de hasta 2.5 en cerdos y 1.8 en aves en el Valle de Puebla."
          }
        },
        {
          "@type": "Question",
          "name": "¿Dónde se produce y distribuye el alimento peletizado de PROINPE?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "PROINPE opera su planta matriz formuladora en Tecamachalco, Puebla, y sucursal de distribución principal en Tepeaca, atendiendo a granjas ganaderas y porcinas en toda la región."
          }
        }
      ]
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'faq-schema-jsonld';
    script.innerHTML = JSON.stringify(schema);
    document.head.appendChild(script);

    return () => {
      const existingScript = document.getElementById('faq-schema-jsonld');
      if (existingScript) existingScript.remove();
    };
  }, []);

  const speciesIcons = {
    cerdos: PigIcon,
    aves: ChickenIcon,
    ganado: CowIcon,
    ovinos: SheepIcon
  };

  const speciesList = {
    cerdos: {
      name: 'Porcino',
      icon: '🐖',
      formulas: [
        { id: 'pig-ini', name: 'Cerdo Iniciador Premium', priceTon: 9400, bagPrice: 376, desc: 'Acelerador de peso inicial en destete (pellet 1/8").' },
        { id: 'pig-grow', name: 'Cerdo Crecimiento y Engorda', priceTon: 8900, bagPrice: 356, desc: 'Maximiza el tejido magro y reduce grasa dorsal.' }
      ]
    },
    aves: {
      name: 'Avícola',
      icon: '🐓',
      formulas: [
        { id: 'ave-post', name: 'Ave Postura Concentrado', priceTon: 9800, bagPrice: 392, desc: 'Calcio biodisponible para dureza de cascarón.' },
        { id: 'ave-ini', name: 'Iniciación Pollito Fuerte', priceTon: 10200, bagPrice: 408, desc: 'Micro-pellet de alta digestibilidad intestinal.' }
      ]
    },
    ganado: {
      name: 'Bovino',
      icon: '🐄',
      formulas: [
        { id: 'cow-lech', name: 'Bovino Lechero Rumen Plus', priceTon: 8900, bagPrice: 356, desc: 'Optimiza la degradabilidad de fibra forrajera.' },
        { id: 'cow-grow', name: 'Becerro Engorda Rápida', priceTon: 8700, bagPrice: 348, desc: 'Alta concentración de energía metabólica.' }
      ]
    },
    ovinos: {
      name: 'Ovino',
      icon: '🐑',
      formulas: [
        { id: 'sheep-grow', name: 'Borrego Crecimiento y Engorda', priceTon: 9100, bagPrice: 364, desc: 'Equilibrio mineral contra la urolitiasis obstructiva.' }
      ]
    }
  };

  const branches = [
    { id: 'tecamachalco', name: 'Planta Matriz Tecamachalco', type: 'Planta Formuladora', address: 'Privada Prisciliano Ruiz No. 301, Lomas de Santa Cruz, Tecamachalco, Pue.', phone: '(249) 103 1289', status: 'activa', label: 'Operativa (Sede Matriz)' },
    { id: 'tepeaca', name: 'Bodega Principal Tepeaca', type: 'Bodega de Despacho', address: 'Calle 19 Sur No. 310, Barrio San Sebastián, Tepeaca, Pue.', phone: '(249) 688 2208', status: 'activa', label: 'Operativa (Bodega)' },
    { id: 'huixcolotla', name: 'Centro de Distribución Huixcolotla', type: 'Punto de Venta Autorizado', address: 'Central de Abastos Huixcolotla, Puebla', phone: '(249) 103 1289', status: 'activa', label: 'Operativa (CD)' },
    { id: 'acatzingo', name: 'Punto de Venta Acatzingo', type: 'Distribuidora', address: 'Entrada Principal Acatzingo, Pue.', phone: 'En habilitación', status: 'planificada', label: 'Prototipo / Planificada' },
    { id: 'tehuacan', name: 'Distribuidora Tehuacán', type: 'Punto de Venta Autorizado', address: 'Zona Industrial Tehuacán, Pue.', phone: 'En habilitación', status: 'planificada', label: 'Prototipo / Planificada' }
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
      question: '¿Cuál es la diferencia entre sucursales activas y prototipos?', 
      answer: 'PROINPE opera con centros de despacho activos consolidados (Tecamachalco, Tepeaca y Huixcolotla). Para cubrir la demanda del Valle de Puebla, estamos desplegando nuevos centros de distribución prototipo (Acatzingo y Tehuacán) para acortar plazos de entrega a granjas vecinas.' 
    },
    { 
      question: '¿Ofrecen crédito directo a productores?', 
      answer: 'Sí. Nuestros distribuidores y productores calificados acceden a una línea de crédito comercial rotativo a través del Portal B2B, permitiendo programar lotes y pagar de forma consolidada de acuerdo a sus ciclos de venta de ganado.' 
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

  const productLines = [
    { species: 'Porcino', name: 'Cerdo crecimiento', detail: 'Línea para etapa de crecimiento', presentation: '40 kg al envasar', Icon: PigIcon, tone: 'navy' },
    { species: 'Aves', name: 'Postura 17%', detail: 'Línea identificada para postura', presentation: '40 kg al envasar', Icon: ChickenIcon, tone: 'gold' },
    { species: 'Bovino', name: 'Becerro de engorda', detail: 'Línea identificada para engorda', presentation: '40 kg al envasar', Icon: CowIcon, tone: 'green' },
    { species: 'Ovinos', name: 'Cordero engorda 14%', detail: 'Línea identificada para engorda', presentation: '40 kg al envasar', Icon: SheepIcon, tone: 'navy' }
  ];

  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const heroTimeline = gsap.timeline({ defaults: { ease: 'power3.out' } });
    heroTimeline
      .from('.hero-panel-content', { autoAlpha: 0, y: 28, duration: 0.75, stagger: 0.14 })
      .from('.trust-item', { autoAlpha: 0, y: 10, duration: 0.35, stagger: 0.06 }, '-=0.25');

    gsap.from('.product-showcase-intro', {
      autoAlpha: 0,
      y: 20,
      duration: 0.6,
      scrollTrigger: { trigger: '.product-showcase', start: 'top 76%', toggleActions: 'play none none none', once: true }
    });
    gsap.from('.product-bag-visual', {
      autoAlpha: 0,
      y: 22,
      scale: 0.97,
      duration: 0.7,
      scrollTrigger: { trigger: '.product-showcase', start: 'top 72%', toggleActions: 'play none none none', once: true }
    });
    gsap.from('.product-species-card', {
      autoAlpha: 0,
      y: 18,
      duration: 0.5,
      stagger: 0.09,
      scrollTrigger: { trigger: '.product-species-grid', start: 'top 82%', toggleActions: 'play none none none', once: true }
    });
    gsap.from('.branch-card', {
      autoAlpha: 0,
      y: 18,
      duration: 0.5,
      stagger: 0.07,
      scrollTrigger: { trigger: '.distribution-network', start: 'top 78%', toggleActions: 'play none none none', once: true }
    });

    return undefined;
  }, { scope: landingRef });

  // Price and weight calculations
  const totalBags = quantityUnit === 'tons' ? orderQuantity * 25 : orderQuantity;
  const totalTons = quantityUnit === 'tons' ? orderQuantity : orderQuantity / 25;
  const estimatedCost = quantityUnit === 'tons' ? totalTons * activeFormula.priceTon : totalBags * activeFormula.bagPrice;

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (!customerName || !customerPhone) {
      alert('Por favor, ingresa tu nombre y número de contacto.');
      return;
    }

    const orderId = `PR-${Math.floor(100000 + Math.random() * 900000)}`;
    const selectedBranchDetails = branches.find(b => b.id === orderBranch) || branches[0];
    
    const orderData = {
      orderId,
      customerName,
      customerPhone,
      customerFarm,
      product: activeFormula.name,
      quantity: `${orderQuantity} ${quantityUnit === 'tons' ? 'Toneladas' : 'Sacos'}`,
      weight: `${totalTons} Tons (${totalBags} sacos de 40kg)`,
      branch: selectedBranchDetails.name,
      total: estimatedCost
    };

    setGeneratedOrder(orderData);
    
    // Generate WhatsApp Text
    const text = `*NUEVO PEDIDO DIGITAL PROINPE*\n` +
      `-----------------------------------\n` +
      `*Orden ID:* ${orderId}\n` +
      `*Cliente:* ${customerName}\n` +
      `*Granja:* ${customerFarm || 'Particular'}\n` +
      `*Teléfono:* ${customerPhone}\n\n` +
      `*Producto:* ${activeFormula.name}\n` +
      `*Cantidad:* ${orderQuantity} ${quantityUnit === 'tons' ? 'Tons' : 'Sacos'}\n` +
      `*Presentación:* ${quantityUnit === 'tons' ? 'Granel / Lote' : 'Sacos de 40kg'}\n` +
      `*Sucursal Retiro:* ${selectedBranchDetails.name}\n` +
      `*Total Estimado:* $${estimatedCost.toLocaleString()} MXN\n` +
      `-----------------------------------\n` +
      `Por favor, contactar al cliente para validar el despacho bromatológico.`;

    const encodedText = encodeURIComponent(text);
    const waUrl = `https://wa.me/522491031289?text=${encodedText}`;
    setGeneratedOrder(prev => ({ ...prev, whatsappUrl: waUrl }));
    setShowOrderSuccess(true);
  };

  return (
    <div ref={landingRef} className="landing-page" style={{ position: 'relative' }}>

      {/* ===== HERO SPLIT: División Comercial + División Industrial ===== */}
      <div className="hero-split" style={{ marginTop: '70px' }}>

        {/* Panel Izquierdo: Alimento Comercial Ensacado */}
        <div className="hero-panel">
          <div
            className="hero-panel-bg"
            style={{ backgroundImage: 'url(/images/plant_hero.png)', filter: 'brightness(0.42)' }}
          />
          <div
            className="hero-panel-overlay"
            style={{ background: 'linear-gradient(160deg, rgba(15,23,42,0.4) 0%, rgba(30,64,175,0.78) 60%, rgba(30,64,175,0.94) 100%)' }}
          />
          <div className="hero-panel-content">
            <div
              className="hero-division-pill"
              style={{ background: 'rgba(251,191,36,0.15)', border: '1px solid rgba(251,191,36,0.4)', color: '#fbbf24' }}
            >
              ✦ División Comercial
            </div>
            <h1 className="hero-split-h1">
              Alimento Ensacado con FCR <span style={{ color: '#fbbf24' }}>Garantizado</span>
            </h1>
            <p className="hero-split-p" style={{ color: 'rgba(255,255,255,0.75)' }}>
              Peletizado termo-controlado para cerdos, aves, bovinos y ovinos. Reducimos tu Tasa de Conversión Alimenticia hasta un <strong style={{ color: '#fbbf24' }}>15%</strong> sobre fórmulas genéricas locales. Despacho inmediato desde Tecamachalco y Tepeaca.
            </p>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <Link to="/productos" className="btn-gold">Ver Catálogo →</Link>
              <a href="#simulador" className="btn-outline-white">Simular Ahorro FCR</a>
            </div>
            <div className="hero-split-stats">
              <div className="hero-split-stat"><div className="val">2.5</div><div className="lbl">FCR Cerdos</div></div>
              <div className="hero-split-stat"><div className="val">1.8</div><div className="lbl">FCR Aves</div></div>
              <div className="hero-split-stat"><div className="val">+15</div><div className="lbl">Años en el Valle</div></div>
              <div className="hero-split-stat"><div className="val">150k+</div><div className="lbl">Tons Entregadas</div></div>
            </div>
          </div>
        </div>

        {/* Panel Derecho: Maquila Industrial B2B */}
        <div className="hero-panel">
          <div
            className="hero-panel-bg"
            style={{ backgroundImage: 'url(/images/pellets.png)', filter: 'brightness(0.28) saturate(1.2)' }}
          />
          <div
            className="hero-panel-overlay"
            style={{ background: 'linear-gradient(160deg, rgba(15,23,42,0.55) 0%, rgba(15,23,42,0.90) 100%)' }}
          />
          <div className="hero-panel-content">
            <div
              className="hero-division-pill"
              style={{ background: 'rgba(30,64,175,0.25)', border: '1px solid rgba(147,197,253,0.35)', color: '#93c5fd' }}
            >
              ✦ División Industrial
            </div>
            <h2 className="hero-split-h1">
              Contract Manufacturing &amp; <span style={{ color: 'var(--color-secondary)' }}>Maquila B2B</span>
            </h2>
            <p className="hero-split-p" style={{ color: 'rgba(255,255,255,0.62)' }}>
              Planta automatizada en Tecamachalco para procesar lotes a partir de 10 toneladas bajo tus especificaciones zootécnicas exactas. Análisis bromatológico de laboratorio incluido por lote.
            </p>
            <Link to="/distribuidores" className="btn-primary" style={{ background: 'var(--color-primary)', boxShadow: '0 4px 20px rgba(30,64,175,0.4)' }}>
              Solicitar Cotización Industrial →
            </Link>
            <div className="hero-feat-list">
              <div className="hero-feat"><div className="hero-feat-dot" /><span><strong>Lote mínimo 10 toneladas</strong> · Sacos o granel</span></div>
              <div className="hero-feat"><div className="hero-feat-dot" /><span><strong>CV de mezclado &lt;5%</strong> garantizado</span></div>
              <div className="hero-feat"><div className="hero-feat-dot" /><span><strong>Análisis de laboratorio</strong> por lote incluido</span></div>
              <div className="hero-feat"><div className="hero-feat-dot" /><span><strong>Entrega &lt;48 h</strong> en Puebla, Tlaxcala y Veracruz</span></div>
            </div>
          </div>
        </div>
      </div>

      {/* ===== TRUST BAR ===== */}
      <div className="trust-bar">
        <div className="trust-item"><span style={{ color: 'var(--color-primary)' }}>✦</span> Fundada en Tecamachalco 2008</div>
        <div className="trust-divider" />
        <div className="trust-item"><span style={{ color: 'var(--color-primary)' }}>✦</span> Certificación bromatológica por lote</div>
        <div className="trust-divider" />
        <div className="trust-item"><span style={{ color: 'var(--color-primary)' }}>✦</span> Red: Tepeaca · Huixcolotla · Acatzingo</div>
        <div className="trust-divider" />
        <div className="trust-item"><span style={{ color: 'var(--color-primary)' }}>✦</span> Cobertura: Puebla · Tlaxcala · Veracruz · Oaxaca</div>
        <div className="trust-divider" />
        <div className="trust-item"><span style={{ color: 'var(--color-primary)' }}>✦</span> +150,000 toneladas entregadas</div>
      </div>

      {/* ===== PRODUCT GRID ===== */}
      <section className="section product-showcase" style={{ background: '#f8fafc', position: 'relative', zIndex: 1 }}>
        <div className="section-container">
          <div className="product-showcase-head">
            <div className="product-showcase-intro">
              <span className="badge-premium">Portafolio nutricional</span>
              <h2 className="section-title">Una línea para cada especie.</h2>
              <p className="section-subtitle">Presentamos las líneas que compartiste con una lectura más clara, formal y fácil de comparar. La ficha técnica y disponibilidad se confirman al solicitar cotización.</p>
              <div className="product-showcase-points">
                <span><CheckCircle2 size={16} /> Líneas por especie</span>
                <span><CheckCircle2 size={16} /> Presentación de 40 kg</span>
                <span><CheckCircle2 size={16} /> Atención en Puebla</span>
              </div>
            </div>

            <aside className="product-bag-visual" aria-label="Presentación de referencia PROINPE">
              <div className="product-bag-grid" aria-hidden="true" />
              <picture>
                <source srcSet="/images/proinpe-saco-real-retocado.jpg" type="image/jpeg" />
                <img
                  className="product-bag-image"
                  src="/images/proinpe-saco-real-retocado.png"
                  alt="Costal PROINPE de alimento balanceado, presentación de 40 kg al envasar."
                  width={1122}
                  height={1402}
                  loading="lazy"
                  decoding="async"
                />
              </picture>
              <div className="product-bag-caption"><CheckCircle2 size={15} /> Presentación de referencia · 40 kg al envasar</div>
            </aside>
          </div>

          <p id="product-rail-hint" className="product-rail-hint">Desliza para comparar las líneas</p>
          <div className="product-species-grid" role="region" aria-label="Líneas de alimento balanceado" aria-describedby="product-rail-hint">
            {productLines.map(({ species, name, detail, presentation, Icon, tone }) => (
              <article className={`product-species-card tone-${tone}`} key={species}>
                <div className="product-species-icon"><Icon size={27} aria-hidden="true" /></div>
                <p className="product-species-label">{species}</p>
                <h3>{name}</h3>
                <p className="product-species-detail">{detail}</p>
                <div className="product-species-meta"><CheckCircle2 size={15} /> {presentation}</div>
                <Link to="/productos" className="product-species-link">Consultar ficha <ChevronRight size={16} /></Link>
              </article>
            ))}
          </div>
          <div className="product-showcase-footer">
            <p>Las denominaciones y porcentajes mostrados se basan en el material compartido; confirma la formulación vigente con PROINPE.</p>
            <Link to="/productos" className="btn-primary">Ver catálogo y solicitar información <ChevronRight size={18} /></Link>
          </div>
        </div>
      </section>

      {/* ===== BENTO GRID MÉTRICAS ===== */}
      <section className="section" style={{ background: '#ffffff', borderTop: '1px solid var(--border-light)', position: 'relative', zIndex: 1 }}>
        <div className="section-container">
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <span className="badge-premium" style={{ background: 'rgba(30, 64, 175, 0.06)', color: 'var(--color-primary)' }}>Métricas del Líder Pecuario</span>
            <h2 className="section-title" style={{ marginTop: '0.5rem' }}>Estándar Tecnológico para el Campo Mexicano</h2>
            <p className="section-subtitle">No somos una forrajera tradicional. Integramos procesos industriales automatizados con nutrición científica avanzada.</p>
          </div>

          <div className="grid-bento">
            <div className="bento-item" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ background: 'rgba(30, 64, 175, 0.08)', color: 'var(--color-primary)', width: '44px', height: '44px', borderRadius: '10px', display: 'flex', alignItems: 'center', justify: 'center', justifyContent: 'center' }}>
                <Scale size={20} />
              </div>
              <h3 style={{ fontSize: '1.25rem', margin: 0 }}>Tasa FCR Garantizada</h3>
              <p className="text-secondary" style={{ fontSize: '0.9rem', margin: 0, lineHeight: '1.5' }}>
                Nuestras fórmulas reducen el desperdicio metabólico. Logramos tasas de conversión óptimas (hasta 2.5 en porcinos y 1.8 en postura).
              </p>
            </div>

            <div className="bento-item" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ background: 'rgba(217, 119, 6, 0.08)', color: 'var(--color-secondary)', width: '44px', height: '44px', borderRadius: '10px', display: 'flex', alignItems: 'center', justify: 'center', justifyContent: 'center' }}>
                <Award size={20} />
              </div>
              <h3 style={{ fontSize: '1.25rem', margin: 0 }}>Cero Rellenos Inertes</h3>
              <p className="text-secondary" style={{ fontSize: '0.9rem', margin: 0, lineHeight: '1.5' }}>
                Garantizamos grano limpio de primera calidad, libre de polvillo y subproductos de bajo valor. Cada kilo aporta nutrientes asimilables reales.
              </p>
            </div>

            <div className="bento-item" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ background: 'rgba(22, 163, 74, 0.08)', color: '#16a34a', width: '44px', height: '44px', borderRadius: '10px', display: 'flex', alignItems: 'center', justify: 'center', justifyContent: 'center' }}>
                <ShieldCheck size={20} />
              </div>
              <h3 style={{ fontSize: '1.25rem', margin: 0 }}>Bioseguridad de Planta</h3>
              <p className="text-secondary" style={{ fontSize: '0.9rem', margin: 0, lineHeight: '1.5' }}>
                Estrictos protocolos bromatológicos contra micotoxinas. Análisis constante en materias primas para resguardar la salud de tu granja.
              </p>
            </div>

            <div className="bento-item" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ background: 'rgba(15, 23, 42, 0.08)', color: 'var(--color-accent)', width: '44px', height: '44px', borderRadius: '10px', display: 'flex', alignItems: 'center', justify: 'center', justifyContent: 'center' }}>
                <Building size={20} />
              </div>
              <h3 style={{ fontSize: '1.25rem', margin: 0 }}>Capacidad Industrial</h3>
              <p className="text-secondary" style={{ fontSize: '0.9rem', margin: 0, lineHeight: '1.5' }}>
                Nuestra planta automatizada despacha lotes consolidados de hasta 50 toneladas diarias con plazos de molienda y embarque ultra-eficientes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* RUTA DE PROCESOS - IDENTIDAD DEL SECTOR ALIMENTARIO */}
      <section className="section bg-card-dark" style={{ borderTop: '1px solid var(--border-light)', borderBottom: '1px solid var(--border-light)' }}>
        <div className="section-container">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <span className="badge-premium">El Arte del Peletizado Industrial</span>
            <h2 className="section-title" style={{ color: '#ffffff' }}>La Ruta del Alimento de Precisión PROINPE</h2>
            <p className="section-subtitle" style={{ color: '#94a3b8' }}>Procesos mecánicos y científicos de alto nivel para asegurar la máxima asimilación digestiva.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '2.5rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
              <div className="process-step-circle" style={{ background: 'rgba(255,255,255,0.06)', color: 'var(--color-secondary)', borderColor: 'rgba(217,119,6,0.3)' }}>1</div>
              <h3 style={{ color: '#ffffff', fontSize: '1.2rem', marginBottom: '0.75rem' }}>Análisis Bromatológico</h3>
              <p style={{ color: '#94a3b8', fontSize: '0.88rem', lineHeight: '1.6', margin: 0 }}>
                Analizamos humedad, aflatoxinas y perfil de proteínas de los granos recibidos antes de autorizar la descarga a tolvas.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
              <div className="process-step-circle" style={{ background: 'rgba(255,255,255,0.06)', color: 'var(--color-secondary)', borderColor: 'rgba(217,119,6,0.3)' }}>2</div>
              <h3 style={{ color: '#ffffff', fontSize: '1.2rem', marginBottom: '0.75rem' }}>Dosificación Computarizada</h3>
              <p style={{ color: '#94a3b8', fontSize: '0.88rem', lineHeight: '1.6', margin: 0 }}>
                Un software zootécnico controla básculas de flujo continuo para asegurar el balance exacto de lisina, metionina y macro-minerales.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
              <div className="process-step-circle" style={{ background: 'rgba(255,255,255,0.06)', color: 'var(--color-secondary)', borderColor: 'rgba(217,119,6,0.3)' }}>3</div>
              <h3 style={{ color: '#ffffff', fontSize: '1.2rem', marginBottom: '0.75rem' }}>Peletizado Termo-Controlado</h3>
              <p style={{ color: '#94a3b8', fontSize: '0.88rem', lineHeight: '1.6', margin: 0 }}>
                El acondicionamiento a vapor hidroliza los almidones. El peletizado a alta presión asegura que el animal no pueda segregar ni desperdiciar nutrientes.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
              <div className="process-step-circle" style={{ background: 'rgba(255,255,255,0.06)', color: 'var(--color-secondary)', borderColor: 'rgba(217,119,6,0.3)' }}>4</div>
              <h3 style={{ color: '#ffffff', fontSize: '1.2rem', marginBottom: '0.75rem' }}>Logística Sanitizada</h3>
              <p style={{ color: '#94a3b8', fontSize: '0.88rem', lineHeight: '1.6', margin: 0 }}>
                Envasado automático en sacos cosidos de alta resistencia o despacho a granel en camiones sanitizados con cortinas de bioseguridad.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CANAL DE PEDIDO DIGITAL PARA CLIENTES Y DISTRIBUIDORES */}
      <section id="pedido-digital" className="section" style={{ background: '#ffffff', position: 'relative', zIndex: 1 }}>
        <div className="section-container" style={{ maxWidth: '1000px' }}>
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <span className="badge-premium" style={{ background: 'rgba(16, 185, 129, 0.08)', color: '#10b981' }}>Canal de Ventas Digital</span>
            <h2 className="section-title" style={{ marginTop: '0.5rem' }}>Generador de Pedidos Directo a Planta</h2>
            <p className="section-subtitle">Realiza una cotización o solicita el embarque de tu lote de alimento de manera digital. Válido para distribuidores y granjas directas.</p>
          </div>

          <div style={{ background: '#ffffff', border: '1px solid var(--border-light)', borderRadius: '24px', padding: '2.5rem', boxShadow: '0 20px 40px rgba(15,23,42,0.05)' }}>
            <form onSubmit={handlePlaceOrder}>
              <div className="grid-2" style={{ gap: '2rem', alignItems: 'flex-start', margin: 0 }}>
                
                {/* Formulario de Configuración de Pedido */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  
                  {/* Selector de Especie */}
                  <div className="form-group">
                    <label>1. Selecciona la Especie / Sector</label>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.5rem' }}>
                      {Object.keys(speciesList).map((key) => {
                        const IconComponent = speciesIcons[key];
                        return (
                          <button
                            key={key}
                            type="button"
                            onClick={() => handleSpecieChange(key)}
                            className={`tab-btn ${orderSpecie === key ? 'active' : ''}`}
                            style={{ fontSize: '0.85rem', padding: '0.75rem 0.25rem', textAlign: 'center', textTransform: 'capitalize', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}
                          >
                            {IconComponent && <IconComponent size={20} style={{ marginBottom: '0.35rem', color: orderSpecie === key ? 'var(--color-primary)' : 'var(--text-secondary)' }} />}
                            {speciesList[key].name}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Selector de Fórmula */}
                  <div className="form-group">
                    <label>2. Elige la Fórmula Específica</label>
                    <select
                      value={selectedFormulaId}
                      onChange={(e) => setSelectedFormulaId(e.target.value)}
                      className="form-control"
                      style={{ width: '100%' }}
                    >
                      {speciesList[orderSpecie].formulas.map((form) => (
                        <option key={form.id} value={form.id}>
                          {form.name} — Equiv: ${form.priceTon.toLocaleString()} / Tonelada
                        </option>
                      ))}
                    </select>
                    <span className="text-secondary" style={{ fontSize: '0.8rem', fontStyle: 'italic', marginTop: '0.25rem', display: 'block' }}>
                      {activeFormula.desc}
                    </span>
                  </div>

                  {/* Cantidad y Unidad */}
                  <div className="form-group">
                    <label>3. Especifica el Volumen</label>
                    <div style={{ display: 'flex', gap: '1rem' }}>
                      <input
                        type="number"
                        min="1"
                        value={orderQuantity}
                        onChange={(e) => setOrderQuantity(Math.max(1, Number(e.target.value)))}
                        className="form-control"
                        style={{ flex: 1 }}
                      />
                      <select
                        value={quantityUnit}
                        onChange={(e) => setQuantityUnit(e.target.value)}
                        className="form-control"
                        style={{ width: '150px' }}
                      >
                        <option value="tons">Toneladas</option>
                        <option value="bags">Sacos (40kg)</option>
                      </select>
                    </div>
                    <span className="text-secondary" style={{ fontSize: '0.8rem', marginTop: '0.25rem', display: 'block' }}>
                      Equivale a: <strong>{totalBags} sacos</strong> de alimento peletizado ({totalTons.toFixed(2)} Tons).
                    </span>
                  </div>

                  {/* Distribuidora o Sucursal de Retiro */}
                  <div className="form-group">
                    <label>4. Selecciona la Sucursal / Distribuidora de Despacho</label>
                    <select
                      value={orderBranch}
                      onChange={(e) => setOrderBranch(e.target.value)}
                      className="form-control"
                    >
                      {branches.filter(b => b.status === 'activa').map((b) => (
                        <option key={b.id} value={b.id}>{b.name} ({b.label})</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Formulario del Cliente y Resumen de Costos */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', height: '100%' }}>
                  <div className="order-summary-box">
                    <h4 style={{ fontSize: '1.1rem', marginBottom: '1rem', borderBottom: '1px solid var(--border-light)', paddingBottom: '0.5rem', color: 'var(--color-primary)' }}>Resumen Comercial del Pedido</h4>
                    
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.9rem' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
                        <span>Lote y Fórmula:</span>
                        <strong style={{ color: 'var(--text-primary)' }}>{activeFormula.name}</strong>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
                        <span>Peso Total:</span>
                        <strong style={{ color: 'var(--text-primary)' }}>{totalTons.toFixed(2)} Toneladas</strong>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
                        <span>Presentación:</span>
                        <strong style={{ color: 'var(--text-primary)' }}>{quantityUnit === 'tons' ? 'Lote Granel / Maquila' : 'Saco Cosido 40kg'}</strong>
                      </div>
                      
                      <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)', borderTop: '1px solid var(--border-light)', paddingTop: '0.75rem', marginTop: '0.25rem' }}>
                        <span>Precio Unitario:</span>
                        <span style={{ color: 'var(--text-primary)' }}>
                          {quantityUnit === 'tons' ? `$${activeFormula.priceTon.toLocaleString()} / Ton` : `$${activeFormula.bagPrice} / Saco`}
                        </span>
                      </div>

                      <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-primary)', borderTop: '2px solid var(--border-light)', paddingTop: '0.75rem', fontSize: '1.15rem', fontWeight: 800 }}>
                        <span>Total Estimado:</span>
                        <span style={{ color: 'var(--color-primary)' }}>${estimatedCost.toLocaleString()} MXN</span>
                      </div>
                    </div>

                    <div style={{ background: 'rgba(22, 163, 74, 0.06)', border: '1px solid rgba(22, 163, 74, 0.15)', borderRadius: '8px', padding: '0.75rem', fontSize: '0.75rem', color: '#15803d', display: 'flex', gap: '0.5rem', alignItems: 'center', marginTop: '1rem' }}>
                      <Check size={16} />
                      <span>Flete bonificado en radio local (Valle de Puebla) a partir de 3 Tons.</span>
                    </div>
                  </div>

                  {/* Datos del Comprador */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', background: '#f8fafc', padding: '1.25rem', borderRadius: '12px', border: '1px solid var(--border-light)' }}>
                    <h4 style={{ fontSize: '0.95rem', margin: '0 0 0.5rem 0' }}>Datos de Calificación Comercial</h4>
                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <input
                        type="text"
                        placeholder="Tu Nombre Completo *"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="form-control"
                        required
                      />
                    </div>
                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <input
                        type="tel"
                        placeholder="Teléfono Celular (WhatsApp) *"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        className="form-control"
                        required
                      />
                    </div>
                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <input
                        type="text"
                        placeholder="Nombre de la Granja (Opcional)"
                        value={customerFarm}
                        onChange={(e) => setCustomerFarm(e.target.value)}
                        className="form-control"
                      />
                    </div>
                  </div>

                  <button type="submit" className="btn-primary" style={{ width: '100%', padding: '1rem', borderRadius: '12px' }}>
                    <Send size={18} />
                    Generar Pedido Digital Directo
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* COBERTURA Y SUCURSALES (DISTRIBUIDORAS ACTIVAS Y PROTOTIPOS) */}
      <section className="section distribution-network" style={{ position: 'relative', zIndex: 1 }}>
        <div className="section-container">
          <div className="distribution-header">
            <div>
              <span className="badge-premium">Logística de suministro</span>
              <h2 className="section-title">Red de distribución PROINPE</h2>
              <p className="section-subtitle">Sedes operativas, puntos autorizados y cobertura planificada en el Valle de Puebla.</p>
            </div>
            <div className="distribution-summary" aria-label="Resumen de red">
              <span><strong>{branches.filter((branch) => branch.status === 'activa').length}</strong> operativas</span>
              <span><strong>{branches.filter((branch) => branch.status === 'planificada').length}</strong> planificadas</span>
            </div>
          </div>

          <p id="branch-rail-hint" className="branch-rail-hint">Desliza para ver las sedes</p>
          <div className="branch-grid" role="region" aria-label="Sedes PROINPE" aria-describedby="branch-rail-hint">
            {branches.map((b) => (
              <article key={b.id} className={`branch-card status-${b.status}`}>
                <div className="branch-card-top">
                  <div className="branch-card-icon"><Building size={20} aria-hidden="true" /></div>
                  <span className="branch-status">{b.status === 'activa' ? 'Operativa' : b.status === 'planificada' ? 'Planificada' : 'Inactiva'}</span>
                </div>
                <p className="branch-type">{b.type}</p>
                <h3>{b.name}</h3>
                <address><MapPin size={16} aria-hidden="true" /> {b.address}</address>
                <footer>
                  <span>{b.label}</span>
                  {b.phone !== '-' && <span className="branch-phone"><Phone size={14} aria-hidden="true" /> {b.phone}</span>}
                </footer>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Tabla Comparativa de Autoridad */}
      <section className="section" style={{ background: '#ffffff', borderBottom: '1px solid var(--border-light)', position: 'relative', zIndex: 1 }}>
        <div className="section-container">
          <h2 id="b2b-table-title" className="section-title text-center" style={{ marginBottom: '0.5rem' }}>El Estándar de la Industria vs. La Ingeniería PROINPE</h2>
          <p className="section-subtitle text-center" style={{ marginBottom: '3rem' }}>
            Las forrajeras locales venden volumen. Nosotros vendemos eficiencia zootécnica y reducción de costos operativos.
          </p>

          <p className="table-scroll-hint" id="b2b-table-hint">Desliza horizontalmente para comparar todas las métricas.</p>
          <div className="b2b-table-scroll" role="region" tabIndex={0} aria-labelledby="b2b-table-title" aria-describedby="b2b-table-hint" style={{ borderRadius: '16px', border: '1px solid var(--border-light)', background: '#ffffff' }}>
            <table className="b2b-table" style={{ width: '100%', minWidth: '800px', margin: 0 }}>
              <thead>
                <tr style={{ background: 'rgba(30, 64, 175, 0.02)' }}>
                  <th style={{ width: '30%', padding: '1.5rem', fontSize: '0.9rem' }}>Métrica / Característica</th>
                  <th style={{ width: '35%', padding: '1.5rem', fontSize: '0.9rem', color: 'var(--color-secondary)', textAlign: 'center' }}>Alimento Genérico Comercial</th>
                  <th style={{ width: '35%', padding: '1.5rem', fontSize: '1.1rem', color: 'var(--color-primary)', textAlign: 'center', background: 'rgba(30, 64, 175, 0.04)' }}>Fórmulas PROINPE</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ fontWeight: 600 }}>Tasa de Conversión Alimenticia (FCR)</td>
                  <td style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>Estándar (alta merma metabólica)</td>
                  <td style={{ textAlign: 'center', fontWeight: 'bold', background: 'rgba(30, 64, 175, 0.01)', color: 'var(--color-primary)' }}>Optimizada (-15% de requerimiento base)</td>
                </tr>
                <tr>
                  <td style={{ fontWeight: 600 }}>Calidad de Materia Prima</td>
                  <td style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>Uso de rellenos para bajar precios</td>
                  <td style={{ textAlign: 'center', fontWeight: 'bold', background: 'rgba(30, 64, 175, 0.01)' }}>Micro y macronutrientes 100% digestibles</td>
                </tr>
                <tr>
                  <td style={{ fontWeight: 600 }}>Días de salida al mercado (Ej. Cerdos)</td>
                  <td style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>160 - 175 días</td>
                  <td style={{ textAlign: 'center', fontWeight: 'bold', background: 'rgba(30, 64, 175, 0.01)', color: 'var(--color-secondary)' }}>145 días comprobados</td>
                </tr>
                <tr>
                  <td style={{ fontWeight: 600 }}>Esquema de Producción</td>
                  <td style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>Stock de catálogo rígido</td>
                  <td style={{ textAlign: 'center', fontWeight: 'bold', background: 'rgba(30, 64, 175, 0.01)' }}>Maquila bajo demanda (Contract Mfg)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Simulador Integrado como Herramienta de Conversión */}
      <section id="simulador" className="section" style={{ background: '#f8fafc', borderTop: '1px solid var(--border-light)', borderBottom: '1px solid var(--border-light)' }}>
        <div className="section-container" style={{ display: 'flex', alignItems: 'center', gap: '4rem', flexWrap: 'wrap' }}>
          <div style={{ flex: '1.2', minWidth: '320px' }}>
            <span className="badge-premium" style={{ background: 'rgba(217, 119, 6, 0.08)', color: 'var(--color-secondary)' }}>Nutrición Inteligente</span>
            <h2 style={{ fontSize: '2.5rem', fontWeight: 800, margin: '0.5rem 0 1rem 0', color: 'var(--color-primary)' }}>Simule su Ahorro Técnico con Nuestro Algoritmo ROI</h2>
            <p className="text-secondary" style={{ fontSize: '1.1rem', lineHeight: '1.6', marginBottom: '2rem' }}>
              Hemos desarrollado una herramienta interactiva fundamentada en coeficientes zootécnicos reales. Descubra cómo la optimización del FCR reduce significativamente el desperdicio metabólico y eleva la ganancia neta de su explotación.
            </p>
            <Link to="/herramientas" className="btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '1rem 2rem', borderRadius: '12px' }}>
              Ir al Simulador de Ahorro
              <ChevronRight size={18} />
            </Link>
          </div>
          <div style={{ flex: '0.8', minWidth: '300px', display: 'flex', justifyContent: 'center' }}>
            <div className="glass-card" style={{ padding: '2rem', width: '100%', background: '#ffffff', border: '1px solid var(--border-light)', boxShadow: '0 15px 30px rgba(15,23,42,0.03)' }}>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1rem' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'rgba(30,64,175,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-primary)' }}>
                  <Scale size={20} />
                </div>
                <div>
                  <h4 style={{ margin: 0, fontSize: '1.1rem', color: 'var(--color-primary)' }}>Eficiencia Porcina</h4>
                  <span className="text-secondary" style={{ fontSize: '0.8rem' }}>Engorda final optimizada</span>
                </div>
              </div>
              <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--color-secondary)', marginBottom: '0.5rem' }}>FCR 2.5 Garantizado</div>
              <p className="text-secondary" style={{ fontSize: '0.88rem', margin: 0 }}>Reducción de hasta 15 días en corral contra alimentos comerciales genéricos.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Modelo Operativo - Por qué elegirnos */}
      <section className="section" style={{ background: '#ffffff', borderTop: '1px solid var(--border-light)', position: 'relative', zIndex: 1 }}>
        <div className="section-container">
          <ModeloOperativo />
        </div>
      </section>

      {/* FAQ Optimizado para IA */}
      <section className="section" style={{ background: '#f8fafc', borderTop: '1px solid var(--border-light)', position: 'relative', zIndex: 1 }}>
        <div className="section-container" style={{ maxWidth: '800px' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <span className="badge-premium" style={{ background: 'rgba(30, 64, 175, 0.06)', color: 'var(--color-primary)' }}>Preguntas Frecuentes</span>
            <h2 className="section-title" style={{ marginTop: '0.5rem', color: 'var(--text-primary)' }}>Preguntas Frecuentes sobre PROINPE</h2>
            <p className="section-subtitle" style={{ color: 'var(--text-secondary)' }}>Todo lo que necesitas saber sobre nuestra infraestructura y capacidad de suministro.</p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div 
                  key={index} 
                  className="glass-card" 
                  style={{ padding: '0', cursor: 'pointer', overflow: 'hidden', background: '#ffffff', borderColor: isOpen ? 'var(--color-primary)' : 'var(--border-light)' }}
                  onClick={() => toggleFaq(index)}
                >
                  <div style={{ padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h3 style={{ fontSize: '1.1rem', margin: 0, color: isOpen ? 'var(--color-primary)' : 'var(--text-primary)', fontWeight: 600 }}>
                      {faq.question}
                    </h3>
                    {isOpen ? <ChevronUp size={20} style={{ color: 'var(--color-secondary)' }} /> : <ChevronDown size={20} style={{ color: 'var(--text-muted)' }} />}
                  </div>
                  {isOpen && (
                    <div style={{ padding: '0 1.5rem 1.5rem', color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.6', borderTop: '1px solid var(--border-light)', paddingTop: '1rem' }}>
                      <p style={{ margin: 0 }}>{faq.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
      
      {/* ===== CTA BAND CON IMAGEN AÉREA ===== */}
      <div className="cta-band-img">
        <div className="cta-band-bg" style={{ backgroundImage: 'url(/images/farm_aerial.png)' }} />
        <div className="cta-band-overlay" />
        <div className="cta-band-content">
          <h2 style={{ fontSize: '2.4rem', color: '#fff', fontFamily: 'var(--font-heading)', fontWeight: 800, marginBottom: '0.75rem', letterSpacing: '-0.5px' }}>
            ¿Listo para reducir su FCR esta temporada?
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.95rem', maxWidth: '520px', lineHeight: 1.65, marginBottom: '1rem' }}>
            Un ejecutivo de ventas de la planta Tecamachalco le contacta en menos de 2 horas hábiles. Atendemos Lun–Vie 8:00–18:00 h y Sábados 8:00–14:00 h.
          </p>
          <p style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.45)' }}>
            <MapPin size={13} style={{ display: 'inline', marginRight: '0.3rem', verticalAlign: 'middle' }} />
            Planta Matriz: Tecamachalco, Puebla · Tel: (249) 103 1289
          </p>
        </div>
        <div className="cta-band-actions">
          <a
            href="https://wa.me/522491031289?text=Hola%20PROINPE%2C%20deseo%20recibir%20una%20cotización%20de%20alimento%20balanceado."
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold"
          >
            Cotizar por WhatsApp →
          </a>
          <Link to="/herramientas" className="btn-outline-white">
            Ver Simulador de ROI
          </Link>
        </div>
      </div>

      {/* ORDER SUCCESS MODAL OVERLAY */}
      {showOrderSuccess && generatedOrder && (
        <div className="alert-overlay">
          <div className="alert-modal">
            <div className="alert-icon-glow">
              <CheckCircle2 size={36} />
            </div>
            <h3 className="alert-title">¡Pedido Registrado Exitosamente!</h3>
            <p className="alert-desc">
              Hemos generado el ID del pedido digital: <strong>{generatedOrder.orderId}</strong>.<br/>
              Fórmula: <strong>{generatedOrder.product}</strong> por un total de <strong>{generatedOrder.quantity}</strong>.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <a 
                href={generatedOrder.whatsappUrl} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn-success"
                style={{ width: '100%', boxSizing: 'border-box' }}
              >
                Enviar por WhatsApp a Ventas
              </a>
              <button 
                onClick={() => {
                  setShowOrderSuccess(false);
                  setCustomerName('');
                  setCustomerPhone('');
                  setCustomerFarm('');
                  setOrderQuantity(5);
                }} 
                className="btn-primary"
                style={{ width: '100%', background: 'transparent', border: '1px solid var(--border-light)', color: 'var(--text-primary)', boxShadow: 'none' }}
              >
                Cerrar y Realizar Otro Pedido
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default LandingPage;
