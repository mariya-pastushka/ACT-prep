import {sourceRefs} from './english-passage.mjs';

const records = [];

function add(id, key, topic, refs, choices, english, russian, distractors, prompt = 'Choose the best replacement for the underlined portion.') {
 const wrong = Object.entries(distractors);
 records.push({
  question: {
   id, key, topic, prompt, section: 'english',
   choices: choices.map((text, i) => ({label: (id % 2 ? 'ABCD' : 'FGHJ')[i], text})),
   evidenceSources: refs.map(ref => sourceRefs[ref]),
   evidence: english[0],
   explanation: [english[1], english[2], wrong.map(([label, [reason]]) => label + '. ' + reason)],
  },
  ru: {...russian, wrong: wrong.map(([label, [, reason]]) => label + '. ' + reason)},
 });
}

add(1, 'C', 'Vocabulary in context · find the exception', ['proclaim', 'brim'],
 ['announce', 'declare', 'compare', 'advertise'],
 [
  '“the desire to proclaim what type of person I am” and “Telling the world what kind of person resides directly below its brim”',
  'The next sentence restates the act as telling the world something. Compare means examining similarities or differences and supplies no second person or type to compare here. C is the exception.',
  'Replace the word inside the whole sentence and check the intended action. The hat is a way to make a statement about the wearer.',
 ], {
  quote: 'Рассказчик хочет открыто сообщить окружающим, какой он человек. Следующее предложение прямо называет это telling the world (рассказывать миру).',
  steps: ['Заметь NOT acceptable. Нужно выбрать слово, которое не подходит.',
   'Вставь compare (сравнивать) в исходную фразу. Возникает вопрос, с каким человеком или типом рассказчик себя сравнивает. Такого объекта в предложении нет.',
   'Смысл исходного proclaim (во всеуслышание заявлять) связан с сообщением о себе. Compare меняет это действие, поэтому C.'],
  rule: 'Сравнивай действие, которое обозначает глагол, и смотри, кто или что нужно ему в предложении.',
  example: ['She declared her intentions. She compared two plans.', 'Она заявила о своих намерениях. Она сравнила два плана. Объявление сообщает содержание, сравнение рассматривает объекты.'],
  remember: 'В вопросе с NOT сначала сформулируй смысл исходного слова своими словами.',
 }, {
  A: ['Announce means to make something known and can introduce “what type of person I am.”', 'Announce (объявлять) сохраняет смысл «дать людям узнать, какой я человек».'],
  B: ['Declare suggests openly stating an identity, which fits the narrator’s purpose.', 'Declare (заявлять) подходит, потому что рассказчик хочет открыто обозначить свой образ.'],
  D: ['Advertise can figuratively mean publicly displaying a trait, which is what the hat does.', 'Advertise (выставлять напоказ, сообщать о себе) подходит в переносном смысле. Шляпа показывает окружающим характер владельца.'],
 }, 'Which of the following alternatives to the underlined word would NOT be acceptable?');

add(2, 'F', 'Keep a sentence that establishes the paragraph’s focus', ['topic', 'narrow', 'general', 'moral'],
 ['Kept, because it establishes the theme of this paragraph, the ways in which hats symbolize things about people and their actions.',
  'Kept, because it establishes the narrator’s love of hats.',
  'Deleted, because the information it contains is contradicted in the previous sentence.',
  'Deleted, because the narrative is more interesting if readers are left to draw their own conclusions about the ways in which they personally interpret hats.'],
 [
  '“we very often judge a person by his or her hat” is followed by examples involving a magician, a graduate, and several personality types.',
  'The sentence gives the examples a shared point: people use hats to infer roles, actions, and character. F correctly identifies both the decision to keep it and the reason.',
  'For a keep-or-delete question, check the sentence’s job in its own paragraph. Try reading the next two sentences with and without it.',
 ], {
  quote: 'В начале абзаца автор говорит, что люди составляют мнение о человеке по его шляпе. Дальше идут примеры, как это работает.',
  steps: ['Найди предложение перед [2]. В нём объясняется, что окружающие часто судят о человеке по головному убору.',
   'Проверь следующие примеры. Цилиндр указывает на фокусника, академическая шапочка — на выпускника, а ковбойская шляпа и берет вызывают ассоциации с характером.',
   'Общее предложение заранее связывает эти примеры. F точно называет его функцию, поэтому его стоит оставить.'],
  rule: 'В ответах Kept/Deleted проверь обе части варианта: что делают с предложением и зачем.',
  example: ['Clothes can signal a role. A white coat may suggest a doctor.', 'Одежда может указывать на роль человека. Белый халат может навести на мысль о враче. Первое предложение объясняет, почему дальше появляется пример.'],
  remember: 'Прочитай после удаляемой фразы хотя бы два примера и назови их общую мысль.',
 }, {
  G: ['Keeping it is right, but the sentence describes how people judge a wearer. The narrator’s fondness was introduced in paragraph 1.', 'Решение оставить верное, причина мимо. Личная любовь к шляпам уже заявлена в первом абзаце. Здесь речь о том, как окружающие читают этот сигнал.'],
  H: ['The previous idea, that a hat tells others about the wearer, supports this sentence.', 'Предыдущая мысль о том, что шляпа сообщает что-то о владельце, согласуется с этой фразой. Противоречия нет.'],
  J: ['The paragraph deliberately explains shared social meanings. The framing sentence helps readers understand why the examples belong together.', 'Автор специально разбирает общие ассоциации. Без вводного предложения связь между примерами станет менее явной, а личные толкования читателя не являются целью абзаца.'],
 }, 'The writer is considering deleting the preceding sentence from the essay. Should the sentence be kept or deleted?');

