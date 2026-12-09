export const scienceLecture = [
 {
  title:'Track pH, pI, and the observed trend',
  titleRu:'Как связать pH, pI и расстояние на графике',
  questions:[2,3,5],
  ru:'pH относится к раствору, pI — к белку. При равенстве pH и pI суммарный заряд равен нулю. В графиках этого задания, когда pH выше pI, у белка с большим отступом от pI наблюдается более далёкий пик. Для №2 оцени сторону от ближайшей измеренной точки. В №3 сравни абсолютные разницы pI. В №5 используй порядок уже измеренных белков и поставь новый белок между соседями.',
  en:'pH describes the solvent and pI describes a protein’s uncharged point. Use the observed migration trend in the given figures. Extrapolate for a pH beyond the tested range and bracket a new protein between observed neighbors.',
  exercise:'At a fixed pH above both pI values, the data place the protein with pI 7 farther than the protein with pI 8. Where would a similar protein with pI 7.5 be expected to peak?',
  exerciseRu:'При одном pH выше обоих pI белок с pI 7 ушёл дальше белка с pI 8. Где ожидается пик похожего белка с pI 7,5?',
  answer:'Between the two observed peaks, if it follows the same pattern.',
  answerRu:'Между двумя наблюдаемыми пиками, если для него сохраняется тот же тренд.',
 },
 {
  title:'Read the horizontal position before the vertical percentage',
  titleRu:'Как сравнивать панели и не перепутать оси',
  questions:[1,4,6],
  ru:'Сначала выбери рисунок по номеру эксперимента, затем панель по номеру растворителя. По горизонтали ищи миллиметры от центра, по вертикали — процент обнаружения. В №4 сравни расстояния между крайними пиками. В №6 найди координату по одному белку и перенеси её на другую панель, чтобы прочитать высоту второго белка.',
  en:'Pick the figure and solvent panel first. Measure spread horizontally between the outer peaks. To compare two panels at one location, carry the same distance from the first panel to the second before reading the percentage.',
  exercise:'One panel shows a peak at 45 mm and 25% detected. Which number tells you how far the protein moved?',
  exerciseRu:'На графике вершина пика находится при 45 мм и 25%. Какое число показывает расстояние?',
  answer:'45 mm. The percentage is the vertical value.',
  answerRu:'45 мм. Процент считывается по вертикальной оси.',
 },
];

export const scienceVocabulary = [
 ['isoelectric point (pI)','The pH at which a protein has zero net charge.','Изоэлектрическая точка. При этом pH суммарный заряд белка равен нулю.'],
 ['net charge','The overall charge after positive and negative contributions are combined.','Суммарный заряд.'],
 ['solvent','A liquid in which the sample is dissolved.','Растворитель, в котором растворяют образец.'],
 ['gel electrophoresis','A method that separates substances as they move through a gel in an electric field.','Гель-электрофорез, разделение веществ при движении через гель в электрическом поле.'],
 ['starting position','The zero point from which the distance is measured.','Стартовая отметка, ноль для измерения расстояния.'],
 ['migration distance','How far a protein moved from its starting position.','Расстояние, пройденное белком от старта.'],
 ['peak / baseline','The top of a plotted curve / its zero detection level in these plots.','Вершина кривой / её нулевой уровень на этих графиках.'],
 ['resolution','How well nearby signals can be separated in the plot.','Разрешение, то есть насколько отчётливо разделяются сигналы.'],
 ['extrapolate','Estimate a value outside the range of observations.','Оценить значение за пределами измеренных данных.'],
];
