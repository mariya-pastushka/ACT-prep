import Image from 'next/image';
import base from '../../practice-1/science/science.module.css';
import shared from '../../practice-11/science/science.module.css';
import css from './science.module.css';
import apparatus from './apparatus.png';
import experiment1 from './experiment-1.png';
import experiment2 from './experiment-2.png';

const proteins = [['A','8.2'],['B','7.4'],['C','6.8'],['D','5.9']];
const solvents = [['1','8.9'],['2','9.6'],['3','10.2']];

function Values({id, columns, rows}) {
 return <div id={id} tabIndex={-1} className={shared.anchor}>
  <table className={shared.waveTable} aria-label={columns.join(' and ')}>
   <thead><tr>{columns.map(column=><th key={column} scope="col">{column}</th>)}</tr></thead>
   <tbody>{rows.map(([name,value])=><tr key={name}>
    <th scope="row">{name}</th><td>{value}</td>
   </tr>)}</tbody>
  </table>
 </div>;
}

function ExperimentFigure({number,image,side}) {
 const id = 's14-figure-'+number;
 return <figure id={id} tabIndex={-1} className={`${base.figure} ${shared.anchor}`}>
  <figcaption id={id+'-caption'} className={base.sourceTitle}>Figure {number} · Experiment {number-1}</figcaption>
  <p className={css.scrollHint}>On a small screen, scroll sideways to see the full graph.</p>
  <div className={css.chartScroll} tabIndex={0} role="region" aria-labelledby={id+'-caption'}>
   <div className={css.chart}>
    <Image src={image} alt={`Three density plots for Solvents 1, 2 and 3. Distance in mm is on the horizontal axis and percent detected is on the vertical axis. Peaks A, B, C and D are ${side} of zero.`}
     unoptimized/>
    {[1,2,3].map(solvent=><div key={solvent} id={id+'-solvent-'+solvent} tabIndex={-1}
     role="region" aria-label={`Figure ${number}, Solvent ${solvent}`} className={css.panel}
     style={{insetBlockStart:(solvent-1)*32.1+'%'}}/>)}
   </div>
  </div>
 </figure>;
}

export function ElectrophoresisPassage() {
 return <section className={base.dataBlock} aria-labelledby="s14-electrophoresis">
  <h2 id="s14-electrophoresis" className={shared.anchor}>Protein separation by gel electrophoresis</h2>
  <p id="s14-charge" tabIndex={-1} className={shared.anchor}>The pH at which a protein is uncharged is called its <em>isoelectric point</em> (pI). As the surrounding pH decreases, proteins gain an increasing positive charge. As the surrounding pH increases, proteins gain an increasingly negative charge. In <em>gel electrophoresis</em>, a mixture of proteins can be separated based on their relative charge. The proteins are first dissolved in a solvent and then placed at the starting point of an agarose gel. A current is applied to the gel and the proteins migrate different distances according to their charge (see Figure 1).</p>
  <figure id="s14-figure-1" tabIndex={-1} className={`${base.figure} ${shared.anchor}`}>
   <figcaption className={base.sourceTitle}>Figure 1 · Gel electrophoresis apparatus</figcaption>
   <Image src={apparatus} alt="A voltage source is connected to an agarose gel. The diagram labels the starting position and shows separated proteins at different distances." unoptimized className={css.apparatus}/>
  </figure>
  <p>The following experiments were done to determine how varying the pH of a solvent affects the separation of proteins with gel electrophoresis. Table 1 shows the isoelectric points of the proteins and the pH values of the solvents used. The pH scale is logarithmic. Solutions with a pH less than 7.0 are acidic, while those with a pH more than 7.0 are basic.</p>
  <figure id="s14-table-1" tabIndex={-1} className={`${base.figure} ${shared.anchor}`}>
   <figcaption className={base.sourceTitle}>Table 1 · Protein pI and solvent pH</figcaption>
   <div className={css.tables}>
    <Values id="s14-proteins" columns={['Protein','pI']} rows={proteins}/>
    <Values id="s14-solvents" columns={['Solvent','pH']} rows={solvents}/>
   </div>
  </figure>
  <h3>Experiment 1</h3>
  <p id="s14-experiment-1" tabIndex={-1} className={shared.anchor}>A special paper 150 mm long is treated with an agarose gel. Electrodes were attached on each end and wired to a 100-volt source. A 150 μg mixture of proteins A–D was added to Solvent 1 to make a 200 μL solution. The solution was placed at the starting point of the gel and allowed to separate for 60 minutes. The density of the separated proteins was plotted as a percentage over their distance traveled. The procedure was repeated for Solvents 2 and 3 and the results presented in Figure 2.</p>
  <ExperimentFigure number={2} image={experiment1} side="to the right"/>
  <h3>Experiment 2</h3>
  <p id="s14-experiment-2" tabIndex={-1} className={shared.anchor}>The procedures of Experiment 1 were repeated after reversing the electrode attachments on the voltage source. Results are shown in Figure 3.</p>
  <ExperimentFigure number={3} image={experiment2} side="to the left"/>
 </section>;
}