add(3, 'A', 'Keep a contrast inside the same paragraph', ['narrow', 'general', 'topic'],
 ['NO CHANGE', '(Do NOT begin new paragraph) Thus, as a general rule', '(Begin new paragraph) Generally,', '(Begin new paragraph) For example,'],
 [
  '“In a narrow sense” introduces a magician and a graduate. “More generally” moves to broader impressions from a cowboy hat and a beret.',
  'The two sentences compare specific roles with more general traits. “More generally” signals that change in scope, and both sentences support the same paragraph’s point. A keeps the connection intact.',
  'A paragraph break should follow a real change in focus. When neighboring sentences form a deliberate pair, read their transition words together.',
 ], {
  quote: 'Сначала in a narrow sense (в узком смысле) называет конкретную роль. Затем more generally (в более общем смысле) говорит о впечатлении от характера.',
  steps: ['Фокусник и выпускник — конкретные роли. Художественный или сдержанный характер — более общее впечатление.',
   'More generally прямо отсылает к предыдущему in a narrow sense. Обе части показывают, как читают значение головных уборов.',
   'Тема абзаца продолжается. Оставляем связку и расположение из A.'],
  rule: 'При вопросе о новом абзаце проверяй и смысл перехода, и то, осталась ли общей тема соседних предложений.',
  example: ['In a narrow sense, a badge identifies a job. More generally, clothing can suggest personality.', 'В узком смысле значок указывает на профессию. В более общем смысле одежда может говорить о характере. Обе мысли можно оставить в одном абзаце.'],
  remember: 'Заметь пару in a narrow sense → more generally.',
 }, {
  B: ['The paragraph placement is fine, but “thus” would make the wider examples a conclusion drawn from the magician and graduate examples.', 'Абзац продолжить можно. Но thus (следовательно) создаёт вывод из предыдущих примеров, хотя автор просто переходит к более широким ассоциациям.'],
  C: ['“Generally” roughly fits the meaning, but moving the sentence into a new paragraph breaks the close comparison.', 'Generally (в общем) близко по смыслу, но новый абзац разрывает связку между конкретными и общими примерами.'],
  D: ['The cowboy hat and beret illustrate the broader kind of meaning. “For example” alone drops that shift in scope, and the paragraph break weakens the connection.', 'For example (например) показывает пример, но теряет переход от роли к характеру. Новый абзац дополнительно отделяет прямо связанные мысли.'],
 });

