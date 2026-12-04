const lessons = [
 {
  en:['Follow time and motivation','Separate the present frame from flashbacks. Identify the exact goal of a decision before using details from its surroundings.','The morning market visit is a present routine. The first supermarket trip is a memory motivated by shared homesickness.'],
  title:'Разделяй настоящее и воспоминания',
  explain:[
   'В №2 утренние покупки связаны с привычкой из Индии. Поздняя работа Рамеша объясняет его отсутствие дома. Это две разные причинные связи.',
   'В №4 продукты с рынка запускают воспоминание, а причину первого похода в супермаркет называет so we could (чтобы мы могли). В №3 сравни начало этого воспоминания с финалом, где рассказчица уже сочетает продукты из обоих магазинов.',
  ],
  formula:'Когда это было? Что сделала героиня? Какую причину или цель называет текст?',
  examples:[['I shop here every week. Years ago I first came to find a familiar spice.', 'Я покупаю здесь каждую неделю. Много лет назад я впервые пришла за знакомой специей. Причина первого визита может отличаться от причины привычки.']],
  notebook:'Для №3 выпиши две короткие цитаты, одну из воспоминания и одну из финала. Для №4 обведи слова, которые вводят цель.',
 },
 {
  en:['Use the narrator’s own reaction','Read the action and the narrator’s reaction separately. Check the sentence after a quote or image for an interpretation of that reaction.','An amiable grin can accompany an exchange that leaves the narrator irritated.'],
  title:'Отличай поведение одного персонажа от чувств другого',
  explain:[
   'В №1 образ бабушки даёт утешение, а в №9 общительность обеих женщин видна по поступкам. Найди для каждой черты конкретное слово или действие.',
   'В №5 surprisingly (удивительно) называет реакцию на расположение отдела. В №6 amiable (дружелюбный) описывает улыбку продавца, а irritation (раздражение) — чувство рассказчицы. В №7 no longer (больше не) отмечает, как изменилось её восприятие товаров.',
  ],
  formula:'Кто действует → какая реакция → чьи это чувства → где это видно в тексте?',
  examples:[['He answered kindly, but I disliked the assumption behind his reply.', 'Он ответил доброжелательно, но мне не понравилось предположение, из которого он исходил. Его тон и моя оценка различаются.']],
  notebook:'В строках 43–50 подчеркни разными цветами поведение продавца и реакцию рассказчицы.',
 },
 {
  en:['Read comparisons in context','A nearby comparison can explain a figurative adjective. Keep explicit contrasts limited to the quality the passage compares.','“So unlike the familiar result” explains the emotional sense of “unfriendly.”'],
  title:'Проверяй, что именно сравнивается',
  explain:[
   'В №8 so unlike (совсем не похожий) объясняет, почему чужая приправа кажется неприветливой. Читай дальше спорного слова и назови предмет, с которым его сравнивают.',
   'В №10 автор прямо сравнивает длительность готовки у рассказчицы, её матери и бабушки. Упоминания одежды или кондиционера не дают такого сравнения между поколениями.',
  ],
  formula:'Объект сравнения → второй объект → конкретное свойство, по которому они различаются.',
  examples:[['The room felt unwelcoming, so unlike the warm kitchen I remembered.', 'Комната казалась неприветливой, такой непохожей на тёплую кухню из моих воспоминаний. Причина оценки раскрывается сравнением.']],
  notebook:'В №8 выпиши оба вида приправы. В №10 сформулируй сравнение так, чтобы в нём остались слова «не всегда».',
 },
];

export const readingLecture = lessons.map(({en:[title,en,example]})=>({title,en,example}));
export const readingLectureRu = lessons.map(({en,...lesson})=>lesson);

const word = (word,meaning,from,to,context,contextRu,example,exampleRu) =>
 ({word,meaning,from,to,context,contextRu,example,exampleRu});

export const readingNotebook = {
 title:'Вокабуляр к A Passage to America',
 intro:'Сопоставь фразу из отрывка с переводом, а затем проверь то же значение в новом примере.',
 vocabulary:[
  word('mull','обдумывать, взвешивать варианты',9,13,'mull the choices for our evening meal','обдумываю варианты ужина','I mulled the choices for a while.','Я некоторое время обдумывала варианты.'),
  word('pore over','внимательно рассматривать',14,16,'pore over the curled turmeric roots','внимательно рассматриваю изогнутые корни куркумы','She pored over the old map.','Она внимательно рассматривала старую карту.'),
  word('brave','отважиться, справиться с тем, что пугает',21,26,'I would brave the supermarket','я решусь пойти в супермаркет','We braved the crowded station.','Мы решились пройти через переполненную станцию.'),
  word('tucked away','запрятанный в стороне',32,36,'tucked away on the end farthest from the doors','запрятанный в самом дальнем от входа конце','The café was tucked away behind the theater.','Кафе спряталось за театром.'),
  word('amiable','дружелюбный, приветливый',43,47,'with a wide, unexpectedly amiable grin','с широкой, неожиданно дружелюбной улыбкой','The clerk gave us an amiable smile.','Продавец приветливо улыбнулся нам.'),
  word('bleach out','обесцвечивать, делать блеклым',51,59,'fluorescent ceiling bulbs effectively bleached out the shelves’ contents','потолочные лампы словно обесцветили содержимое полок','The sunlight bleached out the curtains.','От солнечного света занавески выцвели.'),
  word('consolation','утешение, поддержка',66,70,'whenever I’ve needed consolation or company','когда мне было нужно утешение или чьё-то общество','Her letters were a source of consolation.','Её письма служили утешением.'),
  word('mortar and pestle','ступка и пестик',76,81,'with her mortar and pestle','с помощью ступки и пестика','He ground the spices with a mortar and pestle.','Он растёр специи в ступке пестиком.'),
  word('ward off','защититься от чего-либо, отогнать',82,88,'I decide to ward off the cold','я решаю защититься от холода','She wore a scarf to ward off the cold.','Она надела шарф, чтобы защититься от холода.'),
 ],
 exercises:[
  {title:'Чья это реакция?',en:'“The guide smiled, but I felt uneasy.” Which word describes the narrator’s feeling?',ru:'Раздели действие гида и чувство рассказчика.',answerEn:'Uneasy. The smile belongs to the guide.',answerRu:'Uneasy — «неспокойно, не по себе». Улыбается гид, а не рассказчик.'},
  {title:'Что изменилось?',en:'“At first I bought all my meals. Now I use ready-made sauces with fresh vegetables.” What has changed?',ru:'Опиши оба этапа одним предложением.',answerEn:'The speaker initially bought meals and now prepares their own using a mixture of fresh and ready-made ingredients.',answerRu:'Сначала человек покупал готовые блюда, а теперь готовит сам и сочетает свежие продукты с готовыми соусами.'},
 ],
};
