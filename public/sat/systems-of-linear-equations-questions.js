import { symbols, frac, pow, m, equation } from './practice-mathml.js';

export const totalQuestions = 15;

const fraction = (top, bottom) => frac(symbols(top), symbols(bottom));
const fiveXFour = m`5x−2y=4`;
const fiveXNine = m`5x−2y=9`;
const tankP = m`2V−300t=3,200`;
const tankQ = m`V−350t=2,400`;
const timeVolume = m`(t,V)`;
const fiveXEight = m`5x+2y=8`;
const tenXTwenty = m`10x+ky=20`;
const equationFiveFirst = m`3x+5y=7`;
const equationFiveSecond = m`2x+3y=5`;
const equationSixFirst = m`y=4x`;
const equationSixSecond = m`3x+2y=44`;
const equationSeven = m`2x+3y=12`;
const equationEightFirst = m`ax+3y=17`;
const equationEightSecond = m`2x−y=1`;
const coffee = m`y=160−4t`;
const tea = m`y=40+2t`;
const timeTemperature = m`(t,y)`;
const equationTenFirst = m`6x−4y=9`;
const equationTenSecond = m`ax+by=21`;
const pointOneMinusTwo = m`(1,−2)`;
const aMinusB = m`a−b`;
const equationElevenFirst = m`kx+3y=12`;
const equationElevenSecond = m`2x−ky=k+2`;
const equationThirteenSecond = m`(a+1)x+(b−3)y=2a`;
const equationFourteenFirst = m`4x+y=22`;
const equationFourteenSecond = m`3x+5y=7`;
const fourteenthTarget = m`5x−3y`;
const equationFifteenFirst = m`2x+3y=5a`;
const equationFifteenSecond = m`6x+9y=3a+12`;

const wordsSystem = ['system of equations', 'сущ. выражение', 'система уравнений'];
const wordsSolution = ['solution', 'сущ.', 'решение'];
const wordsOrderedPair = ['ordered pair', 'сущ. выражение', 'упорядоченная пара'];
const wordsSatisfies = ['satisfies', 'глаг.', 'удовлетворяет'];
const wordsInfinite = ['infinitely many solutions', 'сущ. выражение', 'бесконечно много решений'];
const wordsNoSolution = ['has no solution', 'глаг. выражение', 'не имеет решений'];
const wordsConstant = ['constant', 'сущ.', 'постоянная величина'];
const wordsInterpretation = ['best interpretation', 'сущ. выражение', 'наиболее точное толкование'];