add(4, 'J', 'Keep a verb with its complement and a pair without a comma', ['general'],
 ['NO CHANGE', 'suggests you are artistic, and creative.', 'suggests, you are artistic, and creative.', 'suggests you are artistic and creative.'],
 [
  '“a beret suggests, you are artistic and creative” → “a beret suggests you are artistic and creative”',
  '“You are artistic and creative” answers what the beret suggests. The optional “that” is omitted. “Artistic” and “creative” are two adjectives attached to the same “are.” J keeps both connections intact.',
  'Read the clause with “that” restored: “suggests that you are artistic and creative.” The verb and its content clause stay together. A simple adjective pair joined by “and” takes no comma here.',
 ], {
  quote: 'Берет suggests you are artistic and creative (наводит на мысль, что ты артистичный и творческий).',
  steps: ['Спроси от suggests (наводит на мысль): «на какую мысль?» Ответ — всё you are artistic and creative.',
   'В английском здесь можно подразумевать that (что). Запятая после suggests разрывает связь глагола с его содержанием.',
   'Artistic и creative описывают одного человека после одного are. Между двумя прилагательными уже стоит and. J сохраняет обе части без лишних знаков.'],
  rule: 'Если после глагола идёт его смысловое дополнение с возможным that, читай всё вместе. Два однородных прилагательных с and обычно тоже оформляются слитно.',
  example: ['The sign suggests the room is quiet and private.', 'Табличка даёт понять, что помещение тихое и уединённое. Ни перед the room, ни перед and запятая не нужна.'],
  remember: 'Проверь сразу два места: suggests (that) you … и artistic and creative.',
 }, {
  F: ['It leaves a comma after “suggests,” separating the verb from the idea it introduces.', 'В исходнике запятая после suggests отделяет глагол от мысли, которую он вводит.'],
  G: ['It fixes the verb boundary, but the comma still splits the two adjectives before “and.”', 'После suggests знак убран правильно. Запятая перед and всё ещё делит пару artistic and creative.'],
  H: ['It retains the break after “suggests” and adds the break between the two adjectives.', 'Запятые стоят в обоих лишних местах: после suggests и между прилагательными.'],
 });

add(5, 'B', 'Complete the phrasal verb “show up”', ['show', 'ring'],
 ['NO CHANGE', 'up', 'features', 'DELETE the underlined portion.'],
 [
  '“Hats show way up in our figures of speech as well.” The next sentence gives expressions about hanging a hat and throwing one into a ring.',
  '“Show up” means “appear.” B gives the sentence the intended meaning: hats appear in expressions too.',
  'Read both sides of the underline. The verb “show” remains fixed, so the replacement must work after it and before “in our figures of speech.”',
 ], {
  quote: 'Автор говорит, что образы шляп встречаются и в образных выражениях. Следующее предложение даёт два примера таких выражений.',
  steps: ['Прочитай границы замены. Show находится перед подчёркиванием и остаётся в предложении.',
   'Поставь up: получается show up in our figures of speech (встречаются в наших образных выражениях).',
   'Примеры про дом и про борьбу за должность подтверждают смысл appear (появляться, встречаться). Выбираем B.'],
  rule: 'Проверяй фразовый глагол вместе с частицей. Show up имеет своё значение и в этой фразе сочетается с in.',
  example: ['This image shows up in several stories.', 'Этот образ встречается в нескольких историях. Shows up здесь означает «встречается».'],
  remember: 'Вставляй ответ вместе со словами, которые остаются с обеих сторон.',
 }, {
  A: ['“Way up” usually intensifies a physical or figurative high position. The sentence is about occurrence in language.', 'Way up часто означает «намного выше». Здесь нет высоты, речь о том, что слово встречается в речи.'],
  C: ['“Features” leaves “Hats show features in our figures of speech,” which shifts the meaning to displaying characteristics.', 'Получается show features (показывают особенности). Автору нужно сказать, что образы шляп встречаются в выражениях.'],
  D: ['Deleting the phrase leaves “Hats show in our figures of speech,” removing the particle that makes the intended expression “show up.”', 'После удаления остаётся show in. В этой фразе нужный смысл «появляться, встречаться» естественно даёт именно show up.'],
 });

add(6, 'J', 'Reinforce the author’s enthusiastic attitude', ['show', 'ring', 'attitude', 'everyday'],
 ['NO CHANGE', 'when it may cost a substantial amount?', 'although you may forget one in a restaurant?', 'when it can do so much?'],
 [
  'The paragraph shows hats signaling jobs, personality, and moral character and appearing in figures of speech.',
  '“When it can do so much?” makes those many roles the reason to want a hat. It supports the admiration already evident in the paragraph and leads naturally into “A hat can do even more things.”',
  'An attitude question asks which wording reinforces the writer’s evaluation. Look for the choice that develops the attitude established by the examples.',
 ], {
  quote: 'Отрывок уже показал кучу ролей шляпы: она намекает на профессию, характер и даже становится частью устойчивых выражений.',
  steps: ['Определи тон. How could anyone not want to wear a hat? (Как можно не хотеть носить шляпу?) — восторженный риторический вопрос.',
   'Спроси, какое продолжение даёт причину для восторга. It can do so much (она столько всего может) объединяет примеры.',
   'В начале следующего абзаца автор обещает ещё больше возможностей. J согласуется с этим переходом.'],
  rule: 'Даже если все детали в вариантах правдивы, выбери ту, которая поддерживает уже заданное отношение автора.',
  example: ['How could anyone dislike the library when it offers so many ways to learn?', 'Как может не нравиться библиотека, если она предлагает столько способов учиться? Вторая часть объясняет, почему говорящий ею восхищается.'],
  remember: 'Тон вопроса и причина в его конце должны работать вместе.',
 }, {
  F: ['Messy hair is framed as a reason to wear a hat, but the paragraph has treated hats’ expressive uses as the benefit.', 'Волосы растрёпываются. Это неудобство, а в исходнике especially because ошибочно делает его причиной хотеть шляпу.'],
  G: ['A substantial cost introduces a drawback and has no link to the advantages just described.', 'Высокая цена добавляет минус, который не поддерживает перечисленные возможности шляпы.'],
  H: ['Forgetting a hat could be conceded, but it changes the focus to a practical inconvenience instead of strengthening the author’s admiration.', 'Забыть шляпу в ресторане можно, но although вводит уступку про неудобство. Вопрос просит усилить восторг автора.'],
 }, 'Given that all the choices are true, which one most strongly reinforces the author’s attitude toward hats as it has been conveyed up to this point in the essay?');

