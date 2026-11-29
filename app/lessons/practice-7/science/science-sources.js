import {
 oceanIntroduction, oceanReadings, antibioticIntroduction, antibioticExperiment, antibioticClasses, treatmentLines,
} from '../../../../content/practice-7/science-data.mjs';
import base from '../../practice-1/science/science.module.css';
import css from './science.module.css';

const depthMarkers = [
 [66, '0', '101'],
 [96, '100', '1,107'],
 [120, '140', '1,509'],
 [159, '200', '2,112'],
 [230, '1,000', '10,153'],
 [348, '4,000', '4.0 × 10⁴'],
 [461, '6,000', '6.0 × 10⁴'],
];

const oceanBands = [
 {x:84, start:66, end:159, names:['epipelagic']},
 {x:84, start:159, end:230, names:['mesopelagic']},
 {x:84, start:230, end:348, names:['bathypelagic']},
 {x:84, start:348, end:461, names:['abyssopelagic']},
 {x:84, start:461, end:568, names:['hadopelagic']},
 {x:215, start:66, end:120, names:['continental','shelf']},
 {x:215, start:120, end:348, names:['continental','rise']},
 {x:215, start:348, end:568, names:['abyss']},
 {x:330, start:66, end:96, names:['mixed']},
 {x:330, start:96, end:230, names:['thermocline']},
 {x:330, start:230, end:568, names:['deep water']},
];

function OceanZones() {
 return <figure id="ocean-zones" className={`${base.figure} ${css.figure} ${css.anchor}`} tabIndex={-1}>
  <h3 className={base.sourceTitle}>Figure 1 · Ocean zones, depth, and pressure</h3>
  <svg viewBox="0 0 590 580" role="img" aria-labelledby="ocean-zone-svg-title ocean-zone-svg-desc">
   <title id="ocean-zone-svg-title">Depth ranges of ocean zones</title>
   <desc id="ocean-zone-svg-desc">Epipelagic: surface to 200 m. Mesopelagic: 200 to 1,000 m. Bathypelagic: 1,000 to 4,000 m. Abyssopelagic: 4,000 to 6,000 m. Hadopelagic: below 6,000 m. Continental shelf: surface to 140 m. Continental rise: 140 to 4,000 m. Abyss: below 4,000 m. Mixed: surface to 100 m. Thermocline: 100 to 1,000 m. Deep water: below 1,000 m. Total pressures at 0, 100, 140, 200, 1,000, 4,000, and 6,000 m are 101, 1,107, 1,509, 2,112, 10,153, 40,000, and 60,000 kPa respectively.</desc>
   <text x="200" y="26" textAnchor="middle">Zone of ocean</text>
   <text x="430" y="26" textAnchor="middle">Depth<tspan x="430" dy="21">(m)</tspan></text>
   <text x="530" y="26" textAnchor="middle">Total pressure<tspan x="530" dy="21">(kPa)</tspan></text>
   <path d="M388 13V571" className={css.axis}/>
   {depthMarkers.map(([y, depth, pressure]) => <g key={depth}>
    <path d={`M12 ${y}H570`} className={css.grid}/>
    <text x="430" y={y+5} textAnchor="middle" className={css.zoneLabel}>{depth}</text>
    <text x="530" y={y+5} textAnchor="middle" className={css.zoneLabel}>{pressure}</text>
   </g>)}
   {oceanBands.map(({x, start, end, names}) => {
    const mid = (start + end) / 2;
    return <g key={names.join(' ')}>
     <path d={`M${x} ${start}V${end}M${x-4} ${start+7}L${x} ${start}L${x+4} ${start+7}M${x-4} ${end-7}L${x} ${end}L${x+4} ${end-7}`} className={css.band}/>
     <text x={x} y={mid + (names.length===2 ? -3 : 5)} textAnchor="middle" className={css.zoneLabel}>
      {names.map((name,i)=><tspan x={x} dy={i ? 18 : 0} key={name}>{name}</tspan>)}
     </text>
    </g>;
   })}
  </svg>
  <figcaption>Zone boundaries are spaced for readability. Use the labeled depths and pressures.</figcaption>
 </figure>;
}

const temperatureCurves = [
 {label:'Tropical ocean', color:'#5a3575', points:[[24,0],[22.6,125],[12.2,250],[10.6,625],[7,1500],[5,3000]]},
 {label:'Temperate ocean', color:'#19736e', dash:'5 5', points:[[21.6,0],[19.6,200],[10.6,625],[8.1,750],[5.15,1050],[4.1,1250],[2.45,3000]]},
];

const tempX = temperature => 75 + 19 * temperature;
const tempY = depth => 22 + .126 * depth;

function TemperatureFigure() {
 return <figure id="ocean-temperatures" className={`${base.figure} ${css.figure} ${css.anchor}`} tabIndex={-1}>
  <h3 className={base.sourceTitle}>Figure 2 · Ocean temperature at different depths</h3>
  <SeriesLegend entries={temperatureCurves}/>
  <svg viewBox="0 0 560 457" role="img" aria-label="Tropical and temperate ocean temperatures in degrees Celsius from zero to 3,000 meters. Temperature increases to the right and depth increases downward. Curve positions are approximate.">
   {Array.from({length:13},(_,i)=>{
    const y=tempY(i*250), x=tempX(i*2);
    return <g key={i}>
     <path d={`M75 ${y}H531M${x} 22V400`} className={css.grid}/>
     <text x="65" y={y+5} textAnchor="end">{i*250}</text>
     <text x={x} y="422" textAnchor="middle">{i*2}</text>
    </g>;
   })}
   <rect x="75" y="22" width="456" height="378" className={css.axis}/>
   {temperatureCurves.map(({label,color,dash,points})=><polyline key={label} className={css.series} stroke={color} strokeDasharray={dash}
    points={points.map(([t,d])=>`${tempX(t)},${tempY(d)}`).join(' ')}/>)}
   <text x="303" y="449" textAnchor="middle">Temperature (°C)</text>
   <text transform="translate(14 211) rotate(-90)" textAnchor="middle">Depth (m)</text>
  </svg>
 </figure>;
}

