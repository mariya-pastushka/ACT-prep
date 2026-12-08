import css from '../../practice-2/math/math.module.css';
import local from './figures.module.css';

function Circle() {
 return <svg viewBox="0 0 320 206" role="img" aria-label="Окружность с центром (3, −2). Вправо от центра проведён радиус длиной 5 до точки (8, −2).">
  <path className={css.axis} d="M20 82H302 M146 12V189 M296 78L302 82L296 86 M142 18L146 12L150 18"/>
  <text x="306" y="86" className={css.point}>x</text>
  <text x="153" y="23" className={css.point}>y</text>
  <circle cx="182" cy="106" r="60" fill="none" stroke="#43334e" strokeWidth="2.2"/>
  <path className={css.highlight} d="M182 106H242"/>
  <circle cx="182" cy="106" r="3.5" fill="#43334e"/>
  <circle cx="242" cy="106" r="3.5" fill="#43334e"/>
  <text x="181" y="126" textAnchor="middle" className={css.small}>(3, −2)</text>
  <text x="247" y="127" className={css.small}>(8, −2)</text>
  <text x="212" y="97" textAnchor="middle" className={css.point}>5</text>
 </svg>;
}

function Parabola({solved}) {
 return <svg viewBox="0 0 326 267" role="img"
  aria-label={solved ? 'Основание идёт от (b, 0) до (−b, 0) и имеет длину −2b. Высота от оси до параболы равна 4 − 2b².' : 'An upward parabola and a right triangle below the x-axis. The y-axis bisects the base, and the right angle is at the left end of the base.'}>
  <path className={css.axis} d="M16 119H305 M163 251V18 M299 115L305 119L299 123 M159 24L163 18L167 24"/>
  <text x="310" y="124" className={css.point}>x</text>
  <text x="172" y="23" className={css.point}>y</text>
  <text x="150" y="136" className={css.small}>0</text>
  <path className={css.ink} d="M38 42.1Q163 435.9 288 42.1"/>
  <path d="M104.35 119H221.65L104.35 195.65Z"
   fill={solved ? '#eee3f5' : 'none'} fillOpacity=".72" stroke="#43334e" strokeWidth="2.2"/>
  <path className={css.ink} d="M104.35 129H114.35V119"/>
  <circle cx="104.35" cy="195.65" r="3.5" fill="#43334e"/>
  <text x="104" y="108" textAnchor="middle" className={css.point}>b</text>
  <text x="222" y="108" textAnchor="middle" className={css.point}>−b</text>
  <text x="93" y="209" textAnchor="end" className={css.small}>(b, 2b² − 4)</text>
  {solved && <>
   <path className={css.highlight} d="M104.35 119H221.65 M104.35 119V195.65"/>
   <text x="164" y="102" textAnchor="middle" className={css.point}>−2b</text>
   <text x="95" y="158" textAnchor="end" className={css.point}>4 − 2b²</text>
  </>}
 </svg>;
}

const employees = [
 ['Don',64,null,null,null,null,null],
 ['Maura',31,25,null,27,29,24],
 ['Cameron',23,19,22,17,20,22],
 ['Belinda',78,92,83,86,null,90],
];
const months = ['Jan.','Feb.','Mar.','Apr.','May','June'];
const tableReviews = {
 'accounts-cameron':{name:'Cameron', columns:[0,1], answers:{}},
 'accounts-maura':{name:'Maura', columns:[0,1,2,3], answers:{2:'37'}},
 'accounts-don':{name:'Don', columns:[0,4], answers:{4:'≈ 52'}},
};