add(7, 'C', 'Make the doer explicit in an introductory clause', ['off'],
 ['NO CHANGE', 'As they are deserving', 'When people deserve', 'To deserve'],
 [
  '“Deserving congratulations, I say that my hat is off to them” → “When people deserve congratulations, I say that my hat is off to them”',
  'The sentence is about giving credit to other people. C explicitly names those people as deserving congratulations and supplies the antecedent of “them.”',
  'An introductory participial phrase such as “Deserving congratulations” normally describes the main clause’s subject. A clause with its own subject can describe a different person.',
 ], {
  quote: 'Рассказчик говорит «снимаю перед ними шляпу», когда другие люди заслужили поздравления.',
  steps: ['Найди подлежащее главной части: I (я). Именно к нему в исходнике цепляется Deserving congratulations (заслуживая поздравлений).',
   'Посмотри на them (ими). Из смысла ясно, что поздравляют других людей, а не самого рассказчика.',
   'When people deserve congratulations (когда люди заслуживают поздравлений) явно называет этих людей. В C them получает понятный объект.'],
  rule: 'Если действие до запятой относится к другому человеку, назови исполнителя внутри вводной части.',
  example: ['When my teammates win, I congratulate them.', 'Когда мои товарищи выигрывают, я их поздравляю. Выигрывают teammates, поздравляет I.'],
  remember: 'Кто заслуживает? People. Кто снимает шляпу? I.',
 }, {
  A: ['The opening “Deserving congratulations” attaches to “I” and gives the credit to the wrong person.', 'Вводный оборот относится к I. Получается, что поздравлений заслужил сам рассказчик.'],
  B: ['The sentence would open with “they” without identifying who they are, and “are deserving” is awkward for this general situation.', 'They появляется без названной группы людей. Для общей ситуации people deserve звучит прямее, чем are deserving.'],
  D: ['“To deserve” makes earning congratulations the narrator’s purpose in saying the phrase.', 'To deserve (чтобы заслужить) делает поздравления целью самого рассказчика. В тексте он отмечает чужой успех.'],
 });

add(8, 'H', 'Separate two independent statements', ['news'],
 ['NO CHANGE', 'my hat, although the event', 'my hat. If the news', 'my hat, especially when it'],
 [
  '“he can tell me to hold on to my hat” | “If the news has to be kept secret, I can promise to keep it under my hat.”',
  'The first statement concerns the other person’s warning about exciting news. The second concerns the narrator’s promise if it is secret. H ends the first complete sentence and starts the second with its own conditional clause.',
  'Find the main subjects and verbs: “he can tell” and “I can promise.” A period separates those two complete main clauses. The comma after “secret” belongs to the introductory if-clause.',
 ], {
  quote: 'Hold on to your hat (держись, сейчас услышишь что-то удивительное) относится к новости. Keep it under your hat (держать в секрете) относится к обещанию рассказчика.',
  steps: ['Остановись после my hat. К этому моменту первая мысль уже закончена: he can tell me (он может мне сказать).',
   'Дальше появляется второе главное действие I can promise (я могу пообещать). К нему относится условие If the news has to be kept secret (если новость надо держать в секрете).',
   'Поставь точку после my hat. Тогда условие начинается с заглавной If, а перед I can promise остаётся запятая. Так работает H.'],
  rule: 'Две самостоятельные мысли можно разделить точкой. В начале следующего предложения схема If …, I … требует запятую после условия.',
  example: ['He told me the news. If it stays private, I can share my thoughts later.', 'Он рассказал мне новость. Если она останется в тайне, я смогу позже поделиться мыслями.'],
  remember: 'Раздели he can tell и I can promise. If относится именно к обещанию.',
 }, {
  F: ['A comma leaves the two main clauses unjoined, with the if-clause sitting between them.', 'Одна запятая после my hat не оформляет границу двух главных частей. Условие if должно относиться ко второй мысли.'],
  G: ['“Although” introduces a concession, while the promise depends on a condition. “The event” also replaces the already named news.', 'Although (хотя) вводит уступку, а здесь требуется «если новость секретная». The event (событие) ещё и подменяет уже названную новость.'],
  J: ['“It” sits next to “my hat” and makes the referent unclear. The final “I can promise” still lacks a proper boundary.', 'It (это) оказывается рядом с my hat и создаёт двусмысленность: в секрете шляпа или новость? Граница перед второй главной частью тоже не исправлена.'],
 });

