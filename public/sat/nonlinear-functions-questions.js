import { symbols, frac, sup, pow, root, expr, math, m, equation } from './practice-mathml.js';

export const totalQuestions = 244;

const xSquared = pow('x', '2');
const tSquared = pow('t', '2');
const generalQuadratic = m`f(x)=a${xSquared}+bx+c`;
const rationalFunction = m`f(x)=${frac(symbols('ax+10'), symbols('x−2'))}`;
const standardGraph = m`y=f(x)`;
const shiftedQuadratic = m`f(x)=a${sup(symbols('(x−3)'), symbols('2'))}+12`;
const minusFourThirds = expr`−${frac(symbols('4'), symbols('3'))}`;
const fish = m`P(t)=600${sup(symbols('(1.05)'), symbols('t'))}`;
const subscribers = m`N(t)=6,400${sup(symbols('(1.25)'), symbols('−t'))}`;
const imageWidth = m`w(n)=256${sup(symbols('(0.75)'), symbols('n'))}`;
const cubic = m`h(x)=${pow('x', '3')}−2x`;
const stone = m`h(t)=−5${tSquared}+20t+105`;
const squareRootFunction = m`f(x)=${root(symbols('x'))}`;
const rootSum = expr`${root(symbols('p'))}+${root(symbols('q'))}`;
const rootDifference = expr`${root(symbols('q'))}−${root(symbols('p'))}`;
const balcony = m`h(t)=−16${tSquared}+bt+5`;
const paper = m`T(n)=0.1${sup(symbols('(2)'), symbols('n'))}`;
const inner = m`f(x)=${xSquared}−9`;
const outer = m`g(x)=4f(x)−8`;
const cultureA = m`A(t)=a${sup(symbols('(4)'), frac(symbols('t'), symbols('3')))}`;
const cultureB = m`B(t)=16a${sup(symbols('(2)'), frac(symbols('t'), symbols('c')))}`;
const wordsCorresponding = ['corresponding values', 'сущ. выражение', 'соответствующие значения'];
const wordsAfter = ['years after 2020', 'выражение', 'число лет, прошедших с 2020 года'];

