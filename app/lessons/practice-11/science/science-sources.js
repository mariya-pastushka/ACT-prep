import {
 hemoglobinIntroduction, hemoglobinConditions, temperatureCurves, carbonDioxideCurves,
 seismicIntroduction, waveRows, earthquakeRows,
} from '../../../../content/practice-11/science-data.mjs';
import base from '../../practice-1/science/science.module.css';
import css from './science.module.css';

function CurveKey({curves}) {
 return <ul className={css.legend} aria-label="Curve key">
  {curves.map(({label, color, dash}) => <li key={label}>
   <svg viewBox="0 0 38 10" aria-hidden="true">
    <path d="M2 5H36" stroke={color} strokeDasharray={dash} className={css.series}/>
   </svg>
   {label}
  </li>)}
 </ul>;
}

const pressureX = value => 62 + value * 3.82;
const saturationY = value => 317 - value * 2.8;

function SaturationFigure({id, title, curves}) {
 return <figure id={id} tabIndex={-1} className={`${base.figure} ${css.anchor} ${css.figure}`}>
  <h3 className={base.sourceTitle}>{title}</h3>
  <CurveKey curves={curves}/>
  <svg viewBox="0 0 496 378" role="img"
   aria-label={title + '. The horizontal axis is oxygen pressure in mmHg; the vertical axis is hemoglobin saturation in percent.'}>
   {Array.from({length:11}, (_, i) => i * 10).map(value => <g key={value}>
    <path d={`M62 ${saturationY(value)}H463.1`} className={css.grid}/>
    {(value % 20 === 0 || value === 50) && <text x="52" y={saturationY(value)+5} textAnchor="end">{value}</text>}
   </g>)}
   {[0,15,30,45,60,75,90,105].map(value => <g key={value}>
    <path d={`M${pressureX(value)} 37V317`} className={css.grid}/>
    <text x={pressureX(value)} y="339" textAnchor="middle">{value}</text>
   </g>)}
   <rect x="62" y="37" width="401.1" height="280" className={css.axis}/>
   {curves.map(({label, color, dash, points}) => <polyline key={label} className={css.series} stroke={color}
    strokeDasharray={dash} points={points.map(([p,s]) => `${pressureX(p)},${saturationY(s)}`).join(' ')}/>)}
   <text x="263" y="367" textAnchor="middle">O₂ pressure (mmHg)</text>
   <text transform="translate(16 177) rotate(-90)" textAnchor="middle">Hemoglobin saturated with O₂ (%)</text>
  </svg>
  <figcaption>Curves are redrawn from the supplied graph. Readings between grid marks are approximate.</figcaption>
 </figure>;
}

export function HemoglobinPassage() {
 return <section className={base.dataBlock} aria-labelledby="s11-hemoglobin">
  <h2 id="s11-hemoglobin" className={css.anchor}>Oxygen binding to hemoglobin</h2>
  <p>{hemoglobinIntroduction}</p>
  <p>{hemoglobinConditions}</p>
  <div className={base.dataGrid}>
   <SaturationFigure id="s11-temperature" title="Figure 1 · Effect of temperature" curves={temperatureCurves}/>
   <SaturationFigure id="s11-carbon-dioxide" title="Figure 2 · Effect of CO₂ pressure" curves={carbonDioxideCurves}/>
  </div>
 </section>;
}

function WaveFigure() {
 const layers = [
  [203, '#dbc1e9'],
  [184, '#f0ddf5'],
  [119, '#f2d5aa'],
  [47, '#e6aa87'],
 ];
 return <figure id="s11-wave-paths" tabIndex={-1} className={`${base.figure} ${css.anchor} ${css.figure}`}>
  <h3 className={base.sourceTitle}>Figure 1 · Earth’s layers and seismic-wave paths</h3>
  <svg viewBox="0 0 576 334" role="img" aria-labelledby="s11-wave-svg-title s11-wave-svg-description">
   <title id="s11-wave-svg-title">Earth’s layers and the paths of L, S, and P waves</title>
   <desc id="s11-wave-svg-description">A schematic semicircle shows the crust, outer mantle, inner mantle, outer core, and inner core. A mesosphere bracket crosses the outer and inner mantle bands. L waves travel along the surface. The S-wave path goes into the inner mantle, and the P-wave path travels below the mantle into the core.</desc>
   {layers.map(([radius, fill]) => <path key={radius} fill={fill} className={css.layer}
    d={`M${292-radius} 300 A${radius} ${radius} 0 0 1 ${292+radius} 300Z`}/>)}
   <path d="M62 97V300" className={css.axis}/>
   {[0,800,1600,2400,3200,4000,4800,5600,6400].map((depth,i) => {
    const y = 97 + i * 25.375;
    return <g key={depth}>
     <path d={`M56 ${y}H63`} className={css.axis}/>
     <text x="51" y={y+4} textAnchor="end" className={css.tick}>{depth.toLocaleString('en-US')}</text>
    </g>;
   })}
   <text transform="translate(12 199) rotate(-90)" textAnchor="middle">Depth (km)</text>
   <defs>
    <marker id="s11-wave-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
     <path d="M0 0L7 3.5L0 7Z" fill="#40314a"/>
    </marker>
   </defs>
   <g className={css.wavePaths} markerEnd="url(#s11-wave-arrow)">
    <path d="M177 133Q139 159 108 215"/>
    <path d="M177 133Q206 112 256 100"/>
    <path d="M177 133C235 175 280 179 322 177S402 166 451 175" strokeDasharray="3 5"/>
    <path d="M177 133C223 215 253 226 284 244S404 268 484 234" strokeDasharray="10 5"/>
   </g>
   <circle cx="177" cy="133" r="3.8" fill="#40314a"/>
   <g className={css.callouts}>
    <path d="M134 59L177 133M364 87L334 109M499 231L485 229"/>
    <path d="M426 157L469 125"/>
    <path d="M390 225L436 157M385 220L395 230M431 152L441 162" className={css.bracket}/>
   </g>
   <g className={css.diagramLabels}>
    <text x="93" y="55">Epicenter</text>
    <text x="106" y="150">L-wave</text>
    <text x="222" y="82">L-wave</text>
    <text x="349" y="76">Outer mantle</text>
    <text x="276" y="142">Inner mantle</text>
    <text x="460" y="116">Mesosphere</text>
    <text x="502" y="234">Crust</text>
    <text x="340" y="161">S-wave</text>
    <text x="214" y="220">P-wave</text>
    <text x="420" y="273">P-wave</text>
    <text x="277" y="210" textAnchor="middle">Outer<tspan x="277" dy="18">core</tspan></text>
    <text x="292" y="276" textAnchor="middle">Inner<tspan x="292" dy="18">core</tspan></text>
   </g>
  </svg>
  <figcaption>Schematic redrawing of the passage’s Earth model and wave routes.</figcaption>
 </figure>;
}

