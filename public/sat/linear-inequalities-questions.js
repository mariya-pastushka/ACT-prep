import { symbols, frac, m, equation } from './practice-mathml.js';

export const totalQuestions = 15;

const fraction = (top, bottom) => frac(symbols(top), symbols(bottom));
const half = fraction('1', '2');
const threeHalves = fraction('3', '2');
const twoThirds = fraction('2', '3');
const verticalBoundary = m`x=−2`;
const temperature = m`T=30+150h`;
const hoursRange = m`0≤h≤8`;
const lowerSix = m`y≥2x−5`;
const upperSix = m`y≤−${half}x+k`;
const xLimit = m`x≥4`;
const sumNine = m`x+y≤10`;
const differenceNine = m`x−y≤2`;
const objectiveNine = m`3x+y`;
const pointZeroMinusThree = m`(0,−3)`;
const pointFourThree = m`(4,3)`;
const inequalityTwelve = m`rx+6>30`;
const solutionTwelve = m`x<−8`;
const inequalityThirteen = m`5x+8≥3x+20`;
const inequalityFourteen = m`y≥4x−3`;
const pointTwoY = m`(2,y)`;
const inequalityFifteen = m`7−x<3`;
const wordsAtMost = ['at most', 'выражение', 'не более'];
const wordsAtLeast = ['at least', 'выражение', 'не менее, как минимум'];
const wordsLeast = ['least possible value', 'сущ. выражение', 'наименьшее возможное значение'];
const wordsGreatest = ['greatest possible value', 'сущ. выражение', 'наибольшее возможное значение'];
const wordsInteger = ['integer', 'сущ.', 'целое число'];
const wordsWhole = ['whole number', 'сущ. выражение', 'целое неотрицательное число'];
const wordsInequality = ['inequality', 'сущ.', 'неравенство'];
const wordsSystem = ['system of inequalities', 'сущ. выражение', 'система неравенств'];
const wordsBoundary = ['boundary line', 'сущ. выражение', 'граничная прямая'];
const wordsSolution = ['solution', 'сущ.', 'решение'];
const wordsPlane = ['xy-plane', 'сущ.', 'координатная плоскость'];

