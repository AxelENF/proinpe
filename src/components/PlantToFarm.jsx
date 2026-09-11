import { ArrowDownRight, Factory, FlaskConical, Truck } from 'lucide-react';
import './plant-to-farm.css';

const journey = [
  { title: 'Planta', copy: 'Formulación y peletizado desde Tecamachalco.', Icon: Factory },
  { title: 'Calidad', copy: 'Control de lote y resguardo de la formulación.', Icon: FlaskConical },
  { title: 'Despacho', copy: 'Saco de 40 kg o granel según tu operación.', Icon: Truck },
];

const capacities = [
  ['Capacidad de molienda', '50 T/día'],
  ['Lote mínimo de maquila', '10 toneladas'],
  ['Mezclado homogéneo (CV)', '< 5%'],
  ['Temperatura de peletizado', '82 °C (vapor)'],
  ['Presentación de entrega', 'Saco 40 kg / Granel'],
  ['Tiempo estimado de producción', '24–72 horas'],
];

export default function PlantToFarm() {
  return (
    <section className="plant-to-farm" aria-labelledby="plant-to-farm-title">
      <div className="section-container plant-to-farm__layout">
        <div className="plant-to-farm__media">
          <img src="/images/proinpe-plant-hero-documentary.png" alt="Planta PROINPE en Tecamachalco con transporte de despacho." loading="lazy" />
          <div className="plant-to-farm__media-label"><span>PROINPE · Tecamachalco</span><strong>Origen que se puede ver</strong></div>
        </div>

        <div className="plant-to-farm__content">
          <span className="plant-to-farm__eyebrow">Capacidad que acompaña tu operación</span>
          <h2 id="plant-to-farm-title">De planta a granja, sin perder el control de la fórmula.</h2>
          <p>Una lectura clara del recorrido operativo para productores y distribuidores que necesitan continuidad, presentación reconocible y respuesta por etapa.</p>

          <ol className="plant-to-farm__journey">
            {journey.map(({ title, copy, Icon }) => (
              <li key={title}>
                <span className="plant-to-farm__journey-icon"><Icon size={18} aria-hidden="true" /></span>
                <div><strong>{title}</strong><span>{copy}</span></div>
              </li>
            ))}
          </ol>

          <div className="plant-to-farm__signals" aria-label="Señales de capacidad">
            <div><span>Capacidad descrita</span><strong>50 T/día</strong></div>
            <div><span>Maquila desde</span><strong>10 toneladas</strong></div>
            <div><span>Entrega</span><strong>40 kg / granel</strong></div>
          </div>

          <a className="plant-to-farm__cta" href="#simulador">Explorar una cotización visual <ArrowDownRight size={17} aria-hidden="true" /></a>

          <details className="plant-to-farm__details">
            <summary>Ver capacidades técnicas</summary>
            <dl>
              {capacities.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
            </dl>
          </details>
        </div>
      </div>
    </section>
  );
}
