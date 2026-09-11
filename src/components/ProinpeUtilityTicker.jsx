import './proinpe-utility-ticker.css';

const trustFacts = [
  'Planta matriz · Tecamachalco',
  'Atención regional · Valle de Puebla',
  'Presentación · 40 kg',
  'Contacto · (249) 103 1289',
];

function TrustFacts({ hidden = false }) {
  return (
    <div className="proinpe-ticker__group" aria-hidden={hidden || undefined}>
      <span className="proinpe-ticker__intro">PROINPE EN CAMPO</span>
      {trustFacts.map((fact) => (
        <span className="proinpe-ticker__fact" key={fact}>{fact}</span>
      ))}
    </div>
  );
}

export default function ProinpeUtilityTicker() {
  return (
    <aside className="proinpe-ticker" aria-label="Datos de confianza PROINPE">
      <div className="proinpe-ticker__viewport">
        <div className="proinpe-ticker__track">
          <TrustFacts />
          <TrustFacts hidden />
        </div>
      </div>
    </aside>
  );
}
