const lessons = [
 {
  en: ['Vocabulary in context', 'Test a definition against the examples around the word. A familiar everyday meaning can be misleading when the passage uses a figurative sense.', '“No choice is made in a vacuum” with questions about strengths, priorities, and competition.'],
  title: 'Значение слова проверяй по соседним примерам',
  explain: ['В №1 после in a vacuum (в отрыве от обстоятельств) автор перечисляет условия, которые влияют на решение. В №5 значение gimmick (отличительная особенность) уточняют парикмахерская в районе и музыка в семье. Оба примера показывают, как выделиться в своём окружении.'],
  formula: 'Прочитай фразу → проверь соседние примеры → подставь значение обратно.',
  examples: [['Her choice was not made in a vacuum. Both cost and travel time mattered.', 'Она принимала решение с учётом ситуации. Важны были и цена, и время в дороге.']],
  notebook: 'Объясни in a vacuum и gimmick по-русски своими словами. Для каждого найди подсказку в следующем предложении.',
 },
 {
  en: ['Track the person, time, and certainty', 'Keep details attached to their owners. Distinguish what someone does now, what they did earlier, and what they could have done.', 'The older brother begins piano at eight. The narrator follows shortly afterward.'],
  title: 'Подпиши, о ком и о каком времени речь',
  explain: ['В №3 детская игра на фортепиано и нынешняя профессия — разные улики. Профессию брата выводим из тройки ролей и отдельного признания рассказчика, что он занимается музыкой.',
   'В №4 журналистика относится к студенту из примера. В №7 список после we (мы) расширяет круг до людей вообще. В №8 возраст восемь лет указан для старшего брата, а возраст младшего оцениваем по порядку событий.'],
  formula: 'Кто? Когда? Это факт, предположение или воображаемый путь?',
  examples: [['My sister trained as a nurse and now edits a magazine. I sometimes imagine teaching.', 'Сестра училась на медсестру, сейчас редактирует журнал. Я иногда думаю о преподавании. Здесь разные люди и три разных статуса занятий.']],
  notebook: 'Выпиши два возраста из фортепианного эпизода. Для каждого подпиши человека и событие. Затем сформулируй вывод без точной цифры.',
 },
 {
  en: ['Recognize comparisons and transfer ideas', 'Identify what an analogy shares with its subject. For a new example, carry over the reasoning rather than matching an occupation or a keyword.', 'A mathematician’s current work does not determine the full range of their talents.'],
  title: 'Выдели мысль автора и перенеси её на новый пример',
  explain: ['В №2 сравнение с инь и ян объясняет, как два разных человека образуют целое. В №6 автор переносит экономический способ рассуждать на карьеру и дружбу.',
   'В №9 новый пример должен повторять ошибку «нынешняя роль показывает все способности». В №10 сопоставь формулировку варианта с выводом самого автора и следи за усилителями вроде every (каждый) и completely (полностью).'],
  formula: 'Сформулируй мысль без имён и примеров. Потом проверь, повторяет ли ответ её смысл.',
  examples: [['He works as an engineer, so he must be incapable of music.', 'Он работает инженером, значит, наверняка не способен к музыке. Такой вывод сводит человека к одной роли.']],
  notebook: 'Придумай пример, где человек выбирает между двумя занятиями. Назови упущенную альтернативу. Затем приведи отдельный пример ярлыка, который ограничивает чьи-то способности.',
 },
];

export const readingLecture = lessons.map(({en: [title, en, example]}) => ({title, en, example}));
export const readingLectureRu = lessons.map(({en, ...lesson}) => lesson);

function word(word, meaning, from, to, context, contextRu, example, exampleRu) {
 const reference = from === to ? 'строка ' + from : 'строки ' + from + '–' + to;
 return {word, meaning, source: {id: 'source-line-' + from, ru: 'В тексте · ' + reference}, context, contextRu, example, exampleRu};
}

