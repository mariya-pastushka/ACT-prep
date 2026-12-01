export const totalQuestions = 218;

function symbols(text) {
  return (text.match(/\d+(?:\.\d+)?|[^\s]/gu) ?? []).map((token) => {
    const tag = /^\d/.test(token) ? 'mn' : /^[a-z]$/i.test(token) ? 'mi' : 'mo';
    const value = token === '<' ? '&lt;' : token === '>' ? '&gt;' : token;
    return `<${tag}>${value}</${tag}>`;
  }).join('');
}

const row = (content) => `<mrow>${content}</mrow>`;
const frac = (top, bottom) => `<mfrac>${row(top)}${row(bottom)}</mfrac>`;
const sup = (base, exponent) => `<msup>${row(base)}${row(exponent)}</msup>`;
const pow = (base, exponent) => sup(symbols(base), symbols(exponent));
const root = (content) => `<msqrt>${row(content)}</msqrt>`;
const cubeRoot = (content) => `<mroot>${row(content)}<mn>3</mn></mroot>`;

function expr(pieces, ...parts) {
  return pieces.map((piece, index) => symbols(piece) + (parts[index] ?? '')).join('');
}

const math = (content) => ({ math: `<math xmlns="http://www.w3.org/1998/Math/MathML">${row(content)}</math>` });
const m = (pieces, ...parts) => math(expr(pieces, ...parts));
const equation = (pieces, ...parts) => m(pieces, ...parts).math;

const threeX = pow('3', 'x');
const xSquared = pow('x', '2');
const xCubed = pow('x', '3');
const repeated = expr`${xSquared} + 4x`;
const baseThreePolynomial = expr`${pow('9', 'x')} − ${pow('3', 'x+1')} − 28`;
const fourthDegree = expr`${sup(expr`(${repeated})`, symbols('2'))} − 2(${repeated}) − 15`;
const squareM = root(symbols('m'));
const cubeN = cubeRoot(symbols('n'));
const squareXM = root(pow('x', 'm'));
const threeOverCubeX = frac(symbols('3'), cubeRoot(symbols('x')));
const xToFourThirds = sup(symbols('x'), frac(symbols('4'), symbols('3')));
const equationSeven = math(expr`${sup(expr`(${squareXM} − ${threeOverCubeX})`, symbols('2'))} = ${pow('x', 'p')} − 6${xToFourThirds} + 9${pow('x', 'r')}`);
const xToHalf = sup(symbols('x'), frac(symbols('1'), symbols('2')));
const xToThreeHalves = sup(symbols('x'), frac(symbols('3'), symbols('2')));
const exponentSum = frac(expr`${pow('9', 'x+1')} · ${threeX}`, symbols('27'));
const squareSum = expr`25${pow('a', '2')} + 30ab + 9${pow('b', '2')}`;
const sumOfFractions = expr`${frac(symbols('2'), symbols('x+1'))} + ${frac(symbols('3'), symbols('x'))}`;
const reciprocalX = frac(symbols('1'), symbols('x'));
const negativePower = sup(expr`(${reciprocalX})`, symbols('−3'));

