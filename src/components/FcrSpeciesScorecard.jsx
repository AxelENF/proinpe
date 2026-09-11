import { ChickenIcon, CowIcon, PigIcon, SheepIcon } from './AnimalIcons';
import './fcr-species-scorecard.css';

const speciesScorecards = [
  {
    species: 'Porcino',
    Icon: PigIcon,
    formula: 'Iniciador Premium · Fase 1',
    stage: 'Destete temprano · 6–9 kg',
    fcr: '1.2 – 1.3',
    protein: '21.0%',
  },
  {
    species: 'Avícola',
    Icon: ChickenIcon,
    formula: 'Ave Iniciación Peletizado',
    stage: 'Pollito · 1–6 semanas',
    fcr: '1.5 – 1.6',
    protein: '22.0%',
  },
  {
    species: 'Bovino',
    Icon: CowIcon,
    formula: 'Becerro Engorda Rumen',
    stage: 'Desarrollo en corral',
    fcr: '5.2 – 5.5',
    protein: '15.0%',
  },
  {
    species: 'Ovino',
    Icon: SheepIcon,
    formula: 'Borrego Engorda Premium',
    stage: 'Crecimiento en corral',
    fcr: '3.3 – 3.5',
    protein: '16.0%',
  },
];

const technicalComparison = [
  { species: 'Porcino', Icon: PigIcon, formula: 'Iniciador Premium (Fase 1)', fcr: '1.2 – 1.3', protein: '21.0%', stage: 'Destete temprano 6-9 kg' },
  { species: 'Porcino', Icon: PigIcon, formula: 'Crecimiento y Desarrollo (Fase 2-3)', fcr: '1.8 – 2.5', protein: '16-18.5%', stage: 'Engorda 15-60 kg' },
  { species: 'Porcino', Icon: PigIcon, formula: 'Engorda Final (Fase 4)', fcr: '2.8 – 3.0', protein: '14.0%', stage: 'Finalización 60-110 kg' },
  { species: 'Avicultura', Icon: ChickenIcon, formula: 'Ave Iniciación Peletizado', fcr: '1.5 – 1.6', protein: '22.0%', stage: 'Pollito 1-6 semanas' },
  { species: 'Avicultura', Icon: ChickenIcon, formula: 'Ave Postura Fase Única', fcr: '1.8 (docenas)', protein: '17.5%', stage: 'Ponedoras en producción' },
  { species: 'Avicultura', Icon: ChickenIcon, formula: 'Pollo Engorda Final', fcr: '1.7 – 1.8', protein: '19.0%', stage: 'Engorda rápida 4 semanas' },
  { species: 'Bovino', Icon: CowIcon, formula: 'Becerro Engorda Rumen', fcr: '5.2 – 5.5', protein: '15.0%', stage: 'Desarrollo en corral' },
  { species: 'Bovino', Icon: CowIcon, formula: 'Vaca Lechera Premium', fcr: '1.4 (eficiencia)', protein: '18.0%', stage: 'Alta lactación' },
  { species: 'Ovino', Icon: SheepIcon, formula: 'Borrego Engorda Premium', fcr: '3.3 – 3.5', protein: '16.0%', stage: 'Crecimiento en corral' },
];

export default function FcrSpeciesScorecard() {
  return (
    <section className="fcr-species-scorecard" aria-labelledby="fcr-species-scorecard-title">
      <div className="section-container">
        <div className="fcr-species-scorecard__intro">
          <span className="fcr-species-scorecard__eyebrow">Comparativa técnica</span>
          <h2 id="fcr-species-scorecard-title">Conversión alimenticia por especie</h2>
          <p>Consulta una referencia rápida de etapa, FCR y proteína antes de abrir el detalle técnico.</p>
        </div>

        <div className="fcr-species-scorecard__grid">
          {speciesScorecards.map(({ species, Icon, formula, stage, fcr, protein }) => (
            <article className="fcr-species-scorecard__card" key={species}>
              <div className="fcr-species-scorecard__card-header">
                <span className="fcr-species-scorecard__icon"><Icon size={22} aria-hidden="true" /></span>
                <div>
                  <h3>{species}</h3>
                  <p>{formula}</p>
                </div>
              </div>
              <dl className="fcr-species-scorecard__metrics">
                <div>
                  <dt>Etapa</dt>
                  <dd>{stage}</dd>
                </div>
                <div>
                  <dt>FCR</dt>
                  <dd>{fcr}</dd>
                </div>
                <div>
                  <dt>Proteína</dt>
                  <dd>{protein}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>

        <details className="fcr-species-scorecard__details">
          <summary>Ver comparación técnica completa</summary>
          <div className="fcr-species-scorecard__table-wrap">
            <table aria-label="Tabla comparativa de FCR por especie, fase y proteína">
              <caption>Conversión alimenticia PROINPE – Planta Tecamachalco, Puebla. Valores prom. ciclo controlado 2023-2024.</caption>
              <thead>
                <tr>
                  <th scope="col">Especie</th>
                  <th scope="col">Fórmula / Fase</th>
                  <th scope="col">FCR</th>
                  <th scope="col">Proteína</th>
                  <th scope="col">Etapa de uso</th>
                </tr>
              </thead>
              <tbody>
                {technicalComparison.map(({ species, Icon, formula, fcr, protein, stage }) => (
                  <tr key={`${species}-${formula}`}>
                    <th scope="row"><span><Icon size={15} aria-hidden="true" />{species}</span></th>
                    <td>{formula}</td>
                    <td>{fcr}</td>
                    <td>{protein}</td>
                    <td>{stage}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <td colSpan="5">FCR = kg de alimento consumido / kg de peso ganado. Menor FCR = mayor eficiencia económica y menor costo por kilogramo producido. Datos prom. bajo condiciones controladas de granja en Tecamachalco y Tepeaca, Pue.</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </details>
      </div>
    </section>
  );
}
