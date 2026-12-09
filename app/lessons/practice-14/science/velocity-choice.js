import css from './science.module.css';

const curves = {
 F:['M 40 143 C 57 68 74 42 108 33 C 132 26 169 25 196 25',
    'M 40 143 C 60 105 75 87 102 79 C 128 72 169 71 196 71'],
 G:['M 40 25 C 92 35 136 41 162 63 C 192 87 196 113 198 143',
    'M 40 25 C 77 41 114 60 140 82 C 166 102 179 121 184 143'],
 H:['M 40 143 C 71 143 101 131 126 121 C 153 111 171 96 180 114',
    'M 40 143 C 72 102 97 105 125 107 C 157 109 173 107 185 76'],
 J:['M 40 143 L 165 72','M 40 143 L 165 43'],
};

export default function VelocityChoice({choice}) {
 const [first, second] = curves[choice.label];
 return <svg className={css.velocityGraph} viewBox="0 0 292 172" role="img" aria-label={choice.text}>
  <path d="M 28 143 H 210 M 40 155 V 12" fill="none" stroke="currentColor"/>
  <g fill="none" stroke="currentColor" strokeWidth="1.7">
   <path d={first}/>
   <path d={second} strokeDasharray="4 3"/>
   <path d="M 217 25 H 235"/>
   <path d="M 217 42 H 235" strokeDasharray="4 3"/>
  </g>
  <g fill="currentColor" fontSize="12">
   <text x="35" y="158" textAnchor="end">0</text>
   <text x="121" y="162" textAnchor="middle">time (s)</text>
   <text transform="translate(18 80) rotate(-90)" textAnchor="middle">velocity (m/s)</text>
   <text x="240" y="29">ball 1</text>
   <text x="240" y="46">ball 2</text>
  </g>
 </svg>;
}