function SeriesLegend({entries}) {
 return <ul className={css.legend} aria-label="Graph key">
  {entries.map(({label, color, dash})=><li key={label}>
   <svg viewBox="0 0 40 10" aria-hidden="true"><path d="M2 5H38" className={css.series} stroke={color} strokeDasharray={dash}/></svg>
   <span>{label}</span>
  </li>)}
 </ul>;
}

function OceanTable() {
 return <div id="ocean-readings" className={`${base.tableCard} ${css.anchor}`} tabIndex={-1}>
  <table className={`${base.table} ${css.oceanTable}`}>
   <caption>Table 1 · Pressure, depth, and temperature readings</caption>
   <thead>
    <tr><th rowSpan={2} scope="col">Total pressure (kPa)</th><th rowSpan={2} scope="col">Depth (m)</th><th colSpan={2} scope="colgroup">Ocean temperature (°C)</th></tr>
    <tr><th scope="col">Region 1</th><th scope="col">Region 2</th></tr>
   </thead>
   <tbody>{oceanReadings.map(([pressure,depth,r1,r2])=><tr id={`ocean-readings-${pressure}`} key={pressure} className={css.sourceRow} tabIndex={-1}>
    <th scope="row">{pressure}</th><td>{depth}</td><td>{r1}</td><td>{r2}</td>
   </tr>)}</tbody>
  </table>
 </div>;
}

export function OceanPassage() {
 return <section className={base.dataBlock} aria-labelledby="ocean-title">
  <h2 id="ocean-title" className={css.anchor}>Physical properties of deep oceans</h2>
  <p>{oceanIntroduction}</p>
  <div className={base.dataGrid}><OceanZones/><TemperatureFigure/></div>
  <OceanTable/>
 </section>;
}

const colors = ['#49404f','#344d80','#3b716e','#8a425c','#475d36','#67398b','#865616','#272030'];
const treatmentLegend = treatmentLines.map(([label,dash],i)=>({label,dash,color:colors[i]}));
const treatmentX = minutes => 70 + minutes*3.75;
const treatmentY = percentage => 338 - percentage*3.85;

function EliminationFigure() {
 return <figure id="antibiotic-elimination" className={`${base.figure} ${css.figure} ${css.treatment} ${css.anchor}`} tabIndex={-1}>
  <h3 className={base.sourceTitle}>Figure 1 · Bacteria elimination over time</h3>
  <SeriesLegend entries={treatmentLegend}/>
  <svg viewBox="0 0 554 398" role="img" aria-label="Eight lines compare bacterial elimination against treatment interval from 0 to 120 minutes. Curves are redrawn from the source and intermediate percentages are approximate.">
   {[0,20,40,60,80].map(percent=><g key={percent}>
    <path d={`M70 ${treatmentY(percent)}H520`} className={css.grid}/>
    <text x="60" y={treatmentY(percent)+5} textAnchor="end">{percent}</text>
   </g>)}
   {[0,30,60,90,120].map(minutes=><g key={minutes}>
    <path d={`M${treatmentX(minutes)} 30V338`} className={css.grid}/>
    <text x={treatmentX(minutes)} y="361" textAnchor="middle">{minutes}</text>
   </g>)}
   <rect x="70" y="30" width="450" height="308" className={css.axis}/>
   {treatmentLines.map(([label,dash,minutes,percent],i)=><path key={label} className={css.series} stroke={colors[i]} strokeDasharray={dash}
    d={`M70 338L${treatmentX(minutes)} ${treatmentY(percent)}`}/>)}
   <text x="295" y="389" textAnchor="middle">Treatment interval (min)</text>
   <text transform="translate(17 184) rotate(-90)" textAnchor="middle">Bacteria elimination (%)</text>
  </svg>
  <figcaption>Curves are redrawn from the supplied figure. Read percentages as approximate values.</figcaption>
 </figure>;
}

function AntibioticTable() {
 return <div id="antibiotic-table" className={`${base.tableCard} ${css.anchor}`} tabIndex={-1}>
  <div className={base.tableWrap} role="region" aria-label="Antibiotics Table 1" tabIndex={0}>
   <table className={`${base.table} ${css.antibioticTable}`}>
    <caption>Table 1 · Classes of antibiotics</caption>
    <thead><tr>{['Class','Example','Active against','Mechanism','Common uses'].map(column=><th scope="col" key={column}>{column}</th>)}</tr></thead>
    <tbody>{antibioticClasses.map(([name, ...data])=><tr id={`antibiotic-${name.toLowerCase()}`} key={name} className={css.sourceRow} tabIndex={-1}>
     <th scope="row">{name}</th>{data.map((value,i)=><td key={i}>{value}</td>)}
    </tr>)}</tbody>
   </table>
  </div>
 </div>;
}

export function AntibioticPassage() {
 return <section className={base.dataBlock} aria-labelledby="antibiotic-title">
  <h2 id="antibiotic-title" className={css.anchor}>Antibiotic effectiveness in a bacterial culture</h2>
  <p>{antibioticIntroduction}</p>
  <p id="antibiotic-experiment" tabIndex={-1} className={css.anchor}>{antibioticExperiment}</p>
  <EliminationFigure/>
  <AntibioticTable/>
 </section>;
}
