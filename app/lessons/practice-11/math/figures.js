import css from '../../practice-2/math/math.module.css';

function Arrow({x, y, angle = 0, stroke = 'currentColor'}) {
 return <path d="M-9 -4L0 0L-9 4" transform={`translate(${x} ${y}) rotate(${angle})`} fill="none" stroke={stroke} strokeWidth="2" />;
}

function LinePoints({solved}) {
 return <svg viewBox="0 0 465 305" role="img" aria-label={solved ? 'На графике отмечены точки (0, 3) и (6, 5)' : 'A rising line through (0, k) and (n, 5)'}>
  <path className={css.axis} d="M18 244H450M200 292V18" />
  <path className={css.ink} d="M83 186L436 57" />
  <Arrow x={436} y={57} angle={-20} /><Arrow x={83} y={186} angle={160} />
  {solved && <path className={css.helper} d="M200 75H386V244" />}
  <circle cx="200" cy="143" r="4.5" fill="currentColor" />
  <circle cx="386" cy="75" r="4.5" fill="currentColor" />
  <text className={css.labelBg} x="208" y="163">{solved ? '(0, 3)' : '(0, k)'}</text>
  <text className={css.labelBg} x="378" y="63" textAnchor="end">{solved ? '(6, 5)' : '(n, 5)'}</text>
  <text x="440" y="266">x</text><text x="210" y="30">y</text>
 </svg>;
}

const wavePoints = Array.from({length: 121}, (_, index) => {
 const units = index / 10 - 6;
 return [40 + 50 * (units + 6), (113 - 47 * Math.sin(Math.PI * units / 2)).toFixed(2)].join(',');
}).join(' ');

function Wave({type}) {
 const period = type === 'wave-period';
 const amplitude = type === 'wave-amplitude';
 return <svg viewBox={period ? '0 0 680 238' : '0 0 680 207'} role="img" aria-label={period
  ? 'Один период отмечен от π до 5π'
  : amplitude ? 'От средней линии до вершины 0,5'
   : 'A sinusoidal graph from −6π to 6π with peaks at 0.5 and troughs at −0.5'}>
  <path className={css.axis} d="M18 113H662M340 188V20M334 66H346M334 160H346" />
  <Arrow x={662} y={113} /><Arrow x={340} y={20} angle={-90} />
  {Array.from({length: 13}, (_, index) => {
   const units = index - 6;
   const x = 40 + 50 * index;
   const label = units === 0 ? '0' : (units < 0 ? '−' : '') + (Math.abs(units) === 1 ? '' : Math.abs(units)) + 'π';
   return <g key={units}>
    <path className={css.axis} d={`M${x} 107V119`} />
    <text x={x} y="143" textAnchor="middle" className={css.labelBg} style={{fontSize:23}}>{label}</text>
   </g>;
  })}
  <polyline className={css.ink} points={wavePoints} />
  <text x="329" y="73" textAnchor="end" className={css.labelBg} style={{fontSize:23}}>0.5</text>
  <text x="329" y="167" textAnchor="end" className={css.labelBg} style={{fontSize:23}}>−0.5</text>
  {period && <>
   <path className={css.helper} d="M390 66V207M590 66V207" />
   <path className={css.highlight} d="M390 207H590" />
   <Arrow x={390} y={207} angle={180} stroke="#9160a6" /><Arrow x={590} y={207} stroke="#9160a6" />
   <text x="490" y="230" textAnchor="middle">4π</text>
  </>}
  {amplitude && <>
   <path className={css.highlight} d="M390 66V113" />
   <Arrow x={390} y={66} angle={-90} stroke="#9160a6" /><Arrow x={390} y={113} angle={90} stroke="#9160a6" />
   <text className={css.labelBg} x="410" y="99">0,5</text>
  </>}
 </svg>;
}