add(9, 'D', 'Check whether a factual addition serves the paragraph', ['everyday', 'news', 'hatter', 'escape'],
 [
  'Yes, because it helps support the idea that the author has affection for hats.',
  'Yes, because it provides a striking parallel between the author’s interest in hats and Lewis Carroll’s.',
  'No, because many individuals in the nineteenth century besides hat-makers were exposed to poisonous fumes.',
  'No, because its historical explanation of the scientific origins of the image of mad hatters does not fit with the essay to this point.',
 ],
 [
  '“He could even tell me to remain calm and not be a mad hatter.” The paragraph uses hat-related sayings in everyday conversation.',
  'The new sentence would turn an example of an expression into a detour about nineteenth-century hat making and mercury exposure. D correctly checks the role of the fact in this essay.',
  'When the prompt calls an addition true, take that as given. Ask what it contributes where it would be inserted.',
 ], {
  quote: 'В абзаце автор перечисляет, как выражения со шляпами работают в разговоре. Mad hatter (безумный шляпник) завершает этот ряд.',
  steps: ['Назови работу текущего абзаца: показать, как шляпы и выражения о них используются в повседневной речи.',
   'Назови работу новой фразы: объяснить историческое происхождение одного выражения через условия работы шляпников.',
   'Тема пересекается по словам, но историческая справка не развивает употребление выражений или личное отношение рассказчика. Выбираем D.'],
  rule: 'При вставке проверяй функцию нового предложения в конкретном месте. Совпавшее ключевое слово само по себе мало что доказывает.',
  example: ['A paragraph on using “break the ice” in conversation can stay focused without a history of icebreaking ships.', 'Абзац о том, как break the ice (разрядить обстановку) работает в разговоре, может обойтись без истории ледоколов.'],
  remember: 'Вопрос о смысле вставки решается по цели текста, даже если факт объявлен верным.',
 }, {
  A: ['A fact about occupational illness gives no evidence of the narrator’s affection for hats.', 'Болезнь шляпников ничего не доказывает о любви рассказчика к шляпам.'],
  B: ['The passage and proposed sentence make no comparison with Lewis Carroll’s interests.', 'Ни текст, ни вставка не обсуждают интересы Льюиса Кэрролла, поэтому заявленной параллели нет.'],
  C: ['Other workers’ exposure does not address whether this fact would help the paragraph.', 'Другие люди могли вдыхать вредные пары. Это не отвечает на вопрос, зачем такая справка нужна именно в данном абзаце.'],
 }, 'At this point, the writer is considering adding the following true statement: “Mad hatter” properly refers to the many nineteenth-century hat makers who suffered extensive neurological damage after they were exposed to the toxic mercury fumes then utilized in hat construction. Should the writer make this addition here?');