export const questions = [
  {
    id: 1, difficulty: 'Hard',
    prompt: ['Which expression is equivalent to ', math(baseThreePolynomial), ' for all values of ', m`x`, '?'],
    choices: [
      m`(${threeX}+7)(${threeX}−4)`, m`(${threeX}−14)(${threeX}+2)`,
      m`(${threeX}−7)(${threeX}+4)`, m`(${pow('9','x')}−7)(${pow('9','x')}+4)`,
    ],
    answer: 'C',
    vocabulary: [['expression', 'сущ.', 'выражение'], ['equivalent to', 'прил. выражение', 'равносильное, имеющее то же значение'], ['for all values of x', 'выражение', 'при всех значениях x']],
    translation: [['Какое выражение равносильно ', math(baseThreePolynomial), ' при всех значениях ', m`x`, '?']],
    strategy: 'Приведи степени к основанию 3, затем замени повторяющуюся степень одной буквой. Так выражение станет обычным квадратным трёхчленом.',
    steps: [
      { text: 'Число 9 равно 3 в квадрате. Прибавление единицы к показателю степени с основанием 3 умножает её значение на 3.', formula: equation`${pow('9','x')} = ${sup(expr`(${pow('3','2')})`, symbols('x'))} = ${sup(expr`(${threeX})`, symbols('2'))}, ${pow('3','x+1')} = 3·${threeX}` },
      { text: 'Обозначим повторяющуюся степень через u. Тогда исходное выражение принимает вид квадратного трёхчлена.', formula: equation`u = ${threeX}, ${pow('u','2')} − 3u − 28` },
      { text: 'Ищем два числа с произведением −28 и суммой −3. Это −7 и 4: при раскрытии скобок их сумма станет коэффициентом при u.', formula: equation`${pow('u','2')} − 3u − 28 = (u−7)(u+4)` },
      { text: 'Возвращаем исходную степень. При раскрытии скобок получаются коэффициенты −3 и −28, как в исходном выражении. Ответ C.' },
    ],
  },
  {
    id: 2, difficulty: 'Hard',
    prompt: ['Which of the following is ', math(fourthDegree), ' written as a product of four linear factors?'],
    choices: [m`(x+5)(x−1)(x−1)(x−3)`, m`(x+5)(x−1)(x+1)(x+3)`, m`(x−5)(x+1)(x+1)(x+3)`, m`(x−5)(x+1)(x−1)(x−3)`],
    answer: 'B',
    vocabulary: [['written as', 'глаг. выражение', 'записано в виде'], ['product', 'сущ.', 'произведение'], ['linear factor', 'сущ. выражение', 'линейный множитель']],
    translation: [['Какой из вариантов представляет ', math(fourthDegree), ' в виде произведения четырёх линейных множителей?']],
    strategy: 'Сначала разложи выражение по повторяющейся части. Затем отдельно разложи каждый из полученных квадратных множителей.',
    steps: [
      { text: 'Замена упрощает запись. В новом трёхчлене ищем числа с произведением −15 и суммой −2. Подходят −5 и 3.', formula: equation`u = ${repeated}, ${pow('u','2')} − 2u − 15 = (u−5)(u+3)` },
      { text: 'Возвращаем исходное выражение вместо u. Для первого множителя подбираем 5 и −1. Их сумма 4, произведение −5.', formula: equation`${repeated} − 5 = (x+5)(x−1)` },
      { text: 'Для второго множителя подбираем 1 и 3. Их сумма 4, произведение 3.', formula: equation`${repeated} + 3 = (x+1)(x+3)` },
      { text: 'Перемножаем все четыре множителя. Для проверки собери их назад в две пары: получатся именно u − 5 и u + 3. Ответ B.', formula: equation`(x+5)(x−1)(x+1)(x+3)` },
    ],
  },
  {
    id: 3, difficulty: 'Easy',
    prompt: ['The expression ', m`2${xSquared} + 7x − 15`, ' can be written as ', m`(2x−3)(x+k)`, ', where ', m`k`, ' is a constant. What is the value of ', m`k`, '?'],
    answer: 5,
    vocabulary: [['expression', 'сущ.', 'выражение'], ['constant', 'сущ.', 'постоянная величина'], ['value', 'сущ.', 'значение']],
    translation: [['Выражение ', m`2${xSquared} + 7x − 15`, ' можно записать в виде ', m`(2x−3)(x+k)`, ', где ', m`k`, ' — постоянная. Чему равно ', m`k`, '?']],
    strategy: 'Чтобы найти свободный член произведения, подставь ноль вместо переменной. Все слагаемые с x исчезнут.',
    steps: [
      { text: 'При x = 0 слева остаётся −15. Справа первый множитель равен −3, второй равен k, поэтому произведение равно −3k.', formula: equation`−15 = −3k` },
      { text: 'Делим обе части на −3. Отрицательное число, делённое на отрицательное, даёт положительный результат.', formula: equation`k = ${frac(symbols('−15'), symbols('−3'))} = 5` },
      { text: 'Проверяем раскрытием скобок. Средние слагаемые 10x и −3x вместе дают 7x, а свободный член равен −15.', formula: equation`(2x−3)(x+5) = 2${xSquared} + 10x − 3x − 15 = 2${xSquared} + 7x − 15` },
    ],
  },
  {
    id: 4, difficulty: 'Hard',
    prompt: ['For positive numbers ', m`m`, ' and ', m`n`, ', ', math(expr`${squareM} · ${cubeN} = 3`), '. What is the value of ', m`${pow('m','3')}${pow('n','2')}`, '?'],
    answer: 729,
    vocabulary: [['positive number', 'сущ. выражение', 'положительное число'], ['square root', 'сущ. выражение', 'квадратный корень'], ['cube root', 'сущ. выражение', 'кубический корень'], ['value', 'сущ.', 'значение']],
    translation: [['Для положительных чисел ', m`m`, ' и ', m`n`, ' выполняется ', math(expr`${squareM} · ${cubeN} = 3`), '. Чему равно ', m`${pow('m','3')}${pow('n','2')}`, '?']],
    strategy: 'Выбери степень, которая убирает оба корня. Для индексов 2 и 3 наименьшее общее кратное равно 6.',
    steps: [
      { text: 'Возводим обе части в шестую степень. По правилу степени произведения каждая часть слева получает тот же показатель 6.' },
      { text: 'У квадратного корня показатель 1/2, у кубического 1/3. При возведении степени в степень показатели умножаются. Получаем 6 · 1/2 = 3 и 6 · 1/3 = 2.', formula: equation`${sup(expr`(${squareM}·${cubeN})`, symbols('6'))} = ${pow('m','3')}${pow('n','2')} = ${pow('3','6')}` },
      { text: 'Нужное произведение уже стоит слева, поэтому находить m и n отдельно не требуется. Три в шестой степени равно 729.', formula: equation`${pow('3','6')} = ${pow('27','2')} = 729` },
    ],
  },
  {
    id: 5, difficulty: 'Hard',
    prompt: ['If ', m`2x−y=7`, ' and ', m`x+2y=3`, ', what is the value of ', m`2${xSquared}+3xy−2${pow('y','2')}`, '?'],
    answer: 21,
    vocabulary: [['if', 'союз', 'если, при условии что'], ['the value of', 'выражение', 'значение выражения'], ['expression', 'сущ.', 'выражение']],
    translation: [['Если ', m`2x−y=7`, ' и ', m`x+2y=3`, ', чему равно ', m`2${xSquared}+3xy−2${pow('y','2')}`, '?']],
    strategy: 'Проверь, можно ли получить искомое выражение, перемножив два выражения с уже известными значениями.',
    steps: [
      { text: 'Умножаем каждый член первой скобки на каждый член второй. Средние произведения дают 4xy и −xy.', formula: equation`(2x−y)(x+2y) = 2${xSquared}+4xy−xy−2${pow('y','2')}` },
      { text: 'Собираем подобные слагаемые: 4xy − xy = 3xy. Получилось именно то выражение, которое просят найти.', formula: equation`(2x−y)(x+2y)=2${xSquared}+3xy−2${pow('y','2')}` },
      { text: 'По условию первая скобка равна 7, вторая — 3. Подставляем их значения прямо в произведение.', formula: equation`(2x−y)(x+2y)=7·3=21` },
    ],
  },
  {
    id: 6, difficulty: 'Medium',
    prompt: ['When ', m`3(2x+1)−(x−4)`, ' is written as ', m`ax+b`, ', what is the value of ', m`a`, '?'],
    answer: 5,
    vocabulary: [['written as', 'глаг. выражение', 'записано в виде'], ['value', 'сущ.', 'значение'], ['coefficient', 'сущ.', 'коэффициент перед переменной']],
    translation: [['Если записать ', m`3(2x+1)−(x−4)`, ' в виде ', m`ax+b`, ', чему равно ', m`a`, '?']],
    strategy: 'Раскрой скобки, затем отдели слагаемые с x от постоянных. Буква a обозначает коэффициент именно при x.',
    steps: [
      { text: 'Умножаем оба члена первой скобки на 3. Минус перед второй скобкой меняет знак каждого её члена: x превращается в −x, а −4 в +4.', formula: equation`3(2x+1)−(x−4)=6x+3−x+4` },
      { text: 'Собираем слагаемые с переменной и отдельно числа.', formula: equation`(6x−x)+(3+4)=5x+7` },
      { text: 'В записи ax + b число перед x равно 5, а 7 — свободный член b. Вводим 5.' },
    ],
  },
  {
    id: 7, difficulty: 'Hard',
    prompt: [equationSeven, '\nThe given equation is true for all ', m`x>0`, ', where ', m`m,p,r`, ' are constants. What is the value of ', m`m−r`, '?'],
    answer: 4,
    vocabulary: [['equation', 'сущ.', 'уравнение'], ['true for all', 'выражение', 'верно для всех'], ['constant', 'сущ.', 'постоянная'], ['cube root', 'сущ. выражение', 'кубический корень'], ['exponent', 'сущ.', 'показатель степени']],
    translation: [[equationSeven, '\nДанное уравнение верно для всех ', m`x>0`, ', где ', m`m,p,r`, ' — постоянные. Чему равно ', m`m−r`, '?']],
    strategy: 'Переведи корни в дробные степени. Затем раскрой квадрат разности и сравни показатели при одинаковых коэффициентах.',
    steps: [
      { text: 'Для положительного x квадратный корень делит показатель m на 2. Кубический корень в знаменателе даёт показатель −1/3, если записать его в числителе.', formula: equation`${squareXM}=${sup(symbols('x'),frac(symbols('m'),symbols('2')))}, ${threeOverCubeX}=3${sup(symbols('x'),frac(symbols('−1'),symbols('3')))}` },
      { text: 'В квадрате разности средний член — минус удвоенное произведение. Здесь это −6, умноженное на степень x с показателем m/2 − 1/3. Последний член получается возведением второго выражения в квадрат.', formula: equation`${pow('x','m')}−6${sup(symbols('x'),expr`${frac(symbols('m'),symbols('2'))}−${frac(symbols('1'),symbols('3'))}`)}+9${sup(symbols('x'),frac(symbols('−2'),symbols('3')))}` },
      { text: 'Показатель среднего члена должен равняться 4/3. Прибавляем 1/3 к обеим частям и умножаем на 2. Полученные показатели слева различны, поэтому сравнение последнего члена даёт r = −2/3.', formula: equation`${frac(symbols('m'),symbols('2'))}−${frac(symbols('1'),symbols('3'))}=${frac(symbols('4'),symbols('3'))} ⇒ ${frac(symbols('m'),symbols('2'))}=${frac(symbols('5'),symbols('3'))} ⇒ m=${frac(symbols('10'),symbols('3'))}` },
      { text: 'Вычитание отрицательного числа превращается в сложение. Для проверки подставь m в показатель среднего члена: 5/3 − 1/3 = 4/3, как в условии.', formula: equation`m−r=${frac(symbols('10'),symbols('3'))}−(${frac(symbols('−2'),symbols('3'))})=${frac(symbols('12'),symbols('3'))}=4` },
    ],
  },
  {
    id: 8, difficulty: 'Medium',
    prompt: ['For ', m`x>0`, ', the positive number ', m`t`, ' is defined by ', m`t=${xToHalf}`, '. Which expression, in terms of ', m`t`, ', is equivalent to ', math(xToThreeHalves), '?'],
    choices: [m`3t`, m`${pow('t','3')}`, math(sup(symbols('t'),frac(symbols('3'),symbols('4')))), math(sup(symbols('t'),frac(symbols('3'),symbols('2'))))],
    answer: 'B',
    vocabulary: [['positive', 'прил.', 'положительный'], ['defined by', 'глаг. выражение', 'задано формулой'], ['in terms of', 'выражение', 'через указанную переменную']],
    translation: [['При ', m`x>0`, ' положительное число ', m`t`, ' задано формулой ', m`t=${xToHalf}`, '. Какое выражение через ', m`t`, ' равносильно ', math(xToThreeHalves), '?']],
    strategy: 'При возведении степени в степень показатели перемножаются. Если переменная уже выражает квадратный корень из x, используй это как готовый блок.',
    steps: [
      { text: 'Показатель 3/2 равен 1/2, умноженной на 3. Поэтому исходную степень можно записать как куб квадратного корня из x.', formula: equation`${xToThreeHalves}=${sup(expr`(${xToHalf})`,symbols('3'))}` },
      { text: 'Поскольку квадратный корень равен t, заменяем скобку этой переменной.', formula: equation`${xToThreeHalves}=${pow('t','3')}` },
      { text: 'Для проверки возьми x = 4. Тогда t = 2, а обе формы выражения дают 8. Ответ B.' },
    ],
  },
  {
    id: 9, difficulty: 'Hard',
    prompt: ['Which expression is equivalent to ', math(exponentSum), ' for all values of ', m`x`, '?'],
    choices: [math(frac(pow('27','x'),symbols('9'))), m`${pow('729','x')}`, m`${pow('9','x')}`, math(frac(pow('27','x'),symbols('3')))],
    answer: 'D',
    vocabulary: [['equivalent to', 'прил. выражение', 'равносильно'], ['for all values', 'выражение', 'при всех значениях'], ['numerator', 'сущ.', 'числитель дроби'], ['denominator', 'сущ.', 'знаменатель дроби']],
    translation: [['Какое выражение равносильно ', math(exponentSum), ' при всех значениях ', m`x`, '?']],
    strategy: 'Приведи 9 и 27 к основанию 3. Тогда при умножении показатели складываются, а при делении показатель знаменателя вычитается.',
    steps: [
      { text: 'Поскольку 9 — это три в квадрате, внешний показатель x + 1 умножается на 2. В знаменателе 27 равно трём в кубе.', formula: equation`${pow('9','x+1')}=${pow('3','2(x+1)')}=${pow('3','2x+2')}, ${pow('3','3')}=27` },
      { text: 'В числителе складываем 2x + 2 и x. Затем вычитаем показатель 3 из знаменателя.', formula: equation`${frac(expr`${pow('3','2x+2')}·${threeX}`,pow('3','3'))}=${pow('3','3x+2−3')}=${pow('3','3x−1')}` },
      { text: 'Отделяем множитель три в степени −1, то есть деление на 3. Три в степени 3x равно 27 в степени x.', formula: equation`${pow('3','3x−1')}=${frac(pow('3','3x'),symbols('3'))}=${frac(pow('27','x'),symbols('3'))}` },
      { text: 'Проверка при x = 0: исходная дробь равна 9/27 = 1/3. Вариант D тоже даёт 1/3.' },
    ],
  },
  {
    id: 10, difficulty: 'Easy',
    prompt: ['Which expression is equivalent to ', math(squareSum), '?'],
    choices: [m`(25a+9b)(a+b)`, math(sup(expr`(5a+3b)`,symbols('2'))), m`(5a+3b)(5a−3b)`, math(sup(expr`(5a−3b)`,symbols('2')))],
    answer: 'B',
    vocabulary: [['expression', 'сущ.', 'выражение'], ['equivalent to', 'прил. выражение', 'равносильно'], ['square of a sum', 'сущ. выражение', 'квадрат суммы']],
    translation: [['Какое выражение равносильно ', math(squareSum), '?']],
    strategy: 'В квадрате суммы крайние слагаемые — квадраты, а среднее — удвоенное произведение. Проверяй и его коэффициент, и знак.',
    steps: [
      { text: 'Первое слагаемое — квадрат 5a, последнее — квадрат 3b.', formula: equation`25${pow('a','2')}=${sup(expr`(5a)`,symbols('2'))}, 9${pow('b','2')}=${sup(expr`(3b)`,symbols('2'))}` },
      { text: 'Удвоенное произведение равно 30ab со знаком плюс. Значит, нужна сумма внутри скобок.', formula: equation`2·5a·3b=30ab` },
      { text: 'Раскрываем квадрат для проверки. В квадрате разности средний член был бы отрицательным, а произведение суммы на разность вообще убрало бы средний член. Ответ B.', formula: equation`${sup(expr`(5a+3b)`,symbols('2'))}=25${pow('a','2')}+30ab+9${pow('b','2')}` },
    ],
  },
  {
    id: 11, difficulty: 'Medium',
    prompt: ['For ', m`x>0`, ', which expression is equivalent to ', math(sumOfFractions), '?'],
    choices: [
      math(frac(symbols('6'),symbols('x(x+1)'))), math(frac(symbols('5'),symbols('2x+1'))),
      math(frac(symbols('5x+3'),symbols('x(x+1)'))), math(frac(symbols('5x+2'),symbols('x(x+1)'))),
    ],
    answer: 'C',
    vocabulary: [['equivalent to', 'прил. выражение', 'равносильно'], ['common denominator', 'сущ. выражение', 'общий знаменатель'], ['numerator', 'сущ.', 'числитель']],
    translation: [['При ', m`x>0`, ' какое выражение равносильно ', math(sumOfFractions), '?']],
    strategy: 'При сложении дробей сначала уравняй знаменатели. Каждый числитель умножай только на тот множитель, которого не хватает его знаменателю.',
    steps: [
      { text: 'Знаменатели x + 1 и x приводим к общему знаменателю x(x + 1). При x > 0 он не равен нулю.' },
      { text: 'У первой дроби умножаем верх и низ на x. У второй умножаем верх и низ на x + 1. Это сохраняет значения дробей.', formula: equation`${sumOfFractions}=${frac(symbols('2x'),symbols('x(x+1)'))}+${frac(symbols('3(x+1)'),symbols('x(x+1)'))}` },
      { text: 'Складываем числители. При раскрытии 3(x + 1) получаем 3x + 3, поэтому свободный член равен именно 3.', formula: equation`${frac(symbols('2x+3(x+1)'),symbols('x(x+1)'))}=${frac(symbols('5x+3'),symbols('x(x+1)'))}` },
      { text: 'Проверка при x = 1: слева 1 + 3 = 4 и справа 8/2 = 4. Ответ C.' },
    ],
  },
  {
    id: 12, difficulty: 'Easy',
    prompt: ['For ', m`x>0`, ', which expression is equivalent to ', math(negativePower), '?'],
    choices: [m`−${xCubed}`, math(frac(symbols('1'),xCubed)), math(xCubed), m`${pow('x','−2')}`],
    answer: 'C',
    vocabulary: [['equivalent to', 'прил. выражение', 'равносильно'], ['negative exponent', 'сущ. выражение', 'отрицательный показатель степени'], ['reciprocal', 'сущ.', 'обратное число']],
    translation: [['При ', m`x>0`, ' какое выражение равносильно ', math(negativePower), '?']],
    strategy: 'Отрицательный показатель означает, что нужно взять обратное к основанию, а затем возвести его в положительную степень. Само число из-за этого не становится отрицательным.',
    steps: [
      { text: 'Основание всей степени — дробь 1/x. Обратное к этой дроби равно x, так как x не равно нулю.' },
      { text: 'Переворачиваем дробь и меняем показатель с −3 на 3.', formula: equation`${negativePower}=${sup(expr`(${frac(symbols('x'),symbols('1'))})`,symbols('3'))}=${xCubed}` },
      { text: 'При x = 2 обратное к 1/2 равно 2, и его куб равен 8. Значит, ответ C, а знак результата остаётся положительным.' },
    ],
  },
  {
    id: 13, difficulty: 'Medium',
    prompt: ['Which expression is equivalent to ', m`(2x−1)(x+3)(x−2)`, '?'],
    choices: [m`2${xCubed}−4${xSquared}−3x+6`, m`2${xCubed}+${xSquared}−13x+6`, m`2${xCubed}+3${xSquared}−17x+6`, m`2${xCubed}−3${xSquared}−11x+6`],
    answer: 'B',
    vocabulary: [['expression', 'сущ.', 'выражение'], ['equivalent to', 'прил. выражение', 'равносильно'], ['like terms', 'сущ. выражение', 'подобные слагаемые']],
    translation: [['Какое выражение равносильно ', m`(2x−1)(x+3)(x−2)`, '?']],
    strategy: 'Перемножай скобки попарно. После каждого шага собирай подобные слагаемые, чтобы легче следить за знаками.',
    steps: [
      { text: 'Сначала раскрываем две последние скобки. Средние слагаемые −2x и +3x дают +x, а 3 · (−2) даёт −6.', formula: equation`(x+3)(x−2)=${xSquared}−2x+3x−6=${xSquared}+x−6` },
      { text: 'Умножаем полученный трёхчлен сначала на 2x, затем на −1. Не пропускаем ни одного из шести произведений.', formula: equation`2${xCubed}+2${xSquared}−12x−${xSquared}−x+6` },
      { text: 'Собираем квадраты и линейные члены. Получаем коэффициент 1 при квадрате и −13 при x.', formula: equation`2${xCubed}+${xSquared}−13x+6` },
      { text: 'Проверка при x = 2: одна из исходных скобок равна нулю, и итоговый многочлен даёт 16 + 4 − 26 + 6 = 0. Ответ B.' },
    ],
  },
  {
    id: 14, difficulty: 'Medium',
    prompt: ['The expression ', m`(x+3)(x−3)+9`, ' is equivalent to ', m`${pow('x','n')}`, ' for some integer ', m`n`, '. What is the value of ', m`n`, '?'],
    answer: 2,
    vocabulary: [['equivalent to', 'прил. выражение', 'равносильно'], ['integer', 'сущ.', 'целое число'], ['value', 'сущ.', 'значение'], ['difference of squares', 'сущ. выражение', 'разность квадратов']],
    translation: [['Выражение ', m`(x+3)(x−3)+9`, ' равносильно ', m`${pow('x','n')}`, ' для некоторого целого числа ', m`n`, '. Чему равно ', m`n`, '?']],
    strategy: 'Произведение суммы и разности одних и тех же выражений даёт разность их квадратов. Средние члены взаимно уничтожаются.',
    steps: [
      { text: 'В первой паре скобок члены +3x и −3x сократятся. Произведение констант 3 и −3 равно −9.', formula: equation`(x+3)(x−3)=${xSquared}−9` },
      { text: 'Возвращаем +9, стоящее снаружи. Оно сокращается с −9.', formula: equation`${xSquared}−9+9=${xSquared}` },
      { text: 'Остаётся степень с показателем 2. Для проверки при x = 4 исходная запись даёт (4 + 3)(4 − 3) + 9 = 16. Вводим 2.' },
    ],
  },
  {
    id: 15, difficulty: 'Medium',
    prompt: ['The number of bacteria in a culture is modeled by ', m`50${sup(expr`(2)`,symbols('3d'))}`, ', where ', m`d`, ' is the number of days since the culture was started. Which of the following expressions models the number of bacteria ', m`h`, ' hours after the culture was started?'],
    choices: [
      m`50${sup(expr`(2)`,symbols('8h'))}`, m`50${sup(expr`(2)`,symbols('72h'))}`,
      m`50${sup(expr`(2)`,frac(symbols('h'),symbols('72')))}`, m`50${sup(expr`(2)`,frac(symbols('h'),symbols('8')))}`,
    ],
    answer: 'D',
    vocabulary: [['is modeled by', 'глаг. выражение', 'описывается математической моделью'], ['the number of days', 'сущ. выражение', 'число дней'], ['hours after', 'выражение', 'через указанное число часов']],
    translation: [['Число бактерий в культуре описывается формулой ', m`50${sup(expr`(2)`,symbols('3d'))}`, ', где ', m`d`, ' — число дней с момента начала выращивания культуры. Какое выражение описывает число бактерий через ', m`h`, ' часов после начала выращивания культуры?']],
    strategy: 'Перед подстановкой проверь единицы измерения. Число суток меньше числа часов, поэтому при переходе от часов к суткам нужно делить на 24.',
    steps: [
      { text: 'В одних сутках 24 часа. Если прошло h часов, то прошло h/24 суток.', formula: equation`d=${frac(symbols('h'),symbols('24'))}` },
      { text: 'В исходной модели меняется только показатель. Вместо d подставляем h/24 и сокращаем 3/24 до 1/8.', formula: equation`3d=3·${frac(symbols('h'),symbols('24'))}=${frac(symbols('h'),symbols('8'))}` },
      { text: 'Подставляем новый показатель. Проверка: при h = 24, то есть через одни сутки, обе формулы дают показатель 3. Ответ D.', formula: equation`50${sup(expr`(2)`,frac(symbols('h'),symbols('8')))}` },
    ],
  },
];
