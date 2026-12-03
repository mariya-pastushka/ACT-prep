import { symbols, frac, pow, root, cubeRoot, m, equation } from './practice-mathml.js';

export const totalQuestions = 86;

const fraction = (top, bottom) => frac(symbols(top), symbols(bottom));
const oneThird = m`${fraction('1', '3')}`;
const wordsPrism = ['rectangular prism', 'сущ. выражение', 'прямоугольный параллелепипед'];
const wordsSurface = ['surface area', 'сущ. выражение', 'площадь поверхности'];
const wordsVolume = ['volume', 'сущ.', 'объём'];
const wordsBase = ['base area', 'сущ. выражение', 'площадь основания'];
const wordsHeight = ['height', 'сущ.', 'высота'];
const wordsLength = ['length', 'сущ.', 'длина'];
const wordsWidth = ['width', 'сущ.', 'ширина'];
const wordsEdge = ['edge', 'сущ.', 'ребро'];
const wordsCubicInches = ['cubic inches', 'сущ. выражение', 'кубические дюймы'];
const wordsSquareInches = ['square inches', 'сущ. выражение', 'квадратные дюймы'];

export const questions = [
  {
    id: 1, difficulty: 'Medium',
    prompt: 'A wooden crate with a lid has the shape of a rectangular prism. Its floor and its lid are squares with sides of length 6 centimeters, and the total area of all six outer faces of the crate is 240 square centimeters. What is the height, in centimeters, of the crate?',
    choices: ['7', '10', '14', '8.5'],
    answer: 'A',
    vocabulary: [wordsPrism, ['crate with a lid', 'сущ. выражение', 'ящик с крышкой'], ['outer faces', 'сущ. выражение', 'внешние грани'], wordsHeight],
    translation: ['Деревянный ящик с крышкой имеет форму прямоугольного параллелепипеда. Его дно и крышка — квадраты со стороной 6 см. Суммарная площадь всех шести внешних граней ящика составляет 240 см². Какова высота ящика в сантиметрах?'],
    strategy: 'Вычти площади дна и крышки, затем распредели оставшуюся площадь между четырьмя одинаковыми стенками.',
    steps: [
      { text: 'Дно и крышка имеют площадь 6 · 6 = 36 см² каждое. Вместе они занимают 72 см².' },
      { text: 'Пусть h — высота. У каждой из четырёх боковых граней ширина 6 см и высота h, поэтому суммарная площадь боковых граней равна 24h.', formula: equation`72+4·6h=240, 24h=168` },
      { text: 'Делим 168 на 24 и получаем h = 7 см. Проверка: два квадрата дают 72 см², четыре прямоугольника 6 на 7 дают 168 см², вместе 240 см². Ответ A.' },
    ],
  },
  {
    id: 2, difficulty: 'Easy',
    prompt: 'A rectangle has a length of 14 centimeters and a width of 9 centimeters. What is its area, in square centimeters?',
    answer: 126,
    vocabulary: [['rectangle', 'сущ.', 'прямоугольник'], wordsLength, wordsWidth, ['square centimeters', 'сущ. выражение', 'квадратные сантиметры']],
    translation: ['Длина прямоугольника равна 14 см, а ширина — 9 см. Какова его площадь в квадратных сантиметрах?'],
    strategy: 'Умножь длину на ширину. Площадь показывает, сколько единичных квадратов умещается внутри.',
    steps: [
      { text: 'В прямоугольнике можно представить 9 рядов по 14 квадратов со стороной 1 см.' },
      { text: 'Умножаем число квадратов в ряду на число рядов.', formula: equation`S=14·9=126` },
      { text: 'Результат равен 126 см². Складывание сторон дало бы длину, а здесь считают площадь. Вводим 126.' },
    ],
  },
  {
    id: 3, difficulty: 'Hard',
    prompt: 'A solid block of wood is a rectangular prism that measures 8 centimeters by 6 centimeters by 5 centimeters. A cube with edge length 2 centimeters is cut away from one corner of the block, so that 3 faces of this cube were on the surface of the block. A second cube with edge length 2 centimeters is cut away from the middle of one of the 8-centimeter edges of the block, so that exactly 2 faces of this cube were on the surface of the block. What is the total surface area, in square centimeters, of the remaining solid?',
    choices: ['244', '236', '264', '216'],
    answer: 'A',
    vocabulary: [wordsPrism, ['edge length', 'сущ. выражение', 'длина ребра'], ['cut away', 'глаг. выражение', 'вырезать, удалить'], wordsSurface, ['remaining solid', 'сущ. выражение', 'оставшееся объёмное тело']],
    translation: ['Цельный деревянный брусок имеет форму прямоугольного параллелепипеда размером 8 × 6 × 5 см. Из одного угла вырезают куб с ребром 2 см. Три его грани лежали на поверхности бруска. Из середины одного из рёбер длиной 8 см вырезают второй куб с ребром 2 см. Ровно две его грани лежали на поверхности бруска. Какова полная площадь поверхности оставшегося тела в квадратных сантиметрах?'],
    figure: { file: 'area-cube-cutouts.svg', alt: 'У выреза из угла три наружные грани исчезают и три внутренние открываются. У выреза на ребре исчезают две, а открываются четыре. Все эти квадраты имеют площадь 4 квадратных сантиметра.', caption: 'На развёртках удалённых кубиков оранжевым показаны исчезающие квадраты, зелёным — те, что открываются в вырезе.' },
    strategy: 'Для каждого выреза вычти исчезнувшие наружные квадраты и прибавь новые открывшиеся грани.',
    steps: [
      { text: 'У бруска три пары одинаковых прямоугольных граней. Их площади равны 8 · 6, 8 · 5 и 6 · 5. У каждой маленькой грани выреза площадь 2 · 2 = 4 см².', formula: equation`S=2(8·6+8·5+6·5)=236` },
      { text: 'Для углового выреза три квадрата исчезают снаружи. Остальные три стороны удалённого кубика примыкали к дереву, поэтому там открываются три новые грани. Суммарное изменение равно нулю.', formula: equation`−3·4+3·4=0` },
      { text: 'У выреза на ребре исчезают две наружные грани, а открываются четыре. Площадь увеличивается на 8 см².', formula: equation`−2·4+4·4=8` },
      { text: 'Итоговая площадь равна 236 + 0 + 8 = 244 см². Ответ A. В B оставили первоначальную площадь. Число 264 получится, если только прибавить семь новых квадратов, а 216 — если только вычесть пять исчезнувших.' },
    ],
  },
  {
    id: 4, difficulty: 'Hard',
    prompt: "A box with no lid has the shape of a rectangular prism. The volume of the box is 100 cubic inches. Two adjacent side faces of the box have areas of 25 square inches and 10 square inches. What is the total area, in square inches, of the outside surface of the box's five faces?",
    choices: ['150', '75', '70', '110'],
    answer: 'D',
    vocabulary: [wordsPrism, ['no lid', 'выражение', 'без крышки'], ['adjacent side faces', 'сущ. выражение', 'соседние боковые грани'], wordsCubicInches, wordsSquareInches],
    translation: ['Коробка без крышки имеет форму прямоугольного параллелепипеда. Её объём составляет 100 кубических дюймов. Площади двух соседних боковых граней равны 25 и 10 квадратным дюймам. Какова суммарная площадь внешней поверхности пяти граней коробки в квадратных дюймах?'],
    strategy: 'Найди площадь дна через объём и площади двух соседних стенок. Затем прибавь четыре боковые грани.',
    steps: [
      { text: 'Обозначим длину и ширину дна через l и w, высоту через h. У двух соседних стенок общая высота h, поэтому их площади — lh и wh.', formula: equation`lh=25, wh=10, lwh=100` },
      { text: 'Перемножаем площади стенок: (lh)(wh) = (lwh)h. Заменяем lwh на объём 100. Деление на 100 даёт высоту 2,5 дюйма.', formula: equation`25·10=100h, h=2.5` },
      { text: 'Объём равен площади дна, умноженной на высоту. Поэтому площадь дна 100/2,5 = 40. Боковых граней две по 25 и две по 10.', formula: equation`S=40+2·25+2·10=110` },
      { text: 'Ответ D. Проверка: длина и ширина равны 10 и 4 дюймам, объём 10 · 4 · 2,5 = 100. В A посчитали и крышку, в B учли только по одной стенке каждой площади, а в C пропустили дно.' },
    ],
  },
  {
    id: 5, difficulty: 'Medium',
    prompt: 'A box in the shape of a cube has a volume of 125 cubic inches. What is its surface area, in square inches?',
    answer: 150,
    vocabulary: [wordsVolume, wordsCubicInches, wordsSurface, wordsSquareInches],
    translation: ['Объём коробки в форме куба составляет 125 кубических дюймов. Какова площадь её поверхности в квадратных дюймах?'],
    strategy: 'Из объёма куба извлеки кубический корень, чтобы найти ребро. Затем найди площадь всех шести квадратных граней.',
    steps: [
      { text: 'У куба все три измерения равны, поэтому объём — куб длины ребра a. Число 125 равно произведению 5 · 5 · 5.', formula: equation`a=${cubeRoot(symbols('125'))}=5` },
      { text: 'Площадь одной грани равна 5 · 5 = 25 квадратных дюймов. Таких граней шесть.', formula: equation`S=6·${pow('5', '2')}=150` },
      { text: 'Проверка: ребро 5 дюймов даёт заданный объём 125 кубических дюймов. В ответе нужна площадь, поэтому вводим 150.' },
    ],
  },
  {
    id: 6, difficulty: 'Medium',
    prompt: 'A rectangular prism has a volume of 120 cubic feet and a base area of 24 square feet. What is its height, in feet?',
    answer: 5,
    vocabulary: [wordsPrism, wordsVolume, wordsBase, wordsHeight],
    translation: ['Объём прямоугольного параллелепипеда равен 120 кубическим футам, а площадь его основания — 24 квадратным футам. Какова высота параллелепипеда в футах?'],
    strategy: 'Объём призмы равен площади основания, умноженной на высоту. Раздели объём на площадь основания.',
    steps: [
      { text: 'Площадь горизонтального сечения одинакова на любой высоте. Если площадь основания равна B, а высота h, то V = Bh.' },
      { text: 'Подставляем 120 вместо V и 24 вместо B. Делим обе части на 24.', formula: equation`120=24h, h=${fraction('120', '24')}=5` },
      { text: 'Проверка: основание площадью 24 квадратных фута и высота 5 футов дают объём 120 кубических футов. Вводим 5.' },
    ],
  },
  {
    id: 7, difficulty: 'Hard',
    prompt: 'Rectangular prisms A and B are similar. The surface area of prism A is 25 times the surface area of prism B. If the volume of prism A is 1,000 cubic units, what is the volume, in cubic units, of prism B?',
    answer: 8,
    vocabulary: [wordsPrism, ['are similar', 'выражение', 'подобны'], wordsSurface, ['cubic units', 'сущ. выражение', 'кубические единицы']],
    translation: ['Прямоугольные параллелепипеды A и B подобны. Площадь поверхности A в 25 раз больше площади поверхности B. Если объём A равен 1 000 кубических единиц, чему равен объём B в кубических единицах?'],
    strategy: 'Сначала из отношения площадей найди отношение длин. Затем возведи его в куб, чтобы получить отношение объёмов.',
    steps: [
      { text: 'У подобных тел все линейные размеры меняются в одном отношении. Пусть k — отношение длины ребра A к соответствующему ребру B. Площадь содержит произведение двух длин, поэтому отношение площадей равно k².', formula: equation`${pow('k', '2')}=25, k=${root(symbols('25'))}=5` },
      { text: 'В объёме перемножаются три длины. Поэтому объём A в 5³ = 125 раз больше объёма B.', formula: equation`${fraction('1000', '125')}=8` },
      { text: 'Проверка: 8 · 125 = 1 000. Деление на 25 дало бы отношение по площадям, а здесь нужен объём. Вводим 8.' },
    ],
  },
  {
    id: 8, difficulty: 'Medium',
    prompt: 'If every edge of a cube is doubled, the volume of the cube is multiplied by',
    choices: ['6', '8', '2', '4'],
    answer: 'B',
    vocabulary: [wordsEdge, ['is doubled', 'глаг. выражение', 'увеличивается вдвое'], wordsVolume, ['is multiplied by', 'глаг. выражение', 'умножается на']],
    translation: ['Если каждое ребро куба увеличить вдвое, то на какое число умножится его объём?'],
    strategy: 'При изменении размеров по всем трём направлениям перемножь три коэффициента увеличения.',
    steps: [
      { text: 'Если исходное ребро равно a, объём равен a · a · a. Новое ребро равно 2a, и оно подставляется во все три множителя.', formula: equation`(2a)(2a)(2a)=8${pow('a', '3')}` },
      { text: 'Объём умножается на 2 · 2 · 2 = 8. Ответ B.' },
      { text: 'Проверка: ребро 1 даёт объём 1, а ребро 2 — объём 8. Число 2 относится только к длине, 4 — к площади, а 6 — число граней.' },
    ],
  },
  {
    id: 9, difficulty: 'Hard',
    prompt: 'The surface area of cube A is 49 times the surface area of cube B. The volume of cube A is k times the volume of cube B. What is the value of k?',
    answer: 343,
    vocabulary: [wordsSurface, wordsVolume, ['cube', 'сущ.', 'куб'], ['times', 'выражение', 'во столько-то раз']],
    translation: ['Площадь поверхности куба A в 49 раз больше площади поверхности куба B. Объём куба A в k раз больше объёма куба B. Чему равно k?'],
    strategy: 'Отношение площадей равно квадрату отношения рёбер, а отношение объёмов — его кубу.',
    steps: [
      { text: 'Площадь поверхности куба — шесть квадратов со стороной, равной ребру. При сравнении площадей множитель 6 сокращается. Если отношение рёбер равно r, то r² = 49.', formula: equation`r=${root(symbols('49'))}=7` },
      { text: 'Отношение объёмов равно третьей степени отношения рёбер. Умножаем 7 само на себя три раза.', formula: equation`k=${pow('7', '3')}=343` },
      { text: 'Проверка на примере: рёбра 1 и 7 дают площади 6 и 294, отношение 49. Объёмы 1 и 343 дают отношение 343. Вводим 343.' },
    ],
  },
  {
    id: 10, difficulty: 'Medium',
    prompt: 'A trapezoid has parallel sides of length 8 and 14 and a height of 5, all in inches. What is its area, in square inches?',
    answer: 55,
    vocabulary: [['trapezoid', 'сущ.', 'трапеция'], ['parallel sides', 'сущ. выражение', 'параллельные стороны, основания'], wordsHeight, wordsSquareInches],
    translation: ['У трапеции параллельные стороны имеют длины 8 и 14 дюймов, а высота равна 5 дюймам. Какова её площадь в квадратных дюймах?'],
    figure: { file: 'area-trapezoid-bases.svg', alt: 'Трапеция с верхним основанием 8 дюймов, нижним 14 дюймов и перпендикулярной высотой 5 дюймов.', caption: 'В формулу входит расстояние между основаниями по перпендикуляру.' },
    strategy: 'Умножь среднее арифметическое длин оснований на высоту трапеции.',
    steps: [
      { text: 'Параллельные стороны длиной 8 и 14 — основания. Высота 5 — расстояние между ними по перпендикуляру.' },
      { text: 'Если соединить две одинаковые трапеции вдоль наклонной стороны, перевернув одну на 180°, получится параллелограмм с основанием 8 + 14 и той же высотой. Площадь одной трапеции — половина его площади.', formula: equation`S=${fraction('8+14', '2')}·5=11·5=55` },
      { text: 'Проверка: при высоте 5 площадь прямоугольника шириной 8 была бы 40, а шириной 14 — 70. Среднее этих площадей равно 55 квадратным дюймам. Вводим 55.' },
    ],
  },
  {
    id: 11, difficulty: 'Hard',
    prompt: 'A decorative glass sphere has a radius of 13 centimeters. A solid cylinder with a radius of 5 centimeters sits inside the sphere so that the center of the sphere is the midpoint of the axis of the cylinder, and every point on the edge of each circular end of the cylinder touches the sphere. What is the volume, in cubic centimeters, of the cylinder?',
    choices: [m`400π`, m`650π`, m`300π`, m`600π`],
    answer: 'D',
    vocabulary: [['sphere', 'сущ.', 'сфера'], ['solid cylinder', 'сущ. выражение', 'сплошной цилиндр'], ['midpoint of the axis', 'сущ. выражение', 'середина оси'], ['circular end', 'сущ. выражение', 'круглое основание'], wordsVolume],
    translation: ['Радиус декоративной стеклянной сферы равен 13 см. Внутри неё находится сплошной цилиндр радиуса 5 см. Центр сферы совпадает с серединой оси цилиндра, а окружности обоих его оснований лежат на сфере. Каков объём цилиндра в кубических сантиметрах?'],
    figure: { file: 'area-cylinder-sphere-section.svg', alt: 'В осевом сечении цилиндр — прямоугольник внутри круга. Треугольник от центра сферы к краю основания имеет гипотенузу 13 см, катет 5 см и второй катет h/2.', caption: 'Расстояние от центра сферы до плоскости основания цилиндра равно половине его высоты.' },
    strategy: 'Проведи сечение через ось цилиндра. Найди половину его высоты по теореме Пифагора, затем вычисли объём.',
    steps: [
      { text: 'В осевом сечении цилиндр — прямоугольник, а сфера даёт окружность. От центра сферы до угла прямоугольника идёт радиус 13 см. Горизонтальный катет длиной 5 см — радиус цилиндра, вертикальный — половина его высоты.' },
      { text: 'Из квадрата гипотенузы вычитаем квадрат известного катета. Получаем 144, значит, положительная длина второго катета равна 12 см. Полная высота h равна 24 см.', formula: equation`${pow('13', '2')}−${pow('5', '2')}=169−25=144, h=2·12=24` },
      { text: 'Объём цилиндра равен площади круглого основания, умноженной на высоту. Подставляем радиус 5 см и высоту 24 см.', formula: equation`V=π·${pow('5', '2')}·24=600π` },
      { text: 'Ответ D. Проверка: катеты 5 и 12 действительно дают гипотенузу 13. В C посчитан объём половины цилиндра, а в B вместо высоты цилиндра использован диаметр сферы 26 см.' },
    ],
  },
  {
    id: 12, difficulty: 'Easy',
    prompt: 'A fish tank is shaped like a rectangular prism that is 50 centimeters long, 30 centimeters wide, and 40 centimeters tall. The tank is filled with water to a depth of 20 centimeters. What is the volume, in cubic centimeters, of the water in the tank?',
    choices: ['1,500', '30,000', '100', '60,000'],
    answer: 'B',
    vocabulary: [['fish tank', 'сущ. выражение', 'аквариум'], wordsPrism, ['to a depth of', 'выражение', 'до глубины'], ['cubic centimeters', 'сущ. выражение', 'кубические сантиметры']],
    translation: ['Аквариум имеет форму прямоугольного параллелепипеда длиной 50 см, шириной 30 см и высотой 40 см. Он заполнен водой до глубины 20 см. Каков объём воды в аквариуме в кубических сантиметрах?'],
    strategy: 'У слоя воды то же основание, что и у аквариума. Высота слоя равна глубине воды.',
    steps: [
      { text: 'Находим площадь дна: 50 · 30 = 1 500 см². Вода занимает всё дно, но поднимается только на 20 см.' },
      { text: 'Умножаем площадь основания слоя воды на его высоту.', formula: equation`V=50·30·20=30000` },
      { text: 'Ответ B. Вода занимает половину высоты, поэтому её объём равен половине полного объёма 60 000 см³ из D. В A дана только площадь дна, а в C сложены длины вместо перемножения.' },
    ],
  },
  {
    id: 13, difficulty: 'Hard',
    prompt: 'A solid wooden cube has edges of length 10 centimeters. A square hole with sides of length 2 centimeters is cut straight through the cube from the center of one face to the center of the opposite face, so that the sides of the hole are parallel to the edges of the cube and the hole is a rectangular prism with a 2-by-2 square cross section. What is the total surface area, in square centimeters, of the resulting solid, including the inside walls of the hole?',
    answer: 672,
    vocabulary: [wordsEdge, ['cut straight through', 'глаг. выражение', 'вырезают насквозь по прямой'], ['opposite face', 'сущ. выражение', 'противоположная грань'], ['square cross section', 'сущ. выражение', 'квадратное поперечное сечение'], ['inside walls', 'сущ. выражение', 'внутренние стенки'], wordsSurface],
    translation: ['У цельного деревянного куба ребро равно 10 см. В нём вырезают сквозное квадратное отверстие со стороной 2 см по прямой от центра одной грани до центра противоположной. Стороны отверстия параллельны рёбрам куба. Отверстие имеет форму прямоугольного параллелепипеда с квадратным поперечным сечением 2 × 2 см. Какова полная площадь поверхности оставшегося тела в квадратных сантиметрах, включая внутренние стенки отверстия?'],
    figure: { file: 'area-square-tunnel.svg', alt: 'На каждой из двух противоположных граней удалён квадрат 2 на 2. На продольном сечении виден сквозной канал длиной 10, шириной 2. Внутри у канала четыре прямоугольные стенки 10 на 2.', caption: 'Два квадратных проёма убирают площадь снаружи. Четыре длинные стенки добавляют площадь внутри.' },
    strategy: 'Посчитай исходную площадь куба. Отдельно вычти два проёма и прибавь четыре внутренние стенки сквозного канала.',
    steps: [
      { text: 'У исходного куба шесть граней по 10 · 10 = 100 см². Общая площадь 600 см².' },
      { text: 'Отверстие проходит насквозь, поэтому снаружи исчезают два квадрата площадью 2 · 2 = 4 см² каждый. Остаётся 592 см² наружной поверхности.', formula: equation`600−2·4=592` },
      { text: 'Канал проходит через всю толщину куба, значит, его длина 10 см. Квадратное сечение имеет четыре стороны длиной 2 см. Каждая сторона образует внутреннюю прямоугольную стенку площадью 20 см².', formula: equation`4·(10·2)=80` },
      { text: 'Складываем наружную и внутреннюю площади: 592 + 80 = 672 см². У сквозного канала нет торцевых стенок, их прибавлять не нужно. Вводим 672.' },
    ],
  },
  {
    id: 14, difficulty: 'Medium',
    prompt: 'A rectangle has an area of 48 square meters and a width of 6 meters. What is its length, in meters?',
    choices: ['8', '288', '6', '42'],
    answer: 'A',
    vocabulary: [wordsLength, wordsWidth, ['area', 'сущ.', 'площадь'], ['square meters', 'сущ. выражение', 'квадратные метры']],
    translation: ['Площадь прямоугольника равна 48 квадратным метрам, а ширина — 6 метрам. Какова его длина в метрах?'],
    strategy: 'В формуле площади прямоугольника вырази неизвестную длину делением на ширину.',
    steps: [
      { text: 'Пусть l — длина. Площадь равна длине, умноженной на ширину. Подставляем известные значения.', formula: equation`6l=48` },
      { text: 'Делим обе части на 6. Квадратные метры, поделённые на метры, дают метры.', formula: equation`l=${fraction('48', '6')}=8` },
      { text: 'Ответ A. Проверка: 8 · 6 = 48. В B площадь умножили на ширину, в C повторили саму ширину, а в D вычли её из площади.' },
    ],
  },
  {
    id: 15, difficulty: 'Medium',
    prompt: ['A square pyramid has a base area of 36 square feet and a height of 10 feet. What is its volume, in cubic feet?\n(Volume = ', oneThird, ' · base area · height.)'],
    answer: 120,
    vocabulary: [['square pyramid', 'сущ. выражение', 'пирамида с квадратным основанием'], wordsBase, wordsHeight, ['cubic feet', 'сущ. выражение', 'кубические футы']],
    translation: [['Площадь основания пирамиды с квадратным основанием равна 36 квадратным футам, а высота — 10 футам. Каков её объём в кубических футах?\n(Объём = ', oneThird, ' · площадь основания · высота.)']],
    strategy: 'Подставь уже известную площадь основания. Объём пирамиды равен трети объёма призмы с тем же основанием и высотой.',
    steps: [
      { text: 'Площадь основания 36 квадратных футов уже дана. Высота 10 футов — расстояние от вершины до плоскости основания по перпендикуляру.' },
      { text: 'Умножаем площадь основания на высоту и берём треть произведения.', formula: equation`V=${fraction('1', '3')}·36·10=12·10=120` },
      { text: 'Проверка: соответствующая призма имеет объём 360 кубических футов. Три объёма пирамиды по 120 дают 360. Вводим 120.' },
    ],
  },
];
