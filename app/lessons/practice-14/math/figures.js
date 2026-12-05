import css from '../../practice-2/math/math.module.css';

function Operations({solved}) {
 if (solved) return null;
 return <ol type="I">
  <li>Subtraction</li>
  <li>Multiplication</li>
  <li>Division</li>
 </ol>;
}

const ticks = [-6, -4, -2, 2, 4, 6];

function Line({solved}) {
 return <svg viewBox="0 0 300 280" role="img"
  aria-label={solved ? 'Точки (0, 6) и (2, −4). При движении на 2 вправо прямая опускается на 10.' : 'A descending line on a coordinate plane with tick marks every two units.'}>
  <path d="M19 150H273 M145 14V267 M27 146L19 150L27 154 M265 146L273 150L265 154 M141 22L145 14L149 22 M141 259L145 267L149 259" className={css.ink}/>
  {ticks.map(value => {
   const x = 145 + 16 * value;
   const y = 150 - 16 * value;
   return <g key={value}>
    <path d={`M${x} 145v10 M140 ${y}h10`} className={css.axis}/>
    {value > 0 && <text x={x} y="171" className={css.small} textAnchor="middle">{value}</text>}
    {value !== -6 && <text x="132" y={y + 5} className={css.small} textAnchor="end">{value < 0 ? '−' + -value : value}</text>}
   </g>;
  })}
  <text x="281" y="155" className={css.point}>x</text>
  <text x="155" y="23" className={css.point}>y</text>
  <path d="M138 19L187 264" className={solved ? css.highlight : css.ink}/>
  {solved && <>
   <path d="M145 54H177V214" className={css.helper}/>
   <circle cx="145" cy="54" r="4" fill="#77458b"/>
   <circle cx="177" cy="214" r="4" fill="#77458b"/>
   <text x="185" y="61" className={css.small}>(0, 6)</text>
   <text x="192" y="218" className={css.small}>(2, −4)</text>
  </>}
 </svg>;
}

function Ramp({solved}) {
 return <svg viewBox="0 0 360 214" role="img"
  aria-label={solved ? 'Прямоугольный треугольник. Катеты 7 и 24 метра, гипотенуза 25 метров.' : 'DPC Candy Store and a ramp rising 7 meters over a horizontal distance of 24 meters.'}>
  {solved && <path d="M177 130V174H321Z" fill="#eee3f5"/>}
  <path d="M23 174V52H177V174Z M59 52V29H143V52 M79 174V126H120V174" className={css.ink}/>
  <path d="M34 100h33v38H34z M50.5 100v38 M34 119h33 M133 100h33v38h-33z M149.5 100v38 M133 119h33" className={css.axis} fill="none"/>
  <text x="101" y="45" className={css.small} textAnchor="middle">DPC CANDY</text>
  <path d="M177 174H321" className={css.ink}/>
  <path d="M177 130L321 174" className={solved ? css.highlight : css.ink}/>
  <path d="M177 184v16 M321 184v16 M177 192h144" className={css.axis}/>
  <text x="249" y="200" className={`${css.point} ${css.labelBg}`} textAnchor="middle">24</text>
  <text x="171" y="158" className={`${css.point} ${css.labelBg}`} textAnchor="end">7</text>
  {solved && <>
   <path d="M177 164h10v10" className={css.ink}/>
   <text x="253" y="142" className={css.point}>25 м</text>
  </>}
 </svg>;
}

function Area({solved}) {
 return <svg viewBox="0 0 360 185" role="img"
  aria-label={solved ? 'Два прямоугольника. Нижний 30 на 6 метров, верхний 9 на 5 метров.' : 'An L-shaped figure. The bottom, right, top, and left edges measure 30, 11, 9, and 6 meters.'}>
  {solved && <>
   <path d="M48 88H300V144H48Z" fill="#eee3f5"/>
   <path d="M224.4 42H300V88H224.4Z" fill="#fbefc9"/>
  </>}
  <path d="M48 144V88H224.4V42H300V144Z M48 97H57V88 M224.4 51H233.4V42 M291 42V51H300 M291 144V135H300" className={css.ink}/>
  <g textAnchor="middle">
   <text x="262" y="30" className={css.point}>9 m</text>
   <text x="174" y="169" className={css.point}>30 m</text>
   <text x="323" y="97" className={css.point}>11 m</text>
   <text x="28" y="122" className={css.point}>6 m</text>
  </g>
  {solved && <>
   <path d="M224.4 88H300" className={css.helper}/>
   <text x="256" y="72" className={css.point} textAnchor="middle">9 × 5</text>
   <text x="171" y="123" className={css.point} textAnchor="middle">30 × 6</text>
  </>}
 </svg>;
}

const functionValues = [
 [-3,4,null],
 [-2,2,3],
 [-1,1,6],
 [0,null,null],
 [1,1,null],
 [2,null,15],
 [3,null,18],
];

function Functions({solved}) {
 return <table className={css.vocabulary} aria-label={solved ? 'Значения функций с найденным h(0)' : 'Values of functions g and h'}>
  <thead><tr><th scope="col"><i>x</i></th><th scope="col"><i>g(x)</i></th><th scope="col"><i>h(x)</i></th></tr></thead>
  <tbody>
   {functionValues.map(([x,g,h]) => <tr key={x}>
    <th scope="row">{x < 0 ? '−' + -x : x}</th>
    <td>{g}</td>
    <td>{solved && x === 0 ? <strong>9</strong> : h}</td>
   </tr>)}
  </tbody>
 </table>;
}

const figures = {operations:Operations, line:Line, ramp:Ramp, area:Area, functions:Functions};

export default function MathFigure({type, solved}) {
 const Figure = figures[type];
 if (type === 'operations') return <Figure solved={solved}/>;
 return <figure className={`${css.figure} ${css.practiceDiagram}`}><Figure solved={solved}/></figure>;
}