add(10, 'G', 'Keep an essential phrase and purpose together', ['possibility', 'escape'],
 ['NO CHANGE', 'possibility of using a hat', 'possibility, of using a hat', 'possibility, of using a hat,'],
 [
  '“the possibility of using a hat, to make myself more like someone very different” → “the possibility of using a hat to make myself more like someone very different”',
  '“Of using a hat” identifies the possibility. “To make myself …” explains the purpose of using a hat. G keeps this single chain of meaning together.',
  'Read beyond the underline: “to make myself” remains in the sentence. Put a comma around extra information only when the grammar and meaning work as an aside.',
 ], {
  quote: 'Рассказчика привлекает возможность использовать шляпу, чтобы стать похожим на кого-то совсем другого.',
  steps: ['От possibility (возможность) задай вопрос «чего?». Ответ: of using a hat (использовать шляпу). Эта часть раскрывает саму возможность.',
   'От using a hat (использовать шляпу) задай вопрос «зачем?». Ответ уже стоит за подчёркиванием: to make myself more like someone … (чтобы стать похожим на кого-то…).',
   'G соединяет обе смысловые части. Запятые здесь разрывали бы тесную конструкцию.'],
  rule: 'Прочитай существительное, его уточнение и слова после пропуска одной цепочкой. Русская запятая перед «чтобы» здесь не переносится автоматически в английский.',
  example: ['I liked the idea of using a map to find the lake.', 'Мне понравилась идея воспользоваться картой, чтобы найти озеро. В английском идея, действие и его цель идут вместе.'],
  remember: 'Possibility of doing something + to explain why it is done.',
 }, {
  F: ['The comma after “hat” separates the act of using it from its immediate purpose “to make myself ….”', 'Исходная запятая отделяет использование шляпы от цели to make myself … (чтобы изменить образ).'],
  H: ['The comma before “of” splits “possibility” from the phrase identifying what the possibility is.', 'Запятая перед of отделяет «возможность» от ответа на вопрос «возможность чего?».'],
  J: ['The two commas treat “of using a hat” as an aside, even though that phrase provides the essential action.', 'Парные запятые превращают of using a hat в отступление. Именно это действие нужно, чтобы понять предложение.'],
 });

add(11, 'B', 'Use a reflexive pronoun for the same person', ['fedora', 'possibility'],
 ['NO CHANGE', 'myself', 'my own self', 'I'],
 [
  '“A fedora helps me to think of me as more of a street-smart tough-guy private eye.”',
  '“Me” is the person doing the thinking after “helps.” The object of “think of” refers back to that same person. B supplies the standard reflexive “myself.”',
  'Identify who performs the embedded action: “helps me to think” means I think. The ordinary expression for a person imagining their own identity is “think of oneself as ….”',
 ], {
  quote: 'Фетровая шляпа помогает рассказчику представить себя улично-смекалистым частным детективом.',
  steps: ['Фраза helps me to think (помогает мне думать) показывает, что мысленно представляет образ сам рассказчик.',
   'В think of … as (представлять кого-то в качестве…) он думает о том же человеке, о себе. Нужно возвратное местоимение.',
   'Для первого лица стандартная форма — myself (себя). Получается think of myself as …, вариант B.'],
  rule: 'Если исполнитель действия и объект после think of — один человек, употреби возвратную форму: myself, yourself, herself и т. д.',
  example: ['She thinks of herself as a writer.', 'Она считает себя писательницей. Думает и представляется один и тот же человек.'],
  remember: 'После helps me именно me выполняет think, поэтому think of myself.',
 }, {
  A: ['“Me” is an object form, but it misses the reflexive relationship within “me to think of myself.”', 'Me годится как объект в других конструкциях. Здесь думающий и тот, о ком думают, совпадают, поэтому нужно myself.'],
  C: ['“My own self” can emphasize identity in other contexts, but it is wordy and emphatic inside this ordinary “think of … as” phrase.', 'My own self (моё собственное я) перегружает обычную конструкцию и добавляет ненужный акцент.'],
  D: ['“I” is a subject form. The preposition “of” needs an object form, and here the object also needs to refer back to the thinker.', 'I (я) — форма подлежащего. После предлога of нужна объектная форма, здесь возвратная.'],
 });

add(12, 'G', 'Use “whose” to link a possession to a person', ['adventurer'],
 ['NO CHANGE', 'whose', 'pursuing a', 'making a'],
 [
  '“a daring adventurer his search … will succeed” → “a daring adventurer whose search … will succeed”',
  'The narrator imagines being an adventurer and describes that adventurer’s search. “Whose” links “search” to “adventurer” and introduces a clause with its own verb, “will succeed.”',
  'Expand the meaning first: “The adventurer’s search will succeed.” When folding that sentence into a description of the adventurer, use “whose search will succeed.”',
 ], {
  quote: 'Автор представляет себя отважным искателем приключений, чьи поиски сокровищ увенчаются успехом вопреки всему.',
  steps: ['Найди владельца: adventurer (искатель приключений). Его вещь или действие — search (поиски).',
   'Найди сказуемое при search: will succeed (увенчаются успехом). Нужно присоединить всю фразу о поисках к слову adventurer.',
   'Whose (чей) одновременно показывает принадлежность и начинает придаточное. G даёт adventurer whose search … will succeed.'],
  rule: 'Whose + существительное + сказуемое описывает человека через то, что ему принадлежит или относится к нему.',
  example: ['I met a climber whose route crossed the glacier.', 'Я встретил альпиниста, чей маршрут пересекал ледник. Whose соединяет climber и route, а crossed — сказуемое маршрута.'],
  remember: 'Если можешь сказать «поиски искателя приключений», проверь вариант whose search.',
 }, {
  F: ['“His” signals ownership but starts “his search will succeed” as a separate clause with no connector.', 'His (его) показывает принадлежность, но не присоединяет отдельную мысль his search will succeed к слову adventurer.'],
  H: ['“Pursuing a search” puts “search” inside a participial phrase. That leaves “will succeed” without the intended subject “search,” or shifts the claim to an adventurer succeeding.', 'Pursuing a search (ведущий поиски) делает search частью оборота pursuing. Оставшееся will succeed уже не говорит прямо, что именно поиски будут успешны.'],
  J: ['“Making a search” creates the same structural problem: the newly inserted phrase does not introduce a clause about the success of the search.', 'Making a search (проводящий поиски) тоже создаёт оборот. Нужное придаточное с подлежащим search и сказуемым will succeed из него не выходит.'],
 });

