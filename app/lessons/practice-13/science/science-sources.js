import Image from 'next/image';
import base from '../../practice-1/science/science.module.css';
import styles from '../../trial/trial.module.css';
import sourceStyles from '../../practice-11/science/science.module.css';
import css from './science.module.css';
import cases from './cases.png';
import deaths from './deaths.png';

const compounds = ['Citrate', 'Isocitrate', 'α-ketoglutarate', 'Succinyl-CoA', 'Succinate'];
const strains = ['W', 'X', 'Y', 'Z'];
const growthRows = [
 ['BNS', ''],
 ['BNS + Isocitrate', 'W'],
 ['BNS + α-ketoglutarate', 'WX'],
 ['BNS + Succinyl-CoA', 'WXY'],
 ['BNS + Succinate', 'WXYZ'],
];

export function YeastPassage() {
 return <section className={base.dataBlock} aria-labelledby="s13-yeast">
  <h2 id="s13-yeast" className={sourceStyles.anchor}>Yeast and the citric cycle</h2>
  <p>The citric cycle is part of how aerobic organisms obtain energy from carbohydrates, lipids, and proteins. In this exercise, yeast needs succinate to survive. Figure 1 shows the steps leading to succinate. An enzyme helps each reaction overcome the energy barrier between its reactant and product. In the first step, citrate is the reactant, Enzyme 1 helps the reaction proceed, and isocitrate is the product.</p>

  <figure id="s13-pathway" tabIndex={-1} className={`${base.figure} ${sourceStyles.anchor}`}>
   <figcaption className={base.sourceTitle}>Figure 1 · Steps leading to succinate</figcaption>
   <ol className={css.pathway}>
    {compounds.map((name,i)=><li key={name}>
     <span className={css.compound}>{name}</span>
     {i<compounds.length-1&&<span className={css.arrow}><span aria-hidden="true">↓</span> Enzyme {i+1}</span>}
    </li>)}
   </ol>
  </figure>

  <h3 id="s13-experiment" tabIndex={-1} className={sourceStyles.anchor}>Experiment</h3>
  <p>A scientist grew four yeast strains on different growth media. Each strain lacked one enzyme in Figure 1 and could not produce succinate on its own. In Table 1, “Yes” indicates growth in basic nutrition solution (BNS) with the indicated supplement. An undamaged strain would grow in BNS alone. A strain that grew with an intermediate compound could reach succinate starting from that compound. The final row supplies succinate directly.</p>

  <figure id="s13-growth" tabIndex={-1} className={`${base.figure} ${sourceStyles.anchor}`}>
   <div className={styles.tableScroll}>
    <table className={sourceStyles.waveTable}>
     <caption className={base.sourceTitle}>Table 1 · Yeast growth by medium</caption>
     <colgroup span={1}/><colgroup span={4}/>
     <thead>
      <tr><th scope="col" rowSpan={2}>Growth Medium</th><th scope="colgroup" colSpan={4}>Yeast Strain</th></tr>
      <tr>{strains.map(strain=><th key={strain} scope="col">{strain}</th>)}</tr>
     </thead>
     <tbody>{growthRows.map(([medium,grows])=><tr key={medium}>
      <th scope="row">{medium}</th>{strains.map(strain=><td key={strain} aria-label={grows.includes(strain)?undefined:'No growth'}>{grows.includes(strain)?'Yes':''}</td>)}
     </tr>)}</tbody>
    </table>
   </div>
   <p>Blank cell = no growth.</p>
  </figure>

  <p id="s13-accumulation" tabIndex={-1} className={sourceStyles.anchor}>When a gene is damaged, its enzyme cannot be produced and the step it catalyzes cannot proceed. In the model, the product of the blocked step is not made at that step and the reactant builds up. A superscript minus sign marks a damaged gene (Cat3<sup>−</sup>). A superscript plus sign marks an undamaged gene (Cat3<sup>+</sup>).</p>
  <figure id="s13-genes" tabIndex={-1} className={`${base.figure} ${sourceStyles.anchor}`}>
   <div className={styles.tableScroll}>
    <table className={sourceStyles.waveTable}>
     <caption className={base.sourceTitle}>Table 2 · Genes and enzymes</caption>
     <thead><tr><th scope="col">Gene</th><th scope="col">Enzyme</th></tr></thead>
     <tbody>{[1,2,3,4].map(n=><tr key={n}><th scope="row">Cat{n}</th><td>Enzyme {n}</td></tr>)}</tbody>
    </table>
   </div>
  </figure>
 </section>;
}

function Chart({id,title,image,description}) {
 return <figure id={id} tabIndex={-1} className={`${base.figure} ${sourceStyles.anchor}`}>
  <figcaption className={base.sourceTitle} id={id+'-caption'}>{title}</figcaption>
  <p className={css.scrollHint}>Scroll sideways to see the full chart.</p>
  <div className={css.chartScroll} tabIndex={0} role="region" aria-labelledby={id+'-caption'}>
   <Image src={image} alt={description} unoptimized className={css.chart}/>
  </div>
 </figure>;
}

export function VirusPassage() {
 return <section className={base.dataBlock} aria-labelledby="s13-virus">
  <h2 id="s13-virus" className={sourceStyles.anchor}>Seasonal infection and mortality data</h2>
  <p>Many viruses occur more often during certain times of the year. The study examined the annual prevalence and mortality of four viruses in a host population. A survey of local populations looked for antigen markers indicating exposure to the four viral types. Measurements were taken monthly starting in January 2000 and ending two years later. Monthly measurements were averaged for comparison.</p>
  <p>Figure 1 shows the incidence of each viral infection in cases per 1,000 individuals studied. Figure 2 shows deaths attributed to infections with virus A or D per 1,000 individuals studied.</p>
  <Chart id="s13-cases" title="Figure 1 · Infection cases per 1,000 individuals" image={cases}
   description="Monthly line graph from Jan-00 through Jan-02. A is marked by squares, B by circles, C by triangles, and D by diamonds. The vertical scale runs from 0 to 120 cases per 1,000 in increments of 20."/>
  <Chart id="s13-deaths" title="Figure 2 · Deaths per 1,000 individuals" image={deaths}
   description="Monthly line graph from Jan-00 through Jan-02. A is marked by squares and D by diamonds. The vertical scale runs from 0 to 20 deaths per 1,000 in increments of 2."/>
 </section>;
}
