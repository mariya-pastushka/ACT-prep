export const totalQuestions = 64;

const math = (expression) => `<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow>${expression}</mrow></math>`;
const fraction = (top, bottom) => `<mfrac><mrow>${top}</mrow><mrow>${bottom}</mrow></mfrac>`;
const n = (value) => `<mn>${value}</mn>`;
const v = (value) => `<mi>${value}</mi>`;
const op = (value) => `<mo>${value}</mo>`;

export const questions = [
  {
    id: 1,
    difficulty: 'Medium',
    prompt: 'Triangle ABC is similar to triangle DEF. AB = 8 corresponds to DE = 12, and AC = 10. What is the length of DF?',
    choices: ['10', { numerator: '20', denominator: '3' }, '14', '15'],
    answer: 'D',
    strategy: 'У подобных треугольников соответствующие стороны меняются в одном и том же отношении. Сначала подпиши, какую фигуру увеличиваешь.',
    steps: [
      { text: 'В записи ABC ∼ DEF вершина A соответствует D, а C соответствует F. Значит, нужная сторона DF соответствует AC.' },
      { text: 'Коэффициент перехода из ABC в DEF равен длине новой стороны, делённой на длину старой.', formula: math(`${v('k')}${op('=')}${fraction(v('DE'), v('AB'))}${op('=')}${fraction(n(12), n(8))}${op('=')}${fraction(n(3), n(2))}`) },
      { text: 'Умножаем AC на этот коэффициент и получаем DF.', formula: math(`${v('DF')}${op('=')}${n(10)}${op('·')}${fraction(n(3), n(2))}${op('=')}${n(15)}`) },
      { text: 'Проверка: коэффициент 1,5 больше единицы, поэтому DF должна быть длиннее AC. Число 15 подходит. Ответ D.' },
    ],
  },
  {
    id: 2,
    difficulty: 'Medium',
    prompt: 'Two sides of a triangle have lengths 5 and 12. If the length of the third side is an integer, what is the greatest possible length of the third side?',
    answer: 16,
    strategy: 'По неравенству треугольника длина третьей стороны лежит строго между разностью и суммой двух известных сторон.',
    steps: [
      { text: 'Пусть третья сторона равна x. Нижняя граница получается из разности 12 − 5, верхняя — из суммы 12 + 5.', formula: '12 − 5 < x < 12 + 5, то есть 7 < x < 17.' },
      { text: 'Нужно наибольшее целое число строго меньше 17. Это 16.' },
      { text: 'Проверка: 5 + 12 = 17 > 16, а 5 + 16 = 21 > 12. При x = 17 стороны легли бы на одну прямую, поэтому 17 исключаем.' },
    ],
  },
  {
    id: 3,
    difficulty: 'Medium',
    prompt: 'Two parallel lines are cut by a transversal. Two same-side interior angles formed have measures y° and 40°. If y = 3x + 5, what is the value of x?',
    answer: 45,
    figure: { file: 'same-side-angles.svg', alt: 'Между двумя параллельными прямыми слева от секущей отмечены углы y° и 40°.', caption: 'Оба угла лежат между параллельными прямыми и с одной стороны от секущей.' },
    strategy: 'Сумма внутренних односторонних углов при параллельных прямых равна 180°. На схеме ищи углы между прямыми и по одну сторону от секущей.',
    steps: [
      { text: 'Находим величину y.', formula: 'y + 40 = 180 → y = 140.' },
      { text: 'Подставляем 140 вместо y. Вычитаем 5 из обеих частей и делим обе части на 3.', formula: '3x + 5 = 140 → 3x = 135 → x = 45.' },
      { text: 'Проверка: при x = 45 получаем y = 3 · 45 + 5 = 140. Вместе с 40° это ровно 180°. Вводим 45, потому что спросили x.' },
    ],
  },
  {
    id: 4,
    difficulty: 'Medium',
    prompt: 'In triangle PQR, the measure of angle Q is 20° greater than the measure of angle P, and the measure of angle R is 3 times the measure of angle P. What is the measure, in degrees, of angle R?',
    answer: 96,
    strategy: 'Вырази все три угла через один и тот же неизвестный угол. Затем используй сумму углов треугольника.',
    steps: [
      { text: 'Пусть угол P равен x°. Тогда «20° greater» (на 20° больше) означает x + 20 для Q, а «3 times» (в 3 раза) означает 3x для R.' },
      { text: 'Складываем три угла. Приводим подобные слагаемые, вычитаем 20 и делим на 5.', formula: 'x + (x + 20) + 3x = 180 → 5x + 20 = 180 → 5x = 160 → x = 32.' },
      { text: 'Число 32 — величина P. Нас спрашивают про R, поэтому умножаем её на 3.', formula: '∠R = 3 · 32° = 96°.' },
      { text: 'Проверка: Q = 52°, P = 32°, R = 96°. В сумме 180°. В поле ответа вводим 96.' },
    ],
  },
  {
    id: 5,
    difficulty: 'Easy',
    prompt: 'What is the sum of the interior angles of a quadrilateral?',
    choices: ['180°', '360°', '90°', '540°'],
    answer: 'B',
    figure: { file: 'quadrilateral-diagonal.svg', alt: 'Диагональ AC делит четырёхугольник ABCD на два треугольника.', caption: 'Углы двух треугольников вместе составляют внутренние углы четырёхугольника.' },
    strategy: 'Чтобы найти сумму внутренних углов, разбей фигуру на треугольники. У каждого треугольника сумма углов равна 180°.',
    steps: [
      { text: 'Проведи диагональ между противоположными вершинами. Она разделит четырёхугольник на два треугольника. В вершинах диагонали два кусочка угла вместе дают исходный угол.' },
      { text: 'Складываем суммы углов двух треугольников.', formula: '180° + 180° = 360°.' },
      { text: 'Проверка на прямоугольнике: у него четыре угла по 90°, их сумма также равна 360°. Ответ B.' },
    ],
  },
  {
    id: 6,
    difficulty: 'Hard',
    prompt: 'Each interior angle of a convex polygon measures either 135° or 150°. The polygon has at least one interior angle of each measure, and it has more interior angles that measure 150° than interior angles that measure 135°. What is the sum of all possible values of the number of sides of the polygon?',
    answer: 21,
    strategy: 'При обходе выпуклого многоугольника внешний угол равен 180° минус внутренний. За один обход направление поворачивается в сумме на 360°.',
    steps: [
      { text: 'Пусть a — число углов по 135°, b — число углов по 150°. Из условия a ≥ 1, b ≥ 1 и b > a. Число сторон равно a + b.' },
      { text: 'Соответствующие внешние углы равны 45° и 30°. Складываем их и делим уравнение на 15.', formula: '45a + 30b = 360 → 3a + 2b = 24.' },
      { text: 'Числа 24 и 2b чётные, значит, 3a тоже чётное. Поэтому a чётное. Из b > a получаем 24 = 3a + 2b > 3a + 2a = 5a. Значит, a < 4,8, и остаются только a = 2 и a = 4.' },
      { text: 'При a = 2 получаем 6 + 2b = 24, откуда b = 9 и сторон 11. При a = 4 получаем 12 + 2b = 24, откуда b = 6 и сторон 10. В обоих случаях b > a и углы обоих видов присутствуют.' },
      { text: 'Нужна сумма возможных чисел сторон, поэтому складываем 11 и 10.', formula: '11 + 10 = 21.' },
    ],
  },
  {
    id: 7,
    difficulty: 'Hard',
    prompt: 'In triangle ABC, point D lies on side AB, point E lies on side AC, and point F lies on side BC such that segment DE is parallel to side BC and segment EF is parallel to side AB. The length of AB is 20, the length of DE is 6, and the length of EF is 12. What is the length of BC?',
    choices: ['15', '10', '30', '18'],
    answer: 'A',
    figure: { file: 'triangle-parallel-segments.svg', alt: 'В треугольнике ABC отрезок DE параллелен BC, EF параллелен AB. Четырёхугольник DBFE выделен.', caption: 'DE и BF параллельны. DB и EF тоже параллельны, поэтому DBFE — параллелограмм.' },
    strategy: 'Если в условии две пары параллельных отрезков, поищи параллелограмм. Затем свяжи найденную длину с подобием треугольников.',
    steps: [
      { text: 'У четырёхугольника DBFE противоположные стороны попарно параллельны. Значит, это параллелограмм, и DB = EF = 12.' },
      { text: 'Точка D лежит на AB, поэтому из всей стороны AB вычитаем DB и получаем AD.', formula: 'AD = AB − DB = 20 − 12 = 8.' },
      { text: 'Треугольники ADE и ABC подобны. У них общий угол A, а параллельность DE и BC даёт равные соответствующие углы. AD соответствует AB, а DE — BC.' },
      { text: 'Отношение меньшей стороны к большей одинаково для обеих пар. Подставляем известные длины.', formula: math(`${fraction(v('AD'), v('AB'))}${op('=')}${fraction(v('DE'), v('BC'))}${op('⇒')}${fraction(n(8), n(20))}${op('=')}${fraction(n(6), v('BC'))}`) },
      { text: 'Умножаем обе части на 20 · BC, чтобы убрать знаменатели. Затем делим на 8.', formula: '8 · BC = 20 · 6 = 120 → BC = 15.' },
      { text: 'Проверка: 8/20 и 6/15 равны 0,4. Ответ A.' },
    ],
  },
  {
    id: 8,
    difficulty: 'Hard',
    prompt: 'Two triangular flags are similar. The longest side of the smaller flag is 12 inches, and the longest side of the larger flag is 20 inches. The sum of the areas of the two flags is 136 square inches. What is the area, in square inches, of the larger flag?',
    answer: 100,
    strategy: 'У подобных фигур площадь меняется как квадрат коэффициента длин: и основание, и высота треугольника масштабируются одинаково.',
    steps: [
      { text: 'Сравниваем соответствующие стороны от меньшего флага к большему. Коэффициент длин равен 20/12 = 5/3.' },
      { text: 'Возводим коэффициент в квадрат. Тогда площади меньшего и большего флагов относятся как 9 к 25.', formula: math(`<msup><mrow>${op('(')}${fraction(n(5), n(3))}${op(')')}</mrow>${n(2)}</msup>${op('=')}${fraction(n(25), n(9))}`) },
      { text: 'Вместе площади составляют 9 + 25 = 34 равные доли. Делим 136 на 34 и получаем 4 квадратных дюйма на долю.' },
      { text: 'На больший флаг приходится 25 долей. Меньший занимает 9 · 4 = 36, поэтому проверка даёт 36 + 100 = 136.', formula: '25 · 4 = 100 квадратных дюймов.' },
    ],
  },
  {
    id: 9,
    difficulty: 'Medium',
    prompt: 'Two parallel lines are cut by a transversal, forming an angle of 72°. What is the measure of the alternate interior angle?',
    choices: ['108°', '72°', '18°', '144°'],
    answer: 'B',
    figure: { file: 'alternate-interior-angles.svg', alt: 'Два внутренних угла между параллельными прямыми по разным сторонам секущей подписаны 72° и x°.', caption: 'Накрест лежащие углы находятся внутри полосы между прямыми и по разные стороны от секущей.' },
    strategy: 'При параллельных прямых внутренние накрест лежащие углы равны. Слово «alternate» (по разные стороны) помогает отличить их от внутренних односторонних.',
    steps: [
      { text: 'Ищем второй угол внутри полосы между параллельными прямыми. Он лежит у другого пересечения и по другую сторону секущей.' },
      { text: 'Применяем равенство накрест лежащих углов. Следовательно, x = 72° и верен вариант B.' },
      { text: 'Для проверки различи две пары. Число 108° получается из 180° − 72° для угла, который дополняет 72° до развёрнутого. У искомого угла мера та же, что у 72°.' },
    ],
  },
  {
    id: 10,
    difficulty: 'Easy',
    prompt: 'Two angles are supplementary. One of the angles measures 115°. What is the measure, in degrees, of the other angle?',
    answer: 65,
    strategy: '«Supplementary angles» (углы, сумма которых равна 180°) вместе дают развёрнутый угол. «Complementary angles» (углы, сумма которых равна 90°) — другая пара.',
    steps: [
      { text: 'Обозначаем неизвестный угол через x°. Вместе с известным углом он даёт 180°.', formula: '115 + x = 180.' },
      { text: 'Вычитаем 115 из обеих частей.', formula: 'x = 180 − 115 = 65.' },
      { text: 'Проверка: 115° + 65° = 180°. В поле вводим 65 без знака градуса.' },
    ],
  },
];
