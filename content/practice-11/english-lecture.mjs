import {sourceRefs} from './english-passage.mjs';

const lessons = [
 {
  title: 'Подставь вариант в целое предложение',
  enTitle: 'Context and fixed expressions',
  explain: [
   'В №1 сначала переведи действие. Proclaim (открыто заявлять) поддерживается словами telling the world (рассказывать миру). Compare (сравнивать) требует другого действия. Подчёркнутое NOT меняет то, что нужно выбрать.',
   'В №5 show остаётся перед пропуском. Собери фразовый глагол show up (встречаться, появляться) и прочитай, что стоит после него. Здесь это in our figures of speech (в наших образных выражениях).',
  ],
  formula: 'Прочитай «до + вставка + после» и назови действие своими словами.',
  examples: [['This proverb shows up in two different stories.', 'Эта пословица встречается в двух разных историях. Вместе show up означает «встречаться».']],
  notebook: 'Запиши рядом proclaim, declare и compare с переводами. Составь отдельный пример с show up.',
  en: 'Check a replacement in the whole sentence. Look for a restatement of the intended meaning and keep every word outside the underline.',
  example: 'The author wants to proclaim an identity. A hat can show up in an expression.',
 },
 {
  title: 'Проверь, к чему относится запятая или точка',
  enTitle: 'Punctuation and sentence boundaries',
  explain: [
   'В №4 suggests (наводит на мысль) вводит содержание: (that) you are artistic and creative. Заметь также два прилагательных artistic и creative после одного are.',
   'В №10 of using a hat (использовать шляпу) раскрывает, о какой возможности речь, а to make myself … (чтобы изменить образ) объясняет цель действия. Все части читаются вместе.',
   'В №8 найди две основы: he can tell и I can promise. Точка после my hat отделяет законченную первую мысль. Запятая после If the news has to be kept secret отделяет условие от его главной части.',
  ],
  formula: 'Suggests (that) … · A and B · the possibility of doing X to achieve Y · Sentence. If X, Y.',
  examples: [['She suggested the room was small and quiet. If you need a place to work, you can use it.', 'Она предположила, что комната маленькая и тихая. Если тебе нужно место для работы, можешь воспользоваться ею.']],
  notebook: 'Подчеркни сказуемые в №8. Отметь, какая часть относится к условию, и проверь границу перед If.',
  en: 'Keep a verb with its content clause, a simple pair together, and a necessary phrase with its purpose. Use a full stop to separate the two independent statements in Question 8.',
  example: 'She told me the news. If it is secret, I will keep it to myself.',
 },
 {
  title: 'Назови исполнителя и проверь местоимение',
  enTitle: 'Modifiers, reflexives, and relative clauses',
  explain: [
   'В №7 Deserving congratulations (заслуживая поздравлений) грамматически относится к I. Когда поздравлений заслуживают другие, дай первой части своё подлежащее: When people deserve congratulations.',
   'В №11 рассказчик выполняет действие think (думать) и представляет себя. Поэтому think of myself as … означает «представлять себя в роли…».',
   'В №12 whose search (чьи поиски) присоединяет характеристику искателя приключений. В №13 that gave (которая подарила) забирает единственный глагол в придаточное. Убираем that и получаем основу my family gave.',
  ],
  formula: 'When people …, I … · I think of myself · a person whose work … · My family gave …',
  examples: [['I met a singer whose song won a prize.', 'Я встретил певца, чья песня получила приз. I met — главная основа, song won — основа придаточной части.']],
  notebook: 'Для №7 выпиши обоих исполнителей. Для №12 и №13 обведи главную основу и отдельно отметь, где находится сказуемое придаточного.',
  en: 'Give an introductory clause its own subject when the doer changes. Use a reflexive pronoun for the same person and whose to connect a possession to its owner.',
  example: 'I think of myself as a writer. I met a writer whose book won a prize.',
 },
 {
  title: 'Объясни, какую работу делает предложение',
  enTitle: 'Paragraph purpose, transitions, and conclusions',
  explain: [
   'В №2 первая фраза задаёт тему: по шляпе судят о человеке. В №3 In a narrow sense (в узком смысле) и More generally (в более общем смысле) делят примеры внутри одной темы. В №6 вопрос подхватывает энтузиазм автора через то, сколько всего умеет шляпа.',
   'В №9 новая справка уводит от повседневных выражений. В №14 финал про радость меняет центральную мысль. В обоих случаях проверь, развивали ли эту идею соседние предложения.',
   'В №15 найди доказательства в разных абзацах. Снятая шляпа буквально является жестом и образно выражает уважение, а федора помогает рассказчику примерить роль детектива.',
  ],
  formula: 'Назови тему абзаца, работу предложения и связь с соседними фразами.',
  examples: [['An essay about the meanings of uniforms can close by asking what a particular uniform communicates.', 'Эссе о значении формы может завершиться вопросом о том, что сообщает конкретная форма. Такой финал возвращает к теме.']],
  notebook: 'Для каждого вопроса «оставить, удалить или добавить» выпиши отдельно решение и причину. Проверь, что причина подтверждается текстом.',
  en: 'Check the role of a sentence at its exact location. For an essay-wide purpose, find examples in different paragraphs.',
  example: 'The opening, examples, and final question all develop what hats communicate.',
 },
];

