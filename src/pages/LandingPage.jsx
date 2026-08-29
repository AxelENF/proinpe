import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  CheckCircle2, ChevronDown, ChevronRight,
  MapPin, Phone, Building, Send, Sparkles
} from 'lucide-react';
import { PigIcon, ChickenIcon, CowIcon, SheepIcon } from '../components/AnimalIcons';
import TiltCard from '../components/TiltCard';
import { useGsapAnimations } from '../hooks/useGsapAnimations';
import '../landing-mobile.css';


gsap.registerPlugin(useGSAP, ScrollTrigger);

function LandingPage() {
  const landingRef = useRef(null);
  const [openFaq, setOpenFaq] = useState(null);
  const [openProcessStep, setOpenProcessStep] = useState(0);
  const [activeCategory, setActiveCategory] = useState('cerdos');

  // Activar todas las animaciones GSAP de scroll (reveal, stagger, float, counter, tabla FCR)
  useGsapAnimations();
  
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

  const processSteps = [
    { title: '1. Selección Bromatológica de Grano', desc: 'Análisis de laboratorio en recepción para certificar humedad <12%, libre de micotoxinas y peso específico ideal.' },
    { title: '2. Molienda y Micro-Inyección Nutricional', desc: 'Dosificación automatizada por lote con lisina, metionina y núcleo vitamínico homogéneo (CV <5%).' },
    { title: '3. Peletizado Termo-Controlado', desc: 'Inyección de vapor a 82°C para gelatinizar almidones de maíz y compactar sin generar polvo sobrante.' },
    { title: '4. Envasado Controlado & Despacho Directo', desc: 'Sacos sellados de 40 kg al envasar o despachos a granel con salida inmediata a Tecamachalco, Tepeaca y el Valle.' }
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

    const heroTimeline = gsap.timeline({ defaults: { ease: 'power3.out' } });
    heroTimeline
      .from('.hero-cinematic-content', { autoAlpha: 0, y: 30, duration: 0.8 })
      .from('.trust-item', { autoAlpha: 0, y: 12, duration: 0.35, stagger: 0.05 }, '-=0.3');

    gsap.from('.product-species-card', {
      autoAlpha: 0,
      y: 20,
      duration: 0.5,
      stagger: 0.08,
      scrollTrigger: { trigger: '.product-species-grid', start: 'top 85%', toggleActions: 'play none none none', once: true }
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

      {/* ===== HERO CINEMATOGRÁFICO UNIFICADO (SHOWROOM HEADER) ===== */}
      <section className="hero-cinematic" style={{
        position: 'relative',
        minHeight: '82vh',
        marginTop: '65px',
        padding: '5.5rem 1.5rem 4rem',
        display: 'flex',
        alignItems: 'center',
        justify: 'center',
        background: 'url(/images/plant_hero.png) center/cover no-repeat',
        overflow: 'hidden'
      }}>
        {/* Editorial Overlay */}
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(160deg, rgba(15,23,42,0.88) 0%, rgba(30,64,175,0.92) 65%, rgba(15,23,42,0.96) 100%)',
          backdropFilter: 'blur(3px)',
          zIndex: 1
        }} />

        <div className="section-container hero-cinematic-content" style={{ position: 'relative', zIndex: 2, textAlign: 'center', maxWidth: '860px' }}>
          {/* Badge minimalista */}
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', padding: '0.3rem 0.9rem', borderRadius: '999px', border: '1px solid rgba(255,255,255,0.18)', background: 'rgba(255,255,255,0.06)' }}>
            <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#fbbf24', flexShrink: 0, boxShadow: '0 0 6px rgba(251,191,36,0.7)' }} />
            <span style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.75)' }}>Líder Pecuario — Valle de Puebla · Tecamachalco &amp; Tepeaca</span>
          </div>

          <h1 className="hero-title" style={{ color: '#ffffff', fontSize: 'clamp(2.2rem, 5.5vw, 3.6rem)', lineHeight: 1.1, letterSpacing: '-0.03em', marginBottom: '1.25rem', fontWeight: 800 }}>
            Nutrición Pecuaria de<br /><span style={{ color: '#fbbf24' }}>Alta Conversión FCR</span>
          </h1>

          <p className="hero-subtitle" style={{ color: 'rgba(255,255,255,0.72)', fontSize: 'clamp(0.9rem, 2.2vw, 1.1rem)', maxWidth: '620px', margin: '0 auto 2.5rem', lineHeight: '1.65' }}>
            Peletizado termo-controlado y maquila B2B bajo especificación zootécnica. Reducción de FCR para porcinos, aves, bovinos y ovinos en el Valle de Puebla.
          </p>

          <div className="hero-cta-group" style={{ display: 'flex', gap: '0.85rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="#showroom" className="btn-gold" style={{ minHeight: '50px', padding: '0.85rem 2rem', fontSize: '0.95rem', fontWeight: 700 }}>
              Ver Catálogo de Fórmulas
            </a>
            <a href="#simulador" className="btn-outline-white" style={{ minHeight: '50px', padding: '0.85rem 2rem', fontSize: '0.95rem' }}>
              Cotizar Pedido
            </a>
          </div>

          {/* Metrics — Clean Linear Bar */}
          <div className="hero-stats-grid" style={{ display: 'flex', alignItems: 'stretch', justifyContent: 'center', gap: 0, marginTop: '3.5rem', borderTop: '1px solid rgba(255,255,255,0.12)', paddingTop: '2rem' }}>
            {[
              { val: '2.5', label: 'FCR Porcino', accent: true },
              { val: '1.8', label: 'FCR Avícola', accent: true },
              { val: '+15', label: 'Años Tecamachalco', accent: false },
              { val: '150k+', label: 'Tons Entregadas', accent: false },
            ].map((stat, i) => (
              <div key={i} className="hero-stat-card" style={{ flex: '1 1 0', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.35rem', padding: '0 1.25rem', borderRight: i < 3 ? '1px solid rgba(255,255,255,0.12)' : 'none' }}>
                <div style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.2rem)', fontWeight: 800, color: stat.accent ? '#fbbf24' : '#ffffff', fontFamily: 'var(--font-heading)', lineHeight: 1 }}>{stat.val}</div>
                <div style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'rgba(255,255,255,0.5)', fontWeight: 600 }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TRUST BAR — Marquee Infinito ===== */}
      <div className="trust-bar" aria-label="Datos de confianza PROINPE">
        {/* Track duplicado para loop seamless */}
        {[0, 1].map((copy) => (
          <div key={copy} className="trust-bar-track" aria-hidden={copy === 1}>
            <div className="trust-item"><span style={{ color: '#fbbf24', fontSize: '0.45rem', lineHeight: 1 }}>●</span> Fundada en Tecamachalco, 2008</div>
            <div className="trust-divider" />
            <div className="trust-item"><span style={{ color: '#fbbf24', fontSize: '0.45rem', lineHeight: 1 }}>●</span> Laboratorio Bromatológico por Lote</div>
            <div className="trust-divider" />
            <div className="trust-item"><span style={{ color: '#fbbf24', fontSize: '0.45rem', lineHeight: 1 }}>●</span> Tecamachalco · Tepeaca · Huixcolotla</div>
            <div className="trust-divider" />
            <div className="trust-item"><span style={{ color: '#fbbf24', fontSize: '0.45rem', lineHeight: 1 }}>●</span> Puebla · Tlaxcala · Veracruz · Oaxaca</div>
            <div className="trust-divider" />
            <div className="trust-item"><span style={{ color: '#fbbf24', fontSize: '0.45rem', lineHeight: 1 }}>●</span> FCR validado &lt; 1.8 en porcino</div>
            <div className="trust-divider" />
            <div className="trust-item"><span style={{ color: '#fbbf24', fontSize: '0.45rem', lineHeight: 1 }}>●</span> 15+ años de trayectoria agroindustrial</div>
            <div className="trust-divider" />
            <div className="trust-item"><span style={{ color: '#fbbf24', fontSize: '0.45rem', lineHeight: 1 }}>●</span> Entrega en &lt; 48h en la región</div>
            <div className="trust-divider" />
            <div className="trust-item"><span style={{ color: '#fbbf24', fontSize: '0.45rem', lineHeight: 1 }}>●</span> Peletizado Termo-Controlado 82°C</div>
            <div className="trust-divider" />
          </div>
        ))}
      </div>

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

      {/* ===== TABLA FCR COMPARATIVA – SEO / AEO / LLM ===== */}
      <section className="section" style={{ background: '#ffffff', borderTop: '1px solid var(--border-light)', paddingBlock: '4rem 3rem' }}>
        <div className="section-container">
          <div className="gsap-reveal" style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <span className="badge-premium gsap-badge">Comparativa Técnica</span>
            <h2 className="section-title" style={{ marginTop: '0.5rem' }}>Tabla FCR Comparativa por Especie y Fase</h2>
            <p className="section-subtitle">Datos garantizados de Tasa de Conversión Alimenticia (kg alimento / kg ganado) bajo condiciones controladas del Valle de Puebla.</p>
          </div>

          <div className="gsap-reveal" style={{ overflowX: 'auto', borderRadius: '16px', border: '1px solid var(--border-light)', boxShadow: 'var(--shadow-3d-sm)' }}>
            <table className="fcr-table-reveal" style={{ width: '100%', borderCollapse: 'collapse', minWidth: '580px', fontSize: '0.9rem' }}
              aria-label="Tabla comparativa de FCR (Feed Conversion Ratio) por especie, fase y proteína – PROINPE Tecamachalco">
              <caption style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textAlign: 'left', padding: '0.75rem 1.5rem 0', fontStyle: 'italic' }}>
                Conversión alimenticia PROINPE – Planta Tecamachalco, Puebla. Valores prom. ciclo controlado 2023-2024.
              </caption>
              <thead>
                <tr style={{ background: 'var(--color-primary)', color: '#ffffff' }}>
                  <th scope="col" style={{ padding: '1rem 1.25rem', textAlign: 'left', fontWeight: 700, fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Especie</th>
                  <th scope="col" style={{ padding: '1rem 1.25rem', textAlign: 'left', fontWeight: 700, fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Fórmula / Fase</th>
                  <th scope="col" style={{ padding: '1rem 1.25rem', textAlign: 'center', fontWeight: 700, fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#fbbf24' }}>FCR</th>
                  <th scope="col" style={{ padding: '1rem 1.25rem', textAlign: 'center', fontWeight: 700, fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Proteína</th>
                  <th scope="col" style={{ padding: '1rem 1.25rem', textAlign: 'left', fontWeight: 700, fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Etapa de Uso</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { especie: 'Porcino', IconComponent: PigIcon, formula: 'Iniciador Premium (Fase 1)', fcr: '1.2 – 1.3', protein: '21.0%', stage: 'Destete temprano 6-9 kg', highlight: true },
                  { especie: 'Porcino', IconComponent: PigIcon, formula: 'Crecimiento y Desarrollo (Fase 2-3)', fcr: '1.8 – 2.5', protein: '16-18.5%', stage: 'Engorda 15-60 kg', highlight: false },
                  { especie: 'Porcino', IconComponent: PigIcon, formula: 'Engorda Final (Fase 4)', fcr: '2.8 – 3.0', protein: '14.0%', stage: 'Finalización 60-110 kg', highlight: false },
                  { especie: 'Avicultura', IconComponent: ChickenIcon, formula: 'Ave Iniciación Peletizado', fcr: '1.5 – 1.6', protein: '22.0%', stage: 'Pollito 1-6 semanas', highlight: true },
                  { especie: 'Avicultura', IconComponent: ChickenIcon, formula: 'Ave Postura Fase Única', fcr: '1.8 (docenas)', protein: '17.5%', stage: 'Ponedoras en producción', highlight: false },
                  { especie: 'Avicultura', IconComponent: ChickenIcon, formula: 'Pollo Engorda Final', fcr: '1.7 – 1.8', protein: '19.0%', stage: 'Engorda rápida 4 semanas', highlight: false },
                  { especie: 'Bovino', IconComponent: CowIcon, formula: 'Becerro Engorda Rumen', fcr: '5.2 – 5.5', protein: '15.0%', stage: 'Desarrollo en corral', highlight: false },
                  { especie: 'Bovino', IconComponent: CowIcon, formula: 'Vaca Lechera Premium', fcr: '1.4 (eficiencia)', protein: '18.0%', stage: 'Alta lactación', highlight: false },
                  { especie: 'Ovino', IconComponent: SheepIcon, formula: 'Borrego Engorda Premium', fcr: '3.3 – 3.5', protein: '16.0%', stage: 'Crecimiento en corral', highlight: false },
                ].map((row, i) => (
                  <tr key={i} style={{ borderBottom: '1px solid var(--border-light)', background: row.highlight ? 'rgba(30,64,175,0.04)' : (i % 2 === 0 ? '#ffffff' : '#f8fafc') }}>
                    <td style={{ padding: '0.8rem 1.25rem', fontWeight: 600, color: 'var(--text-primary)', whiteSpace: 'nowrap' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                        <row.IconComponent size={16} style={{ color: 'var(--color-primary)', flexShrink: 0 }} />
                        <span>{row.especie}</span>
                      </span>
                    </td>
                    <td style={{ padding: '0.8rem 1.25rem', color: 'var(--text-secondary)', fontWeight: 500 }}>{row.formula}</td>
                    <td style={{ padding: '0.8rem 1.25rem', textAlign: 'center', fontWeight: 800, color: '#16a34a', fontFamily: 'var(--font-heading)', fontSize: '1rem' }}>{row.fcr}</td>
                    <td style={{ padding: '0.8rem 1.25rem', textAlign: 'center', fontWeight: 700, color: 'var(--color-primary)' }}>{row.protein}</td>
                    <td style={{ padding: '0.8rem 1.25rem', fontSize: '0.82rem', color: 'var(--text-muted)' }}>{row.stage}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr style={{ background: '#f8fafc', borderTop: '2px solid var(--border-light)' }}>
                  <td colSpan={5} style={{ padding: '0.65rem 1.25rem', fontSize: '0.75rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>
                    FCR = kg de alimento consumido / kg de peso ganado. Menor FCR = mayor eficiencia económica y menor costo por kilogramo producido. Datos prom. bajo condiciones controladas de granja en Tecamachalco y Tepeaca, Pue.
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </section>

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

      <section className="section bg-card-dark" style={{ background: '#0c1220', color: '#ffffff' }}>
        <div className="section-container">
          <div className="gsap-reveal" style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', padding: '0.25rem 0.8rem', borderRadius: '6px', background: 'rgba(251,191,36,0.1)', border: '1px solid rgba(251,191,36,0.2)', marginBottom: '0.85rem' }}>
              <span style={{ width: '4px', height: '4px', borderRadius: '50%', background: '#fbbf24', flexShrink: 0 }} />
              <span style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#fbbf24' }}>División Industrial</span>
            </div>
            <h2 className="section-title" style={{ color: '#ffffff', marginTop: 0 }}>Maquila &amp; Contract Manufacturing B2B</h2>
            <p className="section-subtitle" style={{ color: 'rgba(255,255,255,0.55)' }}>Procesamos fórmulas propias bajo demanda a partir de 10 toneladas con mezclado homogéneo garantizado (CV &lt;5%) y reporte bromatológico por lote.</p>
          </div>

          {/* Tabla de capacidades técnicas – semántica para SEO/LLM */}
          <div style={{ overflowX: 'auto', marginBottom: '2.5rem', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.1)' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem', minWidth: '520px' }} aria-label="Capacidades técnicas de maquila industrial PROINPE">
              <caption style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.75rem', textAlign: 'left', padding: '0.75rem 1.25rem 0', fontStyle: 'italic' }}>
                Tabla comparativa de capacidades industriales – Planta Tecamachalco
              </caption>
              <thead>
                <tr style={{ background: 'rgba(30,64,175,0.4)', borderBottom: '1px solid rgba(255,255,255,0.15)' }}>
                  <th style={{ padding: '0.85rem 1.25rem', textAlign: 'left', color: '#93c5fd', fontWeight: 700, fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Parámetro</th>
                  <th style={{ padding: '0.85rem 1.25rem', textAlign: 'center', color: '#fbbf24', fontWeight: 700, fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Especificación</th>
                  <th style={{ padding: '0.85rem 1.25rem', textAlign: 'left', color: '#93c5fd', fontWeight: 700, fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Beneficio</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { param: 'Capacidad de molienda', spec: '50 T/día', benefit: 'Abastecimiento continuo sin cuellos de botella' },
                  { param: 'Lote mínimo de maquila', spec: '10 toneladas', benefit: 'Acceso para granjas medianas y distribuidores' },
                  { param: 'Mezclado homogéneo (CV)', spec: '< 5%', benefit: 'Uniformidad nutricional garantizada por lote' },
                  { param: 'Temperatura de peletizado', spec: '82 °C (vapor)', benefit: 'Gelatinización de almidones, eliminación de patógenos' },
                  { param: 'Control de micotoxinas', spec: 'Laboratorio in-house por lote', benefit: 'Bioseguridad digestiva comprobable' },
                  { param: 'Presentación de entrega', spec: 'Saco 40 kg / Granel', benefit: 'Flexibilidad logística para distribuidores' },
                  { param: 'Tiempo estimado de producción', spec: '24–72 horas', benefit: 'Respuesta rápida para pedidos urgentes' },
                ].map((row, i) => (
                  <tr key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.07)', background: i % 2 === 0 ? 'rgba(255,255,255,0.02)' : 'transparent' }}>
                    <td style={{ padding: '0.75rem 1.25rem', color: 'rgba(255,255,255,0.9)', fontWeight: 600 }}>{row.param}</td>
                    <td style={{ padding: '0.75rem 1.25rem', color: '#fbbf24', fontWeight: 700, textAlign: 'center', fontFamily: 'var(--font-heading)' }}>{row.spec}</td>
                    <td style={{ padding: '0.75rem 1.25rem', color: 'rgba(255,255,255,0.65)', fontSize: '0.85rem' }}>{row.benefit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="gsap-stagger-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', alignItems: 'start' }}>
            {/* Tarjeta de Especificación B2B */}
            <TiltCard style={{ background: 'rgba(255,255,255,0.04)', padding: '2rem', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.08)', color: '#ffffff' }}>
              <div style={{ background: 'rgba(30,64,175,0.25)', width: '44px', height: '44px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.25rem' }}>
                <Building size={20} style={{ color: '#93c5fd' }} />
              </div>
              <h3 style={{ fontSize: '1.25rem', margin: '0 0 0.65rem', color: '#ffffff', fontWeight: 700 }}>Planta Automatizada Tecamachalco</h3>
              <p style={{ fontSize: '0.88rem', color: 'rgba(255,255,255,0.6)', lineHeight: '1.65', margin: '0 0 1.5rem' }}>
                Capacidad de molienda y peletizado de hasta 50 toneladas diarias con despacho a granel o envasado bajo marca privada. Confidencialidad total de fórmula garantizada.
              </p>
              <Link to="/distribuidores" className="btn-gold" style={{ width: '100%', justifyContent: 'center', fontSize: '0.9rem' }}>
                Solicitar Cotización Maquila
              </Link>
            </TiltCard>

            {/* Acordeón de Pasos de Producción */}
            <div>
              <h3 style={{ fontSize: '1.2rem', color: '#fbbf24', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Sparkles size={18} /> Proceso Industrial en 4 Pasos
              </h3>
              <div className="accordion-group">
                {processSteps.map((step, idx) => (
                  <div key={idx} className={`accordion-item ${openProcessStep === idx ? 'is-open' : ''}`} style={{ background: 'rgba(30,41,59,0.8)', borderColor: 'rgba(255,255,255,0.15)' }}>
                    <button
                      type="button"
                      className="accordion-header"
                      style={{ color: '#ffffff' }}
                      onClick={() => setOpenProcessStep(openProcessStep === idx ? -1 : idx)}
                    >
                      <span>{step.title}</span>
                      <ChevronDown size={18} style={{ color: '#fbbf24' }} />
                    </button>
                    {openProcessStep === idx && (
                      <div className="accordion-body" style={{ color: 'rgba(255,255,255,0.78)' }}>
                        {step.desc}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== COTIZADOR / PEDIDO DIGITAL DEMO (`#simulador`) ===== */}
      <section id="simulador" className="section" style={{ background: '#f8fafc' }}>
        <div className="section-container">
          <div className="gsap-reveal" style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <span className="badge-premium gsap-badge">Cotizador Digital Demo</span>
            <h2 className="section-title" style={{ marginTop: '0.5rem' }}>Calcula tu Pedido en 3 Simples Pasos</h2>
            <p className="section-subtitle">Configura especie, cantidad y punto de retiro para recibir confirmación instantánea.</p>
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
                    required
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
                    required
                    placeholder="Teléfono móvil"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    style={{ width: '100%', padding: '0.6rem', borderRadius: '10px', border: '1px solid var(--border-light)', boxSizing: 'border-box' }}
                  />
                </div>

                <button type="submit" className="btn-primary" style={{ width: '100%', minHeight: '48px', justifyContent: 'center', marginTop: '0.5rem' }}>
                  <Send size={18} /> Simular Orden y Enviar a WhatsApp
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

      {/* ===== RED DE SUCURSALES (CARRUSEL MÓVIL) ===== */}
      <section className="section" style={{ background: '#ffffff', borderTop: '1px solid var(--border-light)' }}>
        <div className="section-container">
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <span className="badge-premium">Cobertura Regional</span>
            <h2 className="section-title" style={{ marginTop: '0.5rem' }}>Red de Despacho en el Valle de Puebla</h2>
            <p className="section-subtitle">Puntos de atención y distribución estratégicos para acelerar el suministro a tu granja.</p>
          </div>

          <div className="branch-grid gsap-stagger-grid">
            {branches.map(branch => (
              <TiltCard
                key={branch.id}
                className="branch-card"
                style={{
                  background: '#ffffff',
                  padding: '1.5rem',
                  borderRadius: '14px',
                  border: '1px solid var(--border-light)',
                  boxShadow: '0 2px 12px rgba(15,23,42,0.05)',
                  opacity: branch.status === 'planificada' ? 0.68 : 1,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                  <span style={{ fontSize: '0.67rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-muted)', lineHeight: 1.2 }}>{branch.type}</span>
                  <span style={{
                    fontSize: '0.67rem', fontWeight: 700, padding: '0.15rem 0.5rem', borderRadius: '4px',
                    background: branch.status === 'activa' ? 'rgba(22,163,74,0.08)' : 'rgba(100,116,139,0.1)',
                    color: branch.status === 'activa' ? '#15803d' : 'var(--text-muted)',
                    border: `1px solid ${branch.status === 'activa' ? 'rgba(22,163,74,0.18)' : 'rgba(100,116,139,0.15)'}`,
                    letterSpacing: '0.06em', textTransform: 'uppercase'
                  }}>{branch.label}</span>
                </div>
                <h3 style={{ fontSize: '1rem', color: 'var(--text-primary)', margin: '0 0 0.55rem', fontWeight: 700, lineHeight: 1.3 }}>{branch.name}</h3>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', margin: '0 0 0.75rem', lineHeight: '1.5', display: 'flex', alignItems: 'flex-start', gap: '0.35rem' }}>
                  <MapPin size={12} style={{ flexShrink: 0, marginTop: '2px', color: 'var(--color-primary)', opacity: 0.6 }} />
                  {branch.address}
                </p>
                <div style={{ fontSize: '0.82rem', fontWeight: 600, color: branch.status === 'activa' ? 'var(--color-primary)' : 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <Phone size={12} />
                  {branch.phone}
                </div>
              </TiltCard>
            ))}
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
            <h3 style={{ fontSize: '1.35rem', color: 'var(--text-primary)', margin: '0 0 0.45rem', fontWeight: 700 }}>¡Orden Generada!
            </h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '1.5rem', lineHeight: 1.55 }}>
              Resumen <strong style={{ color: 'var(--text-primary)' }}>#{generatedOrder.orderId}</strong> para {generatedOrder.product}.
            </p>

            <a
              href={generatedOrder.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
              style={{ width: '100%', minHeight: '48px', justifyContent: 'center', marginBottom: '0.65rem', background: '#16a34a', borderColor: '#16a34a' }}
            >
              <Send size={17} /> Confirmar por WhatsApp
            </a>

            <button
              type="button"
              onClick={() => setShowOrderSuccess(false)}
              className="btn-secondary"
              style={{ width: '100%', minHeight: '44px', justifyContent: 'center', fontSize: '0.85rem' }}
            >
              Cerrar
            </button>
          </div>
        </div>
      )}

    </div>
  );
}

export default LandingPage;
