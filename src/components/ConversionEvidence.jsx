import { ArrowUpRight } from 'lucide-react';

const evidenceItems = [
  {
    image: '/images/proinpe-porcino-documentary.png',
    eyebrow: 'Porcino',
    title: 'Ritmo que se cuida desde el comedero.',
    text: 'Una escena cercana para hablar de etapa, consumo y una operación que no se detiene.',
    alt: 'Cerdos jóvenes alimentándose en una granja pecuaria.',
  },
  {
    image: '/images/proinpe-avicola-documentary.png',
    eyebrow: 'Avícola',
    title: 'Nutrición presente en cada ciclo.',
    text: 'El detalle de una línea avícola también puede comunicar orden, cuidado y continuidad.',
    alt: 'Gallinas alimentándose en una nave avícola.',
  },
  {
    image: '/images/proinpe-control-calidad.png',
    eyebrow: 'Control',
    title: 'El producto empieza antes del costal.',
    text: 'Una mirada al control de muestras para conectar formulación, proceso y confianza.',
    alt: 'Control de calidad de granos y alimento peletizado en planta.',
  },
];

export function ConversionEvidence() {
  return (
    <section className="conversion-evidence" aria-labelledby="conversion-evidence-title">
      <div className="conversion-evidence-intro">
        <span className="conversion-evidence-kicker">Nutrición que se reconoce</span>
        <h2 id="conversion-evidence-title">El resultado empieza a sentirse antes de hacer la primera pregunta.</h2>
        <p>Conectamos la realidad de la granja, el proceso y el producto para que el visitante entienda por qué PROINPE existe.</p>
      </div>

      <div className="conversion-evidence-rail" aria-label="Evidencia visual de PROINPE">
        {evidenceItems.map((item) => (
          <article className="conversion-evidence-card" key={item.title}>
            <img src={item.image} alt={item.alt} loading="lazy" />
            <div className="conversion-evidence-card-overlay" />
            <div className="conversion-evidence-card-copy">
              <span>{item.eyebrow}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          </article>
        ))}
      </div>

      <aside className="conversion-evidence-impact" aria-label="Razones para elegir PROINPE">
        <div className="conversion-evidence-impact-copy">
          <span>Una decisión que se nota</span>
          <h3>El alimento correcto no llena inventario; acompaña decisiones productivas.</h3>
        </div>
        <ul>
          <li><strong>01</strong><span>Fórmulas por especie y etapa</span></li>
          <li><strong>02</strong><span>Costal reconocible de 40 kg</span></li>
          <li><strong>03</strong><span>Atención desde el Valle de Puebla</span></li>
        </ul>
        <a href="#showroom" className="conversion-evidence-impact-link">
          Conocer el producto <ArrowUpRight size={17} aria-hidden="true" />
        </a>
      </aside>
    </section>
  );
}
