import css from '../../practice-2/math/math.module.css';

function Shadows() {
 return <svg viewBox="0 0 292 214" role="img" aria-label="Подобные треугольники. У меньшего высота 24 и тень 6 футов. У большего высота 72 и тень 18 футов.">
  <path d="M23 183H264" className={css.axis}/>
  <path d="M66 183V129L79.5 183Z M192 183V21L232.5 183Z" fill="#eee3f5" stroke="#43334e" strokeWidth="2.2"/>
  <path d="M66 176H73V183 M192 174H201V183" className={css.ink}/>
  <text x="57" y="155" textAnchor="end">24</text><text x="181" y="103" textAnchor="end">72</text>
  <text x="73" y="204" textAnchor="middle">6</text><text x="212" y="204" textAnchor="middle">18</text>
 </svg>;
}

function Angles({solved}) {
 return <svg viewBox="0 0 368 153" role="img"
  aria-label={solved ? 'Смежные углы при G и H равны 60 и 120 градусам. Угол при F равен 30 градусам.' : 'F, G, H, and J lie on a straight line. FG, GK, and HK have equal lengths. Angle JHK is 120 degrees.'}>
  {solved && <path d="M32 36L128 36L176 119.14Z" fill="#eee3f5"/>}
  <path d="M32 36H335 M32 36L176 119.14L224 36 M128 36L176 119.14" className={css.ink}/>
  <path d="M80 30V42 M146 80L158 74 M195 74L205 80" className={css.ink}/>
  <path d="M246 36A22 22 0 0 1 213 55.05" className={css.ink}/>
  <text x="234" y="64">120°</text>
  <text x="28" y="26">F</text><text x="121" y="26">G</text><text x="217" y="26">H</text>
  <text x="329" y="26">J</text><text x="170" y="141">K</text>
  {solved ? <>
   <path d="M65 36A33 33 0 0 1 60.58 52.5" className={css.highlight}/>
   <text x="67" y="54" className={css.small}>30°</text>
   <text x="101" y="59" className={css.small}>120°</text>
   <text x="146" y="58" className={css.small}>60°</text>
   <text x="186" y="58" className={css.small}>60°</text>
  </> : <>
   <path d="M65 36A33 33 0 0 1 60.58 52.5" className={css.ink}/>
   <text x="70" y="55">?</text>
  </>}
 </svg>;
}

const squares = [[0,1],[1,1],[2,1],[2,0],[3,0],[4,0]];
const outline = 'M34 76H130V28H274V76H178V124H34Z';
const lengths = [[82,68,2],[117,56,1],[202,20,3],[287,58,1],[226,94,2],[190,109,1],[106,145,3],[20,105,1]];

function Perimeter({solved}) {
 return <svg viewBox="0 0 308 154" role="img"
  aria-label={solved ? 'Во внешнем контуре 14 отрезков по 4 сантиметра. Все диагонали находятся внутри.' : 'Six squares in two offset rows of three, each split into two right triangles. The rows share one square side.'}>
  {squares.map(([column,row]) => {
   const x = 34 + 48 * column;
   const y = 28 + 48 * row;
   return <path key={column+','+row} d={`M${x} ${y}h48v48h-48z M${x} ${y+48}l48 -48`} className={css.ink}/>;
  })}
  {solved && <>
   <path d={outline} className={css.highlight}/>
   {lengths.map(([x,y,length]) => <text key={x} x={x} y={y} textAnchor="middle" className={css.small}>{length}</text>)}
  </>}
 </svg>;
}

const figures = {shadows:Shadows, angles:Angles, perimeter:Perimeter};

export default function MathFigure({type, solved}) {
 const Figure = figures[type];
 return <figure className={css.figure}>
  <Figure solved={solved}/>
  {solved && type === 'perimeter' && <figcaption>Числа на контуре показывают длины в сторонах клетки. Каждая такая единица равна 4 см.</figcaption>}
 </figure>;
}
