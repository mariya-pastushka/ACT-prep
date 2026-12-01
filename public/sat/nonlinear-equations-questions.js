import { symbols, frac, sup, pow, root, expr, m, equation } from './practice-mathml.js';

export const totalQuestions = 236;

const xSquared = pow('x', '2');
const tSquared = pow('t', '2');
const fallTime = m`t=${frac(symbols('1'), symbols('4'))}${root(symbols('h'))}`;
const radicalEquation = m`x−k${root(symbols('x'))}+18=0`;
const rootsEquation = m`3${xSquared}+kx+12=0`;
const sumOfSquares = m`${pow('r', '2')}+${pow('s', '2')}=17`;
const parabola = m`y=${xSquared}−1`;
const line = m`y=3x+3`;
const differenceOfSquares = frac(expr`${xSquared}−9`, symbols('x−3'));
const fractionEquation = m`${differenceOfSquares}=8`;
const squareRootEquation = m`${root(symbols('3x+10'))}=x+2`;
const sumOfFractions = m`${frac(symbols('x+3'), symbols('x−3'))}+${frac(symbols('x−3'), symbols('x+3'))}=${frac(symbols('10'), symbols('3'))}`;
const biquadratic = m`${pow('x', '4')}−10${xSquared}+k=0`;
const negativeSquare = m`${xSquared}=−16`;
const height = m`h(t)=−16${tSquared}+vt+20`;
const zeroRootEquation = m`${xSquared}=5x`;
const systemParabola = m`y=${xSquared}`;
const systemLine = m`y=3x+4`;
const givenEquation = 'What is the solution to the given equation?';
const solveEquation = 'Каково решение данного уравнения?';
const wordsEquation = ['given equation', 'сущ. выражение', 'данное уравнение'];
const wordsSolution = ['solution', 'сущ.', 'решение уравнения'];
const wordsConstant = ['constant', 'сущ.', 'постоянная величина'];

