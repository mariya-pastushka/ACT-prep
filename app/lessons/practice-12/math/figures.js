import css from '../../practice-2/math/math.module.css';

function Chord({solved}) {
 return <svg viewBox="0 0 390 347" role="img" aria-label={solved ? 'Радиус OK образует прямоугольный треугольник с катетами 6 и 6' : 'Circle centered at O with vertical chord KL and perpendicular segment MO'}>
  <circle cx="199" cy="173" r={105*Math.SQRT2} className={css.ink}/>
  <path d="M94 68V278M94 173H199M94 187H108V173" className={css.ink}/>
  {solved && <>
   <path d="M94 68V173H199Z" fill="#e9d7f1" fillOpacity=".6"/>
   <path d="M94 68L199 173" className={css.highlight}/>
   <text x="157" y="118" className={css.labelBg}>r</text><text x="78" y="125" textAnchor="end">6</text>
   <text x="146" y="197" textAnchor="middle">6</text>
  </>}
  <circle cx="94" cy="173" r="4" fill="currentColor"/><circle cx="199" cy="173" r="4" fill="currentColor"/>
  <text x="82" y="62">K</text><text x="78" y="167">M</text><text x="82" y="300">L</text><text x="210" y="180">O</text>
 </svg>;
}

const balances = {
 F:[42,54,66,91,103,115,127,139,151],
 G:[0,16,32,14,30,46,62,78,94],
 H:[0,12,24,49,61,73,85,97,109],
 J:[42,54,66,42,54,66,78,90,102],
 K:[42,47,50,26,54,78,102,126,150],
};

function Balance({label, solved}) {
 const projected = balances[label].map((balance, month)=>[91+month*23,166-balance*.82]);
 return <svg width="305" height="204" viewBox="0 0 305 204" role="img" aria-label={solved ? 'Начальный баланс положительный, затем равные подъёмы и одно падение' : 'Balance graph ' + label}>
  <path d="M15 166H294M91 194V24" fill="none" stroke="#766881" strokeWidth="1.5"/>
  <polyline points={projected.map(point=>point.join(',')).join(' ')} fill="none" stroke="#43334e" strokeWidth="2.5" strokeLinejoin="round"/>
  {projected.map(([x,y])=><circle key={x} cx={x} cy={y} r="3.8" fill="#43334e"/>)}
  {solved && <>
   <path d={`M${projected[2].join(' ')}L${projected[3].join(' ')}`} className={css.highlight}/>
   <text x="142" y="101" className={css.small}>снятие</text>
   <text x="82" y="135" textAnchor="end" className={css.small}>$1 000</text>
   <text x="292" y="188" textAnchor="end" className={css.small}>месяцы</text>
   <text x="91" y="183" textAnchor="middle" className={css.small}>0</text>
  </>}
 </svg>;
}

function Square({solved}) {
 return <svg viewBox="0 0 409 390" role="img" aria-label="Square with a shaded triangle touching the left, upper, and right sides">
  <rect x="56" y="42" width="300" height="300" className={css.ink}/>
  <polygon points="56,242 156,42 356,142" fill="#cfc5d4" stroke="#43334e" strokeWidth="2.2"/>
  <text x="104" y="32">x</text><text x="250" y="32">y</text>
  <text x="31" y="143">y</text><text x="31" y="295">x</text>
  <text x="369" y="96">x</text><text x="369" y="250">y</text>
  {solved && <>
   <text x="83" y="111" className={css.small}>xy/2</text>
   <text x="301" y="78" className={css.small}>xy/2</text>
   <text x="207" y="277" textAnchor="middle">трапеция</text>
   <text x="207" y="369" textAnchor="middle">x + y</text>
  </>}
 </svg>;
}

function Solids({solved}) {
 return <svg viewBox="0 0 544 316" role="img" aria-label={solved ? 'У пирамиды и цилиндра площадь основания B, высоты h и 2h' : 'A pyramid next to a taller cylinder'}>
  <path d="M35 239L135 151L239 239L135 292Z M135 151V292" className={css.ink}/>
  <path d="M35 239L135 191L239 239" className={css.helper}/>
  <ellipse cx="405" cy="54" rx="74" ry="21" className={css.ink}/>
  <path d="M331 54V234A74 21 0 0 0 479 234V54" className={css.ink}/>
  <path d="M331 234A74 21 0 0 1 479 234" className={css.helper}/>
  {solved && <>
   <path d="M135 151V241M405 54V234" className={css.highlight}/>
   <text x="149" y="197" className={css.labelBg}>h</text><text x="416" y="149">2h</text>
   <text x="173" y="250">B</text><text x="430" y="241">B</text>
  </>}
 </svg>;
}

function Absolute() {
 return <svg viewBox="0 0 364 254" role="img" aria-label="V-образный график с минимумом в точке (4, 4)">
  <path d="M22 204H345M97 224V20" className={css.axis}/>
  <path d="M97 116H185V204" className={css.helper}/>
  <path d="M97 28L185 116L269 32" className={css.highlight}/>
  <circle cx="185" cy="116" r="4.5" fill="currentColor"/>
  <text x="196" y="132">(4, 4)</text><text x="77" y="122">4</text>
  <text x="180" y="223">4</text><text x="332" y="224">x</text><text x="108" y="28">y</text>
 </svg>;
}

const octagonPoints = Array.from({length:8}, (_, i)=>{
 const angle = (-100 + 45*i)*Math.PI/180;
 return [196+137*Math.cos(angle), 175+137*Math.sin(angle)];
});

function Octagon({solved}) {
 const [a,,,b] = octagonPoints;
 return <svg viewBox="0 0 396 350" role="img" aria-label={solved ? 'Сектор AB охватывает три равные дуги и угол 135 градусов' : 'Inscribed regular octagon with the sector from A to B shaded'}>
  <path d={`M196 175L${a.join(' ')}A137 137 0 0 1 ${b.join(' ')}Z`} fill="#cbc0d1" stroke="#43334e" strokeWidth="2.2"/>
  <circle cx="196" cy="175" r="137" className={css.ink}/>
  <polygon points={octagonPoints.map(point=>point.join(',')).join(' ')} className={css.ink}/>
  {octagonPoints.map(([x,y],i)=><circle key={i} cx={x} cy={y} r="4" fill="currentColor"/>)}
  <text x={a[0]-8} y={a[1]-12}>A</text><text x={b[0]+8} y={b[1]+12}>B</text>
  {solved && <>
   <path d={`M${a.join(' ')}A137 137 0 0 1 ${b.join(' ')}`} className={css.highlight}/>
   <text x="225" y="147">135°</text><text x="302" y="66">6π</text>
   <text x="169" y="123" className={css.labelBg}>r</text>
  </>}
 </svg>;
}

const figures = {chord:Chord, square:Square, solids:Solids, absolute:Absolute, octagon:Octagon};

export default function MathFigure({type, solved}) {
 if (type.startsWith('balance-')) {
  return solved
   ? <figure className={css.figure}><Balance label="J" solved/></figure>
   : <Balance label={type.slice(-1)}/>;
 }
 const Figure = figures[type];
 return <figure className={css.figure}><Figure solved={solved}/></figure>;
}