export const questions = [
  {
    id: 1, difficulty: 'Hard',
    prompt: ['The function f is defined by ', generalQuadratic, ', where a, b, and c are constants. In the xy-plane, the graph of ', standardGraph, ' has its vertex at ', m`(−3,k)`, ', where k is a constant. If ', m`a+b+c=−8`, ' and ', m`c=−1`, ', what is the value of k?'],
    choices: ['−6', '8', '−1', m`−${frac(symbols('68'), symbols('5'))}`],
    answer: 'B',
    vocabulary: [['is defined by', 'глаг. выражение', 'задаётся формулой'], ['xy-plane', 'сущ.', 'координатная плоскость'], ['vertex', 'сущ.', 'вершина параболы'], ['constant', 'сущ.', 'постоянная величина']],
    translation: [['Функция f задана формулой ', generalQuadratic, ', где a, b и c — постоянные. На координатной плоскости график ', standardGraph, ' имеет вершину в точке ', m`(−3,k)`, ', где k — постоянная. Если ', m`a+b+c=−8`, ' и ', m`c=−1`, ', чему равно k?']],
    strategy: 'Координата x вершины связывает a и b. Найди коэффициенты, затем вычисли значение функции в вершине.',
    steps: [
      { text: 'У параболы с коэффициентами a и b абсцисса вершины равна −b/(2a). Здесь она равна −3. Умножаем на 2a и меняем знак обеих частей.', formula: equation`${frac(symbols('−b'), symbols('2a'))}=−3, b=6a` },
      { text: 'Подставляем b = 6a и c = −1 в равенство a + b + c = −8. Прибавляем 1 и делим на 7.', formula: equation`a+6a−1=−8, 7a=−7, a=−1` },
      { text: 'Теперь b = −6 и c = −1. Искомая ордината k равна f(−3). Квадрат −3 равен 9, а произведение двух отрицательных чисел во втором слагаемом положительно.', formula: equation`f(−3)=−9+18−1=8` },
      { text: 'Проверка: f(x) = −(x + 3)² + 8, поэтому вершина действительно (−3, 8). Ответ B. В A указано b, в C — c. Вариант D также не равен f(−3).' },
    ],
  },
  {
    id: 2, difficulty: 'Hard',
    prompt: ['The function f is defined by ', rationalFunction, ', where a is a constant. The equation ', m`f(x)=4`, ' has no solution. Which of the following gives all possible values of a?'],
    choices: ['4 only', '−5 and 4', '−5 only', '4 and 13'],
    answer: 'B',
    vocabulary: [['has no solution', 'глаг. выражение', 'не имеет решений'], ['all possible values', 'сущ. выражение', 'все возможные значения'], ['denominator', 'сущ.', 'знаменатель']],
    translation: [['Функция f задана формулой ', rationalFunction, ', где a — постоянная. Уравнение ', m`f(x)=4`, ' не имеет решений. Какой вариант содержит все возможные значения a?']],
    strategy: 'Сначала исключи ноль знаменателя. После умножения на знаменатель проверь два случая: коэффициент при x обнуляется или решение совпадает с исключённым x.',
    steps: [
      { text: 'При x = 2 дробь не определена. Для остальных x умножаем обе части на x − 2, раскрываем скобки и переносим слагаемые с x влево.', formula: equation`ax+10=4x−8, (a−4)x=−18` },
      { text: 'Если a = 4, получаем 0 = −18. Это невозможно, поэтому a = 4 подходит.' },
      { text: 'При a ≠ 4 у линейного уравнения один корень. Исходная дробь не имеет решения, только если этот корень равен запрещённому числу 2. Подставляем 2 и решаем относительно a.', formula: equation`2(a−4)=−18, a−4=−9, a=−5` },
      { text: 'Подходят ровно −5 и 4, ответ B. A и C пропускают по одному случаю. При a = 13 получаем x = −2, где исходная дробь определена и равна 4, поэтому D неверен.' },
    ],
  },
  {
    id: 3, difficulty: 'Easy',
    table: {
      text: 'The table shows five values of x and their corresponding values of f(x), where f is a quadratic function.',
      columns: ['x', 'f(x)'],
      rows: [[1, 7], [2, 2], [3, -1], [4, -2], [5, -1]],
    },
    prompt: ['Which equation represents the axis of symmetry of the graph of ', standardGraph, ' in the xy-plane?'],
    choices: [m`x=4`, m`x=−2`, m`y=−2`, m`x=3`],
    answer: 'A',
    vocabulary: [wordsCorresponding, ['quadratic function', 'сущ. выражение', 'квадратичная функция'], ['axis of symmetry', 'сущ. выражение', 'ось симметрии'], ['represents', 'глаг.', 'задаёт, описывает']],
    translation: ['В таблице приведены пять значений x и соответствующие значения f(x), где f — квадратичная функция.', ['Какое уравнение задаёт ось симметрии графика ', standardGraph, ' на координатной плоскости?']],
    strategy: 'Найди в таблице две одинаковые высоты. Ось симметрии параболы проходит посередине между их абсциссами.',
    steps: [
      { text: 'В строках x = 3 и x = 5 значение функции одинаково и равно −1. Эти точки находятся на одной высоте и по разные стороны от оси.' },
      { text: 'Находим середину между их x-координатами. Это значение x для всех точек вертикальной оси.', formula: equation`${frac(symbols('3+5'), symbols('2'))}=4` },
      { text: 'Уравнение оси — x = 4, ответ A. Число −2 — значение функции в вершине, поэтому B путает координаты, а C задаёт горизонтальную прямую. В D взято только одно из двух симметричных значений x.' },
    ],
  },
  {
    id: 4, difficulty: 'Hard',
    prompt: ['The function f is defined by ', shiftedQuadratic, ', where a is a constant. In the xy-plane, the graph of ', standardGraph, ' has two x-intercepts. One of the x-intercepts has a positive x-coordinate, and the other has a negative x-coordinate. Which of the following describes all possible values of a?'],
    choices: [m`a<${minusFourThirds}`, m`−4<a<0`, m`${minusFourThirds}<a<0`, m`a<0`],
    answer: 'C',
    vocabulary: [['x-intercept', 'сущ.', 'точка пересечения с осью x'], ['positive', 'прил.', 'положительный'], ['negative', 'прил.', 'отрицательный'], ['possible values', 'сущ. выражение', 'возможные значения']],
    translation: [['Функция f задана формулой ', shiftedQuadratic, ', где a — постоянная. На координатной плоскости график ', standardGraph, ' пересекает ось x в двух точках. У одной точки x-координата положительна, у другой — отрицательна. Какой вариант описывает все возможные значения a?']],
    strategy: 'Один корень должен лежать левее нуля. Используй вершину и значение f(0), чтобы понять, когда это происходит.',
    steps: [
      { text: 'Вершина находится в точке (3, 12). При a > 0 парабола открывается вверх и остаётся выше оси x. При a = 0 получаем постоянную 12. Значит, нужны a < 0 и парабола, открытая вниз.' },
      { text: 'У такой параболы один корень справа от 3, значит, он положительный. Второй будет левее нуля ровно тогда, когда x = 0 лежит между корнями. Между корнями парабола выше оси x, поэтому нужно f(0) > 0.', formula: equation`f(0)=9a+12>0` },
      { text: 'Вычитаем 12 и делим на положительное число 9, поэтому знак неравенства сохраняется. Совмещаем полученную нижнюю границу с a < 0.', formula: equation`9a>−12, ${minusFourThirds}<a<0` },
      { text: 'Ответ C. При a = −4/3 один корень равен нулю. В A оба корня положительны, а B и D включают, например, a = −2, когда f(0) = −6 и оба корня тоже положительны.' },
    ],
  },
  {
    id: 5, difficulty: 'Easy',
    prompt: ['The function ', fish, ' gives the estimated number of fish in a pond t years after 2020. What was the estimated number of fish in the pond in 2020?'],
    choices: ['570', '30', '600', '630'],
    answer: 'C',
    vocabulary: [['estimated number', 'сущ. выражение', 'приблизительное количество'], ['pond', 'сущ.', 'пруд'], wordsAfter],
    translation: [['Функция ', fish, ' задаёт приблизительное количество рыб в пруду через t лет после 2020 года. Сколько рыб, по оценке, было в пруду в 2020 году?']],
    strategy: 'Переведи календарный год в число лет, прошедших с начала отсчёта.',
    steps: [
      { text: '2020 год — начало отсчёта. Тогда прошло 2020 − 2020 = 0 лет, значит, t = 0.' },
      { text: 'Любое ненулевое число в нулевой степени равно 1. Подставляем t = 0.', formula: equation`P(0)=600${sup(symbols('(1.05)'), symbols('0'))}=600·1=600` },
      { text: 'Ответ C. Число 630 получилось бы через год, а 30 — прирост за этот год. Вариант 570 вычитает этот прирост из начального количества без основания.' },
    ],
  },
  {
    id: 6, difficulty: 'Hard',
    prompt: ['The function ', subscribers, " estimates the number of subscribers to a city's print newspaper t years after 2020. According to the model, by what percent does the number of subscribers decrease each year?"],
    choices: ['36%', '20%', '80%', '25%'],
    answer: 'B',
    vocabulary: [['estimate', 'глаг.', 'оценивать приблизительно'], ['subscriber', 'сущ.', 'подписчик'], ['print newspaper', 'сущ. выражение', 'печатная газета'], ['decrease each year', 'глаг. выражение', 'уменьшаться ежегодно']],
    translation: [['Функция ', subscribers, ' оценивает число подписчиков городской печатной газеты через t лет после 2020 года. На сколько процентов, согласно модели, ежегодно уменьшается число подписчиков?']],
    strategy: 'Перепиши степень с отрицательным показателем. Основание полученной степени покажет, какая доля подписчиков остаётся через год.',
    steps: [
      { text: 'Минус в показателе означает, что основание можно заменить обратным числом и оставить положительный показатель. Обратное к 1,25 равно 0,8.', formula: equation`${sup(symbols('(1.25)'), symbols('−t'))}=${sup(frac(symbols('1'), symbols('1.25')), symbols('t'))}=${sup(symbols('(0.8)'), symbols('t'))}` },
      { text: 'За каждый год число умножается на 0,8: остаётся 80% от числа подписчиков предыдущего года. Уменьшение — оставшаяся до 100% часть.', formula: equation`(1−0.8)·100%=20%` },
      { text: 'Ответ B. 80% — доля, которая остаётся. 25% было бы приростом при множителе 1,25. 36% — спад за два года, потому что 0,8² = 0,64.' },
    ],
  },
  {
    id: 7, difficulty: 'Easy',
    table: {
      text: 'The table shows four values of x and their corresponding values of f(x) and g(x) for the functions f and g.',
      columns: ['x', 'f(x)', 'g(x)'],
      rows: [[0, 5, 5], [1, 15, 15], [2, 25, 45], [3, 35, 135]],
    },
    prompt: 'Which of the following statements is true for the values in the table?',
    choices: [
      'For each increase of 1 in x, f(x) increases by 10 and g(x) is multiplied by 3.',
      'For each increase of 1 in x, both f(x) and g(x) are multiplied by 3.',
      'For each increase of 1 in x, f(x) is multiplied by 3 and g(x) increases by 10.',
      'For each increase of 1 in x, both f(x) and g(x) increase by 10.',
    ],
    answer: 'A',
    vocabulary: [wordsCorresponding, ['for each increase of 1', 'выражение', 'при каждом увеличении на единицу'], ['increases by', 'глаг. выражение', 'увеличивается на'], ['is multiplied by', 'глаг. выражение', 'умножается на']],
    translation: ['В таблице приведены четыре значения x и соответствующие значения f(x) и g(x) для функций f и g.', 'Какое из утверждений верно для значений в таблице?'],
    strategy: 'По каждому столбцу проверь разности и отношения соседних значений. Сравни несколько переходов.',
    steps: [
      { text: 'У f(x) разности одинаковы: 15 − 5 = 10, 25 − 15 = 10, 35 − 25 = 10. На каждом шаге прибавляется 10.' },
      { text: 'У g(x) одинаковы отношения: 15 ÷ 5 = 3, 45 ÷ 15 = 3, 135 ÷ 45 = 3. На каждом шаге значение умножается на 3.' },
      { text: 'Ответ A. Первый переход 5 → 15 одинаков в обоих столбцах, поэтому он сам по себе допускает и +10, и ×3. Уже при переходе от x = 1 к x = 2 видно, что f(x) не утраивается, как в B и C, а g(x) прибавляет 30 вместо 10, как в C и D.' },
    ],
  },
  {
    id: 8, difficulty: 'Easy',
    prompt: ['A designer repeatedly reduces the size of an image on a photocopier. The function ', imageWidth, ' gives the width, in millimeters, of the image after it has been reduced n times. What is the width, in millimeters, of the image after it has been reduced 2 times?'],
    choices: ['192', '128', '384', '144'],
    answer: 'D',
    vocabulary: [['repeatedly', 'нареч.', 'неоднократно'], ['reduce the size', 'глаг. выражение', 'уменьшать размер'], ['width', 'сущ.', 'ширина'], ['n times', 'выражение', 'n раз']],
    translation: [['Дизайнер несколько раз уменьшает изображение на копировальном аппарате. Функция ', imageWidth, ' задаёт ширину изображения в миллиметрах после n уменьшений. Какой будет ширина в миллиметрах после двух уменьшений?']],
    strategy: 'Каждое уменьшение умножает текущую ширину на 0,75. Два уменьшения означают две такие операции.',
    steps: [
      { text: 'Изначальная ширина 256 мм. При каждом уменьшении остаётся 75% от текущей ширины, поскольку множитель равен 0,75.' },
      { text: 'Подставляем n = 2 и умножаем на 0,75 дважды. После первого уменьшения выходит 192 мм, после второго — 144 мм.', formula: equation`w(2)=256·0.75·0.75=192·0.75=144` },
      { text: 'Ответ D. В A посчитано только одно уменьшение. B получилось бы, если бы дважды вычли четверть от исходных 256 мм. Число 384 в C больше исходной ширины, хотя изображение уменьшается.' },
    ],
  },
  {
    id: 9, difficulty: 'Easy',
    prompt: ['The function h is defined by ', cubic, '. What is ', m`h(3)`, '?'],
    choices: ['3', '21', '33', '27'],
    answer: 'B',
    vocabulary: [['function', 'сущ.', 'функция'], ['is defined by', 'глаг. выражение', 'задаётся формулой'], ['h(3)', 'мат. запись', 'значение функции h при x = 3']],
    translation: [['Функция h задана формулой ', cubic, '. Чему равно ', m`h(3)`, '?']],
    strategy: 'При вычислении h(3) замени на 3 каждое вхождение x и соблюдай порядок действий.',
    steps: [
      { text: 'Подставляем 3 и в степень, и в линейное слагаемое.', formula: equation`h(3)=${pow('3', '3')}−2·3` },
      { text: 'Сначала считаем 3³ = 27 и 2 · 3 = 6. Затем вычитаем.', formula: equation`h(3)=27−6=21` },
      { text: 'Ответ B. В A дан аргумент функции, а не её значение. В C 6 прибавлено вместо вычитания. В D пропущено слагаемое −2x.' },
    ],
  },
  {
    id: 10, difficulty: 'Medium',
    prompt: ['A stone is tossed upward from the edge of a cliff and lands in the water below. The function ', stone, ' gives the height, in meters, of the stone above the water t seconds after it is tossed. Which of the following is an equivalent form of the function that displays, as a constant or coefficient, the number of seconds after the stone is tossed that it lands in the water?'],
    choices: [m`h(t)=−5${sup(symbols('(t−2)'), symbols('2'))}+125`, m`h(t)=−5t(t−4)+105`, m`h(t)=−5(t−7)(t+3)`, m`h(t)=−5(t+7)(t−3)`],
    answer: 'C',
    vocabulary: [['is tossed upward', 'глаг. выражение', 'подбрасывают вверх'], ['lands in the water', 'глаг. выражение', 'падает в воду'], ['equivalent form', 'сущ. выражение', 'равносильная форма записи'], ['coefficient', 'сущ.', 'коэффициент']],
    translation: [['Камень подбрасывают вверх с края скалы, и он падает в воду внизу. Функция ', stone, ' задаёт высоту камня над водой в метрах через t секунд после броска. Какая равносильная запись функции показывает число секунд от броска до падения в воду как константу или коэффициент?']],
    strategy: 'Падение в воду соответствует нулевой высоте. В форме произведения нули функции видны сразу по множителям.',
    steps: [
      { text: 'В момент падения h(t) = 0. Выносим −5 за скобки: делим на −5 каждое слагаемое, поэтому 20t превращается в −4t, а 105 — в −21.', formula: equation`h(t)=−5(${tSquared}−4t−21)` },
      { text: 'Для разложения ищем числа с суммой −4 и произведением −21. Подходят −7 и 3.', formula: equation`h(t)=−5(t−7)(t+3)` },
      { text: 'Нули функции — 7 и −3. Падение после броска происходит при t = 7, и число 7 явно стоит в множителе t − 7. Ответ C.' },
      { text: 'A показывает время максимума 2, B тоже равносильна, но её запись не показывает время падения. В D после раскрытия скобок получается −20t вместо +20t.' },
    ],
  },
  {
    id: 11, difficulty: 'Hard',
    prompt: ['The function f is defined by ', squareRootFunction, '. For positive numbers p and q with ', m`p<q`, ', which of the following expressions is equal to the average rate of change of f from ', m`x=p`, ' to ', m`x=q`, '?'],
    choices: [math(frac(symbols('1'), root(symbols('q−p')))), math(frac(symbols('1'), rootSum)), math(rootSum), math(frac(symbols('1'), rootDifference))],
    answer: 'B',
    vocabulary: [['average rate of change', 'сущ. выражение', 'средняя скорость изменения функции'], ['positive numbers', 'сущ. выражение', 'положительные числа'], ['square root', 'сущ. выражение', 'квадратный корень'], ['is equal to', 'выражение', 'равно']],
    translation: [['Функция f задана формулой ', squareRootFunction, '. Пусть p и q — положительные числа и ', m`p<q`, '. Какое выражение равно средней скорости изменения f от ', m`x=p`, ' до ', m`x=q`, '?']],
    strategy: 'Раздели изменение f на изменение x. Затем разложи знаменатель как разность квадратов двух корней.',
    steps: [
      { text: 'Из значения функции в правой точке вычитаем значение в левой. Делим на длину интервала q − p.', formula: equation`${frac(symbols('f(q)−f(p)'), symbols('q−p'))}=${frac(rootDifference, symbols('q−p'))}` },
      { text: 'Записываем q − p как разность квадратов корней из q и p. Разность квадратов равна произведению разности и суммы.', formula: equation`q−p=(${rootDifference})(${rootSum})` },
      { text: 'Так как q > p, разность корней не равна нулю. Сокращаем её сверху и снизу, получаем ответ B.', formula: equation`${frac(rootDifference, expr`(${rootDifference})(${rootSum})`)}=${frac(symbols('1'), rootSum)}` },
      { text: 'В A разность неправильно внесена под один корень. C переворачивает правильную дробь. В D в знаменателе оставлена разность вместо суммы. Для проверки при p = 1 и q = 4 наклон равен (2 − 1)/(4 − 1) = 1/3.' },
    ],
  },
  {
    id: 12, difficulty: 'Hard',
    prompt: ['A ball is thrown upward from a balcony. The function ', balcony, ', where b is a constant, gives the height, in feet, of the ball above the ground t seconds after it is thrown. During its flight, the ball is at a height of 53 feet at exactly two different times, and these two times are 2 seconds apart. How many seconds after the ball is thrown is it first at a height of 53 feet?'],
    choices: ['3', '1', '4', '2'],
    answer: 'B',
    vocabulary: [['during its flight', 'выражение', 'во время полёта'], ['at a height of', 'выражение', 'на высоте'], ['2 seconds apart', 'выражение', 'с разницей в 2 секунды'], ['first', 'нареч.', 'впервые']],
    translation: [['Мяч бросают вверх с балкона. Функция ', balcony, ', где b — постоянная, задаёт высоту мяча над землёй в футах через t секунд после броска. Во время полёта мяч оказывается на высоте 53 футов ровно два раза с разницей в 2 секунды. Через сколько секунд после броска мяч впервые оказывается на высоте 53 футов?']],
    figure: { file: 'balcony-height-crossings.svg', alt: 'Парабола высоты мяча пересекает уровень 53 фута при t = 1 на подъёме и при t = 3 на спуске.', caption: 'Левая точка пересечения показывает, когда мяч впервые достигает 53 футов.' },
    strategy: 'Приравняй высоту к 53, затем воспользуйся произведением корней. Разница между двумя временами уже дана.',
    steps: [
      { text: 'Из условия h(t) = 53 переносим 53 влево, затем делим всё уравнение на −16. Если первое время обозначить через u, второе равно u + 2.', formula: equation`−16${tSquared}+bt−48=0, ${tSquared}−${frac(symbols('b'), symbols('16'))}t+3=0` },
      { text: 'По теореме Виета произведение двух корней равно 3, потому что коэффициент при t² равен 1. Подставляем u и u + 2, переносим 3 влево и раскладываем на множители.', formula: equation`u(u+2)=3, (u−1)(u+3)=0` },
      { text: 'Значение −3 означало бы время до броска. Значит, первое время u = 1, а второе u + 2 = 3. Ответ B. A даёт второй момент, C — сумму моментов, D — разницу между ними.' },
      { text: 'Проверка: сумма корней 1 + 3 = 4 равна b/16, значит, b = 64. При t = 1 и t = 3 функция −16t² + 64t + 5 даёт ровно 53.' },
    ],
  },
  {
    id: 13, difficulty: 'Easy',
    prompt: ['A sheet of paper is 0.1 millimeter thick. Each time the sheet is folded in half, the thickness of the folded stack doubles. The function ', paper, ' gives the thickness, in millimeters, of the stack after n folds. What is the thickness, in millimeters, of the stack after 7 folds?'],
    answer: 12.8,
    vocabulary: [['thickness', 'сущ.', 'толщина'], ['is folded in half', 'глаг. выражение', 'складывается пополам'], ['fold', 'сущ.', 'сгиб, складывание'], ['doubles', 'глаг.', 'удваивается']],
    translation: [['Толщина листа бумаги — 0,1 мм. Каждый раз, когда лист складывают пополам, толщина стопки удваивается. Функция ', paper, ' задаёт толщину стопки в миллиметрах после n складываний. Какова толщина стопки в миллиметрах после семи складываний?']],
    strategy: 'Повторное удвоение описывает степень числа 2. Показатель равен числу складываний.',
    steps: [
      { text: 'Начальная толщина 0,1 мм. Семь складываний означают семь удвоений, поэтому подставляем n = 7.' },
      { text: 'Вычисляем 2⁷ = 128. Затем умножаем на начальную толщину. Умножение на 0,1 сдвигает десятичную запятую на один разряд влево.', formula: equation`T(7)=0.1·${pow('2', '7')}=0.1·128=12.8` },
      { text: 'Проверка: после шести складываний было бы 6,4 мм, ещё одно удвоение даёт 12,8 мм. В поле ответа вводим 12.8.' },
    ],
  },
  {
    id: 14, difficulty: 'Medium',
    prompt: ['The function f is defined by ', inner, ', and the function g is defined by ', outer, '. Which of the following gives all values of x for which ', m`g(x)=20`, '?'],
    choices: [
      [m`x=−4`, ' and ', m`x=4`],
      m`x=4`,
      [m`x=−${root(symbols('33'))}`, ' and ', m`x=${root(symbols('33'))}`],
      [m`x=−${root(symbols('14'))}`, ' and ', m`x=${root(symbols('14'))}`],
    ],
    answer: 'A',
    vocabulary: [['is defined by', 'глаг. выражение', 'задаётся формулой'], ['all values of x', 'сущ. выражение', 'все значения x'], ['for which', 'выражение', 'при которых']],
    translation: [['Функция f задана формулой ', inner, ', а функция g — формулой ', outer, '. Какой вариант содержит все значения x, при которых ', m`g(x)=20`, '?']],
    strategy: 'Сначала найди требуемое значение f(x), затем подставь формулу f и реши уравнение для x.',
    steps: [
      { text: 'Приравниваем g(x) к 20. Прибавляем 8 к обеим частям, затем делим на 4.', formula: equation`4f(x)−8=20, 4f(x)=28, f(x)=7` },
      { text: 'Подставляем f(x) = x² − 9. Прибавляем 9 к обеим частям и берём оба действительных корня.', formula: equation`${xSquared}−9=7, ${xSquared}=16, x=±4` },
      { text: 'При обоих x значение f(x) равно 16 − 9 = 7, а g(x) равно 4 · 7 − 8 = 20. Ответ A. B пропускает −4. Если x² = 33, получается g(x) = 88, а если x² = 14, получается 12, поэтому C и D неверны.' },
    ],
  },
  {
    id: 15, difficulty: 'Hard',
    prompt: ['A biologist grows two cultures of bacteria. The functions ', cultureA, ' and ', cultureB, ', where a and c are positive constants, estimate the number of bacteria in culture A and in culture B, respectively, t hours after the biologist started observing them. According to the functions, the two cultures have the same number of bacteria 24 hours after the biologist started observing them. How many hours after the biologist started observing the cultures will culture A have 8 times as many bacteria as culture B?'],
    answer: 42,
    vocabulary: [['respectively', 'нареч.', 'соответственно'], ['positive constants', 'сущ. выражение', 'положительные постоянные'], ['the same number', 'сущ. выражение', 'одинаковое количество'], ['8 times as many', 'выражение', 'в 8 раз больше']],
    translation: [['Биолог выращивает две культуры бактерий. Функции ', cultureA, ' и ', cultureB, ', где a и c — положительные постоянные, оценивают число бактерий в культурах A и B соответственно через t часов после начала наблюдения. Согласно моделям, через 24 часа после начала наблюдения в обеих культурах одинаковое число бактерий. Через сколько часов после начала наблюдения в культуре A будет в 8 раз больше бактерий, чем в культуре B?']],
    strategy: 'Сравнивай функции через отношение A(t)/B(t). Приведи степени к основанию 2, чтобы из условия равенства найти неизвестный показатель.',
    steps: [
      { text: 'Поскольку 4 = 2² и 16 = 2⁴, у обеих степеней можно сделать основание 2. В отношении множитель a сокращается: a > 0. При делении степеней с одинаковым основанием вычитаем показатели.', formula: equation`${frac(symbols('A(t)'), symbols('B(t)'))}=${sup(symbols('2'), expr`${frac(symbols('2t'), symbols('3'))}−4−${frac(symbols('t'), symbols('c'))}`)}` },
      { text: 'При t = 24 отношение равно 1 = 2⁰. Подставляем 24 и приравниваем показатель к нулю. После упрощения 16 − 4 = 12, поэтому 24/c = 12 и c = 2.', formula: equation`${frac(symbols('2·24'), symbols('3'))}−4−${frac(symbols('24'), symbols('c'))}=0` },
      { text: 'Подставляем c = 2. Разность 2t/3 − t/2 равна t/6, потому что это 4t/6 − 3t/6. Нам нужно отношение 8 = 2³. Приравниваем показатель к 3, прибавляем 4 и умножаем на 6.', formula: equation`${frac(symbols('t'), symbols('6'))}−4=3, ${frac(symbols('t'), symbols('6'))}=7, t=42` },
      { text: 'Проверка: через 24 часа показатель равен 0, а через 42 часа — 3. Между этими моментами 18 часов, а спрашивают время с начала наблюдения. Вводим 42.' },
    ],
  },
];
