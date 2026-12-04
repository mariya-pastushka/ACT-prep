import {sourceRefs} from './english-passage.mjs';

const lessons = [
 {
  title:'Проверь основу и время глагола',
  enTitle:'Verb forms, tense, and agreement',
  explain:[
   'В №47 thought (считал) стоит в одном историческом ряду с predicted (предсказала). В №52 после there берём форму are, потому что several theories — множественное число.',
   'В №53 внутри части после that подлежащее black holes относится к обоим сказуемым, are и involve. В №57 theorists требует своего личного глагола suggest до начала that clause.',
  ],
  formula:'Найди границу части → отметь подлежащее → проверь число и время сказуемого.',
  examples:[['The report says that the objects are common and form in pairs.', 'В отчёте сказано, что объекты распространены и образуются парами. Внутри придаточного objects управляет формами are и form.']],
  notebook:'Подчеркни две основы в №53. Затем закрой всё после that в №57 и проверь, закончена ли главная часть.',
  en:'Find the subject inside the relevant clause. Match its number and the passage’s time frame, and make sure the main clause has a finite verb.',
  example:'There are two proposals. Other researchers suggest a third.',
 },
 {
  title:'Выбирай переход по смыслу, знак — по структуре',
  enTitle:'Concession, contrast, and the participial phrase',
  explain:[
   'В №48 Although (хотя) вводит уступку. Событие произошло, хотя Эйнштейн его не увидел. В №58 However (однако) подчёркивает контраст между недостаточной массой отдельных звёзд и достаточной суммарной массой.',
   'В №55 consequently обозначает следствие, но losing остаётся причастной формой. Оборот присоединяется запятой к завершённой основе. В №56 ’s обозначает принадлежность одной звезде, а exterior layers читается как единое словосочетание.',
  ],
  formula:'Союз проверяй по связи мыслей. Перед точкой или точкой с запятой проверь, может ли остаток стать отдельным предложением.',
  examples:[['The pressure rose, consequently stressing the seal. However, the tank remained intact.', 'Давление выросло, отчего нагрузка на уплотнение увеличилась. Однако бак остался целым.']],
  notebook:'В №55 выпиши грамматическую основу до запятой. В №58 назови противоположные признаки по разные стороны перехода.',
  en:'Although expresses concession and however marks contrast. A result phrase beginning with an -ing form still needs a complete clause to attach to.',
  example:'Although the device lost power, its casing remained intact.',
 },
 {
  title:'Подставляй вариант целиком и сохраняй нужный смысл',
  enTitle:'Conciseness, idiom, and measurement',
  explain:[
   'В №46 possibly (возможно) уже выражает осторожность, а в №59 cannot explain (не может объяснить) полностью передаёт суть нерешённого вопроса. Ищи, что именно добавляют лишние слова.',
   'В №49 читай has a … diameter of … целиком. В №54 оставшаяся фраза the end объясняет, почему close требует to. В вопросе с NOT проверяй все четыре подстановки.',
  ],
  formula:'Слова слева + вариант + слова справа. Оцени грамматику, точность и отсутствие повтора.',
  examples:[['The event may occur close to the end of the year.', 'Это событие может произойти ближе к концу года. Close to работает перед the end.']],
  notebook:'Подставь в №54 close и close to. Запиши, почему второе сочетание грамматически полное.',
  en:'Preserve the meaning with precise wording. Read across the underline so that a missing preposition or a repeated idea becomes visible.',
  example:'The sphere has a small diameter. The researchers cannot explain how it formed.',
 },
 {
  title:'Назови, что предложение даёт читателю',
  enTitle:'Rhetorical function and essay-wide goals',
  explain:[
   'В №50 сравнение помогает представить масштаб. В №51 вопрос о происхождении связывает уже описанный объект с гипотезами в следующем абзаце.',
   'В №60 проверь обе части цели. Сомнения Эйнштейна описаны. Их влияние на поиски других учёных в отрывке не рассматривается.',
  ],
  formula:'Тема предложения → его работа в абзаце → какие подтверждения есть для заявленной цели.',
  examples:[['The box is the size of a shoebox. How can it hold so much?', 'Коробка размером с обувную. Как в неё помещается столько всего? Первое предложение даёт масштаб, вопрос переводит разговор к объяснению.']],
  notebook:'Для №50 назови потерю от удаления предложения. Для №60 выпиши ту часть цели, которую автор должен был бы ещё раскрыть.',
  en:'Distinguish scale, explanation, transition, and causal evidence. An essay that mentions a belief still needs to show its effects to fulfill a causal goal.',
  example:'The paragraph names the disagreement but gives no evidence that it changed the research schedule.',
 },
];

