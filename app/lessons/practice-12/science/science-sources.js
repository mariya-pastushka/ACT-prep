import Image from 'next/image';
import base from '../../practice-1/science/science.module.css';
import styles from '../../trial/trial.module.css';
import css from '../../practice-11/science/science.module.css';
import apparatus from './candy-apparatus.png';
import temperatures from './candy-temperatures.png';
import loss from './candy-temperature-loss.png';
import {idealConcentrations, measuredMinerals, organicSamples} from '../../../../content/practice-12/science-data.mjs';

function SourceTable({id, title, columns, rows}) {
 return <figure id={id} tabIndex={-1} className={`${base.figure} ${css.anchor}`}>
  <div className={styles.tableScroll}>
   <table className={css.waveTable}>
    <caption className={base.sourceTitle}>{title}</caption>
    <thead><tr>{columns.map((label, index) => <th key={index} scope="col">{label}</th>)}</tr></thead>
    <tbody>{rows.map(([name, ...values]) => <tr key={name}>
     <th scope="row">{name}</th>{values.map((value, index) => <td key={index}>{value}</td>)}
    </tr>)}</tbody>
   </table>
  </div>
 </figure>;
}

function SourceFigure({id, title, image, description}) {
 return <figure id={id} tabIndex={-1} className={`${base.figure} ${css.anchor}`}>
  <figcaption className={base.sourceTitle}>{title}</figcaption>
  <Image src={image} alt={description} unoptimized style={{display:'block', width:'100%', maxWidth:520, height:'auto', margin:'12px auto 0'}} />
 </figure>;
}

export function SoilPassage() {
 return <section className={base.dataBlock} aria-labelledby="s12-soil">
  <h2 id="s12-soil" className={css.anchor}>Soil composition</h2>
  <p id="s12-soil-definition" tabIndex={-1} className={css.anchor}>In agriculture, soils can be classified by <em>mineral content</em> and <em>organic content</em>. The introductory definition describes organic content as the percent of soil volume occupied by material made by living organisms. Table 1 gives ideal mineral concentrations in parts per million (ppm). Soil is <em>well defined</em> if its mineral levels are all similar relative to their own optimal levels. If these relative levels vary widely, the soil is <em>poorly defined</em>.</p>
  <SourceTable id="s12-ideal" title="Table 1 · Ideal mineral concentrations"
   columns={['Mineral','Ideal concentration (ppm)']} rows={idealConcentrations}/>
  <h3>Study 1</h3>
  <p>Researchers took soil from five farms to a laboratory. They desiccated the soils (removed all water) and prepared a 1 L sample from each farm. They heated each sample at 500°C for 20 minutes to burn off organic matter so that minerals would not remain trapped in it. They removed the ash and measured the minerals remaining in the soil. Table 2 reports the results as percentages of each mineral’s ideal concentration.</p>
  <SourceTable id="s12-minerals" title="Table 2 · Concentration of minerals (% of ideal concentration)"
   columns={['Mineral','Farm 1','Farm 2','Farm 3','Farm 4','Farm 5']} rows={measuredMinerals}/>
  <h3>Study 2</h3>
  <p id="s12-weighing" tabIndex={-1} className={css.anchor}>To determine the percentage of soil mass made up of organic matter, the researchers repeated the procedure. They weighed the dried soil before heating it to 500°C and again after removing the ash. Microscopic analysis provided the number of living cells (bacteria, fungi, etc.) per cubic millimeter of each soil. Table 3 shows the results.</p>
  <SourceTable id="s12-cells" title="Table 3 · Organic matter and living cells"
   columns={['Farm','% organic matter',<>Living cells per mm<sup>3</sup></>]} rows={organicSamples}/>
 </section>;
}

export function CandyPassage() {
 return <section className={base.dataBlock} aria-labelledby="s12-candy">
  <h2 id="s12-candy" className={css.anchor}>Rock candy and cooling</h2>
  <p>Rock candy was made by putting a mixture of 180°F water and an amount of sugar (S1) into the apparatus shown in Figure 1, inserting a string through the top, and allowing the mixture to stand and cool. The inner container was made of glass and the outer container was made of plastic.</p>
  <SourceFigure id="s12-apparatus" title="Figure 1 · Rock candy apparatus" image={apparatus}
   description="A glass inner jar holds the sugar and water mixture and a hanging string with small crystals. Cold water surrounds the glass jar inside a plastic outer container."/>
  <p>Figure 2 shows how the temperature of S1 and the temperature of the cold water in the outer jar varied while the mixture stood.</p>
  <SourceFigure id="s12-temperatures" title="Figure 2 · Temperature versus time" image={temperatures}
   description="Time in minutes is on the horizontal axis and temperature in degrees Fahrenheit is on the vertical axis. The sugar mixture cools and the water in the outer jar warms. The curves approach each other."/>
  <p id="s12-order-model" tabIndex={-1} className={css.anchor}>The passage uses the cooling of S1 as an indicator of increasing order in the mixture as crystals form on the string. Two other sugar and water mixtures, S2 and S3, were monitored under the same standing conditions. In Figure 3, the vertical axis shows degrees Fahrenheit lost from the 180°F starting reference. The arrow on the right indicates the direction of increasing orderliness in this model.</p>
  <SourceFigure id="s12-temperature-loss" title="Figure 3 · Temperature loss for S1, S2, and S3" image={loss}
   description="Time in minutes is on the horizontal axis. Degrees Fahrenheit lost from 180°F are on the vertical axis, with an upward arrow for orderliness. The three labeled curves are S1, S2, and S3."/>
 </section>;
}