export const questions = [
  {
    id: 1, difficulty: 'Medium',
    prompt: 'Plant P is 14 centimeters tall and grows 2.5 centimeters each week. Plant Q is 30 centimeters tall and grows 1.5 centimeters each week. If both plants continue to grow at these rates, what is the least whole number of weeks after which plant P will be taller than plant Q?',
    answer: 17,
    vocabulary: [['grows each week', 'глаг. выражение', 'растёт каждую неделю'], ['at these rates', 'выражение', 'с такой скоростью роста'], ['taller than', 'выражение', 'выше, чем'], wordsWhole],
    translation: ['Высота растения P составляет 14 см, и каждую неделю оно вырастает на 2,5 см. Высота растения Q составляет 30 см, и каждую неделю оно вырастает на 1,5 см. Если скорость роста обоих растений сохранится, через какое наименьшее целое число недель растение P станет выше растения Q?'],
    strategy: 'Запиши высоты как функции времени и используй строгое неравенство. Равные высоты ещё не подходят.',
    steps: [
      { text: 'Пусть w — число прошедших недель. Высота P равна 14 + 2,5w, а высота Q — 30 + 1,5w. Ставим знак «больше», потому что P должно стать выше Q.', formula: equation`14+2.5w>30+1.5w` },
      { text: 'Вычитаем 1,5w и 14 из обеих частей. P прибавляет на 1 см в неделю больше и должно преодолеть начальное отставание в 16 см.', formula: equation`w>16` },
      { text: 'Через 16 недель оба растения имеют высоту 54 см. Через 17 недель P достигает 56,5 см, а Q — 55,5 см. Поэтому наименьшее подходящее целое число — 17.' },
    ],
  },
  {
    id: 2, difficulty: 'Easy',
    prompt: ['In the xy-plane, the solutions to an inequality are all the points to the right of the vertical line ', verticalBoundary, '. The points on the line are not solutions. Which of the following is the inequality?'],
    choices: [m`x≥−2`, m`x>−2`, m`x<−2`, m`y>−2`],
    answer: 'B',
    vocabulary: [wordsPlane, wordsInequality, ['to the right of', 'выражение', 'справа от'], ['vertical line', 'сущ. выражение', 'вертикальная прямая']],
    translation: [['На координатной плоскости решениями неравенства являются все точки справа от вертикальной прямой ', verticalBoundary, '. Точки на самой прямой решениями не являются. Какое из приведённых неравенств это описывает?']],
    figure: { file: 'inequality-right-half-plane.svg', alt: 'Область справа от вертикальной пунктирной прямой x = −2 заштрихована. Граница исключена.', caption: 'Пунктир показывает, что точки с x = −2 исключены.' },
    strategy: 'У вертикальной границы сравнивают координату x. Сторона области определяет направление знака, а включение границы — наличие равенства.',
    steps: [
      { text: 'Справа от вертикальной прямой x = −2 координата x больше −2. Координата y может быть любой.' },
      { text: 'Точки на прямой исключены, поэтому знак строгий. Ответ B.', formula: equation`x>−2` },
      { text: 'Проверка: (0, 0) справа и подходит, а (−2, 0) на границе и не подходит. A ошибочно включает границу, C выбирает область слева, а D ограничивает y и задаёт область над горизонтальной прямой.' },
    ],
  },
  {
    id: 3, difficulty: 'Hard',
    prompt: 'Zoe is buying concert tickets in a single order. Each ticket costs $22, and there is a one-time $9 service fee for the order. The greatest number of tickets Zoe can afford in this order is 14. Which of the following could be the amount of money, in dollars, Zoe has to spend on the order?',
    choices: ['$350', '$330', '$339', '$316'],
    answer: 'B',
    vocabulary: [['in a single order', 'выражение', 'одним заказом'], ['one-time service fee', 'сущ. выражение', 'разовый сервисный сбор'], ['can afford', 'глаг. выражение', 'может себе позволить'], ['amount of money', 'сущ. выражение', 'денежная сумма']],
    translation: ['Зои покупает билеты на концерт одним заказом. Каждый билет стоит 22 доллара, а за весь заказ взимается разовый сервисный сбор 9 долларов. Максимум, который Зои может себе позволить в этом заказе, — 14 билетов. Какая из указанных сумм в долларах может быть её бюджетом на заказ?'],
    strategy: 'Если максимум — 14 билетов, денег должно хватать на 14, но не на 15. Найди обе границы бюджета.',
    steps: [
      { text: 'Для 14 билетов умножаем цену одного билета на 14 и один раз прибавляем сбор. Для 15 билетов расчёт такой же.', formula: equation`22·14+9=317, 22·15+9=339` },
      { text: 'Обозначим бюджет через M. Ровно 317 долларов уже хватает на 14 билетов, а при 339 долларах можно купить 15. Поэтому нижняя граница входит, верхняя исключена.', formula: equation`317≤M<339` },
      { text: '330 лежит в этом промежутке, ответ B. При 316 не хватает даже на 14, а при 339 или 350 можно купить 15.' },
    ],
  },
  {
    id: 4, difficulty: 'Medium',
    prompt: 'A school club is renting a charter bus. The rental company charges a flat fee of $150 plus $3.25 for each mile the bus travels. The club can spend at most $400 on the rental. If the bus travels a whole number of miles, what is the greatest number of miles the bus can travel?',
    choices: ['77', '76', '123', '169'],
    answer: 'B',
    vocabulary: [['charter bus', 'сущ. выражение', 'заказной автобус'], ['flat fee', 'сущ. выражение', 'фиксированная плата'], wordsAtMost, wordsWhole],
    translation: ['Школьный клуб арендует заказной автобус. Компания взимает фиксированные 150 долларов плюс 3,25 доллара за каждую пройденную милю. Клуб может потратить на аренду не более 400 долларов. Если автобус проедет целое число миль, какое наибольшее число миль он может проехать?'],
    strategy: 'Вычти фиксированную плату. Когда получишь верхнюю границу расстояния, проверь ближайшие целые значения с обеих сторон.',
    steps: [
      { text: 'Пусть m — число миль. «Не более 400» означает, что общая стоимость может равняться 400 или быть меньше.', formula: equation`150+3.25m≤400` },
      { text: 'Вычитаем 150. Делим на положительное 3,25, поэтому знак сохраняется. Граница находится между 76 и 77.', formula: equation`m≤${fraction('250', '3.25')}≈76.923` },
      { text: 'При 76 милях стоимость 397 долларов, при 77 — 400,25 доллара. Поэтому максимум — 76, ответ B. Вариант A уже превышает бюджет, более дальние варианты C и D тоже не подходят.' },
    ],
  },
  {
    id: 5, difficulty: 'Medium',
    prompt: ["A kiln's temperature, in degrees Celsius, h hours after it is switched on is given by ", temperature, ', where ', hoursRange, ". A potter plans to keep the kiln's vent open only while the kiln's temperature is between 480 and 780 degrees Celsius, inclusive. Which of the following inequalities gives all values of h for which the temperature is in this range?"],
    choices: [m`450≤h≤750`, m`3.2≤h≤5.2`, m`3.4≤h≤5.4`, m`3≤h≤5`],
    answer: 'D',
    vocabulary: [['kiln', 'сущ.', 'печь для обжига'], ['vent', 'сущ.', 'вентиляционное отверстие'], ['inclusive', 'прил.', 'включая обе границы'], ['range', 'сущ.', 'диапазон']],
    translation: [['Температура печи для обжига в градусах Цельсия через h часов после включения задаётся формулой ', temperature, ', где ', hoursRange, '. Гончар хочет держать вентиляционное отверстие открытым, только пока температура печи составляет от 480 до 780 градусов Цельсия включительно. Какое неравенство задаёт все значения h, при которых температура находится в этом диапазоне?']],
    strategy: 'Включи обе границы температуры и выполняй каждое действие сразу со всеми тремя частями двойного неравенства.',
    steps: [
      { text: 'Подставляем выражение для температуры между 480 и 780. Слово «включительно» разрешает равенство с обеих сторон.', formula: equation`480≤30+150h≤780` },
      { text: 'Вычитаем 30 из всех трёх частей. Затем делим каждую часть на положительное 150. Знаки сохраняются.', formula: equation`450≤150h≤750, 3≤h≤5` },
      { text: 'Границы 3 и 5 лежат в заданных пределах от 0 до 8. Проверка: T(3) = 480, T(5) = 780. Ответ D. A пропускает деление, B пропускает вычитание 30, а C прибавляет 30 вместо вычитания.' },
    ],
  },
  {
    id: 6, difficulty: 'Hard',
    prompt: [lowerSix, '\n', upperSix, '\n\nIn the given system of inequalities, k is a constant. The system has at least one solution (x, y) with ', xLimit, ' if and only if which of the following conditions on k is true?'],
    choices: [m`k>5`, m`k≥5`, m`k≥7`, m`k≤5`],
    answer: 'B',
    vocabulary: [wordsSystem, wordsAtLeast, ['constant', 'сущ.', 'постоянная величина'], ['if and only if', 'выражение', 'тогда и только тогда, когда']],
    translation: [[lowerSix, '\n', upperSix, '\n\nВ данной системе неравенств k — постоянная. Система имеет хотя бы одно решение (x, y), для которого ', xLimit, ', тогда и только тогда, когда выполняется какое условие на k?']],
    figure: { file: 'inequality-parameter-threshold.svg', alt: 'При k = 5 верхняя и нижняя прямые пересекаются в точке (4, 3). Справа от x = 4 нижняя граница выше верхней, поэтому из допустимых x подходит только точка пересечения.', caption: 'При k = 5 точка (4, 3) уже подходит. Обе границы включены.' },
    strategy: 'Для выбранного x верхняя граница y должна быть не ниже нижней. Найди, при каком разрешённом x проще всего выполнить это условие.',
    steps: [
      { text: 'Первое неравенство требует y не ниже 2x − 5. Второе требует y не выше −x/2 + k. Если нижняя граница выше верхней, подходящего y нет.', formula: equation`2x−5≤−${half}x+k` },
      { text: 'Прибавляем x/2 к обеим частям. Требуемый минимум k растёт с x, поэтому среди x ≥ 4 он наименьший при x = 4.', formula: equation`k≥${fraction('5', '2')}x−5≥${fraction('5', '2')}·4−5=5` },
      { text: 'Получили необходимое условие k ≥ 5. Оно также достаточно: при x = 4 и y = 3 первое неравенство выполняется с равенством, а второе превращается в 3 ≤ k − 2. Поэтому точка подходит при любом k ≥ 5.' },
      { text: 'Ответ B. В A исключено подходящее значение 5. В C исключены значения от 5 до 7, например 6. В D включены значения ниже 5, при которых верхняя граница слишком низкая.' },
    ],
  },
  {
    id: 7, difficulty: 'Hard',
    prompt: 'For a weekend camp, an organizer will rent x small tents and y large tents. Each small tent sleeps 6 people and costs $24 to rent, and each large tent sleeps 10 people and costs $60 to rent. The campsite has room for at most 30 tents, and the tents must sleep at least 230 people in all. What is the least amount, in dollars, the organizer can spend to rent the tents?',
    answer: 1188,
    vocabulary: [['small tent', 'сущ. выражение', 'маленькая палатка'], ['sleeps 6 people', 'глаг. выражение', 'вмещает 6 человек на ночлег'], wordsAtMost, wordsAtLeast, ['in all', 'выражение', 'в общей сложности']],
    translation: ['Для лагеря выходного дня организатор арендует x маленьких палаток и y больших. В маленькой палатке могут переночевать 6 человек, её аренда стоит 24 доллара. В большой могут переночевать 10 человек, её аренда стоит 60 долларов. На площадке помещается не более 30 палаток. Во всех палатках вместе нужно разместить как минимум 230 человек. Какую наименьшую сумму в долларах организатор может потратить на аренду?'],
    strategy: 'Сначала найди минимальное число больших палаток. Затем докажи, что большее их число не даст более дешёвую комбинацию.',
    steps: [
      { text: 'Число палаток x + y не превышает 30. Вместимость равна 6x + 10y и должна быть не меньше 230. Удобно считать по 6 мест на любую палатку и ещё 4 места на каждую большую.', formula: equation`230≤6x+10y=6(x+y)+4y≤180+4y` },
      { text: 'Вычитаем 180 и делим на 4: y ≥ 12,5. Палатки считают целыми, поэтому y ≥ 13. При y = 13 большие палатки дают 130 мест. Для остальных 100 мест нужно не менее 17 маленьких, потому что 16 · 6 = 96, а 17 · 6 = 102.' },
      { text: 'Комбинация из 17 маленьких и 13 больших палаток использует ровно 30 палаток и даёт 232 места. Считаем её стоимость.', formula: equation`24·17+60·13=1188` },
      { text: 'При y ≥ 14 стоимость можно записать как 4 доллара за каждое из имеющихся спальных мест плюс ещё 20 долларов за каждую большую палатку. Даже при ровно 230 местах и 14 больших палатках эта нижняя оценка уже равна 1 200 долларам, поэтому дешевле не получится.', formula: equation`24x+60y=4(6x+10y)+20y≥4·230+20·14=1200` },
      { text: 'При y < 13 вместимости не хватает, при y = 13 дешевле всего взять 17 маленьких палаток, а при y ≥ 14 цена выше. Значит, 1 188 долларов — минимум. Вводим 1188.' },
    ],
  },
  {
    id: 8, difficulty: 'Hard',
    prompt: 'Before a game, a basketball player had made exactly 65% of her free-throw attempts for the season. In the game, she attempted 12 free throws and made all of them. After the game, she had made at least 75% of her free-throw attempts for the season. What is the greatest possible number of free-throw attempts she had for the season before the game?',
    answer: 20,
    vocabulary: [['free-throw attempt', 'сущ. выражение', 'попытка штрафного броска'], ['made all of them', 'глаг. выражение', 'реализовала все броски'], ['exactly', 'нареч.', 'ровно'], wordsAtLeast],
    translation: ['До игры баскетболистка реализовала ровно 65% штрафных бросков за сезон. В этой игре она совершила 12 штрафных бросков и попала все 12 раз. После игры она реализовала как минимум 75% штрафных бросков за сезон. Каким могло быть наибольшее число попыток штрафных бросков за сезон до этой игры?'],
    strategy: 'Запиши долю попаданий после игры. Затем учти, что при точных 65% число попаданий до игры должно быть целым.',
    steps: [
      { text: 'Обозначим попытки до игры через n. Тогда попаданий было 0,65n. После игры к попаданиям и к попыткам прибавилось по 12.', formula: equation`${fraction('0.65n+12', 'n+12')}≥0.75` },
      { text: 'Умножаем на положительное n + 12. Раскрываем скобки справа, вычитаем 0,65n и 9. Делим на 0,10 и получаем верхнюю границу.', formula: equation`0.65n+12≥0.75n+9, 3≥0.10n, n≤30` },
      { text: 'Ровно 65% — это несократимая дробь 13/20. Чтобы 13n/20 было целым числом попаданий, n должно делиться на 20. Наибольшее положительное кратное 20, не превосходящее 30, — это 20.' },
      { text: 'Проверка: до игры 13 попаданий из 20 дают ровно 65%. После игры 25 попаданий из 32 дают 78,125%, что не меньше 75%. Вводим 20.' },
    ],
  },
  {
    id: 9, difficulty: 'Medium',
    prompt: [sumNine, '\n', differenceNine, '\n\nIf (x, y) is a solution to the given system of inequalities in the xy-plane, what is the greatest possible value of ', objectiveNine, '?'],
    choices: ['32', '22', '20', '30'],
    answer: 'B',
    vocabulary: [wordsSystem, wordsPlane, wordsSolution, wordsGreatest],
    translation: [[sumNine, '\n', differenceNine, '\n\nЕсли точка (x, y) на координатной плоскости является решением этой системы неравенств, чему равно наибольшее возможное значение ', objectiveNine, '?']],
    figure: { file: 'inequality-system-maximum.svg', alt: 'Область системы находится между прямыми y = 10 − x и y = x − 2 левее точки (6, 4). Точка (6, 4) включена, и в ней 3x + y равно 22.', caption: 'Точка (6, 4) лежит на обеих границах и даёт значение 22.' },
    strategy: 'Сложи неравенства так, чтобы слева получилось 3x + y. Затем проверь, есть ли точка, которая достигает полученной верхней границы.',
    steps: [
      { text: 'Выражение 3x + y равно 2(x + y) + (x − y). Умножаем первое неравенство на положительное 2 и прибавляем второе. Так находим верхнюю границу для любого решения.', formula: equation`3x+y=2(x+y)+(x−y)≤2·10+2=22` },
      { text: 'Чтобы проверить достижимость 22, ищем точку, в которой обе границы выполняются с равенством. Складываем x + y = 10 и x − y = 2, находим x = 6, затем y = 4.', formula: equation`2x=12, x=6, y=10−6=4` },
      { text: 'Точка (6, 4) удовлетворяет системе, а 3 · 6 + 4 = 22. Значит, 22 — максимум, ответ B. A и D выше доказанной границы, а C меньше достигнутого значения.' },
    ],
  },
  {
    id: 10, difficulty: 'Medium',
    prompt: ['In the xy-plane, the boundary line of the solution set of an inequality passes through the points ', pointZeroMinusThree, ' and ', pointFourThree, '. The solutions are all the points on the line or above it. Which of the following is the inequality?'],
    choices: [m`y≥${twoThirds}x−3`, m`y≥${threeHalves}x−3`, m`y≤${threeHalves}x−3`, m`y>${threeHalves}x−3`],
    answer: 'B',
    vocabulary: [wordsBoundary, ['solution set', 'сущ. выражение', 'множество решений'], ['passes through', 'глаг. выражение', 'проходит через'], ['on the line or above it', 'выражение', 'на прямой или выше неё']],
    translation: [['На координатной плоскости граничная прямая множества решений неравенства проходит через точки ', pointZeroMinusThree, ' и ', pointFourThree, '. Решениями являются все точки на прямой или выше неё. Какое из приведённых неравенств это описывает?']],
    figure: { file: 'inequality-above-line.svg', alt: 'На координатной плоскости заштрихована область выше сплошной прямой, проходящей через (0, −3) и (4, 3). Сама прямая тоже входит в область.', caption: 'Область расположена над прямой. Сплошная граница входит в решение.' },
    strategy: 'Сначала восстанови уравнение границы по двум точкам. Затем выбери знак по расположению области и включению самой прямой.',
    steps: [
      { text: 'Находим наклон как изменение y, делённое на изменение x. При x = 0 значение y равно −3, поэтому свободный член равен −3.', formula: equation`${fraction('3−(−3)', '4−0')}=${fraction('6', '4')}=${threeHalves}` },
      { text: 'Для каждого x точки выше прямой имеют y больше значения на границе. Точки на границе тоже подходят, поэтому ставим ≥.', formula: equation`y≥${threeHalves}x−3` },
      { text: 'Ответ B. Проверка: (4, 3) даёт равенство, а (4, 4) находится выше и подходит. В A наклон перевёрнут, C задаёт область ниже прямой, а D исключает саму прямую.' },
    ],
  },
  {
    id: 11, difficulty: 'Medium',
    prompt: 'A beverage company blends x liters of a drink that is 12% fruit juice with y liters of a drink that is 30% fruit juice. The batch has a total volume of exactly 450 liters and must be at least 20% fruit juice. What is the greatest possible value of x?',
    choices: ['200', '250', '225', '300'],
    answer: 'B',
    vocabulary: [['blends', 'глаг.', 'смешивает'], ['batch', 'сущ.', 'партия смеси'], ['total volume', 'сущ. выражение', 'общий объём'], wordsAtLeast, wordsGreatest],
    translation: ['Компания смешивает x литров напитка с содержанием фруктового сока 12% и y литров напитка с содержанием сока 30%. Общий объём смеси составляет ровно 450 литров, а доля сока должна быть не меньше 20%. Каково наибольшее возможное значение x?'],
    strategy: 'Переведи проценты в литры чистого сока. Затем подставь объём второго напитка через общий объём и x.',
    steps: [
      { text: 'В первом напитке 0,12x литра сока, во втором — 0,30y. Для смеси в 450 литров нужно не меньше 0,20 · 450 = 90 литров сока. Так как общий объём фиксирован, y = 450 − x.', formula: equation`0.12x+0.30y≥90, y=450−x` },
      { text: 'Подставляем y и раскрываем скобки. При увеличении x менее насыщенный напиток вытесняет более насыщенный, поэтому коэффициент при x отрицательный.', formula: equation`0.12x+0.30(450−x)≥90, 135−0.18x≥90` },
      { text: 'Вычитаем 135. Делим на отрицательное −0,18 и меняем направление знака. Равенство допускается, поэтому x может равняться 250.', formula: equation`−0.18x≥−45, x≤250` },
      { text: 'Проверка: при x = 250 и y = 200 получаем 30 + 60 = 90 литров сока, ровно 20%. Ответ B. A и C подходят по составу, но дают меньше x. При D получается 81 литр сока, чего недостаточно.' },
    ],
  },
  {
    id: 12, difficulty: 'Hard',
    prompt: ['In the inequality ', inequalityTwelve, ', r is a negative constant. The solution is ', solutionTwelve, '. What is the value of r?'],
    answer: -3,
    vocabulary: [wordsInequality, ['negative constant', 'сущ. выражение', 'отрицательная постоянная'], wordsSolution],
    translation: [['В неравенстве ', inequalityTwelve, ' число r — отрицательная постоянная. Решение неравенства — ', solutionTwelve, '. Чему равно r?']],
    strategy: 'Вырази x с учётом знака r. Число на границе должно совпасть с −8.',
    steps: [
      { text: 'Вычитаем 6 из обеих частей. Затем делим на отрицательное r и меняем направление знака.', formula: equation`rx>24, x<${fraction('24', 'r')}` },
      { text: 'Для заданного решения граница равна −8. Приравниваем 24/r к −8, умножаем равенство на r и делим на −8.', formula: equation`${fraction('24', 'r')}=−8, 24=−8r, r=−3` },
      { text: 'Проверка: при x = −8 левая часть равна 30, поэтому граница исключена. При x = −9 левая часть равна 33 и неравенство выполняется. Вводим −3.' },
    ],
  },
  {
    id: 13, difficulty: 'Medium',
    prompt: ['What is the least integer value of x that satisfies ', inequalityThirteen, '?'],
    answer: 6,
    vocabulary: [wordsInteger, ['least integer value', 'сущ. выражение', 'наименьшее целое значение'], ['satisfies', 'глаг.', 'удовлетворяет']],
    translation: [['Каково наименьшее целое значение x, удовлетворяющее неравенству ', inequalityThirteen, '?']],
    strategy: 'Собери слагаемые с x слева, числа справа и выясни, входит ли нижняя граница.',
    steps: [
      { text: 'Вычитаем 3x и 8 из обеих частей. Слева остаётся 2x, справа — 12.', formula: equation`2x≥12` },
      { text: 'Делим обе части на положительное 2. Знак сохраняется, поэтому 6 входит в множество решений.', formula: equation`x≥6` },
      { text: 'Проверка: при x = 6 обе части равны 38. При x = 5 получаем 33 ≥ 35, что неверно. Наименьшее целое решение — 6.' },
    ],
  },
  {
    id: 14, difficulty: 'Easy',
    prompt: [inequalityFourteen, '\nIn the xy-plane, the point ', pointTwoY, ' is a solution to the given inequality. What is the least possible value of y?'],
    answer: 5,
    vocabulary: [wordsPlane, wordsInequality, wordsSolution, wordsLeast],
    translation: [[inequalityFourteen, '\nНа координатной плоскости точка ', pointTwoY, ' является решением данного неравенства. Каково наименьшее возможное значение y?']],
    strategy: 'Подставь x-координату точки. Полученная нижняя граница будет минимумом, если знак включает равенство.',
    steps: [
      { text: 'В паре (2, y) первая координата равна 2, поэтому подставляем x = 2. Сначала умножаем 4 на 2, затем вычитаем 3.', formula: equation`y≥4·2−3=5` },
      { text: 'Число 5 подходит: при y = 5 выполняется равенство. Любое меньшее значение y окажется ниже нижней границы.' },
      { text: 'Проверка: точка (2, 5) лежит на границе и входит в решение, а (2, 4) не подходит. Вводим 5.' },
    ],
  },
  {
    id: 15, difficulty: 'Easy',
    prompt: ['For which value of x is the inequality ', inequalityFifteen, ' true?'],
    choices: [m`x=4`, m`x=0`, m`x=3`, m`x=5`],
    answer: 'D',
    vocabulary: [wordsInequality, ['for which value', 'выражение', 'при каком значении'], ['is true', 'выражение', 'верно, выполняется']],
    translation: [['При каком значении x выполняется неравенство ', inequalityFifteen, '?']],
    strategy: 'Прибавь x к обеим частям, чтобы избежать деления на отрицательное число. Затем проверь строгую границу.',
    steps: [
      { text: 'Прибавляем x к обеим частям. Затем вычитаем 3, получая условие, что x строго больше 4.', formula: equation`7<3+x, 4<x` },
      { text: 'Из вариантов только 5 больше 4. Подстановка даёт 7 − 5 = 2, а 2 меньше 3. Ответ D.' },
      { text: 'При x = 4 получается 3, то есть равенство, запрещённое строгим знаком. При x = 0 получается 7, а при x = 3 получается 4. Ни одно из этих чисел не меньше 3.' },
    ],
  },
];
