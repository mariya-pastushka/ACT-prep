import {sourceRefs} from './english-passage.mjs';

const lessons = [
 {
  title:'Сначала прочитай до и после подчёркивания',
  enTitle:'Precision and conciseness',
  explain:[
   'В №31 слово subway (метро) сохраняет важное уточнение, а veteran (опытный) передаёт ту же мысль короче, чем длинное определение. Перед сокращением реши, какая деталь нужна читателю.',
   'В №34 as a child (в детстве) остаётся за подчёркиванием. В №41 at first (сначала) и about what … (о том, что…) уже объясняют время и причину замешательства. Прочитай обе стороны границы, чтобы увидеть повтор.',
  ],
  formula:'Подставь вариант в целое предложение → проверь, сохранён ли смысл → убери повтор.',
  examples:[['She rode the subway every day as a child.', 'В детстве она каждый день ездила на метро. Период указан один раз, а транспорт назван точно.']],
  notebook:'Выпиши одну деталь, которую важно сохранить в №31, и один повтор, который можно убрать в №34.',
  en:'Keep the words that identify the subject. Delete a phrase when the unchanged text already expresses its meaning.',
  example:'“An experienced subway rider” keeps the type of transport and the amount of experience clear.',
 },
 {
  title:'Определи, что именно делает знак препинания',
  enTitle:'Modifiers, commas, and sentence boundaries',
  explain:[
   'В №32 named Sasha (по имени Саша) уточняет, кого представляют. В №33 dense и intricate — два прилагательных при routes (маршрутах). Поэтому в одном месте оборот читаем слитно, а в другом запятой разделяем две характеристики.',
   'В №39 though (однако) выделяется с двух сторон. В №38 по обе стороны точки с запятой есть своя основа. В №43 после слова expression (выражение лица) можно закончить мысль точкой.',
  ],
  formula:'Уточняющее определение держи рядом с существительным. У вставки проверь два края. Для точки и точки с запятой найди две законченные мысли.',
  examples:[['After a pause, however, I saw the sign. Sasha had already spotted it.', 'Однако после паузы я увидела табличку. Саша уже заметил её. Вставное слово обособлено, а законченные мысли разделены точкой.']],
  notebook:'В №38 выпиши две основы. В №39 прочитай предложение без though и верни слово на место с двумя запятыми.',
  en:'Check whether punctuation separates coordinate items, marks a parenthetical word, or joins two complete clauses.',
  example:'I looked at the map; Sasha looked at the signs.',
 },
 {
  title:'Отслеживай обладателя, действующее лицо и время',
  enTitle:'Possession, reference, and future in the past',
  explain:[
   'В №35 family’s (семьи) обозначает одного обладателя, даже если warnings (предупреждений) несколько. В №37 her грамматически единственного числа, но подходит к двум женщинам. Для ясности нужен конкретный ориентир.',
   'В №44 сначала действует Саша, потом рассказчица. В №42 I wondered (я задумалась) переносит точку отсчёта в прошлое, а would be (будет) описывает возможность, которую она тогда ещё ожидала проверить.',
  ],
  formula:'Чьё? Кто действует? Когда действие происходит относительно рассказанного момента?',
  examples:[['I wondered if the guide would return. The guide’s bag was still there.', 'Я задумалась, вернётся ли гид. Его сумка ещё была там. Would описывает более поздний момент, ’s — принадлежность одному человеку.']],
  notebook:'В №44 подчеркни глаголы и подпиши исполнителя каждого. В №42 сначала запиши прямой вопрос, затем передай его после I wondered.',
  en:'Count possessors, resolve pronoun ambiguity, and use “would” for a later event viewed from a past reporting moment.',
  example:'She wondered if the train would arrive soon.',
 },
 {
  title:'Проверяй работу фразы в абзаце',
  enTitle:'Coherence, paragraph openings, and clarity',
  explain:[
   'В №36 this fear (этот страх) требует уже названного страха. Поставь причину и чувство до фразы о том, как рассказчица с ним справилась. В №40 правильное начало одновременно вводит ожидание поезда и передаёт неловкость.',
   'В №45 сначала назови действие, затем проверь, к чему относится filled with (наполненные). Пещеры содержат сокровища, а рассказчица их исследует. Сближение оборота с caverns делает образ понятным.',
  ],
  formula:'Отсылка → уже известная мысль. Вступление → все функции из вопроса. Определение → ближайший подходящий предмет.',
  examples:[['I feared the dark tunnel. My friend helped me overcome this fear.', 'Я боялась тёмного тоннеля. Друг помог мне преодолеть этот страх. Ссылка this fear понятна сразу.']],
  notebook:'В №40 назови отдельно действие и чувство. В №45 соедини стрелкой filled with и слово, которое оно описывает.',
  en:'Place definitions before references, make an opening do each requested job, and keep modifiers next to what they describe.',
  example:'I imagined exploring a tunnel filled with lights.',
 },
];