export const questions = [
  {
    id: 1, difficulty: 'Hard',
    prompt: ['The time t, in seconds, that an object takes to fall h feet from rest is modeled by ', fallTime, '.\nA pebble is dropped from the top of a cliff, and another pebble is dropped from a ledge on the cliff that is 20 feet below the top. The pebble dropped from the top takes 0.5 second longer to reach the ground than the pebble dropped from the ledge. According to the model, how many feet above the ground is the top of the cliff?'],
    answer: 36,
    vocabulary: [['from rest', 'выражение', 'из состояния покоя'], ['is modeled by', 'глаг. выражение', 'описывается формулой'], ['ledge', 'сущ.', 'уступ скалы'], ['reach the ground', 'глаг. выражение', 'достичь земли']],
    translation: [
      ['Время t в секундах, за которое тело падает из состояния покоя с высоты h футов, описывается формулой ', fallTime, '.'],
      'Один камешек роняют с вершины скалы, а другой — с уступа на 20 футов ниже вершины. Первый камешек достигает земли на 0,5 секунды позже второго. На какой высоте над землёй находится вершина скалы по этой модели? Ответ дайте в футах.',
    ],
    strategy: 'Приравняй разность двух времён к 0,5 секунды. Затем подбери замену, которая позволит раскрыть квадрат один раз.',
    steps: [
      { text: 'Отсчитываем обе высоты от земли. Если вершина находится на высоте h, уступ находится на высоте h − 20. Вычитаем время падения с уступа из времени падения с вершины и умножаем равенство на 4.', formula: equation`${root(symbols('h'))}−${root(symbols('h−20'))}=4·0.5=2` },
      { text: 'Обозначим корень из h − 20 через u. Тогда h = u² + 20. Переносим u вправо и возводим обе стороны в квадрат. Обе стороны перед возведением неотрицательны.', formula: equation`${root(expr`${pow('u', '2')}+20`)}=u+2` },
      { text: 'Раскрываем квадрат справа, вычитаем u² и 4 из обеих частей и делим на 4.', formula: equation`${pow('u', '2')}+20=${pow('u', '2')}+4u+4, 4u=16, u=4` },
      { text: 'Высота вершины равна 4² + 20 = 36 футов. Проверка по модели: первый камешек падает 6 ÷ 4 = 1,5 секунды, второй — 4 ÷ 4 = 1 секунду. Разность составляет 0,5 секунды.' },
    ],
  },
  {
    id: 2, difficulty: 'Hard',
    prompt: [radicalEquation, '\nIn the given equation, k is a constant. The equation has two solutions, and one solution is 4 times the other. What is the value of k?'],
    answer: 9,
    vocabulary: [wordsEquation, wordsConstant, wordsSolution, ['4 times the other', 'выражение', 'в 4 раза больше другого']],
    translation: [[radicalEquation, '\nВ данном уравнении k — постоянная. У уравнения два решения, причём одно в 4 раза больше другого. Чему равно k?']],
    strategy: 'Замени квадратный корень новой переменной и примени теорему Виета. Отношение решений нужно пересчитать после замены.',
    steps: [
      { text: 'Пусть u — квадратный корень из x, тогда u ≥ 0 и x = u². Исходное уравнение превращается в квадратное.', formula: equation`${pow('u', '2')}−ku+18=0` },
      { text: 'Если решения по x отличаются в 4 раза, их квадратные корни отличаются в 2 раза. Поэтому два корня по u можно записать как a и 2a. Число a положительно, поскольку при u = 0 левая часть равна 18.' },
      { text: 'Произведение корней по Виету равно 18. Делим на 2 и берём положительный квадратный корень. Получаем a = 3, поэтому корни по u равны 3 и 6.', formula: equation`a·2a=18, ${pow('a', '2')}=9` },
      { text: 'Сумма корней равна противоположному коэффициенту при u: k = 3 + 6 = 9. Соответствующие значения x равны 9 и 36. Оба удовлетворяют исходному уравнению при k = 9, и 36 = 4 · 9.' },
    ],
  },
  {
    id: 3, difficulty: 'Hard',
    prompt: 'A rectangular sheet of cardboard is 15 inches wide and 24 inches long. A square with side length x inches is cut from each of the four corners of the sheet, and the remaining flaps are folded up to form an open box. The area of the base of the box is equal to the combined area of the four sides of the box. What is the total area, in square inches, of the outside of the box (the base and the four sides)?',
    choices: ['486', '324', '360', '162'],
    answer: 'B',
    vocabulary: [['sheet of cardboard', 'сущ. выражение', 'лист картона'], ['flap', 'сущ.', 'клапан, загибаемая часть'], ['base', 'сущ.', 'дно коробки'], ['combined area', 'сущ. выражение', 'суммарная площадь'], ['square inch', 'сущ. выражение', 'квадратный дюйм']],
    translation: ['Прямоугольный лист картона имеет ширину 15 дюймов и длину 24 дюйма. Из каждого из четырёх углов вырезают квадрат со стороной x дюймов. Оставшиеся клапаны загибают вверх и получают коробку без крышки. Площадь дна равна сумме площадей четырёх стенок. Какова общая площадь наружной поверхности коробки (дна и четырёх стенок) в квадратных дюймах?'],
    figure: { file: 'open-box-net.svg', alt: 'Развёртка коробки. В центре дно со сторонами 24 − 2x и 15 − 2x, по краям четыре клапана, во всех углах вырезы x на x.', caption: 'Развёртка показывает, откуда берутся размеры дна и высота стенок.' },
    strategy: 'Сначала вырази размеры коробки через x. После решения уравнения проверь, что полученное значение оставляет положительную ширину дна.',
    steps: [
      { text: 'На каждом краю теряется x дюймов из-за вырезов, то есть по 2x от длины и ширины. Дно имеет размеры 24 − 2x на 15 − 2x, а высота всех стенок равна x. Поскольку ширина дна положительна, 0 < x < 7,5.' },
      { text: 'Приравниваем площадь дна к площади четырёх стенок. Две стенки имеют длину 24 − 2x, ещё две — 15 − 2x.', formula: equation`(24−2x)(15−2x)=2x(24−2x)+2x(15−2x)` },
      { text: 'Раскрываем скобки. Слева получаем 360 − 78x + 4x², справа 78x − 8x². Вычитаем правую часть, делим на 12 и раскладываем на множители.', formula: equation`${xSquared}−13x+30=(x−3)(x−10)=0` },
      { text: 'Подходит x = 3. При x = 10 ширина дна была бы отрицательной. При x = 3 дно имеет размеры 18 на 9 и площадь 162. Стенки тоже дают 2 · 3 · 18 + 2 · 3 · 9 = 162. Всего 324 квадратных дюйма. Ответ B. Вариант D учитывает только дно, C включает исходные углы, а A превышает площадь всего листа.' },
    ],
  },
  {
    id: 4, difficulty: 'Hard',
    prompt: [rootsEquation, '\nIn the given equation, k is a constant. The equation has two positive solutions, r and s, and ', sumOfSquares, '. What is the value of k?'],
    answer: -15,
    vocabulary: [wordsEquation, wordsConstant, ['positive solutions', 'сущ. выражение', 'положительные решения']],
    translation: [[rootsEquation, '\nВ данном уравнении k — постоянная. У уравнения два положительных решения, r и s, причём ', sumOfSquares, '. Чему равно k?']],
    strategy: 'Теорема Виета связывает сумму корней с k. Чтобы получить эту сумму из суммы квадратов, восстанови недостающее слагаемое 2rs.',
    steps: [
      { text: 'По Виету произведение корней равно свободному члену, делённому на коэффициент при x². Сумма корней равна коэффициенту при x с обратным знаком, делённому на тот же коэффициент.', formula: equation`rs=${frac(symbols('12'), symbols('3'))}=4, r+s=${frac(symbols('−k'), symbols('3'))}` },
      { text: 'К сумме квадратов прибавляем удвоенное произведение корней. Получаем квадрат суммы.', formula: equation`${sup(expr`(r+s)`, symbols('2'))}=${pow('r', '2')}+2rs+${pow('s', '2')}=17+8=25` },
      { text: 'Оба корня положительные, поэтому r + s = 5. Подставляем в формулу Виета и умножаем на −3. Получаем k = −15.', formula: equation`${frac(symbols('−k'), symbols('3'))}=5, k=−15` },
      { text: 'Проверка: при k = −15 уравнение имеет корни 1 и 4, поскольку левая часть равна 3(x − 1)(x − 4). Их квадраты дают 1 + 16 = 17.' },
    ],
  },
  {
    id: 5, difficulty: 'Medium',
    prompt: ['The graphs of ', parabola, ' and ', line, ' intersect at two points. What is the sum of the x-coordinates of those points?'],
    choices: ['4', '1', '3', '−3'],
    answer: 'C',
    vocabulary: [['graph', 'сущ.', 'график'], ['intersect', 'глаг.', 'пересекаться'], ['sum', 'сущ.', 'сумма'], ['x-coordinate', 'сущ.', 'координата x, абсцисса']],
    translation: [['Графики ', parabola, ' и ', line, ' пересекаются в двух точках. Чему равна сумма x-координат этих точек?']],
    strategy: 'В точке пересечения у обоих графиков одинаковые x и y. Приравняй выражения для y, чтобы найти нужные x.',
    steps: [
      { text: 'Приравниваем правые части и вычитаем из обеих частей 3x + 3. Получаем квадратное уравнение для x.', formula: equation`${xSquared}−1=3x+3, ${xSquared}−3x−4=0` },
      { text: 'Числа −4 и 1 дают произведение −4 и сумму −3. После разложения приравниваем каждый множитель к нулю.', formula: equation`(x−4)(x+1)=0, x=4, x=−1` },
      { text: 'Подстановка даёт точки (4, 15) и (−1, 0). Сумма их x-координат равна 4 + (−1) = 3. Ответ C. Вариант A берёт один корень, B теряет знак второго, а D принимает коэффициент −3 за сумму корней.' },
    ],
  },
  {
    id: 6, difficulty: 'Hard',
    prompt: 'A triangular plot of land is a right triangle with legs of length 16 meters and 12 meters. A rectangular shed is built on the plot so that one corner of the shed is at the vertex of the right angle, two sides of the shed lie along the legs, and the opposite corner of the shed lies on the hypotenuse. The area of the shed is 36 square meters. What is the greatest possible perimeter, in meters, of the shed?',
    choices: ['30', '56', '15', '26'],
    answer: 'A',
    vocabulary: [['leg', 'сущ.', 'катет'], ['vertex', 'сущ.', 'вершина'], ['opposite corner', 'сущ. выражение', 'противоположный угол'], ['hypotenuse', 'сущ.', 'гипотенуза'], ['greatest possible perimeter', 'сущ. выражение', 'наибольший возможный периметр']],
    translation: ['Земельный участок имеет форму прямоугольного треугольника с катетами 16 и 12 метров. На участке строят прямоугольный сарай. Один его угол совпадает с вершиной прямого угла треугольника, две стороны идут вдоль катетов, а противоположный угол лежит на гипотенузе. Площадь сарая составляет 36 квадратных метров. Каков его наибольший возможный периметр в метрах?'],
    figure: { file: 'shed-right-triangle.svg', alt: 'В прямоугольном треугольнике с горизонтальным катетом 16 и вертикальным катетом 12 показаны прямоугольники 4 на 9 и 12 на 3. Верхний правый угол каждого лежит на гипотенузе.', caption: 'У обоих прямоугольников площадь 36 м². Нужно сравнить их периметры.' },
    strategy: 'Используй положение угла на гипотенузе, чтобы связать стороны сарая. Уравнение площади даст два варианта размеров.',
    steps: [
      { text: 'Поместим вершину прямого угла в начало координат, катет 16 вдоль оси x, а катет 12 вдоль оси y. Противоположный угол сарая имеет координаты (x, y), где x и y — длины его сторон.' },
      { text: 'Гипотенуза идёт от (0, 12) к (16, 0). Её наклон равен −12/16 = −3/4. Поэтому на гипотенузе действует первое равенство, а из площади получаем второе.', formula: equation`y=12−${frac(symbols('3'), symbols('4'))}x, xy=36` },
      { text: 'Подставляем y в формулу площади. Умножаем обе части на 4, собираем слагаемые и делим на 3. После разложения получаем x = 4 или x = 12.', formula: equation`x(12−${frac(symbols('3'), symbols('4'))}x)=36, ${xSquared}−16x+48=(x−4)(x−12)=0` },
      { text: 'Из xy = 36 получаем размеры 4 на 9 или 12 на 3. Их периметры 2(4 + 9) = 26 и 2(12 + 3) = 30. Берём больший, ответ A. Вариант D даёт меньший допустимый периметр, C учитывает только две стороны 12 и 3, а B — периметр прямоугольника 16 на 12, который не помещается в треугольник.' },
    ],
  },
  {
    id: 7, difficulty: 'Medium',
    prompt: 'A group of friends rents a cabin for $720 and splits the cost equally. If 3 more people join the group, the cost per person decreases by $20. How many people are in the group originally?',
    answer: 9,
    vocabulary: [['split the cost equally', 'глаг. выражение', 'разделить расходы поровну'], ['cost per person', 'сущ. выражение', 'стоимость на человека'], ['decrease by', 'глаг. выражение', 'уменьшиться на'], ['originally', 'нареч.', 'изначально']],
    translation: ['Компания друзей арендует домик за 720 долларов и делит расходы поровну. Если к компании присоединятся ещё 3 человека, стоимость на человека уменьшится на 20 долларов. Сколько человек было в компании изначально?'],
    strategy: 'Запиши две стоимости на человека. Из прежней стоимости вычти новую, чтобы получить уменьшение на 20 долларов.',
    steps: [
      { text: 'Обозначим исходное число людей через n. После присоединения троих людей станет n + 3, а общая сумма аренды останется 720 долларов.', formula: equation`${frac(symbols('720'), symbols('n'))}−${frac(symbols('720'), symbols('n+3'))}=20` },
      { text: 'При n > 0 оба знаменателя ненулевые. Умножаем на n(n + 3). Слева слагаемые с n сокращаются. Затем делим на 20.', formula: equation`720(n+3)−720n=20n(n+3), n(n+3)=108` },
      { text: 'Раскрываем скобки и вычитаем 108. Числа 12 и −9 дают произведение −108 и сумму 3, поэтому получаем два корня.', formula: equation`${pow('n', '2')}+3n−108=(n+12)(n−9)=0` },
      { text: 'Корень −12 не подходит для числа людей. При 9 друзьях каждый платил 80 долларов, а при 12 — 60. Разница 20 долларов, значит, изначально было 9 человек.' },
    ],
  },
  {
    id: 8, difficulty: 'Easy',
    prompt: [fractionEquation, '\n\n', givenEquation],
    choices: ['8', '5', '11', '3'],
    answer: 'B',
    vocabulary: [wordsEquation, wordsSolution, ['denominator', 'сущ.', 'знаменатель'], ['difference of squares', 'сущ. выражение', 'разность квадратов']],
    translation: [[fractionEquation, '\n\n', solveEquation]],
    strategy: 'Сначала отметь, при каком x знаменатель обращается в ноль. Затем разложи числитель и сократи общий множитель.',
    steps: [
      { text: 'Знаменатель x − 3 равен нулю при x = 3, поэтому это значение исключаем. Числитель x² − 9 раскладывается как разность квадратов.', formula: equation`${xSquared}−9=(x−3)(x+3)` },
      { text: 'При x ≠ 3 сокращаем общий множитель x − 3. Из обеих частей полученного равенства вычитаем 3.', formula: equation`x+3=8, x=5` },
      { text: 'Проверка: при x = 5 исходная дробь даёт (25 − 9) ÷ (5 − 3) = 8. Ответ B. Вариант A берёт правую часть за x, C прибавляет 3 вместо вычитания, а D обнуляет знаменатель.' },
    ],
  },
  {
    id: 9, difficulty: 'Hard',
    prompt: [squareRootEquation, '\n', givenEquation],
    answer: 2,
    vocabulary: [wordsEquation, wordsSolution, ['square root', 'сущ.', 'квадратный корень'], ['extraneous solution', 'сущ. выражение', 'посторонний корень']],
    translation: [[squareRootEquation, '\n', solveEquation]],
    strategy: 'Квадратный корень неотрицателен. Перед возведением в квадрат запиши ограничение на правую часть, а после решения проверь корни.',
    steps: [
      { text: 'Для корня нужно 3x + 10 ≥ 0. Правая часть тоже должна быть неотрицательной, поэтому x + 2 ≥ 0. Достаточно более строгого условия x ≥ −2.' },
      { text: 'Возводим обе части в квадрат. Раскрываем правую часть и вычитаем 3x + 10 из обеих частей.', formula: equation`3x+10=${xSquared}+4x+4, ${xSquared}+x−6=0` },
      { text: 'Раскладываем на множители и решаем два линейных уравнения. Значение −3 нарушает условие x ≥ −2.', formula: equation`(x+3)(x−2)=0, x=−3, x=2` },
      { text: 'При x = 2 обе части равны 4. При x = −3 левая часть равна 1, правая −1. После возведения в квадрат эта разница знаков исчезла, поэтому −3 оказался посторонним корнем. Вводим 2.' },
    ],
  },
  {
    id: 10, difficulty: 'Hard',
    prompt: [sumOfFractions, '\n\nWhat is the positive solution to the given equation?'],
    choices: ['6', '9', '3', '36'],
    answer: 'A',
    vocabulary: [wordsEquation, ['positive solution', 'сущ. выражение', 'положительное решение'], ['common denominator', 'сущ. выражение', 'общий знаменатель']],
    translation: [[sumOfFractions, '\n\nКаково положительное решение данного уравнения?']],
    strategy: 'Приведи дроби к общему знаменателю. При раскрытии квадратов обрати внимание на линейные слагаемые с противоположными знаками.',
    steps: [
      { text: 'Исключаем 3 и −3, чтобы знаменатели не были равны нулю. Умножаем всё равенство на 3(x − 3)(x + 3). В первой дроби после сокращения остаётся 3(x + 3)², во второй 3(x − 3)².', formula: equation`3(${sup(expr`(x+3)`, symbols('2'))}+${sup(expr`(x−3)`, symbols('2'))})=10(${xSquared}−9)` },
      { text: 'В сумме квадратов слагаемые +6x и −6x сокращаются. Получаем 6x² + 54 = 10x² − 90. Вычитаем 6x² и прибавляем 90, затем делим на 4.', formula: equation`144=4${xSquared}, ${xSquared}=36` },
      { text: 'Из x² = 36 получаем x = 6 или x = −6. Подходит положительный корень 6. Проверка: при x = 6 левая часть равна 9/3 + 3/9 = 10/3. Ответ A. Вариант C запрещён, D даёт значение x², а при B сумма равна 2 + 1/2.' },
    ],
  },
  {
    id: 11, difficulty: 'Hard',
    prompt: [biquadratic, '\n\nIn the given equation, k is a constant. For how many integer values of k does the equation have exactly four distinct real solutions?'],
    answer: 24,
    vocabulary: [wordsConstant, ['integer value', 'сущ. выражение', 'целое значение'], ['distinct real solutions', 'сущ. выражение', 'различные действительные решения'], ['exactly', 'нареч.', 'ровно']],
    translation: [[biquadratic, '\n\nВ данном уравнении k — постоянная. При скольких целых значениях k у уравнения ровно четыре различных действительных решения?']],
    strategy: 'Замени x² на u. Каждое строго положительное значение u даёт два действительных корня по x, поэтому ищи два разных положительных корня по u.',
    steps: [
      { text: 'Пусть u = x². При u > 0 возможны два значения x с противоположными знаками, при u = 0 только одно, а при u < 0 действительных x нет.', formula: equation`${pow('u', '2')}−10u+k=0` },
      { text: 'Выделяем полный квадрат. Два различных действительных корня по u получаются при 25 − k > 0, то есть при k < 25.', formula: equation`${sup(expr`(u−5)`, symbols('2'))}=25−k, u=5±${root(symbols('25−k'))}` },
      { text: 'Меньший корень должен быть строго положительным. Для этого квадратный корень из 25 − k должен быть меньше 5. Возводим обе неотрицательные части в квадрат и получаем 25 − k < 25, то есть k > 0.' },
      { text: 'Целые значения внутри 0 < k < 25 идут от 1 до 24, всего 24. При k = 0 один корень u равен нулю. При k = 25 два корня u сливаются в один. Поэтому обе границы исключаем.' },
    ],
  },
  {
    id: 12, difficulty: 'Easy',
    prompt: [negativeSquare, '\n\nHow many real solutions are there to the given equation?'],
    choices: ['Exactly one', 'Infinitely many', 'Exactly two', 'Zero'],
    answer: 'D',
    vocabulary: [['real solutions', 'сущ. выражение', 'действительные решения'], ['exactly one', 'выражение', 'ровно одно'], ['infinitely many', 'выражение', 'бесконечно много']],
    translation: [[negativeSquare, '\n\nСколько действительных решений у данного уравнения?']],
    strategy: 'В уравнении x² = c знак числа c сразу определяет количество действительных решений.',
    steps: [
      { text: 'Квадрат положительного или отрицательного действительного числа положителен. Только квадрат нуля равен нулю. Поэтому получаем ограничение.', formula: equation`${xSquared}≥0` },
      { text: 'Справа стоит −16, то есть отрицательное число. Ни одно действительное x не даёт такой квадрат. Например, и 4², и (−4)² равны 16.' },
      { text: 'Получаем ноль действительных решений, ответ D. Ровно одно было бы при правой части 0, ровно два — при положительной правой части. Бесконечно многих решений у такого уравнения быть не может.' },
    ],
  },
  {
    id: 13, difficulty: 'Hard',
    prompt: ['A ball is thrown upward from a platform. The function ', height, ' gives the height, in feet, of the ball above the ground t seconds after it is thrown, where v is a positive constant. The maximum height of the ball is 36 feet. How many seconds after it is thrown does the ball hit the ground?'],
    answer: 2.5,
    vocabulary: [['is thrown upward', 'глаг. выражение', 'брошен вверх'], ['positive constant', 'сущ. выражение', 'положительная постоянная'], ['maximum height', 'сущ. выражение', 'максимальная высота'], ['hit the ground', 'глаг. выражение', 'коснуться земли']],
    translation: [['Мяч бросают вверх с платформы. Функция ', height, ' задаёт высоту мяча над землёй в футах через t секунд после броска, где v — положительная постоянная. Максимальная высота мяча составляет 36 футов. Через сколько секунд после броска мяч коснётся земли?']],
    strategy: 'Сначала используй вершину параболы, чтобы найти v. Затем приравняй высоту к нулю и выбери время после броска.',
    steps: [
      { text: 'Коэффициент при t² отрицательный, поэтому максимум достигается в вершине параболы. Для квадратной функции at² + bt + c вершина находится при t = −b/(2a). Здесь a = −16 и b = v, значит, вершина находится при t = v/32.' },
      { text: 'Подставляем это время в формулу высоты и приравниваем результат к 36. После приведения дробей получаем v²/64 = 16. Отсюда v² = 1024. Так как v > 0, берём v = 32.', formula: equation`h(${frac(symbols('v'), symbols('32'))})=20+${frac(pow('v', '2'), symbols('64'))}=36` },
      { text: 'С найденным v выделяем полный квадрат. Для касания земли высота должна стать нулевой. Переносим квадрат в другую часть и делим на 16.', formula: equation`h(t)=36−16${sup(expr`(t−1)`, symbols('2'))}=0, ${sup(expr`(t−1)`, symbols('2'))}=${frac(symbols('9'), symbols('4'))}` },
      { text: 'Получаем t − 1 = ±3/2. Время −1/2 относится к моменту до броска. После броска мяч касается земли через 5/2 секунды. Проверка: при t = 1 максимум равен 36, а при t = 2,5 высота равна 36 − 16 · 1,5² = 0. Можно ввести 5/2 или 2.5.' },
    ],
  },
  {
    id: 14, difficulty: 'Medium',
    prompt: ['One solution to ', zeroRootEquation, ' is ', m`x=0`, '. What is the other solution?'],
    answer: 5,
    vocabulary: [wordsSolution, ['the other solution', 'сущ. выражение', 'другое решение'], ['factor out', 'глаг. выражение', 'вынести общий множитель за скобки']],
    translation: [['Одно решение уравнения ', zeroRootEquation, ' — это ', m`x=0`, '. Каково другое решение?']],
    strategy: 'Собери слагаемые в одной части и вынеси x за скобки. Так оба решения будут видны сразу.',
    steps: [
      { text: 'Вычитаем 5x из обеих частей. Полученное выражение имеет общий множитель x, который выносим за скобки.', formula: equation`${xSquared}−5x=x(x−5)=0` },
      { text: 'Нулевое произведение означает, что хотя бы один множитель равен нулю. Из первого получаем известное x = 0, из второго — x = 5. Если сразу разделить на x, решение x = 0 потеряется.' },
      { text: 'Проверяем x = 5 в исходном уравнении. Слева 5² = 25, справа 5 · 5 = 25. Другое решение равно 5.' },
    ],
  },
  {
    id: 15, difficulty: 'Easy',
    prompt: [systemParabola, '\n', systemLine, '\nWhich of the following is a solution (x, y) to the given system of equations?'],
    choices: ['(1, 1)', '(4, 16)', '(16, 4)', '(−4, 16)'],
    answer: 'B',
    vocabulary: [['system of equations', 'сущ. выражение', 'система уравнений'], ['solution (x, y)', 'сущ. выражение', 'пара (x, y), удовлетворяющая системе'], ['which of the following', 'выражение', 'какой из предложенных вариантов']],
    translation: [[systemParabola, '\n', systemLine, '\nКакая из предложенных пар (x, y) является решением данной системы уравнений?']],
    strategy: 'Решение системы должно удовлетворять обоим уравнениям. Подставь варианты или приравняй правые части, чтобы найти все решения.',
    steps: [
      { text: 'Обе правые части равны y. Приравниваем их, вычитаем 3x + 4 из обеих частей и раскладываем на множители.', formula: equation`${xSquared}=3x+4, ${xSquared}−3x−4=(x−4)(x+1)=0` },
      { text: 'Получаем x = 4 или x = −1. Подставляем в y = x² и получаем соответственно y = 16 и y = 1. Из этих двух пар в списке есть (4, 16), ответ B. Во втором уравнении 3 · 4 + 4 тоже равно 16.' },
      { text: 'A подходит только для первого уравнения, потому что при x = 1 второе даёт 7. В C перепутаны координаты, и при x = 16 квадрат равен 256. D подходит для первого уравнения, а во втором при x = −4 получается −8.' },
    ],
  },
];
