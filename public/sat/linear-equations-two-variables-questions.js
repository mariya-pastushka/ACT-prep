import { symbols, frac, m, equation } from './practice-mathml.js';

export const totalQuestions = 137;

const fraction = (top, bottom) => frac(symbols(top), symbols(bottom));
const minusTwoThirds = m`−${fraction('2', '3')}`;
const pointThreeFour = m`(3,4)`;
const equationTwo = m`ax+by=36`;
const parallelEquation = m`4x−6y=5`;
const pointThreeMinusTwo = m`(3,−2)`;
const interceptThreeX = m`(2k,0)`;
const interceptThreeY = m`(0,k+3)`;
const pointFourTwo = m`(4,2)`;
const pointFiveK = m`(5,k)`;
const equationFour = m`y=3x−4`;
const equationFive = m`8x−2y=10`;
const pointMinusOneFour = m`(−1,4)`;
const pointOneMinusThree = m`(1,−3)`;
const pointKMinusThree = m`(k,−3)`;
const equationNine = m`3x+2y=15`;
const pointFourSix = m`(4,6)`;
const pointOneThree = m`(1,3)`;
const pointFiveEleven = m`(5,11)`;
const pointMinusTwoFour = m`(−2,4)`;
const equationThirteen = m`2x+5y=10`;
const equationFourteen = m`ax+by=c`;
const pointZeroMinusFour = m`(0,−4)`;
const pointThreeTwo = m`(3,2)`;
const tableIntro = 'The table shows three points on a line in the xy-plane, where k is a constant.';
const tableTranslation = 'В таблице представлены три точки одной прямой на координатной плоскости, где k — постоянная.';
const valueOfK = 'What is the value of k?';
const wordsPlane = ['xy-plane', 'сущ.', 'координатная плоскость'];
const wordsSlope = ['slope', 'сущ.', 'угловой коэффициент, наклон прямой'];
const wordsConstant = ['constant', 'сущ.', 'постоянная величина'];
const wordsPasses = ['passes through', 'глаг. выражение', 'проходит через'];
const wordsLies = ['lies on', 'глаг. выражение', 'лежит на, принадлежит'];
const wordsPoint = ['point', 'сущ.', 'точка'];
const wordsXIntercept = ['x-intercept', 'сущ.', 'пересечение с осью x'];
const wordsYIntercept = ['y-intercept', 'сущ.', 'пересечение с осью y'];
const wordsParallel = ['parallel to', 'прил. выражение', 'параллельна'];