function Accounts({review}) {
 return <table className={local.accounts} aria-label={review ? 'Данные из таблицы для решения' : 'New accounts by employee and month'}>
  <colgroup span={1}/><colgroup span={6}/>
  <thead>
   <tr><th scope="col" rowSpan={2}>Employee</th><th scope="colgroup" colSpan={6}>Month</th></tr>
   <tr>{months.map(month=><th key={month} scope="col">{month}</th>)}</tr>
  </thead>
  <tbody>{employees.map(([name,...values])=><tr key={name}>
   <th scope="row">{name}</th>
   {values.map((number,index)=>{
    const active = review?.name === name && review.columns.includes(index);
    const value = active ? review.answers[index] ?? number : number;
    return <td key={months[index]} className={active ? local.highlighted : undefined}
     aria-label={value === null ? 'No data' : undefined}>{value}</td>;
   })}
  </tr>)}</tbody>
 </table>;
}

const sineTicks = ['−2π','−3π/2','−π','−π/2','0','π/2','π','3π/2','2π'];
const sineCurve = Array.from({length:145},(_,index)=>{
 const turns = -4.3 + 8.6 * index / 144;
 const x = 195 + 37 * turns;
 const y = 125 + 90 * Math.sin(turns * Math.PI / 2);
 return x.toFixed(2)+','+y.toFixed(2);
}).join(' ');

function Sine({solved}) {
 return <svg viewBox="0 0 386 248" role="img"
  aria-label={solved ? 'Средняя линия y = 0. Наибольшее значение 3, наименьшее −3. Амплитуда равна 3.' : 'Sinusoidal curve on a coordinate plane with x ticks from −2π to 2π and y ticks from −3 to 3.'}>
  {solved && <path className={css.helper} d="M40 35H350 M40 215H350"/>}
  <path className={css.axis} d="M20 125H362 M195 228V15 M355 121L362 125L355 129 M191 22L195 15L199 22"/>
  <text x="369" y="131" className={css.point}>x</text>
  <text x="205" y="22" className={css.point}>y</text>
  {sineTicks.map((label,index)=>{
   const x = 195 + 37 * (index - 4);
   return label === '0' ? null : <g key={label}>
    <path className={css.axis} d={`M${x} 120V130`}/>
    <text x={x} y="145" textAnchor="middle" className={`${css.small} ${css.labelBg}`}>{label}</text>
   </g>;
  })}
  {[-3,-2,-1,1,2,3].map(value=><g key={value}>
   <path className={css.axis} d={`M190 ${125-30*value}H200`}/>
   <text x="186" y={129-30*value} textAnchor="end" className={css.small}>{value<0 ? '−'+(-value) : value}</text>
  </g>)}
  <polyline points={sineCurve} className={solved ? css.highlight : css.ink}/>
  {[[-3,215],[-1,35],[1,215],[3,35]].map(([i,y])=><circle key={i} cx={195+37*i} cy={y} r="3.5" fill="#43334e"/>)}
 </svg>;
}

function Baseball({solved}) {
 return <svg viewBox="0 0 344 250" role="img"
  aria-label={solved ? 'Угол на крыше лежит между лучом и стеной. Напротив него горизонтальный отрезок 35 м, рядом вертикальный катет 30 м.' : 'The line of sight forms a marked angle with the vertical wall at the roof. The house is 30 meters tall. Home plate lies on the horizontal ground.'}>
  {solved && <path d="M30 199L202 55V199Z" fill="#eee3f5"/>}
  <path className={css.ink} d="M18 199H316 M202 199V55H285V199 M230 199V153H258V199"/>
  <path className={css.axis} fill="none" d="M216 74h21v24h-21z M249 74h21v24h-21z M216 110h21v24h-21z M249 110h21v24h-21z"/>
  <path className={css.ink} d="M30 199L202 55"/>
  <path d="M119 199V125" stroke="#43334e" strokeWidth="7"/>
  <path className={solved ? css.highlight : css.ink} d="M202 80A25 25 0 0 1 182.8 71"/>
  <path className={css.axis} d="M299 55V199 M295 63L299 55L303 63 M295 191L299 199L303 191"/>
  <text x="306" y="133" className={css.point}>30 m</text>
  <text x="127" y="48" className={css.small}>{solved ? 'угол θ' : 'angle of vision'}</text>
  <path className={css.axis} d="M176 53L189 73"/>
  <circle cx="30" cy="199" r="3" fill="#43334e"/>
  <text x="27" y="220" className={css.small}>{solved ? 'база' : 'home plate'}</text>
  {solved && <>
   <path className={css.highlight} d="M30 199H202"/>
   <path className={css.ink} d="M192 199V189H202"/>
   <text x="131" y="220" className={css.point}>d = 35 м</text>
  </>}
 </svg>;
}