export const lecture = lessons.map(({enTitle,en,example})=>({title:enTitle,en,example}));
export const lectureRu = lessons.map(({title,explain,formula,examples,notebook})=>({title,explain,formula,examples,notebook}));

const word = (word,meaning,ref,context,contextRu,example,exampleRu) =>
 ({word,meaning,source:sourceRefs[ref],context,contextRu,example,exampleRu});

export const vocabularyNotebook = {
 title:'Вокабуляр к Black Holes—Astronomy’s Great Mystery',
 intro:'У каждого выражения есть ссылка на исходную фразу, перевод и новый пример.',
 vocabulary:[
  word('gravitational pull','гравитационное притяжение','definition','such intense gravitational pull','столь сильное гравитационное притяжение','The Moon’s gravitational pull affects the tides.','Притяжение Луны влияет на приливы и отливы.'),
  word('live to see','дожить до события, увидеть его при жизни','cygnus',"Einstein didn’t live to see it",'Эйнштейн не дожил до этого','She lived to see the project completed.','Она дожила до завершения проекта.'),
  word('diameter','диаметр, расстояние через центр от края до края','diameter','a small diameter of only about 50 km','небольшой диаметр, всего около 50 км','The circle has a diameter of six centimeters.','Диаметр круга равен шести сантиметрам.'),
  word('come into existence','возникнуть, появиться','transition','How do these singularities come into existence?','Как возникают эти сингулярности?','The town came into existence in the nineteenth century.','Город возник в девятнадцатом веке.'),
  word('disintegration','распад, разрушение','hypothesis','the disintegration of a massive star','разрушение массивной звезды','The diagram shows the disintegration of the sample.','На схеме показан распад образца.'),
  word('exhaust a supply','исчерпать запас','supply','the star has nearly exhausted its hydrogen supply','звезда почти исчерпала запас водорода','The crew had exhausted its supply of fresh water.','Экипаж исчерпал запас пресной воды.'),
  word('blow away','сдуть, отбросить взрывом','layers','layers are blown away in a supernova','слои разлетаются при взрыве сверхновой','The wind blew away the papers.','Ветер разметал бумаги.'),
  word('be teeming with','изобиловать, кишеть кем-либо или чем-либо','neutron','The universe is teeming with neutron stars.','Во Вселенной множество нейтронных звёзд.','The garden was teeming with insects.','В саду было полно насекомых.'),
  word('collide','сталкиваться','collision','these stars will actually collide with each other','эти звёзды действительно столкнутся друг с другом','The two particles collided.','Две частицы столкнулись.'),
 ],
 exercises:[
  {title:'Уступка или причина?',en:'“___ the first model was incomplete, it made a useful prediction.” Choose Although or Because.',ru:'Определи, противопоставляет ли автор два факта или объясняет один через другой.',answerEn:'Although. The useful prediction came despite the model’s incompleteness.',answerRu:'Although (хотя). Модель дала полезный прогноз, несмотря на свою неполноту.'},
  {title:'Где основа?',en:'“Several researchers ___ that the objects form in pairs.” Choose suggest or suggesting.',ru:'Найди подлежащее до that и поставь рядом с ним полное сказуемое.',answerEn:'Suggest. The plural subject “researchers” needs a finite verb.',answerRu:'Suggest. У множественного researchers должно быть полное сказуемое. Форма suggesting сама по себе им не является.'},
 ],
};
