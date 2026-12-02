import { symbols, frac, m, equation } from './practice-mathml.js';

export const totalQuestions = 136;

const fraction = (top, bottom) => frac(symbols(top), symbols(bottom));
const ticketCost = m`C(n)=12n+30`;
const conditionSeven = m`f(5)=2f(2)`;
const graphF = m`y=f(x)`;
const graphG = m`y=g(x)`;
const graphTriple = m`y=3f(x)`;
const graphShifted = m`y=f(x+4)`;
const definitionF = m`f(x)=ax+b`;
const definitionG = m`g(x)=bx+a`;
const definitionNine = m`f(x)=12x+6`;
const temperature = m`T(m)=−6+1.2(m−5)`;
const minuteRange = m`0≤m≤20`;
const wordsLinear = ['linear function', 'сущ. выражение', 'линейная функция'];
const wordsSlope = ['slope', 'сущ.', 'угловой коэффициент, наклон'];
const wordsValue = ['value', 'сущ.', 'значение'];
const wordsTotalCost = ['total cost', 'сущ. выражение', 'общая стоимость'];
const wordsDefined = ['defined by', 'глаг. выражение', 'задаётся формулой'];

export const questions = [
  {
    id: 1, difficulty: 'Easy',
    prompt: 'A community garden charges a one-time registration fee of $18 plus $7 per month to rent a plot. Which function C gives the total cost, in dollars, of registering and renting a plot for m months?',
    choices: [m`C(m)=7m+126`, m`C(m)=7m+18`, m`C(m)=25m`, m`C(m)=18m+7`],
    answer: 'B',
    vocabulary: [['one-time registration fee', 'сущ. выражение', 'разовый регистрационный взнос'], ['per month', 'выражение', 'за месяц'], ['rent a plot', 'глаг. выражение', 'арендовать участок'], wordsTotalCost],
    translation: ['Общественный сад взимает разовый регистрационный взнос в размере 18 долларов и 7 долларов за каждый месяц аренды участка. Какая функция C задаёт общую стоимость регистрации и аренды участка на m месяцев в долларах?'],
    strategy: 'В общей стоимости отдели разовый платёж от суммы, которая растёт с каждым месяцем.',
    steps: [
      { text: 'За один месяц аренды платят 7 долларов. За m месяцев аренда стоит 7m долларов.' },
      { text: 'Регистрационный взнос 18 долларов платят один раз. Прибавляем его к стоимости аренды.', formula: equation`C(m)=7m+18` },
      { text: 'Ответ B. При m = 2 регистрация и аренда стоят 18 + 7 + 7 = 32 доллара. В A указан неверный взнос 126, в C взнос начисляется каждый месяц, а в D разовая и ежемесячная суммы поменялись местами.' },
    ],
  },
  {
    id: 2, difficulty: 'Medium',
    table: { text: 'The table shows values of a linear function h.', columns: ['x', 'h(x)'], rows: [[0, 9], [2, 3], [4, -3]] },
    prompt: ['What is the value of ', m`h(6)`, '?'],
    choices: ['−6', '0', '−9', '−12'],
    answer: 'C',
    vocabulary: [wordsLinear, wordsValue, ['table', 'сущ.', 'таблица'], ['h(6)', 'мат. запись', 'значение h при x = 6']],
    translation: ['В таблице приведены значения линейной функции h.', ['Чему равно ', m`h(6)`, '?']],
    strategy: 'У линейной функции одинаковые шаги по x дают одинаковые изменения значения функции.',
    steps: [
      { text: 'При переходе от x = 0 к x = 2 значение падает с 9 до 3, то есть на 6. При переходе от x = 2 к x = 4 оно снова падает на 6, с 3 до −3.' },
      { text: 'От x = 4 до x = 6 такой же шаг в 2 единицы. Вычитаем ещё 6 из h(4).', formula: equation`h(6)=h(4)−6=−3−6=−9` },
      { text: 'Ответ C. Проверка через формулу: наклон равен −6/2 = −3, а h(0) = 9, поэтому h(x) = 9 − 3x и h(6) = −9. В A указано изменение за шаг. В B и D получился бы другой наклон.' },
    ],
  },
  {
    id: 3, difficulty: 'Easy',
    prompt: ['The function C defined by ', ticketCost, ' gives the total cost, in dollars, of buying n tickets to a concert online, including a one-time service fee. What is the best interpretation of 12 in this context?'],
    choices: ['The one-time service fee is $12.', 'A person can buy at most 12 tickets.', 'The cost of each ticket is $12.', 'The total cost of 12 tickets is $30.'],
    answer: 'C',
    vocabulary: [wordsTotalCost, ['one-time service fee', 'сущ. выражение', 'разовый сервисный сбор'], ['interpretation', 'сущ.', 'толкование, смысл'], ['at most', 'выражение', 'не более']],
    translation: [['Функция ', ticketCost, ' задаёт общую стоимость покупки n билетов на концерт онлайн в долларах, включая разовый сервисный сбор. Как лучше всего объяснить смысл числа 12 в этой ситуации?']],
    strategy: 'Коэффициент при числе билетов показывает, на сколько вырастет стоимость, если купить ещё один билет.',
    steps: [
      { text: 'Разовый сбор уже виден в формуле как постоянные 30 долларов. Часть 12n зависит от числа билетов.' },
      { text: 'Например, при одном билете общая стоимость равна 42 долларам, при двух — 54. Сбор в обоих случаях одинаков, поэтому разница и есть цена дополнительного билета.', formula: equation`C(2)−C(1)=54−42=12` },
      { text: 'Каждый билет стоит 12 долларов, ответ C. В A перепутаны сбор и цена билета. Ограничения в 12 билетов нет в условии, а при n = 12 полная цена составляет 174 доллара, поэтому B и D не подходят.' },
    ],
  },
  {
    id: 4, difficulty: 'Easy',
    prompt: "At noon, a phone's battery is charged to 92% of its capacity. The charge then decreases at a constant rate of 4 percentage points per hour. Which function B gives the battery's charge, as a percent of its capacity, h hours after noon?",
    choices: [m`B(h)=92+4h`, m`B(h)=92−4h`, m`B(h)=92h−4`, m`B(h)=88−4h`],
    answer: 'B',
    vocabulary: [['capacity', 'сущ.', 'ёмкость'], ['decreases', 'глаг.', 'уменьшается'], ['constant rate', 'сущ. выражение', 'постоянная скорость изменения'], ['percentage points', 'сущ. выражение', 'процентные пункты']],
    translation: ['В полдень аккумулятор телефона заряжен на 92% от своей ёмкости. Затем заряд убывает с постоянной скоростью 4 процентных пункта в час. Какая функция B задаёт заряд в процентах от ёмкости через h часов после полудня?'],
    strategy: 'Возьми начальный заряд и вычти 4 процентных пункта за каждый прошедший час.',
    steps: [
      { text: 'В полдень h = 0 и заряд равен 92%. Это начальное значение, поэтому в формуле свободный член равен 92.' },
      { text: 'Четыре процентных пункта — это прямое вычитание числа 4 из показания в процентах. За h часов вычитаем 4h.', formula: equation`B(h)=92−4h` },
      { text: 'Ответ B. Через час получаем 88%. В A заряд увеличивается, в C начальный заряд равен −4%, а D ошибочно начинает отсчёт с 88%.' },
    ],
  },
  {
    id: 5, difficulty: 'Medium',
    prompt: 'For a linear function f, f(x) increases by 12 when x increases by 4. By how much does f(x) increase when x increases by 10?',
    choices: ['18', '30', m`${fraction('10', '3')}`, '12'],
    answer: 'B',
    vocabulary: [wordsLinear, ['increases by', 'глаг. выражение', 'увеличивается на'], ['by how much', 'выражение', 'на сколько']],
    translation: ['Для линейной функции f значение f(x) увеличивается на 12, когда x увеличивается на 4. На сколько увеличится f(x), если x увеличится на 10?'],
    strategy: 'Найди прирост функции на одну единицу x. Затем умножь его на размер нового шага.',
    steps: [
      { text: 'На 4 единицы изменения x приходится прирост 12. Делим 12 на 4 и получаем 3 единицы прироста функции на единицу x.', formula: equation`${fraction('12', '4')}=3` },
      { text: 'При изменении x на 10 прирост функции составит 3 · 10 = 30. Ответ B.' },
      { text: 'Проверка: шаг 10 в 2,5 раза больше шага 4, поэтому прирост в 2,5 раза больше 12. В A указано увеличение прироста относительно исходного, в C 10 поделили на наклон, а в D оставили прежний прирост.' },
    ],
  },
  {
    id: 6, difficulty: 'Easy',
    prompt: "When a plant is first measured, it is 6 centimeters tall. The plant's height then increases by 1.5 centimeters each week. Which function h gives the plant's height, in centimeters, w weeks after it is first measured?",
    choices: [m`h(w)=7.5w`, m`h(w)=6+1.5w`, m`h(w)=6−1.5w`, m`h(w)=1.5+6w`],
    answer: 'B',
    vocabulary: [['is first measured', 'глаг. выражение', 'измеряют впервые'], ['height', 'сущ.', 'высота'], ['each week', 'выражение', 'каждую неделю']],
    translation: ['При первом измерении высота растения составляет 6 сантиметров. Затем растение вырастает на 1,5 сантиметра каждую неделю. Какая функция h задаёт высоту растения в сантиметрах через w недель после первого измерения?'],
    strategy: 'Начальная высота видна при w = 0, а еженедельный прирост становится коэффициентом при w.',
    steps: [
      { text: 'В момент первого измерения w = 0. Растение уже имеет высоту 6 см, поэтому начинаем с числа 6.' },
      { text: 'За w недель добавится по 1,5 см за неделю, всего 1,5w см. Прибавляем этот прирост к начальным 6 см.', formula: equation`h(w)=6+1.5w` },
      { text: 'Ответ B. Через две недели высота составит 9 см. В A высота в начале нулевая, в C растение уменьшается, а в D начальная высота и прирост поменялись местами.' },
    ],
  },
  {
    id: 7, difficulty: 'Hard',
    prompt: ['The function f is linear and is not constant, and ', conditionSeven, '. Which of the following must be true?'],
    choices: [
      ['The slope of the graph of ', graphF, ' in the xy-plane is 2.'],
      ['The graph of ', graphF, ' in the xy-plane passes through the point ', m`(−1,0)`, '.'],
      ['The graph of ', graphF, ' in the xy-plane passes through the point ', m`(1,0)`, '.'],
      ['The graph of ', graphF, ' in the xy-plane passes through the point ', m`(0,0)`, '.'],
    ],
    answer: 'B',
    vocabulary: [wordsLinear, ['is not constant', 'выражение', 'не является постоянной'], ['must be true', 'выражение', 'обязательно верно'], wordsSlope, ['passes through', 'глаг. выражение', 'проходит через']],
    translation: [['Функция f линейная и непостоянная, причём ', conditionSeven, '. Какое из утверждений обязательно верно?']],
    strategy: 'Подставь общий вид линейной функции в условие. Связь между коэффициентами подскажет, при каком x функция равна нулю.',
    steps: [
      { text: 'Записываем f(x) = mx + b. Поскольку функция непостоянная, m ≠ 0. Подставляем x = 5 и x = 2.', formula: equation`5m+b=2(2m+b)` },
      { text: 'Раскрываем скобки и вычитаем 4m и b из обеих частей. Получаем m = b, поэтому f(x) = m(x + 1).', formula: equation`5m+b=4m+2b, m=b` },
      { text: 'При x = −1 скобка равна нулю, значит, прямая проходит через (−1, 0). Ответ B. При x = 1 и x = 0 значения 2m и m ненулевые, поэтому C и D не подходят. Наклон m может быть, например, 1, так что A не обязательно верен.' },
      { text: 'Проверка: в найденном виде f(5) = 6m и f(2) = 3m. Первое значение действительно вдвое больше второго.' },
    ],
  },
  {
    id: 8, difficulty: 'Medium',
    prompt: ['The functions f and g are defined by ', definitionF, ' and ', definitionG, ', where a and b are different constants. The graphs of ', graphF, ' and ', graphG, ' in the xy-plane intersect at the point ', m`(p,q)`, '. If ', m`f(4)=23`, ' and ', m`g(2)=11`, ', what is the value of q?'],
    answer: 8,
    vocabulary: [wordsDefined, ['different constants', 'сущ. выражение', 'различные постоянные'], ['intersect', 'глаг.', 'пересекаются'], ['xy-plane', 'сущ.', 'координатная плоскость']],
    translation: [['Функции f и g заданы формулами ', definitionF, ' и ', definitionG, ', где a и b — различные постоянные. Графики ', graphF, ' и ', graphG, ' на координатной плоскости пересекаются в точке ', m`(p,q)`, '. Если ', m`f(4)=23`, ' и ', m`g(2)=11`, ', чему равно q?']],
    strategy: 'Приравняй функции, чтобы найти x точки пересечения. Затем используй два заданных значения функций для расчёта её y.',
    steps: [
      { text: 'В точке пересечения обе функции дают одно значение. Из равенства ax + b = bx + a вычитаем bx и b. Можно разделить на a − b, потому что эти коэффициенты различны.', formula: equation`(a−b)x=a−b, x=1` },
      { text: 'Из двух данных получаем 4a + b = 23 и a + 2b = 11. Из первого выражаем b, подставляем во второе и раскрываем скобки.', formula: equation`b=23−4a, a+2(23−4a)=11, −7a=−35` },
      { text: 'Делим на −7 и получаем a = 5. Тогда b = 23 − 4 · 5 = 3. Искомая ордината q — значение любой из функций при x = 1.', formula: equation`q=f(1)=5+3=8` },
      { text: 'Проверка: g(1) = 3 + 5 = 8, обе прямые проходят через (1, 8). Вводим 8.' },
    ],
  },
  {
    id: 9, difficulty: 'Easy',
    prompt: ['The function f is defined by ', definitionNine, '. If ', m`f(a)=90`, ', what is the value of a?'],
    choices: [m`${fraction('15', '2')}`, '84', '7', '8'],
    answer: 'C',
    vocabulary: [wordsDefined, wordsValue, ['f(a)', 'мат. запись', 'значение функции f при аргументе a']],
    translation: [['Функция f задана формулой ', definitionNine, '. Если ', m`f(a)=90`, ', чему равно a?']],
    strategy: 'В записи f(a) аргумент a подставляют вместо x. Приравняй полученное выражение к 90.',
    steps: [
      { text: 'Заменяем x на a в формуле. По условию результат равен 90.', formula: equation`12a+6=90` },
      { text: 'Вычитаем 6 из обеих частей, затем делим обе части на 12.', formula: equation`12a=84, a=7` },
      { text: 'Проверка: 12 · 7 + 6 = 90. Ответ C. В A делят 90 на 12, забывая про +6. В B ещё не выполнено деление, а D получается, если вместо вычитания прибавить 6 к 90.' },
    ],
  },
  {
    id: 10, difficulty: 'Medium',
    prompt: ['The linear function f has ', m`f(2)=7`, ' and ', m`f(10)=31`, '. What is the value of ', m`f(0)`, '?'],
    answer: 1,
    vocabulary: [wordsLinear, wordsValue, ['f(0)', 'мат. запись', 'значение функции f при x = 0']],
    translation: [['Для линейной функции f известны ', m`f(2)=7`, ' и ', m`f(10)=31`, '. Чему равно ', m`f(0)`, '?']],
    strategy: 'Два известных значения дают наклон. От x = 2 до x = 0 нужно пройти две единицы назад с тем же наклоном.',
    steps: [
      { text: 'От x = 2 до x = 10 аргумент увеличивается на 8, а значение функции на 31 − 7 = 24. Наклон равен 3.', formula: equation`${fraction('31−7', '10−2')}=${fraction('24', '8')}=3` },
      { text: 'При переходе от 2 к 0 аргумент уменьшается на 2, поэтому значение уменьшается на 2 · 3 = 6.', formula: equation`f(0)=7−6=1` },
      { text: 'Проверка: функция f(x) = 3x + 1 даёт 7 при x = 2 и 31 при x = 10. Вводим 1.' },
    ],
  },
  {
    id: 11, difficulty: 'Easy',
    prompt: ['A soil core is taken from a deep freezer and left to warm in a lab. The function T defined by ', temperature, ' models the temperature, in degrees Celsius, of the core m minutes after it is taken from the freezer, where ', minuteRange, '. According to the model, what was the temperature, in degrees Celsius, of the core at the moment it was taken from the freezer?'],
    choices: ['−11', '−6', '−12', '0'],
    answer: 'C',
    vocabulary: [['soil core', 'сущ. выражение', 'образец почвы, грунтовый керн'], ['models the temperature', 'глаг. выражение', 'описывает температуру'], ['degrees Celsius', 'сущ. выражение', 'градусы Цельсия'], ['at the moment', 'выражение', 'в тот самый момент']],
    translation: [['Образец почвы достают из морозильной камеры и оставляют нагреваться в лаборатории. Функция ', temperature, ' описывает температуру образца в градусах Цельсия через m минут после извлечения, где ', minuteRange, '. Какой была температура образца, согласно модели, в момент, когда его достали из морозильной камеры?']],
    strategy: 'Определи время по словам «в момент». В формуле отдельно посчитай выражение в скобках.',
    steps: [
      { text: 'В момент извлечения не прошло ни одной минуты, поэтому m = 0. Число 5 внутри скобок относится к формуле и не меняет начало отсчёта времени.' },
      { text: 'Подставляем 0. В скобках получается −5, при умножении на 1,2 — ещё −6.', formula: equation`T(0)=−6+1.2(0−5)=−6−6=−12` },
      { text: 'Ответ C. Проверка: за пять минут образец нагреется на 5 · 1,2 = 6 °C и достигнет −6 °C, как в формуле при m = 5. Поэтому B показывает более позднюю температуру, а A и D не равны T(0).' },
    ],
  },
  {
    id: 12, difficulty: 'Medium',
    prompt: 'A recycling center pays a flat $3 bonus plus a fixed amount per pound for each load of aluminum cans it accepts. A load of 40 pounds is paid $31, and a load of 90 pounds is paid $66. Which of the following is the best interpretation of the slope of the graph of the linear function that gives the payment, in dollars, for a load of w pounds?',
    choices: ['The payment increases by $3 for each additional pound in a load.', 'Each load needs 0.70 pound of cans to earn the bonus.', 'The payment increases by $0.70 for each additional pound in a load.', 'The payment for a load of 1 pound is $0.70.'],
    answer: 'C',
    vocabulary: [['flat bonus', 'сущ. выражение', 'фиксированная доплата'], ['per pound', 'выражение', 'за фунт'], ['load', 'сущ.', 'партия сдаваемого материала'], ['additional', 'прил.', 'дополнительный'], wordsSlope],
    translation: ['Пункт переработки выплачивает фиксированную доплату 3 доллара и установленную сумму за каждый фунт принятой партии алюминиевых банок. За партию весом 40 фунтов выплачивают 31 доллар, а за 90 фунтов — 66 долларов. Как лучше всего объяснить наклон графика линейной функции, которая задаёт выплату в долларах за партию весом w фунтов?'],
    strategy: 'Наклон равен разнице выплат, делённой на разницу масс. Единицы измерения подскажут смысл результата.',
    steps: [
      { text: 'Масса увеличилась на 90 − 40 = 50 фунтов, а выплата на 66 − 31 = 35 долларов. Фиксированная доплата одинакова и при вычитании исчезает.', formula: equation`${fraction('66−31', '90−40')}=${fraction('35', '50')}=0.70` },
      { text: 'Получили 0,70 доллара за дополнительный фунт. В формуле выплаты это коэффициент при w: P(w) = 3 + 0,70w. При 40 и 90 фунтах она даёт 31 и 66 долларов соответственно.' },
      { text: 'Ответ C. В A указана разовая доплата. В B долларовую ставку приняли за минимальную массу. В D забыли прибавить доплату: полная выплата за один фунт составляет 3,70 доллара.' },
    ],
  },
  {
    id: 13, difficulty: 'Medium',
    table: { text: 'The table shows three values of the linear function f.', columns: ['x', 'f(x)'], rows: [[3, 4], [7, 12], [11, 20]] },
    prompt: 'Which equation defines f?',
    choices: [m`f(x)=2x+4`, m`f(x)=8x−20`, m`f(x)=2x−2`, m`f(x)=4x−8`],
    answer: 'C',
    vocabulary: [wordsLinear, wordsValue, ['equation', 'сущ.', 'уравнение, формула'], ['defines', 'глаг.', 'задаёт']],
    translation: ['В таблице приведены три значения линейной функции f.', 'Какая формула задаёт f?'],
    strategy: 'Сначала найди наклон по двум строкам. Затем используй одну известную пару, чтобы вычислить свободный член.',
    steps: [
      { text: 'Из первых двух строк получаем прирост f(x) на 8 при росте x на 4. Наклон равен 2.', formula: equation`${fraction('12−4', '7−3')}=2` },
      { text: 'Записываем f(x) = 2x + b и подставляем f(3) = 4. Из обеих частей вычитаем 6.', formula: equation`4=2·3+b, b=−2` },
      { text: 'Получаем f(x) = 2x − 2, ответ C. Проверка: f(11) = 22 − 2 = 20. В A неверен свободный член. В B и D неверны наклоны, хотя обе формулы дают 4 при x = 3.' },
    ],
  },
  {
    id: 14, difficulty: 'Hard',
    prompt: ['For the linear function f, ', m`f(5)−f(1)=22`, ' and ', m`f(2)+f(4)=40`, '. What is the value of ', m`f(7)`, '?'],
    choices: ['42', '108', '62', '36.5'],
    answer: 'A',
    vocabulary: [wordsLinear, wordsValue, ['f(5) − f(1)', 'мат. запись', 'разность значений функции при x = 5 и x = 1'], ['f(2) + f(4)', 'мат. запись', 'сумма значений при x = 2 и x = 4']],
    translation: [['Для линейной функции f выполняется ', m`f(5)−f(1)=22`, ' и ', m`f(2)+f(4)=40`, '. Чему равно ', m`f(7)`, '?']],
    strategy: 'Разность значений даёт наклон, а среднее значений линейной функции в симметричных точках даёт значение в середине.',
    steps: [
      { text: 'Между x = 1 и x = 5 расстояние равно 4. Значение f растёт на 22, значит, прирост на единицу x равен 5,5.', formula: equation`${fraction('22', '5−1')}=5.5` },
      { text: 'Число 3 находится ровно посередине между 2 и 4. При постоянном наклоне f(2) и f(4) отклоняются от f(3) на одинаковую величину в разные стороны. Значит, при сложении эти отклонения сокращаются.', formula: equation`f(3)=${fraction('f(2)+f(4)', '2')}=20` },
      { text: 'От x = 3 до x = 7 четыре единицы. Прибавляем к 20 прирост 4 · 5,5.', formula: equation`f(7)=20+4·5.5=42` },
      { text: 'Ответ A. Проверка: f(x) = 5,5x + 3,5 даёт f(5) − f(1) = 22 и f(2) + f(4) = 40. В B за наклон приняли 22, в C число 40 приняли за f(3), а D даёт f(6).' },
    ],
  },
  {
    id: 15, difficulty: 'Hard',
    prompt: ['For the linear function f, the graphs of ', graphF, ' and ', graphTriple, ' in the xy-plane intersect at the point ', m`(6,k)`, ', where k is a constant. The graph of ', graphShifted, ' passes through the point ', m`(−2,8)`, '. What is the value of ', m`f(0)`, '?'],
    choices: ['0', '6', '4', '12'],
    answer: 'D',
    vocabulary: [wordsLinear, ['intersect at the point', 'глаг. выражение', 'пересекаются в точке'], ['passes through', 'глаг. выражение', 'проходит через'], ['f(x + 4)', 'мат. запись', 'значение f при аргументе x + 4']],
    translation: [['Для линейной функции f графики ', graphF, ' и ', graphTriple, ' на координатной плоскости пересекаются в точке ', m`(6,k)`, ', где k — постоянная. График ', graphShifted, ' проходит через точку ', m`(−2,8)`, '. Чему равно ', m`f(0)`, '?']],
    figure: { file: 'linear-function-shift.svg', alt: 'При переходе от графика y = f(x + 4) к графику y = f(x) точка (−2, 8) соответствует точке (2, 8). На графике f также отмечены точки (6, 0) и (0, 12).', caption: 'Точки (−2, 8) и (2, 8) на двух графиках соответствуют одному значению f(2) = 8.' },
    strategy: 'Каждое условие даёт одну точку исходной прямой. В первом условии приравняй значения, а во втором вычисли аргумент внутри скобок.',
    steps: [
      { text: 'В точке пересечения при x = 6 значения f(6) и 3f(6) равны. Вычитаем f(6) из обеих частей и делим на 2.', formula: equation`f(6)=3f(6), 2f(6)=0, f(6)=0` },
      { text: 'На графике y = f(x + 4) при x = −2 значение равно 8. Внутри функции аргумент равен −2 + 4 = 2, значит, именно f(2) = 8.', formula: equation`f(−2+4)=f(2)=8` },
      { text: 'На исходной прямой есть точки (2, 8) и (6, 0). Наклон равен −2. Чтобы попасть из x = 2 в x = 0, идём на две единицы влево, поэтому значение увеличивается на 4.', formula: equation`${fraction('0−8', '6−2')}=−2, f(0)=8+(−2)(0−2)=12` },
      { text: 'Ответ D. Проверка: f(x) = 12 − 2x удовлетворяет обоим условиям. В A взято f(6), в B — абсцисса точки пересечения, в C — только изменение значения от x = 2 до x = 0.' },
    ],
  },
];