function Tangents({solved}) {
 return <svg viewBox="0 0 434 330" role="img" aria-label={solved ? 'Радиусы OD и OE и две касательные образуют квадрат DBEO' : 'Circle centered at O, tangent to AB at D and BC at E'}>
  {solved && <path d="M72 290H203V159H72Z" fill="#e9d7f1" />}
  <circle className={css.ink} cx="203" cy="159" r="131" />
  <path className={css.ink} d="M72 62V290H380L72 62M72 159H203V290M72 275H87V290" />
  {solved && <path className={css.highlight} d="M72 159H203V290H72ZM72 173H86V159M189 290V276H203M189 159V173H203" />}
  <circle cx="203" cy="159" r="4.5" fill="currentColor" />
  <text x="393" y="299">A</text><text x="58" y="312">B</text><text x="60" y="51">C</text>
  <text x="197" y="312">D</text><text x="48" y="165">E</text><text x="212" y="150">O</text>
 </svg>;
}

function Parabola({solved}) {
 return <svg viewBox="0 0 482 338" role="img" aria-label={solved
  ? 'Ветви параболы направлены вниз, вершина справа от оси y, пересечение с осью y выше нуля'
  : 'A downward-opening parabola whose vertex lies to the right of the y-axis and whose y-intercept lies above the x-axis'}>
  <path className={css.axis} d="M20 210H462M191 324V17" />
  <Arrow x={462} y={210} /><Arrow x={191} y={17} angle={-90} />
  <path className={css.ink} d="M100 290.75Q270 -142.75 440 290.75" />
  <Arrow x={100} y={290.75} angle={112} /><Arrow x={440} y={290.75} angle={68} />
  <text x="445" y="233">x</text><text x="202" y="35">y</text>
  {solved && <>
   <path className={css.helper} d="M270 74V210" />
   <circle cx="270" cy="74" r="4" fill="#9160a6" /><circle cx="191" cy="121" r="4" fill="#9160a6" />
   <text x="282" y="69">x₀ &gt; 0</text><text x="180" y="126" textAnchor="end">c &gt; 0</text>
  </>}
 </svg>;
}

function DomainLine() {
 return <svg viewBox="0 0 420 115" role="img" aria-label="Числовая прямая с открытыми точками в −3 и 3, выделены лучи слева от −3 и справа от 3">
  <path className={css.axis} d="M20 48H400M210 43V53" />
  <path className={css.highlight} d="M28 48H135M285 48H392" />
  <Arrow x={28} y={48} angle={180} stroke="#9160a6" /><Arrow x={392} y={48} stroke="#9160a6" />
  {[135, 285].map(x => <circle key={x} cx={x} cy="48" r="6" fill="#fffdfa" stroke="#9160a6" strokeWidth="2" />)}
  <text x="135" y="78" textAnchor="middle">−3</text><text x="210" y="78" textAnchor="middle">0</text>
  <text x="285" y="78" textAnchor="middle">3</text>
 </svg>;
}

function AreaTriangle({solved}) {
 return <svg viewBox="0 0 500 340" role="img" aria-label={solved ? 'Треугольник с основанием 3 и высотой 7, проведённой за пределы фигуры' : 'Shaded triangle with vertices (−5, −3), (−2, −3), and (1, 4)'}>
  <path className={css.axis} d="M25 172H479M250 18V324" />
  <polygon points="95,265 188,265 281,48" fill={solved ? '#e9d7f1' : '#d8d2dc'} stroke="#43334e" strokeWidth="2" />
  {solved && <>
   <path className={css.helper} d="M188 265H281V48" />
   <path className={css.highlight} d="M95 265H188M269 265V253H281" />
   <text x="141.5" y="252" textAnchor="middle">3</text><text x="293" y="185">7</text>
  </>}
  {[[95, 265], [188, 265], [281, 48]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="4.5" fill="currentColor" />)}
  <text x="89" y="286" textAnchor="end" className={css.labelBg}>(−5, −3)</text>
  <text x="188" y="291" textAnchor="middle" className={css.labelBg}>(−2, −3)</text>
  <text x="293" y="50" className={css.labelBg}>(1, 4)</text>
 </svg>;
}

const figures = {
 'line-points': LinePoints,
 wave: Wave,
 'wave-period': Wave,
 'wave-amplitude': Wave,
 tangents: Tangents,
 parabola: Parabola,
 'domain-line': DomainLine,
 'area-triangle': AreaTriangle,
};

export default function MathFigure({type, solved}) {
 const Figure = figures[type];
 return <figure className={css.figure}><Figure type={type} solved={solved} /></figure>;
}