export const questions = [
  {
    id: 1, difficulty: 'Medium',
    prompt: ['If ', fiveXFour, ' and ', fiveXNine, ', the system has how many solutions?'],
    choices: ['exactly one', 'exactly two', 'infinitely many', 'zero'],
    answer: 'D',
    vocabulary: [wordsSystem, wordsSolution, ['exactly one', 'выражение', 'ровно одно'], ['infinitely many', 'выражение', 'бесконечно много']],
    translation: [['Сколько решений у системы уравнений ', fiveXFour, ' и ', fiveXNine, '?']],
    figure: { file: 'system-parallel-lines.svg', alt: 'Две разные параллельные прямые 5x − 2y = 4 и 5x − 2y = 9. У них одинаковый наклон, и они не пересекаются.', caption: 'У системы нет решения, потому что у этих двух параллельных прямых нет общей точки.' },
    strategy: 'Проверь, может ли одна пара (x, y) удовлетворять обоим уравнениям одновременно.',
    steps: [
      { text: 'В обоих уравнениях слева одно и то же выражение 5x − 2y. Если пара (x, y) подходит, значение этого выражения должно одновременно равняться 4 и 9.' },
      { text: 'Вычитаем первое уравнение из второго. Слева все слагаемые сокращаются, а справа остаётся 5. Получаем противоречие.', formula: equation`0=9−4=5` },
      { text: 'Ответ D: решений нет. На графике обе прямые имеют наклон 5/2 и разные точки пересечения с осью y. Одинаковые прямые дали бы бесконечно много решений, а непараллельные пересеклись бы в одной точке.' },
    ],
  },
  {
    id: 2, difficulty: 'Hard',
    prompt: [tankP, '\n', tankQ, '\nThe first equation models the volume V, in liters, of water in tank P t hours after 12:00 noon, and the second equation models the volume V, in liters, of water in tank Q t hours after 12:00 noon. Both models are valid from 6:00 a.m. to 6:00 p.m. on the same day. The solution to the system is ', timeVolume, '. Which of the following is the best interpretation of this solution?'],
    choices: ['At 8:00 a.m., each tank held 1,000 liters of water.', 'At 4:00 p.m., each tank held 1,000 liters of water.', 'At 8:00 a.m., tank Q held 1,000 liters more water than tank P.', 'The two tanks never held the same volume of water between 6:00 a.m. and 6:00 p.m.'],
    answer: 'A',
    vocabulary: [['volume', 'сущ.', 'объём'], ['tank', 'сущ.', 'резервуар'], ['12:00 noon', 'выражение', '12:00 дня, полдень'], ['are valid', 'глаг. выражение', 'применимы, действуют'], wordsInterpretation],
    translation: [[tankP, '\n', tankQ, '\nПервое уравнение описывает объём V воды в резервуаре P в литрах через t часов после полудня. Второе описывает объём V воды в резервуаре Q в литрах через t часов после полудня. Обе модели применимы с 6:00 утра до 6:00 вечера одного дня. Решение системы записано как ', timeVolume, '. Как лучше всего объяснить смысл этого решения?']],
    figure: { file: 'system-water-tank-volumes.svg', alt: 'Графики объёмов воды в резервуарах P и Q пересекаются в 8:00 утра, когда в каждом резервуаре 1 000 литров.', caption: 'Общая точка графиков даёт время и объём, одинаковый для двух резервуаров.' },
    strategy: 'Вырази объёмы через t и приравняй их. Модель отсчитывает время от полудня, поэтому отрицательное t означает время до полудня.',
    steps: [
      { text: 'В первом уравнении прибавляем 300t и делим на 2. Во втором прибавляем 350t. Так получаем объём воды в каждом резервуаре.', formula: equation`V=1600+150t, V=2400+350t` },
      { text: 'В момент, когда объёмы одинаковы, правые части равны. Вычитаем 150t и 2400, затем делим на 200.', formula: equation`1600+150t=2400+350t, 200t=−800, t=−4` },
      { text: 'Четыре часа до полудня — 8:00 утра. Это внутри заданного интервала. Подставляем t = −4 в обе модели.', formula: equation`1600+150(−4)=2400+350(−4)=1000` },
      { text: 'Ответ A: в каждом резервуаре 1 000 литров. B трактует −4 как время после полудня, C принимает общий объём за разность объёмов, а D отрицает найденную общую точку.' },
    ],
  },
  {
    id: 3, difficulty: 'Hard',
    prompt: ['The system ', fiveXEight, ' and ', tenXTwenty, ' has no solution. What is the value of k?'],
    choices: ['4', '8', '2', '5'],
    answer: 'A',
    vocabulary: [wordsSystem, wordsNoSolution, ['value of k', 'сущ. выражение', 'значение k']],
    translation: [['Система уравнений ', fiveXEight, ' и ', tenXTwenty, ' не имеет решений. Чему равно k?']],
    strategy: 'Уравняй коэффициенты при x. Чтобы после вычитания получилось противоречие, коэффициенты при y тоже должны совпасть.',
    steps: [
      { text: 'Умножаем обе части первого уравнения на 2. Получаем тот же коэффициент 10 при x, что и во втором уравнении.', formula: equation`10x+4y=16` },
      { text: 'Вычитаем это уравнение из второго. Если коэффициент при y ненулевой, можно найти y, а затем x — решение существует. Поэтому для отсутствия решений нужно k − 4 = 0.', formula: equation`(k−4)y=20−16=4` },
      { text: 'При k = 4 получаем 0 = 4, значит, система действительно несовместна. Ответ A. Каждый из остальных вариантов даёт ненулевой коэффициент при y и одно решение.' },
    ],
  },
  {
    id: 4, difficulty: 'Hard',
    prompt: 'During a 90-minute workout, Priya alternated between running at a constant speed of 9 kilometers per hour and walking at a constant speed of 5 kilometers per hour. She covered a total distance of 11.1 kilometers. For how many minutes did Priya run during the workout?',
    answer: 54,
    vocabulary: [['workout', 'сущ.', 'тренировка'], ['alternated between', 'глаг. выражение', 'чередовала'], ['constant speed', 'сущ. выражение', 'постоянная скорость'], ['total distance', 'сущ. выражение', 'общее расстояние']],
    translation: ['Во время 90-минутной тренировки Прия чередовала бег с постоянной скоростью 9 км/ч и ходьбу с постоянной скоростью 5 км/ч. Всего она преодолела 11,1 км. Сколько минут Прия бежала во время тренировки?'],
    strategy: 'Составь два уравнения: одно для общего времени, другое для общего расстояния. Время в формулах расстояния удобнее измерять в часах.',
    steps: [
      { text: 'Пусть r — часы бега, w — часы ходьбы. 90 минут — это 1,5 часа. По формуле «расстояние = скорость × время» бег дал 9r км, ходьба — 5w км.', formula: equation`r+w=1.5, 9r+5w=11.1` },
      { text: 'Умножаем уравнение времени на 5, затем вычитаем его из уравнения расстояния. Слагаемые 5w сокращаются.', formula: equation`5r+5w=7.5, 4r=11.1−7.5=3.6` },
      { text: 'Делим 3,6 на 4 и получаем 0,9 часа бега. Переводим в минуты, как просит вопрос.', formula: equation`0.9·60=54` },
      { text: 'Проверка: на ходьбу осталось 0,6 часа, то есть 36 минут. Вместе выходит 90 минут, а расстояние равно 9 · 0,9 + 5 · 0,6 = 11,1 км. Вводим 54.' },
    ],
  },
  {
    id: 5, difficulty: 'Medium',
    prompt: [equationFiveFirst, '\n', equationFiveSecond, '\n\nThe ordered pair (x, y) satisfies both of the given equations. What is the value of x?'],
    choices: ['5', '3', '4', '−1'],
    answer: 'C',
    vocabulary: [wordsOrderedPair, wordsSatisfies, ['both equations', 'сущ. выражение', 'оба уравнения']],
    translation: [[equationFiveFirst, '\n', equationFiveSecond, '\n\nУпорядоченная пара (x, y) удовлетворяет обоим данным уравнениям. Чему равно x?']],
    strategy: 'Устрани y, чтобы сразу найти x. Сделай коэффициенты при y одинаковыми, используя общее кратное 15.',
    steps: [
      { text: 'Умножаем всё первое уравнение на 3, а всё второе на 5. Теперь в каждом есть 15y.', formula: equation`9x+15y=21, 10x+15y=25` },
      { text: 'Вычитаем первое из второго. При этом 15y сокращается и остаётся x.', formula: equation`(10x+15y)−(9x+15y)=25−21, x=4` },
      { text: 'Ответ C. Проверка: при x = 4 второе исходное уравнение даёт y = −1, а первое даёт 3 · 4 + 5 · (−1) = 7. Вариант D указывает y, а искали x.' },
    ],
  },
  {
    id: 6, difficulty: 'Easy',
    prompt: [equationSixFirst, '\n', equationSixSecond, '\n\nThe solution to the given system of equations is (x, y). What is the value of y?'],
    answer: 16,
    vocabulary: [wordsSystem, wordsSolution, ['value of y', 'сущ. выражение', 'значение y']],
    translation: [[equationSixFirst, '\n', equationSixSecond, '\n\nРешение данной системы уравнений — пара (x, y). Чему равно y?']],
    strategy: 'Подставь готовое выражение для y во второе уравнение. После нахождения x вернись к вопросу и вычисли y.',
    steps: [
      { text: 'Первое уравнение говорит, что y = 4x. Подставляем 4x вместо y во второе. Слагаемое 2y превращается в 8x.', formula: equation`3x+2(4x)=44, 11x=44` },
      { text: 'Делим на 11 и получаем x = 4. Подставляем в первое уравнение.', formula: equation`y=4·4=16` },
      { text: 'Проверка: 3 · 4 + 2 · 16 = 44. Пара (4, 16) решает систему, и вопрос просит её вторую координату. Вводим 16.' },
    ],
  },
  {
    id: 7, difficulty: 'Easy',
    prompt: [equationSeven, '\n\nA second linear equation is added to the given equation to form a system of two equations with infinitely many solutions. Which of the following could be the second equation?'],
    choices: [m`6x+4y=24`, m`4x−6y=24`, m`4x+6y=24`, m`4x+6y=12`],
    answer: 'C',
    vocabulary: [['linear equation', 'сущ. выражение', 'линейное уравнение'], wordsInfinite, ['could be', 'выражение', 'может быть']],
    translation: [[equationSeven, '\n\nК данному уравнению добавляют второе линейное уравнение так, чтобы у системы было бесконечно много решений. Какое из приведённых уравнений может быть вторым?']],
    strategy: 'Бесконечно много решений получится, если оба уравнения задают одну и ту же прямую. Ищи одинаковый множитель для обоих коэффициентов и правой части.',
    steps: [
      { text: 'Например, чтобы удвоить коэффициент 2 при x, умножаем на 2 всё уравнение. Это сохраняет все решения, потому что обратным действием можно разделить на 2.', formula: equation`2(2x+3y)=2·12, 4x+6y=24` },
      { text: 'Полученное уравнение — вариант C. Проверка: делим его на 2 и получаем исходное уравнение.' },
      { text: 'В A коэффициенты умножены на разные числа. В B изменён знак коэффициента при y. В D удвоены только коэффициенты, и два уравнения задают разные параллельные прямые.' },
    ],
  },
  {
    id: 8, difficulty: 'Medium',
    prompt: [equationEightFirst, '\n', equationEightSecond, '\n\nIn the given system of equations, a is a constant. The solution to the system has an x-value of 4. What is the value of a?'],
    choices: ['−1', m`−${fraction('5', '2')}`, m`${fraction('19', '2')}`, '7'],
    answer: 'A',
    vocabulary: [wordsSystem, wordsConstant, ['x-value', 'сущ. выражение', 'значение x'], ['value of a', 'сущ. выражение', 'значение a']],
    translation: [[equationEightFirst, '\n', equationEightSecond, '\n\nВ данной системе уравнений a — постоянная. У решения системы значение x равно 4. Чему равно a?']],
    strategy: 'Найди y из уравнения, в котором нет a. Затем подставь обе координаты в другое уравнение.',
    steps: [
      { text: 'Во втором уравнении подставляем x = 4. Вычитаем 8 из обеих частей и меняем знак, чтобы получить y.', formula: equation`2·4−y=1, −y=−7, y=7` },
      { text: 'В первом уравнении подставляем x = 4 и y = 7. Вычитаем 21, затем делим на 4.', formula: equation`4a+3·7=17, 4a=−4, a=−1` },
      { text: 'Ответ A. Проверка: (−1) · 4 + 3 · 7 = 17. Число 7 из D — это y. Варианты B и C не дают 17 при подстановке.' },
    ],
  },
  {
    id: 9, difficulty: 'Medium',
    prompt: ['A cup of coffee is cooling and a glass of iced tea is warming. The temperature, in degrees Fahrenheit, of the coffee t minutes after the first reading is modeled by ', coffee, '. The temperature, in degrees Fahrenheit, of the iced tea t minutes after the first reading is modeled by ', tea, '. Which of the following is the best interpretation of the solution ', timeTemperature, ' to this system of equations?'],
    choices: [
      'The coffee is 80 degrees Fahrenheit warmer than the iced tea 20 minutes after the first reading.',
      'The iced tea warms by 80 degrees Fahrenheit during the first 20 minutes after the first reading.',
      'The coffee and the iced tea are at the same temperature, 80 degrees Fahrenheit, 20 minutes after the first reading.',
      'The coffee and the iced tea are at the same temperature, 20 degrees Fahrenheit, 80 minutes after the first reading.',
    ],
    answer: 'C',
    vocabulary: [['is cooling', 'глаг. выражение', 'остывает'], ['is warming', 'глаг. выражение', 'нагревается'], ['first reading', 'сущ. выражение', 'первое измерение'], ['degrees Fahrenheit', 'сущ. выражение', 'градусы Фаренгейта'], wordsInterpretation],
    translation: [['Чашка кофе остывает, а стакан холодного чая нагревается. Через t минут после первого измерения температуру кофе в градусах Фаренгейта задаёт уравнение ', coffee, ', а температуру холодного чая в тех же единицах — уравнение ', tea, '. Как лучше всего объяснить смысл решения ', timeTemperature, ' этой системы уравнений?']],
    figure: { file: 'system-coffee-tea-temperatures.svg', alt: 'Прямая температуры кофе убывает от 160 градусов Фаренгейта, а прямая температуры чая растёт от 40. Через 20 минут обе прямые пересекаются на уровне 80 градусов.', caption: 'Точка пересечения (20, 80) показывает общее время и общую температуру.' },
    strategy: 'В решении системы первая координата означает минуты, а вторая — температуру, одинаковую для двух напитков.',
    steps: [
      { text: 'Приравниваем температуры. Прибавляем 4t к обеим частям, вычитаем 40 и делим на 6.', formula: equation`160−4t=40+2t, 120=6t, t=20` },
      { text: 'Подставляем 20 в оба уравнения. Кофе остывает до 80 °F, а чай нагревается до 80 °F.', formula: equation`160−4·20=40+2·20=80` },
      { text: 'Ответ C: через 20 минут температуры равны 80 °F. В A общую температуру считают разностью, хотя разность равна нулю. В B 80 °F считают приростом, хотя чай нагрелся на 40 °F. В D меняют местами время и температуру.' },
    ],
  },
  {
    id: 10, difficulty: 'Hard',
    prompt: [equationTenFirst, '\n', equationTenSecond, '\nIn the given system of equations, a and b are constants. The graph of the second equation in the xy-plane passes through the point ', pointOneMinusTwo, ', and the system has no solution. What is the value of ', aMinusB, '?'],
    choices: ['15', '3', '10', '−21'],
    answer: 'A',
    vocabulary: [wordsConstant, wordsNoSolution, ['passes through', 'глаг. выражение', 'проходит через'], ['xy-plane', 'сущ.', 'координатная плоскость']],
    translation: [[equationTenFirst, '\n', equationTenSecond, '\nВ данной системе уравнений a и b — постоянные. График второго уравнения на координатной плоскости проходит через точку ', pointOneMinusTwo, ', а система не имеет решений. Чему равно ', aMinusB, '?']],
    strategy: 'Если две прямые не пересекаются, у них одинаковый наклон. Подставь данную точку в уравнение с коэффициентами 6 и −4, затем приведи правую часть к 21.',
    steps: [
      { text: 'Второе уравнение задаёт прямую: оно проходит через заданную точку и его правая часть равна 21, поэтому a и b не могут одновременно быть нулями. Для отсутствия пересечения его коэффициенты при x и y пропорциональны 6 и −4. Записываем прямую как 6x − 4y = c.' },
      { text: 'Подставляем (1, −2). Получившееся значение отлично от 9, поэтому новая прямая действительно не совпадает с первой.', formula: equation`c=6·1−4·(−2)=14` },
      { text: 'Чтобы справа получить 21, умножаем всё уравнение на 21/14 = 3/2. Отсюда a = 9 и b = −6.', formula: equation`9x−6y=21, a−b=9−(−6)=15` },
      { text: 'Ответ A. Проверка: 9 · 1 − 6 · (−2) = 21. Вариант B даёт сумму a + b, а C — разность исходных коэффициентов без нужного масштабирования.' },
    ],
  },
  {
    id: 11, difficulty: 'Hard',
    prompt: [equationElevenFirst, '\n', equationElevenSecond, '\nIn the given system of equations, k is a constant. The graphs of the equations in the xy-plane intersect at a point on the x-axis. What is the sum of all possible values of k?'],
    answer: -2,
    vocabulary: [wordsConstant, ['intersect', 'глаг.', 'пересекаются'], ['on the x-axis', 'выражение', 'на оси x'], ['sum of all possible values', 'сущ. выражение', 'сумма всех возможных значений']],
    translation: [[equationElevenFirst, '\n', equationElevenSecond, '\nВ данной системе уравнений k — постоянная. Графики этих уравнений пересекаются в точке на оси x. Чему равна сумма всех возможных значений k?']],
    strategy: 'У любой точки на оси x координата y равна нулю. Подставь ноль в оба уравнения и свяжи оставшиеся x и k.',
    steps: [
      { text: 'Подставляем y = 0. Из второго уравнения сразу выражаем x.', formula: equation`kx=12, 2x=k+2, x=${fraction('k+2', '2')}` },
      { text: 'Подставляем выражение для x в первое уравнение. Умножаем на 2, раскрываем скобки и переносим 24 влево.', formula: equation`k·${fraction('k+2', '2')}=12, ${pow('k', '2')}+2k−24=0` },
      { text: 'Разлагаем на множители: числа 6 и −4 дают сумму 2 и произведение −24. Получаем два значения k.', formula: equation`(k+6)(k−4)=0, k=−6, k=4` },
      { text: 'При k = −6 обе прямые проходят через (−2, 0), при k = 4 — через (3, 0). В обоих случаях наклоны двух прямых имеют разные знаки, значит, это точки пересечения. Сумма −6 + 4 = −2. Вводим −2.' },
    ],
  },
  {
    id: 12, difficulty: 'Hard',
    prompt: 'A jacket and a scarf had a combined original price of $60. The price of the jacket was then increased by 10%, and the price of the scarf was decreased by 20%. After these changes, the combined price of the jacket and the scarf is $63. What was the original price, in dollars, of the jacket?',
    choices: ['55', '10', '50', '30'],
    answer: 'C',
    vocabulary: [['combined original price', 'сущ. выражение', 'сумма первоначальных цен'], ['increased by 10%', 'выражение', 'выросла на 10%'], ['decreased by 20%', 'выражение', 'снизилась на 20%']],
    translation: ['Куртка и шарф первоначально стоили в сумме 60 долларов. Затем цену куртки повысили на 10%, а цену шарфа снизили на 20%. После этих изменений куртка и шарф стоят в сумме 63 доллара. Какова первоначальная цена куртки в долларах?'],
    strategy: 'Составь отдельные уравнения для общей цены до и после изменений. Каждый процент относится к цене своего предмета.',
    steps: [
      { text: 'Пусть j и s — первоначальные цены куртки и шарфа. Новая цена куртки составляет 110% от прежней, а новая цена шарфа — 80% от прежней.', formula: equation`j+s=60, 1.10j+0.80s=63` },
      { text: 'Умножаем первое уравнение на 0,80 и вычитаем результат из второго. Слагаемые с s сокращаются. Делим оставшиеся 15 на 0,30.', formula: equation`0.80j+0.80s=48, 0.30j=15, j=50` },
      { text: 'Проверка: шарф стоил 10 долларов. После изменений куртка стоит 55, шарф — 8, вместе 63. Ответ C. A даёт новую цену куртки, B — первоначальную цену шарфа, а при равных исходных ценах из варианта D сумма стала бы 57.' },
    ],
  },
  {
    id: 13, difficulty: 'Hard',
    prompt: ['Every solution (x, y) to the equation ', fiveXNine, ' is also a solution to the equation ', equationThirteenSecond, ', where a and b are constants. What is the value of ', aMinusB, '?'],
    answer: 10,
    vocabulary: [['every solution', 'сущ. выражение', 'каждое решение'], ['is also a solution', 'выражение', 'также является решением'], wordsConstant, ['equation', 'сущ.', 'уравнение']],
    translation: [['Каждое решение (x, y) уравнения ', fiveXNine, ' также является решением уравнения ', equationThirteenSecond, ', где a и b — постоянные. Чему равно ', aMinusB, '?']],
    strategy: 'Если второе линейное уравнение выполняется на всей первой прямой, сравни оба коэффициента и правую часть с одним общим множителем.',
    steps: [
      { text: 'Второе уравнение тоже задаёт прямую. Если оба коэффициента при x и y равны нулю, то a = −1 и b = 3, а правая часть равна −2. Такое уравнение не выполняется ни для одной пары, поэтому этот случай отпадает.' },
      { text: 'Чтобы обе прямые совпали, второе уравнение должно получаться умножением всего первого на одно число. Обозначим его через u и сравним коэффициенты и правые части.', formula: equation`a+1=5u, b−3=−2u, 2a=9u` },
      { text: 'Из первого равенства a = 5u − 1. Подставляем в третье, раскрываем скобки и вычитаем 9u.', formula: equation`2(5u−1)=9u, 10u−2=9u, u=2` },
      { text: 'Получаем a = 9 и b = −1, поэтому a − b = 10. Проверка: второе уравнение становится 10x − 4y = 18, в точности удвоенным первым. Вводим 10.' },
    ],
  },
  {
    id: 14, difficulty: 'Hard',
    prompt: [equationFourteenFirst, '\n', equationFourteenSecond, '\n\nThe ordered pair (x, y) satisfies both of the given equations. What is the value of ', fourteenthTarget, '?'],
    choices: ['51', '29', '15', '37'],
    answer: 'D',
    vocabulary: [wordsOrderedPair, wordsSatisfies, ['both of the given equations', 'сущ. выражение', 'оба данных уравнения']],
    translation: [[equationFourteenFirst, '\n', equationFourteenSecond, '\n\nУпорядоченная пара (x, y) удовлетворяет обоим данным уравнениям. Чему равно ', fourteenthTarget, '?']],
    strategy: 'Попробуй получить нужное выражение прямо из двух уравнений. Тогда можно обойтись без отдельного вычисления x и y.',
    steps: [
      { text: 'Чтобы получить 5x − 3y, удваиваем левую часть первого уравнения и вычитаем левую часть второго. При раскрытии скобок вычитаются и 3x, и 5y.', formula: equation`2(4x+y)−(3x+5y)=8x+2y−3x−5y=5x−3y` },
      { text: 'Те же действия выполняем с правыми частями. Ответ D.', formula: equation`5x−3y=2·22−7=37` },
      { text: 'Проверка другим способом: из первого уравнения y = 22 − 4x. Подстановка во второе даёт 3x + 110 − 20x = 7, откуда x = 103/17 и y = −38/17. Тогда 5x − 3y = (515 + 114)/17 = 37.' },
    ],
  },
  {
    id: 15, difficulty: 'Medium',
    prompt: [equationFifteenFirst, '\n', equationFifteenSecond, '\n\nIn the given system of equations, a is a constant. For which values of a does the system have no solution?'],
    choices: ['Every real number a', 'Every real number a except 1', [m`a=1`, ' only'], 'No value of a'],
    answer: 'B',
    vocabulary: [wordsConstant, wordsNoSolution, ['real number', 'сущ. выражение', 'действительное число'], ['except', 'предлог', 'кроме']],
    translation: [[equationFifteenFirst, '\n', equationFifteenSecond, '\n\nВ данной системе уравнений a — постоянная. При каких значениях a система не имеет решений?']],
    strategy: 'Сделай левые части одинаковыми. Если правые части при этом различаются, система не имеет решений.',
    steps: [
      { text: 'Умножаем первое уравнение на 3. Левая часть становится точно такой же, как у второго уравнения. Значит, одно выражение должно равняться сразу двум правым частям.', formula: equation`6x+9y=15a, 6x+9y=3a+12` },
      { text: 'Правые части совпадают только при 15a = 3a + 12. Вычитаем 3a и делим на 12.', formula: equation`12a=12, a=1` },
      { text: 'При a = 1 оба уравнения задают одну прямую с бесконечным числом решений. При любом другом a правые части различны, поэтому решений нет. Ответ B.' },
      { text: 'Проверка: при a = 1 обе правые части равны 15. При a = 0 они равны 0 и 12, поэтому система несовместна. Эти два примера исключают варианты A, C и D.' },
    ],
  },
];