export const readingNotebook = {
 title: 'Вокабуляр к Who I Was to Become',
 intro: 'У каждого слова есть перевод, фраза из отрывка и новый пример. Нажми на ссылку, чтобы вернуться к строке.',
 vocabulary: [
  word('get through to someone', 'достучаться до кого-то, суметь донести мысль', 1, 2, 'My economics professor was finally getting through to me.', 'Я наконец начал понимать, что объяснял преподаватель экономики.', 'Her example finally got through to me.', 'Благодаря её примеру я наконец понял мысль.'),
  word('comparative advantage', 'сравнительное преимущество', 7, 9, 'New Zealand has a comparative advantage in that industry', 'у Новой Зеландии есть сравнительное преимущество в этой отрасли', 'The class discussed comparative advantage in farming.', 'На занятии обсуждали сравнительное преимущество в сельском хозяйстве.'),
  word('opportunity cost', 'ценность лучшей упущенной альтернативы', 11, 13, 'becomes the opportunity cost of that choice', 'становится ценой отказа от другого варианта', 'The opportunity cost of working late was a missed rehearsal.', 'Цена работы допоздна — пропущенная репетиция.'),
  word('forsake', 'отказаться от чего-то, оставить это ради другого', 6, 7, 'what opportunities they would be forsaking', 'от каких возможностей они бы отказались', 'She forsook a steady salary to start her own studio.', 'Она отказалась от стабильной зарплаты, чтобы открыть студию.'),
  word('in a vacuum', 'в отрыве от обстоятельств', 17, 17, 'No choice is made in a vacuum.', 'Ни одно решение не принимают в отрыве от условий.', 'A city cannot plan its transport in a vacuum.', 'Город не может планировать транспорт без учёта окружающих условий.'),
  word('quizzical', 'недоумённый, вопросительный', 24, 25, 'my students’ quizzical looks', 'недоумённые взгляды моих студентов', 'She gave me a quizzical look.', 'Она недоумённо на меня посмотрела.'),
  word('arduous', 'трудный, требующий больших усилий', 27, 27, 'that arduous but rewarding path', 'тот трудный, но приносящий удовлетворение путь', 'The climb was arduous.', 'Подъём потребовал больших усилий.'),
  word('trade-off', 'компромисс, при котором выигрыш в одном означает уступку в другом', 32, 33, 'the immense trade-off between financial security and personal freedom', 'серьёзный компромисс между финансовой стабильностью и личной свободой', 'There is a trade-off between speed and accuracy.', 'Повышение скорости может снизить точность, и наоборот.'),
  word('pull an all-nighter', 'не спать всю ночь, занимаясь чем-то', 35, 35, 'I would routinely pull “all-nighters”', 'мне часто случалось не спать всю ночь', 'They pulled an all-nighter to finish the film.', 'Они не спали всю ночь, чтобы закончить фильм.'),
  word('encroachment', 'вторжение на чью-то территорию', 53, 54, 'my encroachment upon his territory', 'моё вторжение в занятие, которое он считал своим', 'The team resisted encroachment on its workspace.', 'Команда сопротивлялась вторжению в своё рабочее пространство.'),
  word('vocation', 'профессия, основное дело или призвание', 58, 58, 'purposefully avoided each other’s vocations', 'намеренно обходили стороной профессии друг друга', 'Teaching became her vocation.', 'Преподавание стало её призванием.'),
  word('gimmick', 'здесь отличительная особенность, которая выделяет человека в его кругу', 66, 68, 'our “gimmick” has to be unique only in our local context', 'нашей отличительной особенности достаточно быть уникальной в своём окружении', 'At his school, playing jazz was his distinguishing trait.', 'В его школе игру джаза считали его отличительной чертой.'),
  word('fork in the road', 'развилка, момент выбора между путями', 78, 79, 'every fork in the road my life has reached', 'каждая развилка, до которой доходила моя жизнь', 'Choosing a major felt like a fork in the road.', 'Выбор специальности ощущался как развилка в жизни.'),
  word('reservoir of possibility', 'запас нереализованных возможностей', 90, 91, 'the deep reservoirs of possibility', 'глубокие запасы скрытых возможностей', 'The class revealed a reservoir of creative talent.', 'Занятие раскрыло большой запас творческих способностей.'),
 ],
 exercises: [
  {title:'Кто рассматривал этот путь?', en:'“I considered teaching. My cousin majored in journalism.” Did the narrator consider being a journalist?', ru:'Кому принадлежит решение о журналистике?', answerEn:'The cousin studied journalism. The narrator mentions considering teaching.', answerRu:'Журналистику выбрал двоюродный брат или сестра. Рассказчик говорит, что сам думал о преподавании.'},
  {title:'Какой смысл у vacuum?', en:'“We chose the date in a vacuum. Nobody checked the venue’s schedule.” What does the phrase mean?', ru:'Подбери значение по второму предложению.', answerEn:'The date was chosen without considering relevant circumstances.', answerRu:'Дату выбрали без учёта обстоятельств. В частности, никто не проверил расписание площадки.'},
  {title:'Видимая роль и другие способности', en:'“She repairs bicycles, so she cannot be good at writing.” Which idea from lines 89–91 does this illustrate?', ru:'Объясни, какой вывод о человеке делается из одного видимого занятия.', answerEn:'The statement treats her current work as the limit of her talents.', answerRu:'По одному видимому делу делают вывод обо всех её способностях. Именно против такого упрощения возражает автор.'},
 ],
};