function WaveTable() {
 return <div id="s11-wave-table" className={`${base.tableCard} ${css.anchor}`} tabIndex={-1}>
  <table className={`${base.table} ${css.waveTable}`}>
   <caption>Table 1 · Characteristics of seismic waves</caption>
   <thead><tr><th scope="col">Seismic wave</th><th scope="col">Depth range (km)</th><th scope="col">Crust velocity (m/s)</th></tr></thead>
   <tbody>{waveRows.map(({id, label, depth, velocity}) => <tr id={`s11-wave-${id}`} tabIndex={-1} key={id} className={css.row}>
    <th scope="row">{label}</th><td>{depth}</td><td>{velocity}</td>
   </tr>)}</tbody>
  </table>
  <p className={base.minor}>Units are reproduced as printed in the supplied exercise.</p>
 </div>;
}

const magnitudeX = index => 73 + index * 64;
const fmt = new Intl.NumberFormat('en-US');

function EarthquakeChart({future}) {
 const maximum = future ? 100 : 70000;
 const increment = future ? 10 : 10000;
 const plotY = value => 264 - 217 * value / maximum;
 const format = value => future ? value + '%' : fmt.format(value);
 const title = future ? 'Future earthquake probability' : 'Earthquakes recorded';
 return <figure id={future ? 's11-earthquake-probabilities' : 's11-earthquake-counts'} tabIndex={-1}
  className={`${base.figure} ${css.anchor} ${css.figure}`}>
  <h4 className={base.sourceTitle}>{title} · {future ? 'next 30 years' : 'past 30 years'}</h4>
  <svg viewBox="0 0 543 323" role="img" aria-label={title + ' by Richter scale magnitude. ' + earthquakeRows.map(([magnitude,count,probability]) =>
   magnitude.toFixed(1) + ': ' + format(future ? probability : count)).join(', ') + '.'}>
   {Array.from({length:maximum/increment+1},(_,i)=>i*increment).map(value=><g key={value}>
    <path d={`M73 ${plotY(value)}H521`} className={css.grid}/>
    <text x="66" y={plotY(value)+4} textAnchor="end" className={css.tick}>{format(value)}</text>
   </g>)}
   <path d="M73 47V264H521" className={css.axis}/>
   {earthquakeRows.map(([magnitude, count, probability],index)=>{
    const value = future ? probability : count;
    const x = magnitudeX(index);
    const y = plotY(value);
    return <g key={magnitude}>
     <rect x={x} y={y} width="64" height={264-y} fill={future ? '#b9ded9' : '#d9c2e5'} className={css.bar}/>
     <text x={x+32} y={y-7} textAnchor="middle" className={css.value}>{format(value)}</text>
     <text x={x+32} y="285" textAnchor="middle">{magnitude.toFixed(1)}</text>
    </g>;
   })}
   <text x="297" y="315" textAnchor="middle">Richter scale magnitude</text>
  </svg>
 </figure>;
}

export function SeismicPassage() {
 return <section className={base.dataBlock} aria-labelledby="s11-seismic">
  <h2 id="s11-seismic" className={css.anchor}>Seismic waves and earthquake data</h2>
  <p>{seismicIntroduction}</p>
  <div className={base.dataGrid}><WaveFigure/><WaveTable/></div>
  <section aria-labelledby="s11-earthquake-figure">
   <h3 id="s11-earthquake-figure">Figure 2 · Earthquakes by magnitude</h3>
   <div className={base.dataGrid}><EarthquakeChart/><EarthquakeChart future/></div>
  </section>
 </section>;
}

export function QuestionExtras({question}) {
 if (question.id !== 6) return null;
 return <ol type="I" className={css.layersList}>
  <li>Outer core</li><li>Inner mantle</li><li>Outer mantle</li>
 </ol>;
}