export const lecture = lessons.map(({enTitle,en,example}) => ({title:enTitle,en,example}));
export const lectureRu = lessons.map(({title,explain,formula,examples,notebook}) => ({title,explain,formula,examples,notebook}));

const word = (word,meaning,ref,context,contextRu,example,exampleRu) =>
 ({word,meaning,source:sourceRefs[ref],context,contextRu,example,exampleRu});

export const vocabularyNotebook = {
 title:'Вокабуляр к Going Underground',
 intro:'Прочитай выражение в исходном абзаце и сравни с новым примером.',
 vocabulary:[
  word('veteran rider','опытный пассажир','first','a veteran subway rider','опытный пассажир метро','A veteran rider knows which exit is closest.','Опытный пассажир знает, какой выход ближе.'),
  word('the ins and outs','все тонкости и особенности','fourth','to learn the ins and outs of the New York subways','разобраться во всех тонкостях нью-йоркского метро','She knows the ins and outs of the ticket system.','Она знает все тонкости системы продажи билетов.'),
  word('imposing-looking','внушительный на вид','token','the imposing-looking woman on the left','внушительная на вид женщина слева','An imposing-looking guard stood at the entrance.','У входа стоял охранник внушительного вида.'),
  word('landmark','ориентир, заметный объект','landmarks','used landmarks to find my way','ориентировалась по заметным местам','Use the clock tower as a landmark.','Используй башню с часами как ориентир.'),
  word('conspicuous','заметный, бросающийся в глаза','waiting','I felt very conspicuous','мне казалось, что я слишком выделяюсь','I felt conspicuous in my bright orange coat.','В ярко-оранжевом пальто мне казалось, что я выделяюсь.'),
  word('nudge','слегка толкнуть','reaction','nudging me playfully in the side','шутливо толкнув меня локтем в бок','She nudged me to get my attention.','Она слегка толкнула меня, чтобы привлечь моё внимание.'),
  word('emerge','появиться, выйти наружу','caverns','was emerging … from fantastic caverns','выходила из сказочных пещер','They emerged from the tunnel into daylight.','Они вышли из тоннеля на дневной свет.'),
 ],
 exercises:[
  {title:'Запятая или нет?',en:'Punctuate “My neighbor named Ana gave me directions.”',ru:'Имя уточняет, кто из соседей помог. Нужна ли запятая?',answerEn:'No comma. “Named Ana” identifies the neighbor.',answerRu:'Запятая не нужна. Named Ana уточняет, какой сосед помог.'},
  {title:'К чему относится оборот?',en:'In “We visited a hall filled with instruments,” what was filled with instruments?',ru:'Найди слово, к которому относится filled with instruments.',answerEn:'The hall. The modifier immediately follows that noun.',answerRu:'Зал. Оборот стоит сразу после hall и описывает именно его.'},
 ],
};
