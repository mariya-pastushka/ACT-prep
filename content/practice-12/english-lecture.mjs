import {sourceRefs} from './english-passage.mjs';

const lessons = [
 {
  title: 'Установи точку отсчёта для времени',
  enTitle: 'Past perfect and simple past',
  explain: [
   'В №16 отмечаем два момента. Сначала песен не было в записях, затем кассетные магнитофоны дали возможность их записать. Had been (до того были) показывает более раннее состояние.',
   'В №29 просто сообщаем, что Даймонд записал песни в прошлом. В №30 now (теперь) относится к работе исследователей сегодня. У каждого действия своё время.',
  ],
  formula: 'Более раннее состояние → had been · завершённое действие в прошлом → recorded.',
  examples: [['The recordings had been unknown before the archive opened. Scholars study them today.', 'До открытия архива записи были неизвестны. Сегодня их изучают исследователи.']],
  notebook: 'Нарисуй две точки на линии времени для №16. Затем подпиши «тогда» над recorded и «сейчас» над provide из финала.',
  en: 'Use the past perfect for an earlier state viewed from a past event. Use the simple past for the completed recording and the present for the songs’ current use.',
  example: 'He recorded the songs years ago, and they now help historians.',
 },
 {
  title: 'Проверь границы предложения и связи внутри него',
  enTitle: 'Clauses, possession, and modifiers',
  explain: [
   'В №18 по обе стороны точки с запятой есть своя основа: another song is и the song sounds. В №21 один куплет уже назван, поэтому его темп и тон оформляются как the verse’s tempo and tone.',
   'В №22 одинаковое he по обе стороны but that удерживает внимание на Даймонде. В №26 ставим in a city like Lexington рядом с culture, потому что город уточняет, о какой культуре речь.',
  ],
  formula: 'Две законченные части можно разделить точкой с запятой. Один обладатель получает ’s. Уточнение ставь рядом с тем, что оно описывает.',
  examples: [['The first song ends softly; the second song’s chorus is loud.', 'Первая песня заканчивается тихо. Припев второй звучит громко.']],
  notebook: 'В №18 выпиши обе основы. В №26 стрелкой соедини оборот о городе со словом culture.',
  en: 'A semicolon joins two independent clauses. Use ’s for singular possession. Keep pronouns consistent and modifiers next to the ideas they describe.',
  example: 'The singer’s verse is slow; the chorus is upbeat.',
 },
 {
  title: 'Прочитай замену вместе с соседними словами',
  enTitle: 'Conciseness, parallelism, and word choice',
  explain: [
   'В №17 короткое songs suggest (песни дают основания предположить) сразу называет источник вывода и сохраняет осторожность. В №20 прилагательное effortless (не требующий усилий) естественно заполняет конструкцию found it … to switch.',
   'В №27 проверяем смысл через influenced by (испытал влияние). В №28 оба оборота с at отвечают на один вопрос: где он выступал?',
  ],
  formula: 'Ясное подлежащее + точный глагол · find it + прилагательное + to do · at + площадка.',
  examples: [['She found it easy to sing at a club and at a theater.', 'Ей было легко петь в клубе и в театре.']],
  notebook: 'Сравни affect (влиять) и effect (осуществлять). Сформулируй разницу на собственном примере.',
  en: 'Choose wording that preserves the meaning and fits the grammar of the unchanged sentence. Parallel venue phrases make the comparison easier to follow.',
  example: 'The recordings suggest that he was affected by other musicians.',
 },
 {
  title: 'Привязывай детали и выводы к задаче абзаца',
  enTitle: 'Relevance, transitions, and conclusions',
  explain: [
   'В №19 lyrical subject matter просит назвать темы текста песни. В №23 пример оцениваем по тому, помогает ли он объяснить музыкальный стиль Даймонда.',
   'В №24 While (тогда как) сопоставляет обилие источников в одних городах и нехватку в другом. В №25 Therefore (поэтому) связывает нехватку сведений с ценностью записей.',
   'В №30 возвращаемся к исторической ценности песен. Эта мысль звучала и во вступлении, и в абзаце о Лексингтоне.',
  ],
  formula: 'Тема абзаца → роль фразы → связь с соседними предложениями.',
  examples: [['Few records survive from the town. Therefore, these songs are valuable to historians.', 'Из этого города сохранилось мало записей. Поэтому эти песни ценны для историков.']],
  notebook: 'Отметь рядом с №24 «контраст», а рядом с №25 «причина → вывод». Объясни, почему союзы здесь выполняют разные задачи.',
  en: 'Identify whether the question asks for content, contrast, cause, or closure. Support the choice with what the surrounding text is already doing.',
  example: 'Although other cities were well documented, few recordings survived from this town.',
 },
];

