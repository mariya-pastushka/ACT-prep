import { symbols, frac, m, equation } from './practice-mathml.js';

export const totalQuestions = 145;

const fraction = (top, bottom) => frac(symbols(top), symbols(bottom));
const equationOne = m`${fraction('3', '5')}x=12`;
const equationTwo = m`${fraction('3x−5', '4')}−${fraction('x+1', '6')}=${fraction('7', '3')}`;
const equationSix = m`9−2x=3x−16`;
const equationEight = m`x−3.5=8.5`;
const distance = m`d=rt`;
const equationEleven = m`${fraction('1', '2')}(ax+6)−2x=7x+b`;
const equationTwelve = m`${fraction('x', '2')}+${fraction('x', '3')}=10`;
const equationThirteen = m`5x+k=3x+20`;
const equationFourteen = m`6x−2(x−c)=5x+3c−8`;
const wordsValue = ['value', 'сущ.', 'значение'];
const wordsEquation = ['equation', 'сущ.', 'уравнение'];
const wordsConstant = ['constant', 'сущ.', 'постоянная величина'];
const wordsSolution = ['solution', 'сущ.', 'решение уравнения'];
const wordsFraction = ['fraction', 'сущ.', 'дробь'];
const wordsDenominator = ['denominator', 'сущ.', 'знаменатель'];