export const lecture = lessons.map(({enTitle, en, example}) => ({title: enTitle, en, example}));
export const lectureRu = lessons.map(({title, explain, formula, examples, notebook}) => ({title, explain, formula, examples, notebook}));

const word = (word, meaning, ref, context, contextRu, example, exampleRu) =>
 ({word, meaning, source: sourceRefs[ref], context, contextRu, example, exampleRu});

export const vocabularyNotebook = {
 title: 'Вокабуляр к Hats: On My Head, On My Mind',
 intro: 'Прочитай выражение в оригинальной фразе. Затем проверь, как оно работает в новом примере.',
 vocabulary: [
  word('fondness for', 'любовь к чему-то, тёплая привязанность', 'proclaim', 'my fondness for hats', 'моя любовь к шляпам', 'Her fondness for old maps started in childhood.', 'Её любовь к старым картам появилась в детстве.'),
  word('proclaim', 'открыто заявлять, во всеуслышание объявлять', 'proclaim', 'to proclaim what type of person I am', 'открыто заявить, какой я человек', 'The banner proclaimed that the team had won.', 'Плакат объявлял, что команда победила.'),
  word('brim', 'поля шляпы', 'brim', 'directly below its brim', 'прямо под её полями', 'The wide brim kept the sun out of her eyes.', 'Широкие поля защищали её глаза от солнца.'),
  word('mortarboard / tassel', 'академическая шапочка с квадратным верхом / кисточка на ней', 'narrow', 'a mortarboard and tassel', 'академическая шапочка с кисточкой', 'He wore a mortarboard with a blue tassel.', 'Он надел академическую шапочку с синей кисточкой.'),
  word('show up', 'появляться, встречаться', 'show', 'show up in our figures of speech (corrected wording)', 'встречаться в образных выражениях (исправленная фраза)', 'The same character shows up in a later chapter.', 'Тот же персонаж появляется в следующей главе.'),
  word('throw your hat into the ring', 'выдвинуть свою кандидатуру, вступить в борьбу за место', 'ring', 'throwing your hat into the ring', 'решение вступить в борьбу за место', 'Three candidates threw their hats into the ring.', 'Три человека выдвинули свои кандидатуры.'),
  word('my hat is off to you', 'снимаю перед тобой шляпу, выражаю уважение', 'off', 'my hat is off to them', 'снимаю перед ними шляпу', 'My hat is off to everyone who finished the race.', 'Снимаю шляпу перед каждым, кто добежал до финиша.'),
  word('hold on to your hat', 'приготовься к чему-то удивительному или захватывающему', 'news', 'tell me to hold on to my hat', 'сказать мне приготовиться к неожиданности', 'Hold on to your hat. I have big news.', 'Держись. У меня потрясающая новость.'),
  word('keep it under your hat', 'держать это в секрете', 'news', 'I can promise to keep it under my hat', 'я могу пообещать держать это в секрете', 'The party is a surprise, so keep it under your hat.', 'Вечеринка — сюрприз, так что держи это в секрете.'),
  word('private eye', 'частный детектив, разговорное выражение', 'fedora', 'a street-smart tough-guy private eye', 'крутой частный детектив с уличной смекалкой', 'The private eye searched for the missing letter.', 'Частный детектив искал пропавшее письмо.'),
  word('battered', 'потрёпанный, видавший виды', 'adventurer', 'Another hat, appropriately battered', 'Другая, как и полагается, потрёпанная шляпа', 'She carried a battered old suitcase.', 'Она несла старый потрёпанный чемодан.'),
  word('against all odds', 'вопреки всему, несмотря на крайне низкие шансы', 'adventurer', 'will succeed against all odds', 'увенчаются успехом вопреки всему', 'Against all odds, the team reached the final.', 'Вопреки всему команда вышла в финал.'),
 ],
 exercises: [
  {title: 'Чья книга получила награду?', en: 'Complete: “We met a researcher ___ book won an award.”', ru: 'Книга принадлежит исследователю. Как соединить обе мысли?', answerEn: 'Whose. The relative clause “whose book won an award” describes the researcher.', answerRu: 'Whose (чья) присоединяет придаточное «чья книга получила награду». У придаточного есть своя основа book won.'},
  {title: 'Где заканчивается первая мысль?', en: 'Fix the punctuation: “She called me, if I learn anything new, I will tell her.”', ru: 'Найди два отдельных сообщения и поставь между ними точку.', answerEn: 'She called me. If I learn anything new, I will tell her.', answerRu: 'She called me (она позвонила мне) уже законченное предложение. Во втором If I learn anything new (если я узнаю что-то новое) относится к I will tell her (я ей расскажу).'},
  {title: 'Подходит ли историческая вставка?', en: 'A paragraph explains what sports uniforms tell spectators. Would a sentence about the inventor of a sewing machine develop that point?', ru: 'Связана ли история швейной машины с утверждением о том, что зрители узнают по форме?', answerEn: 'The inventor’s biography would leave the paragraph’s point undeveloped. A detail about how colors identify the teams would support it.', answerRu: 'Биография изобретателя не объясняет, что зрители узнают по форме. Лучше подошёл бы пример о том, как по цветам отличают команды.'},
 ],
};