const speedActions = [
 'Constant speed for 1 second',
 'Constant speed for 3 seconds',
 'Speed increase for 4 seconds',
 'Speed increase for 9 seconds',
 'Speed decrease for 2 seconds',
 'Speed decrease for 7 seconds',
];

function Speed({solved}) {
 return <>
  <svg viewBox="0 0 341 239" role="img"
   aria-label={solved ? 'Скорость растёт с 0 до 4 секунд, постоянна с 4 до 7 секунд и падает с 7 до 9 секунд.' : 'Speed against time, with connected points at (0, 10), (4, 20), (7, 20), and (9, 0).'}>
   <path className={css.axis} d="M54 187H318 M54 187V24 M312 183L318 187L312 191 M50 30L54 24L58 30"/>
   {Array.from({length:9},(_,index)=>{
    const second=index+1;
    const x=54+27*second;
    return <g key={second}>
     <path className={css.axis} d={`M${x} 182v10`}/>
     <text className={css.small} x={x} y="209" textAnchor="middle">{second}</text>
    </g>;
   })}
   {[5,10,15,20,25].map(speed=>{
    const y=187-5.5*speed;
    return <g key={speed}>
     <path className={css.axis} d={`M49 ${y}h10`}/>
     <text className={css.small} x="45" y={y+4} textAnchor="end">{speed}</text>
    </g>;
   })}
   <text className={css.small} x="174" y="229" textAnchor="middle">{solved ? 'секунды' : 'seconds'}</text>
   <text className={css.small} x="16" y="118" textAnchor="middle" transform="rotate(-90 16 118)">{solved ? 'метры в секунду' : 'meters per second'}</text>
   {solved && <path className={css.helper} d="M162 77V187 M243 77V187"/>}
   <path className={solved ? css.highlight : css.ink} d="M54 132L162 77H243L297 187"/>
   <circle cx="162" cy="77" r="3.5" fill="#43334e"/>
   <circle cx="243" cy="77" r="3.5" fill="#43334e"/>
   {solved && <g textAnchor="middle">
    <text className={css.small} x="106" y="88">III</text>
    <text className={css.small} x="204" y="65">II</text>
    <text className={css.small} x="283" y="128">V</text>
   </g>}
  </svg>
  {!solved && <ol type="I" className={local.speedActions}>{speedActions.map(action=><li key={action}>{action}</li>)}</ol>}
 </>;
}

function CompassFace({cx,north}) {
 const cy=97;
 const radius=67;
 return <g>
  <circle cx={cx} cy={cy} r={radius} className={css.ink}/>
  {Array.from({length:36},(_,index)=>{
   const angle=index*Math.PI/18;
   const inner=radius-(index%9===0 ? 11 : 7);
   return <path key={index} className={css.axis}
    d={`M${cx+inner*Math.sin(angle)} ${cy-inner*Math.cos(angle)}L${cx+radius*Math.sin(angle)} ${cy-radius*Math.cos(angle)}`}/>;
  })}
  {[['N',0,-45],['S',0,51],['W',-47,4],['E',47,4]].map(([label,x,y])=><text
   key={label} x={cx+x} y={cy+y} textAnchor="middle" className={css.small}>{label}</text>)}
  <path d={north ? `M${cx} ${cy}v-63` : `M${cx} ${cy}h63`}
   stroke="#43334e" strokeWidth="5" strokeLinecap="round" fill="none"/>
  <circle cx={cx} cy={cy} r="3.5" fill="#43334e"/>
 </g>;
}

