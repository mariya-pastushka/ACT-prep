const ref = (id, en, ru, previewEn, previewRu) => ({id, en, ru, previewEn, previewRu});

const sources = {
 temperature: ref('s11-temperature', 'Hemoglobin · Figure 1 · temperature', 'Гемоглобин · рисунок 1 · температура',
  'Choose the temperature curve first; then read oxygen pressure on x and saturation on y.',
  'Сначала выбери кривую температуры. По x читай давление O₂, по y — процент насыщения.'),
 carbonDioxide: ref('s11-carbon-dioxide', 'Hemoglobin · Figure 2 · CO₂ pressure', 'Гемоглобин · рисунок 2 · давление CO₂',
  'The curve labels show CO₂ pressure. The horizontal axis still shows oxygen pressure.',
  'Подписи кривых показывают давление CO₂. Горизонтальная ось всё так же показывает давление O₂.'),
 paths: ref('s11-wave-paths', 'Earthquakes · Figure 1 · layers and paths', 'Землетрясения · рисунок 1 · слои и пути волн',
  'Read the span of the mesosphere bracket and the layers crossed by each wave.',
  'Проследи скобку мезосферы и проверь, через какие слои проходит каждая волна.'),
 waveTable: ref('s11-wave-table', 'Earthquakes · Table 1 · depth and velocity', 'Землетрясения · таблица 1 · глубина и скорость',
  'L and S include 3 m/s; their depth ranges differ sharply.',
  'Скорость 3 м/с подходит к L и S по таблице. Их глубины сильно отличаются.'),
 waveS: ref('s11-wave-s', 'Table 1 · S-wave row', 'Таблица 1 · строка S-wave',
  'S-wave: 0–2921 km and 3.0–4.0 m/s in the supplied table.',
  'Для S-волны указаны глубина 0–2921 км и скорость 3,0–4,0 м/с.'),
 probabilities: ref('s11-earthquake-probabilities', 'Earthquakes · Figure 2 · future probabilities',
  'Землетрясения · рисунок 2 · будущие вероятности',
  'Use the percent chart for the next 30 years.',
  'Используй график в процентах для следующих 30 лет.'),
 counts: ref('s11-earthquake-counts', 'Earthquakes · Figure 2 · past counts', 'Землетрясения · рисунок 2 · прошлые наблюдения',
  'Magnitude 5.0: 60,242 recorded earthquakes. Magnitude 5.5: 31,860.',
  'Магнитуда 5,0: зафиксировано 60 242 землетрясения. Магнитуда 5,5: 31 860.'),
};

function question(id, key, topic, prompt, options, refs, [evidence, reasoning], russian, distractors) {
 const labels = id % 2 ? 'FGHJ' : 'ABCD';
 const wrong = Object.entries(distractors);
 return {
  id, key, topic, prompt, sources: refs,
  choices: options.map((text, i) => ({label: labels[i], text})),
  en: {evidence, reasoning, alternatives: wrong.map(([label, [en]]) => label + '. ' + en)},
  ru: {...russian, distractors: wrong.map(([label, [, ru]]) => label + '. ' + ru)},
 };
}