add(13, 'D', 'Recover the main subject and verb', ['family', 'ending'],
 ['NO CHANGE', 'are those who', 'were among who', 'DELETE the underlined portion.'],
 [
  '“On my last birthday, my family that gave me a Napoleon hat.” → “On my last birthday, my family gave me a Napoleon hat.”',
  'Deleting “that” makes “gave” the main verb of “my family.” D completes a direct statement about who gave the narrator the hat.',
  'Temporarily remove the time phrase and look for the subject and its main verb. “My family that gave me …” stops after a noun phrase with a relative clause.',
 ], {
  quote: 'На прошлый день рождения семья подарила рассказчику шляпу Наполеона. Это простое сообщение о том, кто что сделал.',
  steps: ['On my last birthday (на мой прошлый день рождения) указывает время. Грамматическую основу ищем после этой фразы.',
   'С that gave me … (которая подарила мне…) глагол gave попадает внутрь придаточного. Главного действия у my family (моя семья) тогда нет.',
   'Убираем that. Остаётся my family gave me a Napoleon hat (семья подарила мне шляпу Наполеона). D.'],
  rule: 'У каждого полного предложения должна быть основа. Относительное that может присоединить описание, но сказуемое такого описания не становится главным.',
  example: ['My friend who gave me a book smiled. My friend gave me a book.', 'Мой друг, который подарил мне книгу, улыбнулся. Мой друг подарил мне книгу. В первом случае главное действие smiled, во втором — gave.'],
  remember: 'Мысленно сократи до my family gave. Если после family стоит that, найди отдельное главное сказуемое.',
 }, {
  A: ['“That gave me …” describes “my family,” leaving the sentence without a main verb.', 'That gave me описывает семью, а само предложение обрывается до главного сказуемого.'],
  B: ['“Are those who” adds an unnecessary identification structure in the present tense. The point is the past action of giving, with no contrast among possible givers.', 'Are those who (это те, кто…) вводит ненужное уточнение личности в настоящем времени. Здесь просто называют действие семьи в прошлом.'],
  C: ['“Among who” lacks the noun or pronoun it needs, as in “among those who,” and would introduce other givers that the passage does not establish.', 'Were among who требует опоры вроде those (были среди тех, кто…). Такой оборот ещё и предполагает других дарителей, которых в тексте нет.'],
 });