function Compass({solved}) {
 return <svg viewBox="0 0 357 200" role="img"
  aria-label={solved ? 'По часовой стрелке от востока через юг и запад к северу получается дуга 270 градусов и 42 мм.' : 'Two compasses marked every 10 degrees. The first needle points East. The second points North.'}>
  <CompassFace cx={94} north={false}/><CompassFace cx={264} north/>
  {solved ? <>
   <path className={css.highlight} d="M173 97A79 79 0 1 1 94 18 M85 14L94 18L85 22"/>
   <text x="94" y="193" textAnchor="middle" className={css.point}>270° · 42 мм</text>
  </> : <path className={css.ink} d="M167 98A73 73 0 0 1 139 155 M140 147L139 155L147 153"/>}
 </svg>;
}

function Quadrant() {
 return <svg viewBox="0 0 281 207" role="img"
  aria-label="Прямоугольный треугольник в четвёртой четверти. Горизонтальная координата 5, вертикальная −12, гипотенуза 13.">
  <path className={css.axis} d="M36 38H240 M84 25V183 M234 34L240 38L234 42 M80 31L84 25L88 31"/>
  <text x="247" y="44" className={css.point}>x</text>
  <text x="92" y="28" className={css.point}>y</text>
  <path d="M84 38H139V170Z" fill="#eee3f5" stroke="#43334e" strokeWidth="2"/>
  <path className={css.ink} d="M129 38V48H139"/>
  <circle cx="139" cy="170" r="4" fill="#43334e"/>
  <text x="111" y="32" textAnchor="middle" className={css.point}>5</text>
  <text x="148" y="108" className={css.point}>−12</text>
  <text x="99" y="115" textAnchor="end" className={css.point}>13</text>
  <text x="150" y="173" className={css.small}>(5, −12)</text>
 </svg>;
}

function Cube({solved}) {
 return <svg viewBox="0 0 303 233" role="img"
  aria-label={solved ? 'Пространственная диагональ соединяет противоположные вершины куба. Диаметр сферы равен ребру, 3 фута.' : 'A sphere inscribed inside a cube.'}>
  <path className={css.helper} d="M55 199L98 163H229 M98 163V32"/>
  <circle cx="142" cy="116" r="73" fill="#e7dcec" stroke="#79548b" strokeWidth="1.6"/>
  <path className={css.ink} d="M55 68H186V199H55Z M55 68L98 32H229V163L186 199 M186 68L229 32"/>
  {solved && <>
   <path className={css.helper} d="M55 199L186 68"/>
   <path className={css.highlight} d="M55 199L229 32"/>
   <text x="240" y="62" className={css.point}>a√3</text>
   <path d="M69 116H215" stroke="#43334e" strokeWidth="2.4" fill="none"/>
   <circle cx="69" cy="116" r="3.5" fill="#43334e"/>
   <circle cx="215" cy="116" r="3.5" fill="#43334e"/>
   <text x="220" y="121" className={css.small}>3 фута</text>
   <text x="121" y="221" textAnchor="middle" className={css.point}>a = 3</text>
  </>}
 </svg>;
}

const diagrams = {
 circle:Circle, parabola:Parabola, sine:Sine, baseball:Baseball,
 speed:Speed, compass:Compass, quadrant:Quadrant, cube:Cube,
};

export default function MathFigure({type,solved}) {
 const Diagram = diagrams[type];
 return Diagram
  ? <figure className={`${css.figure} ${css.practiceDiagram}`}><Diagram solved={solved}/></figure>
  : <figure className={`${css.figure} ${local.tableFigure}`}><Accounts review={tableReviews[type]}/></figure>;
}