export const questions = [
  {
    id: 1, difficulty: 'Easy',
    prompt: ['If ', equationOne, ', what is the value of x?'],
    choices: ['36', '12', m`${fraction('36', '5')}`, '20'],
    answer: 'D',
    vocabulary: [wordsValue, wordsFraction, ['coefficient', 'сущ.', 'множитель при переменной, коэффициент']],
    translation: [['Если ', equationOne, ', чему равно x?']],
    strategy: 'Чтобы убрать дробный коэффициент при x, умножь обе части на обратную дробь.',
    steps: [
      { text: 'Число 3/5 умножается на x. Обратная дробь — 5/3. Произведение 3/5 и 5/3 равно 1, поэтому слева останется x.' },
      { text: 'Умножаем обе части на 5/3. Справа сначала делим 12 на 3 и затем умножаем на 5.', formula: equation`x=12·${fraction('5', '3')}=4·5=20` },
      { text: 'Проверка: три пятых от 20 равны 12. Ответ D. В C число 12 умножено на сам коэффициент, в B взята правая часть, а 36 из A при подстановке даёт 21,6.' },
    ],
  },
  {
    id: 2, difficulty: 'Medium',
    prompt: ['If ', equationTwo, ', what is the value of x?'],
    answer: 45 / 7,
    answerLabel: '45/7',
    decimalAnswers: [6.428, 6.429],
    vocabulary: [wordsValue, wordsDenominator, ['common multiple', 'сущ. выражение', 'общее кратное']],
    translation: [['Если ', equationTwo, ', чему равно x?']],
    strategy: 'Умножь всё уравнение на 12, наименьшее общее кратное 4, 6 и 3. Сохрани скобки вокруг числителя второй дроби.',
    steps: [
      { text: 'После умножения на 12 первая дробь даёт 3(3x − 5), вторая — 2(x + 1), а правая часть — 4 · 7. Перед второй дробью уже был минус.', formula: equation`3(3x−5)−2(x+1)=28` },
      { text: 'Раскрываем скобки. Множитель −2 умножаем и на x, и на 1, поэтому получаем −2x − 2. Собираем подобные слагаемые.', formula: equation`9x−15−2x−2=28, 7x−17=28` },
      { text: 'Прибавляем 17 к обеим частям и делим на 7. Полученная дробь уже несократима.', formula: equation`7x=45, x=${fraction('45', '7')}` },
      { text: 'Проверка: при подстановке первая дробь равна 25/7, вторая — 26/21. Разность равна (75 − 26)/21 = 7/3. Можно ввести точный ответ 45/7 или десятичное приближение 6.428 либо 6.429.' },
    ],
  },
  {
    id: 3, difficulty: 'Medium',
    prompt: 'A taxi charges a $3.50 base fare plus $2.25 per mile. A ride cost $19.25. How many miles was the ride?',
    choices: ['8', '15.75', '7', '9'],
    answer: 'C',
    vocabulary: [['base fare', 'сущ. выражение', 'фиксированная часть тарифа'], ['per mile', 'выражение', 'за каждую милю'], ['ride', 'сущ.', 'поездка']],
    translation: ['Такси берёт 3,50 доллара по базовому тарифу плюс 2,25 доллара за каждую милю. Поездка стоила 19,25 доллара. Сколько миль проехало такси?'],
    strategy: 'Из общей стоимости вычти фиксированную часть. Остаток раздели на цену одной мили.',
    steps: [
      { text: 'Обозначим длину поездки в милях через x. Плата за расстояние равна 2,25x доллара. К ней один раз прибавляем базовый тариф.', formula: equation`3.50+2.25x=19.25` },
      { text: 'Вычитаем 3,50 из обеих частей. Остаётся 15,75 доллара за мили. Делим на 2,25 доллара за милю, чтобы получить расстояние.', formula: equation`2.25x=15.75, x=${fraction('15.75', '2.25')}=7` },
      { text: 'Проверка: 3,50 + 2,25 · 7 = 19,25 доллара. Ответ C. Число в B — сумма в долларах после вычета тарифа. При 8 или 9 милях поездка стоила бы дороже.' },
    ],
  },
  {
    id: 4, difficulty: 'Hard',
    prompt: "A cyclist rode along a route and then rode back along the same route. The round trip took 4 hours 30 minutes, and the return trip took 30 minutes less than the trip out. The cyclist's average speed on the return trip was what percent greater than her average speed on the trip out?",
    choices: ['20%', '80%', '25%', '125%'],
    answer: 'C',
    vocabulary: [['round trip', 'сущ. выражение', 'поездка туда и обратно'], ['trip out', 'сущ. выражение', 'путь туда'], ['return trip', 'сущ. выражение', 'обратный путь'], ['average speed', 'сущ. выражение', 'средняя скорость'], ['what percent greater', 'выражение', 'на сколько процентов больше']],
    translation: ['Велосипедистка проехала по маршруту и вернулась той же дорогой. Поездка туда и обратно заняла 4 часа 30 минут, причём путь обратно занял на 30 минут меньше, чем путь туда. На сколько процентов её средняя скорость на обратном пути была выше, чем на пути туда?'],
    strategy: 'Сначала найди время каждого пути. Расстояния равны, поэтому для сравнения скоростей достаточно разделить время пути туда на время пути обратно.',
    steps: [
      { text: 'Пусть t — время пути туда в минутах. Обратно велосипедистка ехала t − 30 минут. Вся поездка заняла 270 минут. Складываем времена, прибавляем 30 к обеим частям уравнения и делим на 2.', formula: equation`t+(t−30)=270, 2t=300, t=150` },
      { text: 'Обратно она ехала 120 минут. Пусть d — расстояние в одну сторону. Тогда скорость туда равна d/150, а обратно — d/120. В отношении скоростей расстояние сокращается.', formula: equation`${fraction('d', '120')}÷${fraction('d', '150')}=${fraction('150', '120')}=1.25` },
      { text: 'Обратная скорость составляет 125% от исходной. Чтобы узнать, на сколько процентов она выше, вычитаем 100%. Получаем 25%, ответ C.' },
      { text: 'Варианты A и B используют отношение в обратном направлении: скорость туда составляет 80% от обратной. Вариант D даёт всю обратную скорость в процентах от исходной, включая исходные 100%.' },
    ],
  },
  {
    id: 5, difficulty: 'Medium',
    prompt: 'At the same moment, one survey drone is 12 meters above the ground and rising at a constant rate of 4.5 meters per second, and a second survey drone is 66 meters above the ground and descending at a constant rate of 1.5 meters per second. After how many seconds will the two drones be at the same height above the ground?',
    answer: 9,
    vocabulary: [['at the same moment', 'выражение', 'в один и тот же момент'], ['constant rate', 'сущ. выражение', 'постоянная скорость'], ['rising', 'глаг.', 'поднимается'], ['descending', 'глаг.', 'снижается'], ['at the same height', 'выражение', 'на одной высоте']],
    translation: ['Два дрона проводят съёмку. В один и тот же момент первый находится на высоте 12 метров и поднимается с постоянной скоростью 4,5 метра в секунду, а второй находится на высоте 66 метров и снижается с постоянной скоростью 1,5 метра в секунду. Через сколько секунд оба дрона окажутся на одной высоте над землёй?'],
    figure: { file: 'survey-drone-heights.svg', alt: 'Высота первого дрона растёт от 12 метров, а высота второго снижается от 66 метров. Прямые пересекаются через 9 секунд на высоте 52,5 метра.', caption: 'Пересечение линий показывает момент, когда высоты совпадают.' },
    strategy: 'Запиши высоту каждого дрона через одно и то же время t. Чтобы найти момент, когда высоты совпадут, приравняй выражения.',
    steps: [
      { text: 'Через t секунд первый дрон поднимется на 4,5t метра, поэтому его высота 12 + 4,5t. Второй потеряет 1,5t метра высоты, поэтому его высота 66 − 1,5t.' },
      { text: 'Приравниваем высоты. Прибавляем 1,5t к обеим частям и вычитаем 12. Получаем, что разница высот 54 м сокращается на 6 м каждую секунду.', formula: equation`12+4.5t=66−1.5t, 6t=54, t=9` },
      { text: 'Подставляем 9. Первый дрон будет на высоте 12 + 40,5 = 52,5 м, а второй — на высоте 66 − 13,5 = 52,5 м. Вводим 9.' },
    ],
  },
  {
    id: 6, difficulty: 'Medium',
    prompt: ['If ', equationSix, ', what is the value of x?'],
    choices: ['5', '25', '7', '−5'],
    answer: 'A',
    vocabulary: [wordsValue, wordsEquation, ['like terms', 'сущ. выражение', 'подобные слагаемые']],
    translation: [['Если ', equationSix, ', чему равно x?']],
    strategy: 'Собери слагаемые с x в одной части, а числа — в другой. Каждое действие делай с обеими частями равенства.',
    steps: [
      { text: 'Прибавляем 2x к обеим частям. Слева −2x и +2x сокращаются, справа 3x + 2x дают 5x.', formula: equation`9=5x−16` },
      { text: 'Прибавляем 16 к обеим частям. Затем делим обе части на 5.', formula: equation`25=5x, x=5` },
      { text: 'Проверка: 9 − 2 · 5 = −1 и 3 · 5 − 16 = −1. Ответ A. Число 25 из B получается до деления. При подстановке 7 или −5 левая и правая части различаются.' },
    ],
  },
  {
    id: 7, difficulty: 'Medium',
    prompt: 'A shop buys a ceramic vase from a supplier, increases the price it paid by 30% to set the marked price, and then sells the vase for 20% off the marked price. The selling price is $6 more than the price the shop paid the supplier. What price, in dollars, did the shop pay the supplier for the vase?',
    choices: ['60', '30', '20', '150'],
    answer: 'D',
    vocabulary: [['supplier', 'сущ.', 'поставщик'], ['marked price', 'сущ. выражение', 'цена на ценнике'], ['20% off', 'выражение', 'со скидкой 20%'], ['selling price', 'сущ. выражение', 'фактическая цена продажи']],
    translation: ['Магазин покупает керамическую вазу у поставщика и прибавляет к закупочной цене 30%, чтобы установить цену на ценнике. Затем он продаёт вазу со скидкой 20% от цены на ценнике. Цена продажи на 6 долларов выше закупочной. Сколько долларов магазин заплатил поставщику за вазу?'],
    strategy: 'Наценка и скидка считаются от разных цен. Применяй процентные множители в том порядке, в котором цены меняются.',
    steps: [
      { text: 'Пусть p — закупочная цена. Наценка 30% превращает её в 130% от p, то есть 1,30p. После скидки покупатель платит 80% от этой новой цены.', formula: equation`0.80·1.30p=1.04p` },
      { text: 'По условию цена продажи равна p + 6. Приравниваем и вычитаем p из обеих частей. Разница в 6 долларов соответствует 4% закупочной цены.', formula: equation`1.04p=p+6, 0.04p=6, p=150` },
      { text: 'Проверка: на ценнике 195 долларов, после скидки — 156 долларов. Разница с закупочными 150 долларами равна 6. Ответ D. Если вычесть 20% из 30%, получится ошибочный вариант A, поскольку проценты берутся от разных сумм.' },
    ],
  },
  {
    id: 8, difficulty: 'Easy',
    prompt: ['If ', equationEight, ', what is the value of x?'],
    answer: 12,
    vocabulary: [wordsValue, ['subtract', 'глаг.', 'вычитать'], ['decimal', 'сущ.', 'десятичная дробь']],
    translation: [['Если ', equationEight, ', чему равно x?']],
    strategy: 'Чтобы отменить вычитание 3,5, прибавь 3,5 к обеим частям.',
    steps: [
      { text: 'В левой части от x вычли 3,5. Прибавляем 3,5 слева и справа, сохраняя равенство.', formula: equation`x−3.5+3.5=8.5+3.5` },
      { text: 'Слева остаётся x. Справа складываем 8,5 и 3,5 и получаем 12.', formula: equation`x=12` },
      { text: 'Проверка: 12 − 3,5 = 8,5. Вводим 12.' },
    ],
  },
  {
    id: 9, difficulty: 'Medium',
    prompt: 'A phone repair shop charges a flat $25 diagnostic fee plus $18 for each hour of labor. A repair cost $97 in total. For how many hours of labor was the customer charged?',
    answer: 4,
    vocabulary: [['flat fee', 'сущ. выражение', 'фиксированная плата'], ['diagnostic fee', 'сущ. выражение', 'плата за диагностику'], ['hour of labor', 'сущ. выражение', 'час работы'], ['in total', 'нареч. выражение', 'всего']],
    translation: ['Мастерская по ремонту телефонов берёт фиксированные 25 долларов за диагностику и 18 долларов за каждый час работы. Общая стоимость ремонта составила 97 долларов. Сколько часов работы включили в счёт клиента?'],
    strategy: 'Отдели разовую плату за диагностику от суммы, которую начисляют за часы.',
    steps: [
      { text: 'Пусть h — число оплаченных часов. За работу начисляют 18h долларов, а за диагностику один раз добавляют 25 долларов.', formula: equation`25+18h=97` },
      { text: 'Вычитаем 25 из обеих частей. Получаем 72 доллара за работу. Делим 72 на 18 долларов в час.', formula: equation`18h=72, h=${fraction('72', '18')}=4` },
      { text: 'Проверка: четыре часа стоят 72 доллара, вместе с диагностикой получается 97 долларов. Вводим 4.' },
    ],
  },
  {
    id: 10, difficulty: 'Easy',
    prompt: ['The formula ', distance, ' gives the distance d traveled at rate r for time t. If a train travels 240 miles in 4 hours at a constant rate, what is r, in miles per hour?'],
    choices: ['960', '4', '236', '60'],
    answer: 'D',
    vocabulary: [['distance traveled', 'сущ. выражение', 'пройденное расстояние'], ['constant rate', 'сущ. выражение', 'постоянная скорость'], ['miles per hour', 'выражение', 'миль в час']],
    translation: [['Формула ', distance, ' выражает расстояние d, пройденное со скоростью r за время t. Поезд проезжает 240 миль за 4 часа с постоянной скоростью. Чему равна r в милях в час?']],
    strategy: 'Скорость в милях в час показывает, сколько миль поезд проходит за один час. Раздели общее расстояние на число часов.',
    steps: [
      { text: 'Подставляем расстояние 240 миль вместо d и время 4 часа вместо t.', formula: equation`240=4r` },
      { text: 'Делим обе части на 4. Деление миль на часы даёт мили в час.', formula: equation`r=${fraction('240', '4')}=60` },
      { text: 'Проверка: за четыре часа при скорости 60 миль в час поезд пройдёт 240 миль. Ответ D. В A расстояние умножено на время, B — это время, а C вычитает часы из миль.' },
    ],
  },
  {
    id: 11, difficulty: 'Hard',
    prompt: [equationEleven, '\n\nIn the given equation, a and b are constants. If the equation has no solution, which of the following must be true?'],
    choices: [
      [m`a=10`, ' and ', m`b≠3`],
      [m`a=18`, ' and ', m`b≠3`],
      [m`a=9`, ' and ', m`b≠6`],
      [m`a=18`, ' and ', m`b=3`],
    ],
    answer: 'B',
    vocabulary: [wordsConstant, ['has no solution', 'глаг. выражение', 'не имеет решений'], ['must be true', 'выражение', 'обязательно верно']],
    translation: [[equationEleven, '\n\nВ данном уравнении a и b — постоянные. Какое утверждение обязательно верно, если уравнение не имеет решений?']],
    strategy: 'Приведи уравнение к виду «коэффициент · x = число». Решений нет, если коэффициент равен нулю, а число справа ненулевое.',
    steps: [
      { text: 'Умножаем оба слагаемых в скобках на 1/2. Из обеих частей вычитаем 7x и 3, затем собираем слева все слагаемые с x.', formula: equation`(${fraction('a', '2')}−9)x=b−3` },
      { text: 'Если коэффициент при x ненулевой, можно разделить на него и получить одно решение. Поэтому для отсутствия решений коэффициент должен быть нулём.', formula: equation`${fraction('a', '2')}−9=0, a=18` },
      { text: 'При a = 18 слева получается ноль при любом x. Нужна ненулевая правая часть, поэтому b ≠ 3. Это вариант B. В A и C коэффициент при x ненулевой, а в D выходит 0 = 0 и подходят все x.' },
    ],
  },
  {
    id: 12, difficulty: 'Medium',
    prompt: ['If ', equationTwelve, ', what is the value of x?'],
    choices: ['12', m`${fraction('25', '3')}`, '10', '5'],
    answer: 'A',
    vocabulary: [wordsValue, wordsFraction, ['common denominator', 'сущ. выражение', 'общий знаменатель']],
    translation: [['Если ', equationTwelve, ', чему равно x?']],
    strategy: 'Умножь всё уравнение на общий знаменатель 6, чтобы убрать обе дроби.',
    steps: [
      { text: 'Умножаем каждое слагаемое и правую часть на 6. В первой дроби 6/2 = 3, во второй 6/3 = 2.', formula: equation`3x+2x=60` },
      { text: 'Складываем 3x и 2x. Затем делим обе части на 5.', formula: equation`5x=60, x=12` },
      { text: 'Проверка: 12/2 + 12/3 = 6 + 4 = 10. Ответ A. Вариант C просто повторяет правую часть, а 25/3 и 5 меньше 12 и дают сумму меньше 10.' },
    ],
  },
  {
    id: 13, difficulty: 'Easy',
    prompt: [equationThirteen, '\n\nIn the given equation, k is a constant. The solution to the equation is ', m`x=4`, '. What is the value of k?'],
    answer: 12,
    vocabulary: [wordsConstant, wordsSolution, ['given equation', 'сущ. выражение', 'данное уравнение'], wordsValue],
    translation: [[equationThirteen, '\n\nВ данном уравнении k — постоянная. Решение уравнения — ', m`x=4`, '. Чему равно k?']],
    strategy: 'Если решение x уже дано, подставь его во все слагаемые с x. Тогда неизвестным останется только k.',
    steps: [
      { text: 'Подставляем 4 вместо x с обеих сторон. Слева 5 · 4 = 20, а справа 3 · 4 + 20 = 32.', formula: equation`5·4+k=3·4+20, 20+k=32` },
      { text: 'Вычитаем 20 из обеих частей, чтобы оставить k слева.', formula: equation`k=32−20=12` },
      { text: 'Проверка: при k = 12 и x = 4 левая часть равна 20 + 12 = 32, правая тоже 32. Вводим 12.' },
    ],
  },
  {
    id: 14, difficulty: 'Hard',
    prompt: [equationFourteen, '\nIn the given equation, c is a constant. Which of the following describes all values of c for which the solution to the equation is greater than 2?'],
    choices: [m`c<6`, m`c<${fraction('6', '5')}`, m`c>10`, m`c>6`],
    answer: 'A',
    vocabulary: [wordsConstant, wordsSolution, ['all values of c', 'сущ. выражение', 'все значения c'], ['greater than', 'выражение', 'строго больше']],
    translation: [[equationFourteen, '\nВ данном уравнении c — постоянная. Какой вариант описывает все значения c, при которых решение уравнения больше 2?']],
    strategy: 'Вырази решение x через c. Затем подставь найденное выражение в неравенство x > 2.',
    steps: [
      { text: 'Умножаем −2 на оба члена в скобках. Получаем −2x + 2c. Собираем подобные слагаемые слева.', formula: equation`4x+2c=5x+3c−8` },
      { text: 'Вычитаем 4x и 3c из обеих частей. Получаем −c = x − 8. Прибавляем 8, чтобы выразить x.', formula: equation`x=8−c` },
      { text: 'Требуем, чтобы 8 − c было больше 2. Прибавляем c к обеим частям и вычитаем 2. Получаем строгое ограничение.', formula: equation`8−c>2, 8>2+c, c<6` },
      { text: 'Ответ A. При c = 6 получается ровно 2, поэтому граница не входит. При c = 5 получается 3, так что B ошибочно исключает допустимое значение. В C и D значения c больше 6 дают x меньше 2.' },
    ],
  },
  {
    id: 15, difficulty: 'Hard',
    prompt: "A salesperson's monthly pay is a base salary of $1,800 plus a commission of 6% of the amount by which the salesperson's monthly sales exceed $10,000. In one month, the salesperson's sales were more than $10,000, and the salesperson's pay was equal to 8% of the sales. What was the amount, in dollars, of the salesperson's sales that month?",
    choices: ['90,000', '60,000', '4,800', '50,000'],
    answer: 'B',
    vocabulary: [['monthly pay', 'сущ. выражение', 'оплата за месяц'], ['base salary', 'сущ. выражение', 'фиксированный оклад'], ['commission', 'сущ.', 'комиссионное вознаграждение'], ['exceed', 'глаг.', 'превышать'], ['sales', 'сущ.', 'сумма продаж, выручка']],
    translation: ['Месячная оплата продавца состоит из оклада 1 800 долларов и комиссии в размере 6% от суммы, на которую продажи за месяц превышают 10 000 долларов. В одном месяце продажи превысили 10 000 долларов, а оплата продавца составила 8% от всей суммы продаж. Какой была сумма продаж в этом месяце в долларах?'],
    strategy: 'Подпиши, от какой суммы считаются каждые проценты. Комиссия начисляется только на превышение порога, а 8% берутся от всех продаж.',
    steps: [
      { text: 'Пусть s — сумма продаж. Часть сверх порога равна s − 10 000, поэтому комиссия равна 0,06(s − 10 000). Прибавляем оклад 1 800. По условию вся оплата равна 0,08s.', formula: equation`1800+0.06(s−10000)=0.08s` },
      { text: 'Раскрываем скобки. Произведение 0,06 · 10 000 равно 600. Вычитаем 0,06s из обеих частей и делим оставшиеся 1 200 на 0,02.', formula: equation`1200+0.06s=0.08s, 1200=0.02s, s=60000` },
      { text: 'Проверка: превышение порога равно 50 000 долларов. Комиссия составляет 3 000, а вместе с окладом выходит 4 800 долларов, ровно 8% от 60 000. Ответ B.' },
      { text: 'Вариант A получается, если ошибочно начислить 6% на всю сумму. В C указана зарплата, а в D — только часть продаж сверх порога.' },
    ],
  },
];