add(14, 'J', 'End on the essay’s central idea', ['proclaim', 'family', 'ending'],
 [
  'Yes, because it restates the central idea of the essay in a memorable way.',
  'Yes, because hats have many uses.',
  'No, because the preceding sentence expressed the same idea using different words.',
  'No, because it does not have a meaningful connection to the central theme of this essay.',
 ],
 [
  'The essay starts with “proclaim what type of person I am” and ends with “what are they trying to tell me?”',
  'The closing question returns to hats as messages. “A song in your heart” introduces a promise of happiness, which the essay has not developed. J identifies the mismatch.',
  'An ending can be memorable and still drift from the essay’s purpose. Compare the central idea with the exact claim made by the proposed final line.',
 ], {
  quote: 'В начале автор говорит, что шляпа сообщает, какой он человек. В конце он пытается понять, что семья хотела сказать подарком.',
  steps: ['Прочитай текущий финал. Вопрос What are they trying to tell me? (Что они пытаются мне сказать?) возвращает к шляпе как посланию.',
   'Переведи новую мысль. A song in your heart (песня в сердце) — образ радости. Слово guarantees (гарантирует) делает из этого категорическое обещание.',
   'Эссе развивает идею выражения личности, поэтому новое обещание радости уводит финал в сторону. J даёт верную причину отклонить вставку.'],
  rule: 'У заключительной фразы проверь её точное утверждение и связь с темой, которую поддерживают основные примеры.',
  example: ['An essay on uniforms as signs of identity can end with a question about what a uniform communicates.', 'Эссе о форме как знаке принадлежности естественно закончить вопросом о том, что форма сообщает окружающим.'],
  remember: 'Compare the ending’s claim with the opening idea: hats send a message.',
 }, {
  F: ['The line is catchy, but happiness is a new claim, so it does not restate the central idea.', 'Фраза звучит запоминающеся, но вводит радость как новый тезис. Основную идею о послании она не повторяет.'],
  G: ['The essay does show several uses, but none establishes that anyone wearing a hat is guaranteed happiness.', 'Разные функции шляп действительно перечислены. Из них не вытекает, что любую шляпу сопровождает гарантированная радость.'],
  H: ['The previous sentence asks what the family means by the gift. It never promises joy, so this is not a case of repetition.', 'Решение отклонить верное, причина неверная. Предыдущий вопрос про смысл подарка, а новая фраза про счастье. Это разные мысли.'],
 }, 'The writer is considering concluding the essay with the following statement: “Ultimately, a hat on your head guarantees a song in your heart.” Should the writer end the essay with this statement?');

add(15, 'A', 'Evaluate the writer’s purpose using the whole passage', ['proclaim', 'general', 'off', 'fedora', 'ending'],
 [
  'Yes, because the essay reveals that the narrator uses hats to express his feelings and present himself as different kinds of people.',
  'Yes, because the essay reveals that hats have been symbols of royalty and power for centuries.',
  'No, because the essay indicates that the narrator prefers to wear hats from popular culture instead of history.',
  'No, because the essay establishes that the narrator’s attitude toward hats may not be shared by his family and friends.',
 ],
 [
  '“proclaim what type of person I am,” “my hat is off to them,” and “think of me as … a … private eye”',
  'The essay shows hats expressing respect and signaling roles or personas. The narrator can literally take off a hat as a gesture and imagine a different identity through a fedora. Together those examples fulfill the stated goal, so A.',
  'For a whole-passage purpose question, seek at least two examples from different parts of the text that directly demonstrate the proposed goal.',
 ], {
  quote: 'Шляпа помогает показать, кем человек себя представляет, и даже выразить уважение. Рассказчик может в прямом смысле снять её и в переносном смысле сказать это как похвалу.',
  steps: ['Выдели цель из вопроса: показать, что одежда может что-то сообщать о владельце буквально и образно.',
   'Проверь разные части эссе. У выражения my hat is off to them (снимаю перед ними шляпу) есть буквальное действие и переносный смысл уважения. Fedora (фетровая шляпа) помогает рассказчику примерить образ детектива.',
   'Первый абзац связывает эти примеры с идеей сообщить людям, какой ты. В A есть и выражение чувств, и представление себя в разных образах.'],
  rule: 'Сверяй обоснование из ответа с заявленной целью целиком. Одна занятная деталь про шляпы не заменяет доказательства по всему тексту.',
  example: ['A graduation cap can signal a recent achievement, and a costume can suggest a chosen persona.', 'Академическая шапочка может сообщать о недавнем выпуске, а костюм — о выбранном образе. Оба примера показывают, что одежда передаёт информацию.'],
  remember: 'Найди по одному подтверждению для прямой и образной коммуникации.',
 }, {
  B: ['The text offers no history of royal headwear over centuries. The Napoleon hat is a single gift, which cannot establish that claim.', 'Текст не прослеживает столетия королевской символики. Один подарок в виде шляпы Наполеона такого вывода не обосновывает.'],
  C: ['The passage does not rank popular and historical hats. Such a preference would not prevent hats from sending a message anyway.', 'Автор не сравнивает, какие шляпы он предпочитает по эпохам. Даже если бы сравнивал, это не опровергало бы их способность что-то сообщать.'],
  D: ['Friends find the habit odd, yet their tastes do not determine whether hats can communicate feelings or identities.', 'Друзья считают привычку странной, но единодушие окружающих не нужно, чтобы одежда передавала смысл.'],
 }, 'This question asks about the preceding passage as a whole. Suppose one of the writer’s goals had been to indicate that items of clothing can be used to communicate things, literally and figuratively, about their wearers. Would this essay have fulfilled that goal?');

export const questions = records.map(({question}) => question);
export const evidenceRu = Object.fromEntries(records.map(({question, ru}) => [question.id, ru]));