export const scienceQuestions = [
 question(1, 'F', 'Compare rises on one curve',
  'According to Figure 1, if the temperature is 42°C, which of the following changes in pressure of oxygen will cause the least increase in the percent of hemoglobin saturated with O₂?',
  ['0–15 mmHg', '15–30 mmHg', '30–45 mmHg', '45–60 mmHg'], [sources.temperature],
  [
   'On the 42°C curve, the saturation at 0, 15, 30, 45, and 60 mmHg is about 0%, 4%, 17%, 33%, and 50%, respectively.',
   'The four pressure intervals are equally wide. Subtract the starting saturation from the ending saturation for each interval. The approximate rises are 4, 13, 16, and 17 percentage points. The first interval has the smallest rise, so F.',
  ], {
   ask: 'Какой шаг давления O₂ даёт самый маленький прирост насыщения при 42 °C?',
   data: 'Figure 1. На нижней кривой 42 °C последовательно читаем около 0%, 4%, 17%, 33% и 50% при давлении 0, 15, 30, 45 и 60 мм рт. ст.',
   steps: ['Оставь только линию 42 °C. Каждый вариант меняет давление на одинаковые 15 мм рт. ст.',
    'Считай подъём по вертикали. Для 0–15 это примерно 4 − 0 = 4 процентных пункта. Дальше получаются примерно 13, 16 и 17.',
    'Самый малый подъём у первого участка. На рисунке он самый пологий из четырёх. Это F.'],
   concept: 'Для прироста вычитай начальное значение из конечного. Разность двух показаний в процентах выражается в процентных пунктах.',
  }, {
   G: ['The curve rises from around 4% to 17%, a larger change than the first interval.', 'Прирост около 13 пунктов, что больше первых 4.'],
   H: ['From 30 to 45 mmHg the curve climbs from roughly 17% to 33%.', 'Прирост около 16 пунктов. Этот участок заметно круче начального.'],
   J: ['From 45 to 60 mmHg the change is roughly 33% to 50%, also above the first rise.', 'Разность около 17 пунктов. Это тоже больше прироста при 0–15.'],
  }),
 question(2, 'C', 'Read the correct curve at each given pressure',
  'According to Figure 1, which of the following sets of temperature and pressure of oxygen results in the lowest hemoglobin saturation with oxygen?',
  ['37°C, 45 mmHg', '37°C, 60 mmHg', '42°C, 45 mmHg', '42°C, 60 mmHg'], [sources.temperature],
  [
   'At 45 mmHg, the curve for 42°C is about 33% and the 37°C curve is about 39%. At 60 mmHg both curves are higher than at 45 mmHg.',
   'Lower pressure wins on either individual curve, and at 45 mmHg the 42°C curve is lower. The combination of 42°C and 45 mmHg gives the smallest of the four readings, C.',
  ], {
   ask: 'У какой пары «температура + давление кислорода» наименьший процент насыщения?',
   data: 'На Figure 1 при 45 мм рт. ст. кривые 37 и 42 °C дают примерно 39% и 33%. При 60 мм рт. ст. — примерно 59% и 50%.',
   steps: ['Для каждой пары выбери температуру по легенде и отметь на оси x давление O₂.',
    'Поднимись от давления до выбранной линии и считай процент по оси y. Для обеих температур 45 мм рт. ст. даёт более низкое насыщение, чем 60.',
    'Сравни оставшиеся две точки при 45. Нижняя кривая — 42 °C, около 33%. Это C.'],
   concept: 'Если в вариантах одновременно меняются x и сама кривая, оценивай их в две операции. Сначала зафиксируй x, затем сравни нужные линии.',
  }, {
   A: ['At the same 45 mmHg, the 37°C curve is above the 42°C curve.', 'Давление то же, но линия 37 °C при 45 мм рт. ст. выше линии 42 °C.'],
   B: ['At 60 mmHg, the 37°C reading is close to 59%, above C.', 'При 37 °C и 60 мм рт. ст. получаем около 59%, больше 33%.'],
   D: ['The 42°C curve rises from about 33% at 45 mmHg to 50% at 60 mmHg.', 'Температура та же, но при увеличении давления до 60 насыщение поднимается примерно до 50%.'],
  }),
 question(3, 'J', 'Extrapolate beyond the labeled temperature curves',
  'According to Figure 1, if the pressure of oxygen is 100 mmHg and 65% of hemoglobin molecules are saturated with oxygen, then the core body temperature is most likely within which of the following ranges?',
  ['Less than 30°C', '30°C–37°C', '37°C–42°C', 'Greater than 42°C'], [sources.temperature],
  [
   'At an oxygen pressure near 100 mmHg, even the 42°C curve is around 77%. At the same pressure, the 37°C and 30°C curves lie higher.',
   'The target of 65% is below the 42°C curve. As temperature increases in Figure 1, the curve gets lower at a fixed oxygen pressure. Continuing that pattern gives a temperature above 42°C, so J. The graph does not establish an exact temperature.',
  ], {
   ask: 'В какой температурный диапазон попадает точка 100 мм рт. ст. и 65%?',
   data: 'Около x = 100 самая низкая из подписанных кривых, 42 °C, даёт примерно 77%. Нужная точка 65% лежит ниже.',
   steps: ['Зафиксируй x = 100. В этом вопросе меняется кривая температуры, а давление O₂ остаётся тем же.',
    'При переходе от 30 °C к 37 °C и 42 °C насыщение при данном давлении падает. Даже 42 °C даёт больше 65%.',
    'Чтобы попасть ещё ниже, продолжаем этот тренд к температуре выше 42 °C. Это J, оценка за пределами подписанных кривых.'],
   concept: 'Экстраполяция — оценка за пределами имеющихся данных. Здесь можно определить направление, а для конкретной температуры понадобилась бы ещё одна кривая.',
  }, {
   F: ['Going below 30°C would move in the direction of higher saturation on the plotted trend.', 'Температура ниже 30 °C продолжила бы тренд к ещё более высокому насыщению.'],
   G: ['Temperatures between 30°C and 37°C are bracketed by two curves already well above 65%.', 'Обе линии, 30 и 37 °C, выше искомых 65%. Значение между ними тоже не подходит по тренду.'],
   H: ['The 37°C and 42°C curves are each above the target near 100 mmHg.', 'Даже нижняя граница по насыщению, линия 42 °C, даёт около 77%. В интервале 37–42 °C значение 65% не получается по графику.'],
  }),
 question(4, 'B', 'Bracket an unknown CO₂ pressure',
  'Based on Figure 2, if an individual has 70% of his hemoglobin molecules saturated at a pressure of 75 mmHg of oxygen, then the individual’s carbon dioxide pressure is most likely closest to which of the following?',
  ['30 mmHg', '50 mmHg', '70 mmHg', '90 mmHg'], [sources.carbonDioxide],
  [
   'At 75 mmHg oxygen pressure, the 40 mmHg CO₂ curve is around 81% saturation. The 90 mmHg CO₂ curve is near 4%. The 70% target lies between them and is much closer to the 40 mmHg curve.',
   'The unknown CO₂ pressure is probably a little above 40 mmHg. A simple local estimate between the two curves gives about 47 mmHg, which is closest to 50 mmHg, B. The interpolation is an estimate from the figure.',
  ], {
   ask: 'При O₂ = 75 мм рт. ст. и насыщении 70% какое из предложенных давлений CO₂ ближе?',
   data: 'На Figure 2 при одном и том же x = 75 кривая CO₂ = 40 даёт около 81%, а CO₂ = 90 — около 4%.',
   steps: ['Сначала поставь x = 75. Это давление O₂, его берём с оси x. CO₂ ищем по подписи линии.',
    'На вертикали x = 75 отметь 70%. Точка ниже кривой CO₂ = 40 и намного выше кривой CO₂ = 90. Значит, по тренду давление CO₂ немного больше 40.',
    'Грубая линейная оценка проходит около 11 из 77 пунктов между кривыми. Получается 40 + 50 × 11/77 ≈ 47 мм рт. ст. Из вариантов ближе всего 50.'],
   concept: 'Интерполяция — оценка между двумя известными значениями. Если зависимость между линиями неизвестна, результат остаётся приблизительным.',
  }, {
   A: ['30 mmHg is below 40 mmHg, where the curve trend would give a saturation above the 40 mmHg reading.', '30 ниже 40. При таком изменении CO₂ насыщение, по рисунку, пошло бы выше 81%, а нужно снизить до 70%.'],
   C: ['70 mmHg is much farther from the 40 mmHg CO₂ curve. Also, the given 70 is a saturation percentage.', '70 мм рт. ст. слишком далеко от оценки около 47. Число 70 в условии дано в процентах, это другая величина.'],
   D: ['The plotted 90 mmHg curve gives very low saturation at 75 mmHg oxygen pressure.', 'При CO₂ = 90 график даёт около 4% при том же O₂, гораздо ниже 70%.'],
  }),
 question(5, 'F', 'Read the shape of a single curve from left to right',
  'According to Figure 2, at a CO₂ pressure of 90 mmHg, as the pressure of O₂ is increased from 45 mmHg to 90 mmHg, the percent of hemoglobin saturated with oxygen:',
  ['remains constant, then increases.', 'remains constant, then decreases.', 'increases, then decreases.', 'decreases, then increases.'], [sources.carbonDioxide],
  [
   'The 90 mmHg CO₂ curve is essentially at the baseline from oxygen pressure 45 mmHg to about 65 mmHg. By 90 mmHg oxygen pressure it has risen to around 19%.',
   'Read left to right along that one curve. The first portion stays at approximately zero on the figure, then the curve rises. F describes both parts.',
  ], {
   ask: 'Что сначала происходит с насыщением и как оно меняется потом при фиксированном CO₂ = 90?',
   data: 'Кривая с подписью CO₂ = 90 сначала лежит у нуля. Около 65 мм рт. ст. давления O₂ она начинает подниматься и при x = 90 даёт около 19%.',
   steps: ['Выбери линию по CO₂ = 90. Числа 45 и 90 из диапазона относятся к O₂, поэтому их читаем по горизонтали.',
    'Проследи участок слева направо. С 45 примерно до 65 насыщение на рисунке практически не меняется.',
    'После этого линия поднимается к x = 90. Порядок «сначала почти постоянно, затем растёт» означает F.'],
   concept: 'Подпись кривой отвечает за фиксированное условие, а ось x показывает, что меняют. Два давления могут иметь одинаковые числа, оставаясь разными величинами.',
  }, {
   G: ['The initial flat portion fits, but the final portion climbs.', 'Начальный ровный участок распознан верно. Дальше линия поднимается, поэтому decreases не подходит.'],
   H: ['The graph begins near the baseline and does not turn down after rising.', 'Первый этап почти горизонтальный. После подъёма спада на этом интервале нет.'],
   J: ['The curve does not first fall from the baseline.', 'Кривая начинается около нуля и вначале не уходит вниз.'],
  }),
 question(6, 'C', 'Read the span of a bracket across physical layers',
  'Figure 1 defines the mesosphere as a region of the Earth that overlaps which of the following layers?',
  ['II only', 'I and II only', 'II and III only', 'I, II, and III'], [sources.paths],
  [
   'On the Earth cross-section, the mesosphere bracket reaches across the outer mantle and inner mantle, ending at the outer-core boundary.',
   'II and III both overlap the bracket over a span. The outer core, I, starts at the boundary and is outside that span. C includes exactly the two mantle bands. The question refers to the Earth’s interior in this figure.',
  ], {
   ask: 'Какие слои пересекает скобка с подписью mesosphere на схеме Земли?',
   data: 'Figure 1 показывает разрез Земли. II — внутренняя мантия, III — внешняя мантия, I — внешнее ядро.',
   steps: ['Найди на правой стороне рисунка скобку mesosphere. В этом задании она относится к недрам Земли, поэтому в формулировке уточнили слово «слои».',
    'Проследи скобку от поверхности вглубь. Она проходит по внешней и внутренней мантии.',
    'Скобка заканчивается у границы внешнего ядра. Общего участка внутри ядра нет, поэтому выбираем II и III, вариант C.'],
   concept: 'Сравни интервалы на схеме. Касание границы слоя и пересечение части слоя обозначают разные вещи.',
  }, {
   A: ['It includes the inner mantle but omits the outer mantle.', 'Внутренняя мантия включена правильно, но внешняя мантия тоже занимает часть скобки.'],
   B: ['The outer core sits beyond the bracket, and the outer mantle is missing from the answer.', 'Внешнее ядро находится за концом скобки, а внешняя мантия ошибочно пропущена.'],
   D: ['It adds the outer core to the two correct mantle bands.', 'Обе мантии названы верно. Лишний пункт — I, внешнее ядро.'],
  }),
 question(7, 'G', 'Cross-check velocity and depth',
  'A series of seismic waves was observed from an observation station. The average crust velocity of these waves was 3 m/s, and their maximum depth occurred in the inner mantle. Based on Figure 1 and Table 1, the seismic waves observed were most likely:',
  ['L-waves.', 'S-waves.', 'P-waves.', 'K-waves.'], [sources.waveTable, sources.waveS, sources.paths],
  [
   'In Table 1, 3 m/s is in the L-wave and S-wave velocity ranges as printed. Figure 1 shows L-waves near the surface and the S-wave path in the inner mantle.',
   'The velocity narrows the choices to L and S. Their paths distinguish them: only S matches the reported maximum depth in the inner mantle. The answer is G.',
  ], {
   ask: 'Какая волна одновременно подходит по скорости 3 м/с и по глубине до внутренней мантии?',
   data: 'По Table 1 скорость 3 входит в диапазоны L (2,0–4,5) и S (3,0–4,0). Figure 1 показывает путь L у поверхности, а путь S уходит во внутреннюю мантию.',
   steps: ['Сначала проверь столбец скорости. 3 входит в два диапазона, поэтому по одному числу ответ выбрать нельзя.',
    'Примени второе условие. L проходит почти по поверхности и в таблице ограничена 10 км. S проникает до внутренней мантии.',
    'Только S удовлетворяет обеим подсказкам. Выбираем G. Единицы читаем так, как они указаны в таблице упражнения.'],
   concept: 'Если условие даёт два признака, оставь только строки, которые проходят оба фильтра. Один удачный показатель ещё не делает ответ верным.',
  }, {
   F: ['The speed fits, but L-waves are limited to 0–10 km in Table 1.', 'Скорость подходит, зато диапазон глубины 0–10 км не доходит до внутренней мантии.'],
   H: ['P-waves are listed at 5.0–7.0 m/s and extend deeper in the schematic.', 'В строке P скорость 5,0–7,0 м/с. Число 3 туда не входит, а путь на рисунке проходит глубже.'],
   J: ['K-waves have no row or path in the supplied material.', 'В этих данных K-волна не показана, сопоставить её скорость и путь невозможно.'],
  }),
 question(8, 'C', 'Compare the later probability with half of the first',
  'Given the data in Figure 2, the future probability of an earthquake occurrence decreases by more than half when comparing which of the following two Richter scale magnitudes?',
  ['5.0 and 6.0', '6.0 and 6.5', '6.5 and 7.5', '7.5 and 8.0'], [sources.probabilities],
  [
   'The future probabilities for magnitudes 6.5 and 7.5 are 70% and 32%. Half of 70% is 35%.',
   'Since 32% is below 35%, the later probability is less than half of the first. The decrease is 38 percentage points, about 54% of the original 70%. Only pair C meets the question’s condition.',
  ], {
   ask: 'У какой пары новая вероятность меньше половины первоначальной?',
   data: 'На графике будущих вероятностей значения для 6,5 и 7,5 равны 70% и 32%.',
   steps: ['Выбери будущий график с процентами. Верхний график показывает прошлое количество событий.',
    'Подели первое значение пополам: 70% ÷ 2 = 35%. Сравни 32% с порогом 35%.',
    '32% меньше половины, значит, уменьшение составило больше половины исходного. Разница 38 процентных пунктов, а относительно исходных 70% это около 54%. Выбираем C.'],
   concept: '«Уменьшилось больше чем наполовину» означает «остаток < начало ÷ 2». Совпадение с половиной не проходит строгое more than.',
  }, {
   A: ['88% remains above half of 100%, which is 50%.', '100% → 88%. Половина исходного — 50%, а 88% выше.'],
   B: ['70% remains above half of 88%, which is 44%.', '88% → 70%. Результат 70% выше порога 44%.'],
   D: ['20% remains above half of 32%, which is 16%.', '32% → 20%. Половина 32% равна 16%, и 20% всё ещё больше.'],
  }),
 question(9, 'J', 'Compare only the intervals offered',
  'According to Figure 2, the probability of a future earthquake occurrence is lowest for which of the following ranges of Richter scale magnitude?',
  ['5.5 to 6.0', '6.0 to 6.5', '6.5 to 7.0', '7.0 to 7.5'], [sources.probabilities],
  [
   'The future probability bars decrease from 98% at 5.5 to 88% at 6.0, 70% at 6.5, 49% at 7.0, and 32% at 7.5.',
   'The highest-magnitude range among the options is 7.0 to 7.5. Its plotted values, 49% and 32%, are the lowest pair offered. The graph gives 20% at magnitude 8.0, which is outside the answer choices. J is the best listed range.',
  ], {
   ask: 'У какого из четырёх указанных интервалов магнитуд будущая вероятность самая низкая?',
   data: 'На графике будущих вероятностей столбики падают слева направо. Для 7,0 указано 49%, а для 7,5 — 32%.',
   steps: ['Проверь подпись next 30 years (следующие 30 лет). На этом графике высота — вероятность.',
    'Сравни пары по границам. Среди данных в вариантах 7,0–7,5 расположен дальше всех вправо, а его столбики самые низкие.',
    'У 8,0 на рисунке вероятность ещё ниже, но ни в одной паре 8,0 не предложено. Выбираем J.'],
   concept: 'Сравнивай вероятность из графика в пределах предложенных вариантов. Здесь достаточно прочитать значения на краях интервалов при убывающей последовательности.',
  }, {
   F: ['The 5.5 and 6.0 bars show 98% and 88%.', '98% и 88% выше обеих отметок последней пары.'],
   G: ['The 6.0 and 6.5 bars show 88% and 70%.', 'По графику 88% и 70%, поэтому эта пара тоже выше.'],
   H: ['The 6.5 and 7.0 bars show 70% and 49%. The next interval falls further to 32%.', 'Здесь 70% и 49%. В J 49% — начало, а конец уже 32%, так что J ниже.'],
  }),
 question(10, 'B', 'Form the ratio in the order asked',
  'Based on Figure 2, the ratio of Richter scale 5.5 earthquakes to Richter scale 5.0 earthquakes in the last 30 years can be expressed approximately by which of the following fractions?',
  ['1/3', '1/2', '2/3', '3/2'], [sources.counts],
  [
   'The past-30-years chart gives 31,860 events of magnitude 5.5 and 60,242 events of magnitude 5.0.',
   'Use the order “5.5 to 5.0”: 31,860 ÷ 60,242 ≈ 0.529. That is closest to 1/2 = 0.50, option B.',
  ], {
   ask: 'Какой дробью примерно выражается число событий магнитуды 5,5 по отношению к числу событий магнитуды 5,0?',
   data: 'На графике past 30 years (прошлые 30 лет) при магнитуде 5,5 указано 31 860, а при 5,0 — 60 242.',
   steps: ['Выбери столбики с количеством событий. Вопрос о прошлом, поэтому проценты будущего графика здесь не используются.',
    'Порядок «5,5 к 5,0» означает 31 860 / 60 242. Половина 60 242 равна 30 121, а 31 860 лишь немного больше.',
    'Точное отношение примерно 0,529. Ближайшая дробь из списка — 1/2. Выбираем B.'],
   concept: '«A к B» записывается как A/B. Примерное отношение можно определить без калькулятора, сравнив числитель с половиной знаменателя.',
  }, {
   A: ['One-third of 60,242 is about 20,081, well below 31,860.', 'Треть от 60 242 — около 20 081, заметно меньше 31 860.'],
   C: ['Two-thirds is about 0.667, farther from 0.529 than 0.50 is.', 'Две трети — примерно 0,667, дальше от 0,529, чем 0,50.'],
   D: ['Three-halves is greater than 1, but 31,860 is smaller than 60,242.', '3/2 больше единицы. В нашем отношении числитель меньше знаменателя, поэтому результат меньше единицы.'],
  }),
];