export const questions = [
  {
    id: 1, difficulty: 'Medium',
    prompt: ['In the xy-plane, a line has a slope of ', minusTwoThirds, ' and passes through the point ', pointThreeFour, '. What is the sum of the x-coordinate of its x-intercept and the y-coordinate of its y-intercept?'],
    choices: ['9', '−1', '15', '6'],
    answer: 'C',
    vocabulary: [wordsSlope, wordsPasses, wordsXIntercept, wordsYIntercept, ['sum', 'сущ.', 'сумма']],
    translation: [['На координатной плоскости прямая имеет угловой коэффициент ', minusTwoThirds, ' и проходит через точку ', pointThreeFour, '. Чему равна сумма x-координаты её пересечения с осью x и y-координаты её пересечения с осью y?']],
    strategy: 'Сначала найди уравнение прямой. Для пересечения с осью y положи x = 0, а для пересечения с осью x положи y = 0.',
    steps: [
      { text: 'В форме y = mx + b коэффициент m равен −2/3. Подставляем x = 3 и y = 4, затем прибавляем 2 к обеим частям и находим b.', formula: equation`4=−${fraction('2', '3')}·3+b=−2+b, b=6` },
      { text: 'При x = 0 получаем y = 6. Для пересечения с осью x подставляем y = 0, прибавляем (2/3)x к обеим частям и умножаем обе части на 3/2.', formula: equation`0=−${fraction('2', '3')}x+6, ${fraction('2', '3')}x=6, x=9` },
      { text: 'Точки пересечения (9, 0) и (0, 6) удовлетворяют уравнению. Складываем ненулевые координаты: 9 + 6 = 15. Ответ C. Варианты A и D дают по одной из координат. У B знак и величина не совпадают с найденной суммой.' },
    ],
  },
  {
    id: 2, difficulty: 'Hard',
    prompt: [equationTwo, '\nIn the given equation, a and b are constants. In the xy-plane, the graph of the equation is parallel to the graph of ', parallelEquation, ' and passes through the point ', pointThreeMinusTwo, '. What is the value of a + b?'],
    answer: -3,
    vocabulary: [wordsConstant, wordsParallel, wordsPasses, ['graph', 'сущ.', 'график']],
    translation: [[equationTwo, '\nВ данном уравнении a и b — постоянные. На координатной плоскости график этого уравнения параллелен графику ', parallelEquation, ' и проходит через точку ', pointThreeMinusTwo, '. Чему равно a + b?']],
    strategy: 'У параллельных прямых одинаковый наклон. В форме ax + by = c это позволяет взять коэффициенты при x и y в той же пропорции.',
    steps: [
      { text: 'Уравнение 4x − 6y = 5 задаёт наклон −4/(−6) = 2/3. У искомой прямой такой же наклон, поэтому её можно записать как 4x − 6y = C с пока неизвестным C.' },
      { text: 'Подставляем точку (3, −2). Произведение −6 на −2 положительное.', formula: equation`C=4·3−6·(−2)=24` },
      { text: 'Умножаем всё уравнение 4x − 6y = 24 на 36/24 = 3/2, чтобы справа было 36. Получаем a = 6 и b = −9.', formula: equation`6x−9y=36, a+b=6−9=−3` },
      { text: 'Проверка: 6 · 3 − 9 · (−2) = 36, а наклон −6/(−9) = 2/3. Вводим −3.' },
    ],
  },
  {
    id: 3, difficulty: 'Hard',
    prompt: ['In the xy-plane, line ℓ has an x-intercept of ', interceptThreeX, ' and a y-intercept of ', interceptThreeY, ', where k is a constant. Line ℓ passes through the point ', pointFourTwo, ' and passes through quadrant III. What is the slope of line ℓ?'],
    choices: [m`${fraction('1', '4')}`, '−1', '−2', '4'],
    answer: 'A',
    vocabulary: [wordsXIntercept, wordsYIntercept, wordsSlope, ['quadrant III', 'сущ. выражение', 'третья четверть, где x < 0 и y < 0']],
    translation: [['На координатной плоскости прямая ℓ пересекает ось x в точке ', interceptThreeX, ', а ось y — в точке ', interceptThreeY, ', где k — постоянная. Прямая ℓ проходит через точку ', pointFourTwo, ' и через третью четверть. Чему равен угловой коэффициент прямой ℓ?']],
    figure: { file: 'linear-intercepts-quadrant.svg', alt: 'Сплошная прямая проходит через (−4, 0), (0, 1) и (4, 2), заходя в третью четверть. Пунктирная прямая проходит через (0, 6), (4, 2) и (6, 0) и обходит третью четверть.', caption: 'Обе прямые проходят через (4, 2). В третью четверть заходит прямая с наклоном 1/4.' },
    strategy: 'Приравняй наклоны, найденные от одной точки до двух других. Условие про третью четверть поможет выбрать одну из полученных прямых.',
    steps: [
      { text: 'Считаем наклон от (0, k + 3) до (2k, 0) и до (4, 2). Значение k = 0 невозможно: тогда на вертикальной оси были бы две разные точки прямой, а точка (4, 2) лежит вне этой оси.', formula: equation`${fraction('−(k+3)', '2k')}=${fraction('2−(k+3)', '4')}` },
      { text: 'Сокращаем минусы, умножаем на 4k и собираем всё в одной части. При разложении на множители получаются два возможных значения k.', formula: equation`2(k+3)=k(k+1), (k−3)(k+2)=0` },
      { text: 'При k = 3 наклон равен −1, а пересечение с осью y — (0, 6). Для x < 0 на этой прямой y > 6, поэтому она не заходит в третью четверть. Вариант B отпадает.' },
      { text: 'При k = −2 пересечения равны (−4, 0) и (0, 1). Наклон равен (1 − 0)/(0 − (−4)) = 1/4. Например, на прямой есть точка (−8, −1), так что условие про третью четверть выполняется. Ответ A. Варианты C и D не получаются ни при одном допустимом k.' },
    ],
  },
  {
    id: 4, difficulty: 'Medium',
    prompt: ['The point ', pointFiveK, ' lies on the line ', equationFour, '. What is the value of k?'],
    answer: 11,
    vocabulary: [wordsPoint, wordsLies, ['line', 'сущ.', 'прямая'], ['value', 'сущ.', 'значение']],
    translation: [['Точка ', pointFiveK, ' лежит на прямой ', equationFour, '. Чему равно k?']],
    strategy: 'В записи (x, y) первое число — это x, второе — y. Подставь известную координату в уравнение.',
    steps: [
      { text: 'В точке (5, k) первая координата равна 5. Вторая, k, — значение y при x = 5.' },
      { text: 'Подставляем 5 вместо x. Сначала умножаем на 3, затем вычитаем 4.', formula: equation`k=3·5−4=15−4=11` },
      { text: 'Проверка: точка (5, 11) удовлетворяет уравнению, потому что 11 = 3 · 5 − 4. Вводим 11.' },
    ],
  },
  {
    id: 5, difficulty: 'Easy',
    prompt: ['Which of the following equations is equivalent to ', equationFive, '?'],
    choices: [m`y=4x+5`, m`y=−4x−5`, m`y=4x−5`, m`y=4x−10`],
    answer: 'C',
    vocabulary: [['equation', 'сущ.', 'уравнение'], ['equivalent to', 'прил. выражение', 'равносильно'], ['which of the following', 'выражение', 'какое из предложенных']],
    translation: [['Какое из приведённых уравнений равносильно ', equationFive, '?']],
    strategy: 'Вырази y. После деления на отрицательное число проверь знаки обоих слагаемых.',
    steps: [
      { text: 'Вычитаем 8x из обеих частей. Слева остаётся −2y.', formula: equation`−2y=10−8x` },
      { text: 'Делим оба слагаемых справа на −2. Получаем 10/(−2) = −5 и −8x/(−2) = 4x.', formula: equation`y=4x−5` },
      { text: 'Ответ C. Можно проверить, умножив результат на −2 и прибавив 8x. В A неверен знак свободного члена, в B — знак коэффициента при x, а D оставляет 10 без деления на 2.' },
    ],
  },
  {
    id: 6, difficulty: 'Easy',
    prompt: ['In the xy-plane, the line through ', pointMinusOneFour, ' and ', pointThreeFour, ' is graphed. What is its slope?'],
    answer: 0,
    vocabulary: [wordsPlane, wordsSlope, ['is graphed', 'глаг. выражение', 'изображена на графике']],
    translation: [['На координатной плоскости изображена прямая, проходящая через ', pointMinusOneFour, ' и ', pointThreeFour, '. Чему равен её угловой коэффициент?']],
    strategy: 'Наклон — это изменение y, делённое на изменение x. Посмотри, что происходит с y при движении между точками.',
    steps: [
      { text: 'При движении от (−1, 4) к (3, 4) координата x растёт на 4. Координата y остаётся равной 4, поэтому её изменение равно нулю.' },
      { text: 'Делим изменение y на изменение x.', formula: equation`${fraction('4−4', '3−(−1)')}=${fraction('0', '4')}=0` },
      { text: 'Проверка: обе точки лежат на горизонтальной прямой y = 4. Горизонтальная прямая имеет нулевой наклон. Вводим 0.' },
    ],
  },
  {
    id: 7, difficulty: 'Medium',
    table: { text: tableIntro, columns: ['x', 'y'], rows: [[2, 5], ['k', 11], ['3k', 29]] },
    prompt: valueOfK,
    answer: 6,
    vocabulary: [wordsPoint, wordsPlane, wordsConstant, ['table', 'сущ.', 'таблица']],
    translation: [tableTranslation, 'Чему равно k?'],
    strategy: 'У всех пар точек одной невертикальной прямой одинаковый наклон. Используй две соседние пары строк таблицы.',
    steps: [
      { text: 'Прямая не вертикальная: для этого все x должны совпасть, а k и 3k не могут одновременно равняться 2. Поэтому у разных точек знаменатели в формулах наклона ненулевые.' },
      { text: 'Из первой строки во вторую y растёт на 11 − 5 = 6, а x меняется на k − 2. Из второй в третью y растёт на 29 − 11 = 18, а x меняется на 3k − k = 2k. Приравниваем наклоны.', formula: equation`${fraction('6', 'k−2')}=${fraction('18', '2k')}` },
      { text: 'Умножаем обе части на произведение знаменателей. Затем раскрываем скобки, вычитаем 12k из обеих частей и делим на 6.', formula: equation`12k=18(k−2), 12k=18k−36, k=6` },
      { text: 'Проверка: при k = 6 значения x равны 2, 6 и 18. Наклоны 6/4 и 18/12 совпадают. Вводим 6.' },
    ],
  },
  {
    id: 8, difficulty: 'Medium',
    prompt: ['A line in the xy-plane has slope ', m`2`, ' and passes through the point ', pointOneMinusThree, '. Which of the following is an equation of the line?'],
    choices: [m`y=2x+5`, m`y=−3x+2`, m`y=2x−5`, m`y=2x−3`],
    answer: 'C',
    vocabulary: [wordsSlope, wordsPasses, ['equation of the line', 'сущ. выражение', 'уравнение прямой']],
    translation: [['Прямая на координатной плоскости имеет угловой коэффициент ', m`2`, ' и проходит через точку ', pointOneMinusThree, '. Какое из приведённых уравнений задаёт эту прямую?']],
    strategy: 'В форме y = mx + b подставь заданный наклон вместо m и координаты известной точки, чтобы найти b.',
    steps: [
      { text: 'Наклон равен 2. Значит, уравнение выглядит как y = 2x + b, где b — y-координата пересечения с вертикальной осью.' },
      { text: 'Подставляем x = 1 и y = −3. Из обеих частей вычитаем 2.', formula: equation`−3=2·1+b, b=−5` },
      { text: 'Получаем y = 2x − 5, ответ C. Проверка: при x = 1 выходит −3. У B неверный наклон. При x = 1 вариант A даёт 7, а D даёт −1.' },
    ],
  },
  {
    id: 9, difficulty: 'Easy',
    prompt: ['The point ', pointKMinusThree, ' lies on the graph of ', equationNine, ' in the xy-plane, where k is a constant. What is the value of k?'],
    answer: 7,
    vocabulary: [wordsLies, wordsPlane, wordsConstant, ['graph', 'сущ.', 'график']],
    translation: [['Точка ', pointKMinusThree, ' лежит на графике ', equationNine, ' на координатной плоскости, где k — постоянная. Чему равно k?']],
    strategy: 'Для точки на графике её координаты удовлетворяют уравнению. Подставь x = k и y = −3.',
    steps: [
      { text: 'Число −3 — вторая координата, поэтому его подставляем вместо y. Получаем 2 · (−3) = −6.', formula: equation`3k+2(−3)=15, 3k−6=15` },
      { text: 'Прибавляем 6 к обеим частям, затем делим на 3.', formula: equation`3k=21, k=7` },
      { text: 'Проверка: при x = 7 и y = −3 левая часть равна 21 − 6 = 15. Вводим 7.' },
    ],
  },
  {
    id: 10, difficulty: 'Easy',
    table: { text: tableIntro, columns: ['x', 'y'], rows: [[1, 7], [4, 13], [9, 'k']] },
    prompt: valueOfK,
    answer: 23,
    vocabulary: [wordsPoint, wordsPlane, wordsConstant, ['table', 'сущ.', 'таблица']],
    translation: [tableTranslation, 'Чему равно k?'],
    strategy: 'Найди, насколько меняется y при увеличении x на единицу. Затем примени тот же наклон к третьей строке.',
    steps: [
      { text: 'По первым двум строкам при росте x с 1 до 4 значение y растёт с 7 до 13. Делим изменение y на изменение x.', formula: equation`${fraction('13−7', '4−1')}=${fraction('6', '3')}=2` },
      { text: 'От второй строки до третьей x увеличивается ещё на 9 − 4 = 5. При наклоне 2 y увеличивается на 2 · 5 = 10.', formula: equation`k=13+2(9−4)=23` },
      { text: 'Проверка: для последних двух строк (23 − 13)/(9 − 4) = 2. Получился тот же наклон. Вводим 23.' },
    ],
  },
  {
    id: 11, difficulty: 'Medium',
    prompt: ['A line in the xy-plane passes through the origin and the point ', pointFourSix, '. Which point also lies on this line?'],
    choices: [m`(6,9)`, m`(2,4)`, m`(6,8)`, m`(8,10)`],
    answer: 'A',
    vocabulary: [['origin', 'сущ.', 'начало координат (0, 0)'], wordsPasses, wordsLies, wordsPoint],
    translation: [['Прямая на координатной плоскости проходит через начало координат и точку ', pointFourSix, '. Какая точка тоже лежит на этой прямой?']],
    strategy: 'Прямая через начало координат имеет вид y = mx. Найди m по заданной точке и проверь пары.',
    steps: [
      { text: 'Начало координат — это (0, 0). Находим наклон от начала координат до (4, 6).', formula: equation`${fraction('6−0', '4−0')}=${fraction('3', '2')}` },
      { text: 'Свободный член равен 0, поэтому y = (3/2)x. При x = 6 получаем y = 9, значит, подходит точка (6, 9). Ответ A.' },
      { text: 'Проверяем остальные варианты: при x = 2 должно быть y = 3, а не 4. При x = 6 должно быть 9, а не 8. При x = 8 должно быть 12, а не 10.' },
    ],
  },
  {
    id: 12, difficulty: 'Medium',
    prompt: ['In the xy-plane, line ℓ passes through the points ', pointOneThree, ' and ', pointFiveEleven, '. Line m is parallel to line ℓ and passes through the point ', pointMinusTwoFour, '. What is the y-coordinate of the y-intercept of line m?'],
    choices: ['1', '8', '0', '3'],
    answer: 'B',
    vocabulary: [wordsParallel, wordsPasses, wordsYIntercept, ['y-coordinate', 'сущ.', 'координата y, ордината']],
    translation: [['На координатной плоскости прямая ℓ проходит через точки ', pointOneThree, ' и ', pointFiveEleven, '. Прямая m параллельна ℓ и проходит через точку ', pointMinusTwoFour, '. Чему равна y-координата пересечения прямой m с осью y?']],
    strategy: 'Прямые имеют общий наклон. Для нахождения пересечения используй точку именно на прямой m.',
    steps: [
      { text: 'Наклон прямой ℓ равен изменению y, делённому на изменение x. У параллельной прямой m наклон такой же.', formula: equation`${fraction('11−3', '5−1')}=${fraction('8', '4')}=2` },
      { text: 'Записываем прямую m в виде y = 2x + b. Подставляем (−2, 4) и прибавляем 4 к обеим частям.', formula: equation`4=2(−2)+b=−4+b, b=8` },
      { text: 'При x = 0 прямая m даёт y = 8, ответ B. В A дана y-координата пересечения прямой ℓ. Ноль из C — это x-координата пересечения с осью y. Число 3 из D принадлежит заданной точке прямой ℓ.' },
    ],
  },
  {
    id: 13, difficulty: 'Medium',
    prompt: ['The line ', equationThirteen, ' is graphed in the xy-plane. What is the y-intercept of the line?'],
    choices: [m`(5,0)`, m`(0,10)`, m`(0,5)`, m`(0,2)`],
    answer: 'D',
    vocabulary: [wordsYIntercept, wordsPlane, ['is graphed', 'глаг. выражение', 'изображена на графике']],
    translation: [['На координатной плоскости изображена прямая ', equationThirteen, '. В какой точке она пересекает ось y?']],
    strategy: 'В любой точке оси y координата x равна нулю. Найди вторую координату и запиши точку в порядке (x, y).',
    steps: [
      { text: 'Подставляем x = 0. Тогда член 2x исчезает.', formula: equation`2·0+5y=10` },
      { text: 'Делим на 5 и получаем y = 2. Нужна пара координат, поэтому записываем (0, 2). Ответ D.' },
      { text: 'Проверка: 2 · 0 + 5 · 2 = 10. В A находится пересечение с осью x. Из B и C получаются значения левой части 50 и 25, поэтому эти точки не лежат на прямой.' },
    ],
  },
  {
    id: 14, difficulty: 'Hard',
    prompt: [equationFourteen, '\nIn the given equation, a, b, and c are nonzero constants. The graph of the equation in the xy-plane is a line that does not pass through quadrant I. Which of the following must be true?'],
    choices: [m`ac<0`, m`bc>0`, m`ac>0`, m`ab<0`],
    answer: 'A',
    vocabulary: [['nonzero constants', 'сущ. выражение', 'ненулевые постоянные'], wordsPlane, ['quadrant I', 'сущ. выражение', 'первая четверть, где x > 0 и y > 0'], ['must be true', 'выражение', 'обязательно верно']],
    translation: [[equationFourteen, '\nВ данном уравнении a, b и c — ненулевые постоянные. Его график на координатной плоскости — прямая, которая не проходит через первую четверть. Какое из утверждений обязательно верно?']],
    strategy: 'Посмотри, куда прямая попадает рядом с пересечением оси x. Положительное пересечение вынудило бы её зайти в первую четверть.',
    steps: [
      { text: 'На оси x имеем y = 0. Так как a ≠ 0, координата пересечения равна c/a. Перепишем уравнение, чтобы увидеть, как меняется x, если взять небольшое положительное y.', formula: equation`x=${fraction('c', 'a')}−${fraction('b', 'a')}y` },
      { text: 'Если бы c/a было положительным, при достаточно маленьком положительном y значение x всё ещё было бы положительным. Тогда точка с x > 0 и y > 0 лежала бы в первой четверти. Условие это исключает.' },
      { text: 'Поскольку c ≠ 0, остаётся c/a < 0. Умножаем на положительное a² и получаем ac < 0, ответ A.' },
      { text: 'Для проверки возьмём x + y = −1. Прямая не попадает в первую четверть, где x + y положительно. Здесь ac < 0, а утверждения B, C и D ложны.' },
    ],
  },
  {
    id: 15, difficulty: 'Medium',
    prompt: ['The graph of a line in the xy-plane has a y-intercept of ', pointZeroMinusFour, ' and passes through ', pointThreeTwo, '. What is the slope of the line?'],
    choices: [m`${fraction('2', '3')}`, '2', '−2', m`${fraction('3', '2')}`],
    answer: 'B',
    vocabulary: [wordsYIntercept, wordsPasses, wordsSlope, wordsPlane],
    translation: [['График прямой на координатной плоскости пересекает ось y в точке ', pointZeroMinusFour, ' и проходит через ', pointThreeTwo, '. Чему равен угловой коэффициент прямой?']],
    strategy: 'Вычитай координаты в одном порядке: вторую точку минус первую и в числителе, и в знаменателе.',
    steps: [
      { text: 'Идём от (0, −4) к (3, 2). По горизонтали приращение 3 − 0 = 3. По вертикали приращение 2 − (−4) = 6.' },
      { text: 'Делим вертикальное приращение на горизонтальное.', formula: equation`${fraction('2−(−4)', '3−0')}=${fraction('6', '3')}=2` },
      { text: 'Ответ B. Проверка: уравнение y = 2x − 4 даёт y = 2 при x = 3. В A пропущено начальное значение y = −4, в C перепутан знак, а D делит координаты 3 и 2 вместо изменения y на изменение x.' },
    ],
  },
];
