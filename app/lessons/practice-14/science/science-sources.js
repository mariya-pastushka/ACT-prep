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

export function GravityPassage() {
 return <section className={base.dataBlock} aria-labelledby="s14-gravity">
  <h2 id="s14-gravity" className={shared.anchor}>Gravity and falling objects</h2>
  <p>Students studying gravity and motion were given the following information:</p>
  <ul className={css.motionRules}>
   <li><em>Gravity</em> is an attractive force between two bodies that is directly related to their mass and indirectly related to the square of the distance between their centers.</li>
   <li id="s14-gravity-acceleration" tabIndex={-1} className={shared.anchor}><em>Acceleration due to gravity</em> is the acceleration of an object that results from the force of gravity.</li>
   <li><em>Weight</em> is the force on an object that results from gravity, and is not the same as mass.</li>
   <li><em>Drag</em> is a force directly related to the velocity of a moving object and which results from air resistance and acts to slow an object down.</li>
   <li id="s14-terminal" tabIndex={-1} className={shared.anchor}>When the drag on a free falling object is equivalent to the weight of that object, the object maintains a constant velocity called <em>terminal velocity</em>.</li>
  </ul>
  <p>The students' teacher then described the following experiment:</p>
  <p>The experimenter dropped a ball from a known height and recorded the time it took to hit the ground. In a second location, a second ball was dropped from the same height and the experimenter observed that it took a longer time to fall to the ground.</p>
  <p>Providing no additional information, the teacher asked her three students to provide an explanation of the experimental conditions that would account for the different times it took the two balls to fall.</p>
  <h3>Student 1</h3>
  <p id="s14-student-1" tabIndex={-1} className={shared.anchor}>Both trials were conducted in air with the same atmospheric properties. The balls had the same mass and weight, but the second ball had a larger radius and surface area. Therefore, the second ball was subjected to more drag and reached a lower terminal velocity than the first. This resulted in an increased fall time.</p>
  <h3>Student 2</h3>
  <p id="s14-student-2" tabIndex={-1} className={shared.anchor}>Each ball had identical dimensions, but the first ball was made of a denser material giving it both greater mass and weight. Each ball was dropped through air with the same atmospheric properties. Since the second ball was subjected to less gravitational force and weighed less, it reached a lower terminal velocity compared to the first. Therefore, the second ball took more time to hit the ground.</p>
  <h3>Student 3</h3>
  <p id="s14-student-3" tabIndex={-1} className={shared.anchor}>Both balls had the same dimensions and mass. The first ball was dropped above the Earth, while the second ball was dropped above the Moon. The first ball reached terminal velocity in the Earth's atmosphere. The second ball was not subjected to any atmosphere or air resistance. However, there was substantially less gravitational force on the second ball and subsequently it weighed less than the first ball. The overall net result was that the second ball fell more slowly and took longer to hit the ground.</p>
 </section>;
}
