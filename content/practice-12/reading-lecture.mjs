const lessons = [
 {
  en: ['Vocabulary in context', 'Use the object, the purpose phrase, or the next sentence to test a familiar word in context.', '“Employ it as camouflage” means “use the color as camouflage.”'],
  title: 'Подставь значение слова и перечитай фразу',
  explain: [
   'В №2 оборот as a type of camouflage (в качестве маскировки) объясняет, зачем существу окраска. Это даёт смысл use (использовать) для employ.',
   'В №7 после would be lost (пропала бы впустую) объясняют, куда уходит свет. Он перестаёт выполнять свою задачу, поэтому ближайшее значение — useless (бесполезный).',
  ],
  formula: 'Объект действия → цель или результат → подстановка значения.',
  examples: [['The animal employs its tail as a signal.', 'Животное использует хвост как сигнал. Слово employ уточняется оборотом as a signal.']],
  notebook: 'Рядом с employ запиши, что именно используется. Рядом с lost запиши, какая польза теряется.',
 },
 {
  en: ['Comparison, analogy, and inference', 'Keep the direction of a comparison, explain the shared feature in an analogy, and limit an inference to what the passage supports.', 'The ocean analogy adds depth to the reader’s picture of iridescence.'],
  title: 'Различай сравнение, образ и вывод',
  explain: [
   'В №1 слово than (чем) отделяет точку сравнения. Автор называет одну окраску ярче другой, без численного отношения.',
   'В №4 образ океана помогает представить глубину цвета. В №3 условие if successful (если разработка удастся) ведёт от обещания компании к возможному результату для покупателей.',
  ],
  formula: 'Сравнение → кто ярче? Образ → какое свойство помогает представить? Условие → какой результат прямо следует?',
  examples: [['The new fabric shines like layered glass.', 'Новая ткань блестит, как многослойное стекло. Сравнение помогает представить её вид.']],
  notebook: 'Сформулируй сравнение из строк 18–19 одним предложением и объясни, что именно показывает аналогия в строках 19–21.',
 },
 {
  en: ['Scientific passages: process and evidence', 'Separate what happens, why it happens, and what helps the process. Then check the order of the steps and the scope of each claim.', 'Pigment produces the fluorescent light, and the hole pattern helps it escape.'],
  title: 'Разложи процесс по этапам и проверь границы вывода',
  explain: [
   'В №5 парусники зависят от флуоресценции для общения. В №8 пигмент создаёт свечение, микроотверстия помогают ему выйти, а зеркальный слой перенаправляет свет вверх.',
   'В №9 рассматривается другой процесс. Для структурного цвета порядок такой: свет падает на структуру, отражается под углами, затем одна длина волны возвращается к наблюдателю.',
   'В №6 обычные LED плохо выводят свет. Автор сообщает результат и показывает улучшение, а вопрос F ищет причину исходных потерь. В №10 та же типичная низкая эффективность помогает распознать нетипичную пару.',
  ],
  formula: 'Событие → причина, если названа → результат. Для NOT проверяй, есть ли ответ нужного типа.',
  examples: [['The bulb makes light. The lens directs it. The housing blocks some of it.', 'Лампа создаёт свет. Линза его направляет. Корпус задерживает часть света. У каждого элемента отдельная роль.']],
  notebook: 'Нарисуй две цепочки стрелок, одну для структурного цвета, вторую для флуоресценции парусника. Подпиши, что происходит со светом на каждом шаге.',
 },
];

export const readingLecture = lessons.map(({en:[title, en, example]}) => ({title, en, example}));
export const readingLectureRu = lessons.map(({en, ...lesson}) => lesson);

function word(word, meaning, from, to, context, contextRu, example, exampleRu) {
 return {word, meaning, from, to, context, contextRu, example, exampleRu};
}

export const readingNotebook = {
 title:'Вокабуляр к Practice 12 Reading',
 intro:'У каждого выражения есть фраза из отрывка с переводом и новый пример. Ссылка возвращает к строкам оригинала.',
 vocabulary:[
  word('iridescent', 'переливчатый, меняющий цвет при смене угла зрения', 4, 5, 'brilliant iridescent color on butterfly wings', 'яркий переливчатый цвет на крыльях бабочек', 'The shell looks iridescent in sunlight.', 'На солнце раковина переливается.'),
  word('pigment', 'пигмент, красящее вещество', 18, 21, 'color produced by pigment', 'цвет, создаваемый пигментом', 'The artist mixed a blue pigment with water.', 'Художник смешал синий пигмент с водой.'),
  word('wavelength', 'длина волны', 13, 19, 'each wavelength is reflected at different angles', 'каждая длина волны отражается под разными углами', 'Red light has a longer wavelength than blue light.', 'У красного света длина волны больше, чем у синего.'),
  word('counterfeiting', 'подделывание, изготовление подделок', 23, 24, 'anti-counterfeiting measures', 'меры защиты от подделок', 'The label helps prevent counterfeiting.', 'Этикетка помогает предотвратить подделку.'),
  word('surrealistic', 'необычный, нереальный на вид', 27, 31, 'surrealistic effects they could never obtain with traditional makeup', 'необычные эффекты, которых нельзя было добиться обычной косметикой', 'The lighting gave the stage a surrealistic look.', 'Освещение придало сцене нереальный вид.'),
  word('employ', 'применять, использовать в определённой роли', 35, 36, 'employ it as a type of camouflage', 'использовать окраску как маскировку', 'The team employs mirrors to redirect light.', 'Команда использует зеркала, чтобы перенаправлять свет.'),
  word('extraction efficiency', 'эффективность вывода света', 54, 59, 'a low extraction efficiency of light', 'низкая эффективность вывода света', 'The design improves light extraction efficiency.', 'Конструкция повышает эффективность вывода света.'),
  word('fluorescence', 'флуоресценция, свечение после поглощения излучения', 60, 64, 'they depend on their fluorescence to establish territory and communicate', 'для обозначения территории и общения они зависят от флуоресценции', 'The sample shows bright fluorescence under ultraviolet light.', 'Образец ярко светится под ультрафиолетом.'),
  word('trapped', 'задержанный внутри, не способный выйти', 70, 76, 'being trapped inside the structure', 'задерживаться внутри структуры', 'Some light stays trapped inside the device.', 'Часть света остаётся внутри устройства.'),
  word('run out of avenues to explore', 'исчерпать направления для дальнейшего изучения', 92, 93, 'will run out of avenues to explore', 'исчерпают направления для изучения', 'The researchers have not run out of avenues to explore.', 'У исследователей ещё есть направления для дальнейшей работы.'),
 ],
 exercises:[
  {title:'Проблема или причина?', en:'“Most of the sound could not escape. The new device used a wider opening.” Does this explain why the original sound could not escape?', ru:'Что именно сообщает первое предложение? А второе?', answerEn:'The first reports the problem. The second describes an improvement. The cause in the original device is not stated.', answerRu:'Первое предложение описывает проблему, второе — изменение конструкции. Точную причину потерь в исходном устройстве текст не называет.'},
  {title:'Какой шаг первый?', en:'“The beam reaches a filter, changes direction, and finally reaches the detector.” What happens first?', ru:'Расставь этапы по порядку до слова finally и после него.', answerEn:'The beam reaches the filter first. It changes direction and then reaches the detector.', answerRu:'Сначала луч достигает фильтра, затем меняет направление и только в конце достигает детектора.'},
 ],
};