export const lecture = lessons.map(({enTitle, en, example}) => ({title: enTitle, en, example}));
export const lectureRu = lessons.map(({title, explain, formula, examples, notebook}) => ({title, explain, formula, examples, notebook}));

const word = (word, meaning, ref, context, contextRu, example, exampleRu) =>
 ({word, meaning, source: sourceRefs[ref], context, contextRu, example, exampleRu});

export const vocabularyNotebook = {
 title: 'Вокабуляр к A Diamond in the Rough',
 intro: 'Сначала прочитай слово в отрывке, затем сравни с новым примером.',
 vocabulary: [
  word('rough recordings', 'черновые, необработанные записи', 'interest', 'hundreds of these rough recordings', 'сотни этих необработанных записей', 'The band shared a rough recording of its first song.', 'Группа поделилась черновой записью своей первой песни.'),
  word('formerly undocumented', 'ранее нигде не зафиксированный', 'recorders', 'songs that had been formerly undocumented', 'песни, которые раньше нигде не фиксировали', 'The letters describe a formerly undocumented event.', 'Письма описывают событие, о котором раньше не было письменных свидетельств.'),
  word('re-mastered', 'прошедший повторную обработку звука', 'interest', 'these rough recordings have been re-mastered', 'эти черновые записи прошли повторную обработку', 'The label released a remastered version of the album.', 'Лейбл выпустил новую версию альбома с обновлённым звуком.'),
  word('musicologist', 'музыковед, исследователь музыки', 'interest', 'the attention of musicologists', 'внимание музыковедов', 'A musicologist studied the early recordings.', 'Музыковед изучил ранние записи.'),
  word('straightforward', 'простой, незамысловатый, без усложнений', 'contrast', 'the straightforward rock of Buddy Holly', 'незамысловатый рок Бадди Холли', 'The song has a straightforward rhythm.', 'У песни простой ритм.'),
  word('soulful', 'проникновенный, душевный', 'verse', 'a long soulful intro', 'длинное проникновенное вступление', 'Her soulful performance moved the audience.', 'Её проникновенное выступление тронуло публику.'),
  word('upbeat verse', 'бодрый куплет', 'verse', 'leading into an upbeat verse', 'переходящее в бодрый куплет', 'An upbeat verse follows the slow introduction.', 'После медленного вступления начинается бодрый куплет.'),
  word('mournful', 'печальный, скорбный', 'verse', 'the mournful opening', 'печальное начало', 'A mournful melody plays at the end of the film.', 'В конце фильма звучит печальная мелодия.'),
  word('remain conflicted', 'по-прежнему испытывать противоречивые чувства', 'emotion', 'he remains conflicted (corrected wording)', 'он всё ещё испытывает противоречивые чувства (исправленная фраза)', 'She remains conflicted about moving away.', 'У неё всё ещё смешанные чувства по поводу переезда.'),
  word('a rare taste of', 'редкая возможность познакомиться с чем-то', 'culture', 'a rare taste of the musical culture', 'редкая возможность познакомиться с музыкальной культурой', 'The film offers a rare taste of village life a century ago.', 'Фильм даёт редкую возможность увидеть деревенскую жизнь столетней давности.'),
 ],
 exercises: [
  {title:'Контраст или причина?', en:'Complete: “___ the city has many recordings, the village has very few.”', ru:'Какой союз покажет контраст между городом и деревней?', answerEn:'Whereas or although. The two amounts contrast.', answerRu:'Whereas (тогда как) или although (хотя). В городе записей много, в деревне их мало.'},
  {title:'Один куплет или несколько?', en:'Complete: “She wrote one verse. The ___ rhythm is unusual.”', ru:'Куплет один. Как написать «ритм куплета»?', answerEn:'Verse’s. A singular possessive marks the verse as the owner of the rhythm.', answerRu:'Verse’s. Добавляем апостроф и s к единственному числу verse.'},
 ],
};
