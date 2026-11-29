const questions = [];
const evidenceRu = {};

function add(id, key, topic, prompt, options, evidenceLines, [evidence, reasoning, method], russian, distractors) {
 const labels = id % 2 ? 'ABCD' : 'FGHJ';
 const wrong = Object.entries(distractors);
 questions.push({
  id, key, topic, prompt, evidenceLines, evidence, section: 'reading',
  choices: options.map((text, index) => ({label: labels[index], text})),
  explanation: [reasoning, method, wrong.map(([label, [en]]) => label + '. ' + en)],
 });
 evidenceRu[id] = {...russian, wrong: wrong.map(([label, [, ru]]) => label + '. ' + ru)};
}

add(1, 'B', 'Meaning in context · read the explanation after the phrase',
 'The word vacuum in line 17 refers to:',
 ['thorough cleanliness.', 'absence of environmental context.', 'a person’s subconscious.', 'a large opportunity cost.'],
 [[17,23]],
 [
  '“No choice is made in a vacuum.” The narrator immediately describes “self- and environmental analysis” and asks about strengths, priorities, and competition.',
  'A student and a country both make decisions in response to actual circumstances. To make a choice “in a vacuum” would be to make it in isolation from those circumstances. That meaning matches B.',
  'For vocabulary in context, substitute your definition and read the next example. “No choice is made without regard to its surroundings” fits the rest of the paragraph.',
 ], {
  quote: 'No choice is made in a vacuum (ни одно решение не принимают в отрыве от обстоятельств). Автор следом говорит, что мы учитываем сильные стороны, приоритеты и конкуренцию.',
  steps: ['Прочитай не только строку 17. Студент выбирает специальность с учётом своих обстоятельств, как страна выбирает товары для экспорта.',
   'В строках 20–23 автор перечисляет, из чего складывается выбор. Среди условий есть конкуренция, то есть то, что происходит вокруг человека.',
   'Подставь смысл «вне контекста». Получается: любое решение зависит от ситуации. Это вариант B.'],
  rule: 'Если слово знакомо по бытовому значению, сначала проверь выражение целиком. Следующие предложения часто показывают, какой смысл у него именно здесь.',
  example: ['A school cannot set its schedule in a vacuum. It must consider when students can get there.', 'Школа не может составлять расписание в отрыве от обстоятельств. Надо учитывать, когда ученики могут до неё добраться.'],
  remember: 'In a vacuum здесь означает «без учёта внешних условий».',
 }, {
  A: ['Cleanliness belongs to the household meaning associated with a vacuum cleaner. The passage discusses how decisions are made.', 'Thorough cleanliness (идеальная чистота) отсылает к пылесосу. В абзаце сравнивают решения студента и страны, уборки там нет.'],
  C: ['The questions about strengths and competition are examples of deliberate analysis. The text gives no evidence of subconscious decision-making.', 'Подсознание не объясняет примеры. Автор показывает осознанные вопросы о себе и о конкурентах.'],
  D: ['Opportunity cost is what is given up for a different choice. The expression in line 17 describes the absence of surrounding context, without specifying the size of any sacrifice.', 'Opportunity cost (упущенная альтернатива) — то, чем жертвуют ради выбора. В строке 17 решается другой вопрос: учитываются ли условия вокруг нас. О размере потери тут ничего нет.'],
 });

add(2, 'H', 'Analogy · explain what the comparison illustrates',
 'Which of the following best describes how the author uses the reference to yin and yang (line 39)?',
 [
  'It provides an instance of the name-calling that the author and his best friend endured from peers who did not understand their close friendship.',
  'It demonstrates the author’s friend’s interest in Eastern mysticism as opposed to the author’s primary interest in economics.',
  'It is analogous to the close bond between the narrator and his friend who are often seen as two parts that form a larger whole.',
  'It is analogous to the ways people waver between choices in their lives and will at times have one profession but wish they had chosen another.',
 ],
 [[34,37], [38,40]],
 [
  'The narrator says their peers recognized them “as a single unit.” He then describes them as possible opposites who “fused together as one entity.”',
  'Yin and yang illustrate two different or opposite parts forming a whole. The reference conveys the closeness of the narrator and his friend, even with their differences. That is H.',
  'For an analogy, identify the two things being compared and the property they share. The surrounding language usually tells you which feature matters.',
 ], {
  quote: 'Одноклассники видели друзей как a single unit (одно целое). Рассказчик допускает, что они были противоположностями, но вместе воспринимались как единое целое.',
  steps: ['Строки 34–37 задают пару: рассказчик и его лучший друг. Они проводят много времени вместе.',
   'Прочитай всю фразу с yin and yang (инь и ян). Перед ней стоит opposites (противоположности), после неё — fused together as one entity (слились в одно целое).',
   'Две подсказки вместе дают нужное сравнение: разные люди, которые образуют прочную пару. Это H.'],
  rule: 'Чтобы объяснить, зачем автор привёл сравнение, прочитай слова до и после него. Они подсказывают, какое свойство переносится на героев.',
  example: ['They were like two pieces of a puzzle. Each was different, but together they formed a picture.', 'Они были как две детали пазла. Каждая отличалась, но вместе они складывались в картину.'],
  remember: 'Связка opposites → one entity прямо раскрывает смысл отсылки.',
 }, {
  F: ['The narrator says “maybe we were opposites.” He supplies the comparison himself. Peer pressure appears later in the paragraph and is a different detail.', 'Сравнение предлагает сам рассказчик, это видно по maybe we were opposites. Позже одноклассники уговаривают его бросить друга, но они не обзывают их «инь и ян».'],
  G: ['The passage never assigns Eastern mysticism to the friend. The narrator’s economics class belongs to the opening paragraph and does not explain this comparison.', 'Интерес друга к мистицизму не упоминается. Экономика из первого абзаца не объясняет, почему здесь друзей описывают как две части одного целого.'],
  J: ['Alternative careers are a theme later in the passage. This image describes a friendship and contains no choice between professions.', 'Возможные профессии появляются дальше. В строках 38–40 говорят о двух друзьях, которые держатся вместе. Никто здесь не колеблется между профессиями.'],
 });

add(3, 'A', 'Identify which role belongs to a sibling',
 'The passage states that one of the author’s brothers is currently a:',
 ['novelist.', 'pianist.', 'real estate mogul.', 'physician.'],
 [[49,54], [54,59], [72,74], [87,88]],
 [
  'The brothers’ three vocations are “the filmmaker, the musician, or the novelist.” The narrator later identifies his own career as professional music.',
  'The passage implies that the three brothers took different vocations and identifies the narrator as the musician. That leaves filmmaker and novelist for his brothers. A is the only one of those roles offered. The passage does not identify the novelist by name.',
  'Track who holds each role and whether it is current, earlier, or hypothetical. A word found in the passage is useful only if it belongs to the person and time in the question.',
 ], {
  quote: 'Автор перечисляет filmmaker (кинематографист), musician (музыкант) и novelist (автор романов). Затем сообщает, что его собственная профессия связана с музыкой.',
  steps: ['В строках 54–59 речь о рассказчике и двух братьях. Слова avoided each other’s vocations (избегали профессий друг друга) показывают, что их занятия разошлись.',
   'В строках 72–74 рассказчик называет свой выбор professional music (профессиональная музыка). Значит, из перечисленной тройки он музыкант.',
   'Братьям остаются кинематографист и автор романов. Из этих профессий в ответах есть только novelist. Выбираем A. Какой именно брат пишет романы, отрывок не уточняет.'],
  rule: 'Составь короткую схему «человек → роль → когда». Формулировка задачи говорит states, но здесь связь выводится из двух мест текста.',
  example: ['Our group has a nurse, a baker, and an editor. I edit a magazine.', 'В нашей группе есть медсестра, пекарь и редактор. Я редактирую журнал. Значит, пекарь — кто-то другой из группы.'],
  remember: 'Рассказчик занимает роль музыканта. Проверь две оставшиеся профессии по списку ответов.',
 }, {
  B: ['The older brother played piano as a child and then switched to saxophone. That detail does not establish a current career as a pianist.', 'Старший брат играл на фортепиано в детстве, потом перешёл на саксофон. Слово pianist встречается в описании детства, а вопрос о сегодняшней профессии.'],
  C: ['A real estate mogul appears in the conclusion as a possible alternative life for a dancer. The passage never assigns that role to either brother.', 'Real estate mogul (крупный предприниматель в недвижимости) появляется как гипотетическая роль танцора. К братьям этот пример не привязан.'],
  D: ['Physicians appear in the illustrative list of people who could be poets. That list makes a general point about potential and says nothing about the brothers’ jobs.', 'Physician (врач) — участник общего примера о людях, которые могли бы стать поэтами. В семье рассказчика врачом никто не назван.'],
 });

add(4, 'H', 'EXCEPT · separate the narrator’s life from an example',
 'In the passage, the author refers to having considered becoming all of the following things in his adult life EXCEPT:',
 ['a parent.', 'a lawyer.', 'a journalist.', 'an astrophysicist.'],
 [[17,23], [25,29], [79,81]],
 [
  'The narrator says he felt “tempted” by law and imagines lives where he is “studying astrophysics” or “already raising a family.” Journalism belongs to the example of “an incoming freshman.”',
  'Three choices refer to paths the narrator considered or imagined for himself. The journalism student is a generic example of decision-making, with no claim that the narrator wanted that career. The exception is H.',
  'For EXCEPT questions, confirm the three supported options. Every piece of evidence must refer to the right person, even when all four keywords appear in the passage.',
 ], {
  quote: 'Автор сам задумывался о праве и воображает жизнь с семьёй или астрофизикой. Журналистику он упоминает на примере условного первокурсника.',
  steps: ['EXCEPT (кроме) переворачивает задачу. Сначала ищем три варианта, которые действительно относятся к возможным жизням рассказчика.',
   'В строках 25–29 его привлекает карьера юриста. В строках 79–81 он представляет себя изучающим астрофизику или уже воспитывающим семью.',
   'Вернись к журналистике. Подлежащее предложения an incoming freshman (поступивший первокурсник). Это условный студент из примера. H остаётся исключением.'],
  rule: 'Когда вопрос просит исключение, проверяй отдельно три настоящих подтверждения. Упоминание слова без совпадения человека или ситуации ничего не подтверждает.',
  example: ['I considered nursing and teaching. A new student might choose engineering.', 'Я думал о профессиях медсестры и учителя. Новый студент может выбрать инженерное дело. У автора инженерное дело в личных планах не названо.'],
  remember: 'Journalism относится к freshman, а три другие возможности — к I.',
 }, {
  F: ['“Already raising a family” explicitly appears in one of the adult lives the narrator imagines.', 'Raising a family (воспитывать семью) прямо входит в одну из воображаемых жизней. Поэтому F подтверждается.'],
  G: ['He says the path is tempting and weighs the free time he would lose by becoming a lawyer.', 'Он признаёт, что путь юриста его привлекает, и сравнивает его с потерей свободного времени. Это личная возможность.'],
  J: ['Studying astrophysics is named in the same sentence about alternate lives. The question treats that as the corresponding career path.', 'Изучение астрофизики названо в списке воображаемых жизней. В формулировке ответа это путь к профессии астрофизика.'],
 });

add(5, 'A', 'Infer a word’s meaning from its two examples',
 'As it is used in the passage, the term gimmick (line 66) represents:',
 [
  'a means of defining one’s individuality.',
  'the way advertisers trick people into wanting unnecessary products.',
  'what makes people living in the United States unique.',
  'an entrepreneurial venture chosen without sufficient forethought.',
 ],
 [[60,65], [66,68], [69,74]],
 [
  'The writer says a person’s “gimmick” only needs to be unique “in our local context,” then compares a new neighborhood barber shop with a music career that stands out in his family.',
  'Both examples involve something that distinguishes its owner within a relevant group. “Gimmick” here means a distinguishing feature or choice, so A fits the passage’s focus on creating an identity.',
  'Use nearby examples to narrow down a word with several senses. Ask what the barber shop and the music career accomplish in their respective communities.',
 ], {
  quote: 'Our “gimmick” (наша отличительная особенность) должно выделять нас в local context (ближайшем окружении), например в семье, школе или компании друзей.',
  steps: ['Строки 60–65 задают тему: люди хотят сформировать personal identity (личную идентичность), хотя во всём мире многие делают похожий выбор.',
   'Разбери сравнение. Парикмахерская может выделяться в своём районе, если там её раньше не было. Музыка выделяет рассказчика среди близких, хотя по всему миру музыкантов много.',
   'Общее у примеров — возможность обозначить свою индивидуальность в окружении. Этот смысл передаёт A.'],
  rule: 'Проверь значение на обоих примерах. Определение подходит, если оно объясняет, какую общую роль выполняют разные ситуации.',
  example: ['Many people play the violin, but at her school it is the trait that makes her stand out.', 'Многие играют на скрипке, но в её школе именно это выделяет её среди других.'],
  remember: 'Ключ к gimmick в этом тексте — unique in our local context.',
 }, {
  B: ['Advertisers are mentioned earlier in connection with the ideal of individuality. The passage never defines the quoted word as a trick used to sell products.', 'Advertisers (рекламщики) упомянуты из-за идеи индивидуальности. Дальше речь о том, чем человек выделяется, а схемы обмана покупателей там нет.'],
  C: ['The author gives family, friends, and school as examples of the relevant setting. The comparison concerns individuals within smaller groups.', 'Автор называет конкретное окружение: семью, друзей, школу. Он объясняет отличие одного человека в его группе, а не особенность американцев как страны.'],
  D: ['The barber shop illustrates the importance of local circumstances. Thinking about the lack of a barber in a neighborhood is a deliberate decision.', 'Парикмахерская нужна как пример удачного решения с учётом района. Проверить, есть ли уже такая услуга, — как раз предварительно обдумать выбор.'],
 });

add(6, 'J', 'Follow the transfer from economics to personal choices',
 'The author would most likely agree with which of the following statements about “opportunity cost” and “comparative advantage” mentioned in the first paragraph?',
 [
  'They are the central claims of any modern economic theory and are the cornerstones of any class in the subject.',
  'They were instrumental in the author’s various decisions in life, particularly his decision to open a barber shop.',
  'They are so useful because they can be applied without reference to any surrounding context.',
  'They are ideas from economics that may also be useful in considering topics other than economics.',
 ],
 [[13,16], [26,33], [42,45], [69,74]],
 [
  'The writer explicitly says “the same thought process” applies to how people shape their personalities and ambitions. He goes on to weigh free time against financial security and compare two kinds of friendship.',
  'The essay begins with economics and uses it to reason about careers, relationships, and identity. J captures that transfer across topics.',
  'For an author-agreement question, look for a claim the author makes or demonstrates through examples. Here the first paragraph explicitly announces how the ideas will be used.',
 ], {
  quote: 'В финале первого абзаца автор переносит same thought process (тот же ход мысли) с решений стран на формирование характера и устремлений.',
  steps: ['В начале понятия объясняют на выборе между бананами и древесиной. Выбрать одно — значит отказаться от выгоды другого.',
   'Дальше та же логика появляется в жизни. Карьера юриста обещает финансовую стабильность, но забирает свободное время. В дружбе автор сравнивает близкую связь с возможностью иметь много знакомых.',
   'Значит, экономические идеи помогают обдумывать личные решения. Именно это утверждает J.'],
  rule: 'Если спрашивают, с чем согласился бы автор, ищи фразу о его позиции и хотя бы один пример, где он применяет эту мысль.',
  example: ['Taking an evening job means giving up rehearsal time. The lost rehearsal time is the opportunity cost.', 'Вечерняя работа означает, что не останется времени на репетиции. Упущенное время для репетиций — цена этого выбора.'],
  remember: 'От вывода про экономику перейди к двум личным примерам и проверь, что принцип повторяется.',
 }, {
  F: ['A professor teaches the concepts in one class. The passage makes no sweeping claim about every theory or every economics class.', 'В отрывке эти понятия объясняет один преподаватель. Из этого ничего не следует про все современные теории и все занятия по экономике.'],
  G: ['The barber shop is hypothetical. The stated career choice is professional music, and the essay does not say he opened a business.', 'Парикмахерская — условный пример. Автор говорит, что выбрал музыку, и нигде не утверждает, что сам открыл парикмахерскую.'],
  H: ['“No choice is made in a vacuum” makes context central. The neighborhood barber shop also depends on whether a competitor is already nearby.', 'Фраза «ни одно решение не принимают в отрыве от обстоятельств» прямо возражает против H. Успех парикмахерской в примере зависит от того, что уже есть в районе.'],
 });

add(7, 'B', 'Pronoun scope · use the examples that follow',
 'The “we” in line 86 is most likely:',
 ['the author and his brothers.', 'the author and other Americans.', 'the author and his best friend.', 'the author and his alternate visions of himself.'],
 [[60,65], [85,88]],
 [
  '“We are all that way” is followed by physicians, dancers, and married people who could have followed other paths. The earlier paragraph addresses Americans’ emphasis on individuality.',
  'The narrator moves from his own possibilities to a broader group that includes him. B is the best match among the choices. The idea also makes sense beyond Americans, as the general examples suggest.',
  'When “we” can have several referents, read the words immediately after it. A list of varied people is a strong clue that the scope has widened.',
 ], {
  quote: 'We are all that way (мы все такие) расширяет мысль с одного рассказчика на людей вокруг. Следом перечислены врачи, танцоры и люди в браке.',
  steps: ['До we автор говорит my life (моя жизнь). Он вспоминает, сколько вариантов могло быть у него одного.',
   'Сразу после we are all that way идут разные группы людей. Врачи могли бы быть поэтами, танцоры — заняться недвижимостью. Автор распространяет мысль на других.',
   'Из ответа B получается «автор и другие американцы», что подходит лучше узких групп. Само наблюдение автор формулирует шире и не ставит строгой границы по гражданству.'],
  rule: 'Чтобы понять, кого включает we, проверь местоимение на примерах сразу после него. Они часто показывают, насколько широк круг людей.',
  example: ['I worry about changing careers. We all face choices like that, from students to experienced workers.', 'Я переживаю из-за смены профессии. Мы все сталкиваемся с подобными решениями, от студентов до опытных работников. Здесь we выходит далеко за пределы одного человека.'],
  remember: 'Переход от my life к списку обычных людей указывает на широкое we.',
 }, {
  A: ['The brothers illustrate a related idea earlier. The new examples after “we” extend well beyond the family.', 'Братья относятся к предыдущему эпизоду. В строках 86–88 список гораздо шире семьи.'],
  C: ['The friend appears in the high-school episode. The current paragraph contains no sign that “we” refers back to that pair.', 'Лучший друг относится к эпизоду старшей школы. В финальном абзаце нет признака, что we снова означает этих двоих.'],
  D: ['The alternate lives precede “we,” but the examples that follow are other people in real situations with possible alternatives of their own.', 'Альтернативные версии рассказчика появляются до we. После него идут другие люди со своими возможными путями, поэтому D слишком узко.'],
 });

add(8, 'F', 'Infer an age from who was older and when lessons began',
 'Based on the passage, the author most likely began playing piano when he was:',
 ['younger than eight years old.', 'eight years old.', 'nine years old.', 'in high school.'],
 [[46,51]],
 [
  'The narrator’s “older brother” started playing “at age eight.” The narrator began taking lessons “shortly thereafter” and caught up within a few months.',
  'Eight is the older brother’s age at the start. Since the younger narrator followed soon after him, under eight is the most likely age among the choices. The passage gives no exact age or birthday.',
  'In an inference question, keep the age attached to its owner and notice time markers such as “shortly thereafter.” Pick the best-supported possibility.',
 ], {
  quote: 'Older brother (старший брат) начал в восемь лет. Рассказчик начал shortly thereafter (вскоре после этого).',
  steps: ['Привяжи восемь лет к нужному человеку. Это возраст брата в момент, когда он начал играть.',
   'Поставь события на одну шкалу: сначала брат, вскоре после него младший рассказчик, а через несколько месяцев навыки сравнялись.',
   'По этим признакам наиболее вероятно, что рассказчику ещё не было восьми. Точные даты рождения не даны, поэтому это вывод most likely (скорее всего).'],
  rule: 'Когда в одном эпизоде несколько людей и возрастов, подпиши каждое число именем и событием. Потом сравнивай порядок.',
  example: ['My older cousin started skating at eight. I joined him a few weeks later.', 'Мой старший двоюродный брат начал кататься в восемь лет. Я присоединился через несколько недель. Можно предположить, что я был младше восьми, но точный возраст не назван.'],
  remember: 'Восемь при первом уроке — возраст старшего брата, девять — его возраст позже.',
 }, {
  G: ['Eight is explicitly attached to the older brother. They could theoretically share an age label if their birthdays were close, but there is no detail pointing to that reading.', 'Восемь прямо указано для брата. Совпадение возраста при близких днях рождения теоретически возможно, но текст на это не намекает.'],
  H: ['Nine describes the older brother around the later decision to leave piano. It is neither the narrator’s age nor the moment of his first lesson.', 'Девять лет — возраст старшего брата позже, когда он выбирает другой инструмент. Это не возраст младшего у первого урока.'],
  J: ['High school is the setting of the friendship paragraph. The piano lessons belong to the earlier childhood story about the brothers.', 'Старшая школа относится к дружбе в другом абзаце. Уроки фортепиано привязаны к детскому эпизоду про братьев.'],
 });

add(9, 'C', 'Apply the author’s idea to a new case',
 'Which of the following would the author most likely see as an example of oversimplifying others by “acknowledging only what we currently see them doing” (lines 89–90)?',
 [
  'Assuming a physician wants to be a writer or poet.',
  'Assuming a lawyer only pretends to like his or her job.',
  'Assuming a mathematician is good only at math.',
  'Assuming a politician no longer wants to be a politician.',
 ],
 [[75,78], [86,91]],
 [
  'The author objects to assuming that what we see someone doing captures all their possibilities. His examples include “physicians who could be poets.”',
  'C makes exactly that limiting move. It starts with a person’s visible profession, mathematics, and assumes it exhausts their talents. The other choices make unsupported guesses about desires rather than limiting abilities to a current role.',
  'To apply an idea to a new case, turn it into a pattern. Here the pattern is: “This person does X, so X must be the only thing they are good at.”',
 ], {
  quote: 'Автору не нравится, когда человека сводят к его нынешнему занятию и перестают видеть другие способности. Врач может оказаться талантливым поэтом.',
  steps: ['Подчеркни смысл only what we currently see them doing (только то, чем они сейчас занимаются). Ошибка — принять видимую роль за предел возможностей.',
   'Проверь математика. Сейчас он работает с математикой. В C из этого делают вывод, что он способен только на математику.',
   'Слово only закрывает все другие способности без оснований. Это тот же механизм, против которого возражает автор.'],
  rule: 'В вопросе на применение сначала выпиши схему мысли, потом найди вариант, который повторяет её логику с другими людьми.',
  example: ['She works as a dancer, so she cannot possibly be good at business.', 'Она танцовщица, значит, у неё точно нет деловой хватки. Здесь работа используется как ярлык, который якобы исключает другие способности.'],
  remember: 'Видимая работа ≠ предел таланта. Ищи именно это ошибочное равенство.',
 }, {
  A: ['It imagines a second path for a physician. It goes beyond the observed occupation, though it claims a desire the passage itself does not establish.', 'Вариант предполагает, что врач хочет писать. Это догадка о возможном другом интересе, а не ограничение человека одной нынешней профессией. В тексте сказано could be, не wants to be.'],
  B: ['The guess concerns whether a lawyer sincerely likes the job. It makes no claim that law is the only thing the lawyer can do well.', 'Предположить притворство — судить о чувствах юриста. Здесь нет мысли, что юрист способен только на право.'],
  D: ['The guess concerns a politician’s future wishes. It does not reduce the person’s abilities to the current role.', 'Догадка о желании уйти из политики касается планов. Она не превращает профессию в предел всех способностей человека.'],
 });

add(10, 'J', 'Connect a specific example to the siblings’ shared motive',
 'Which of the following statements about the author and his siblings is supported by the passage?',
 [
  'They would stay up all night filming and watching movies in an attempt to spend less time communicating with each other directly.',
  'Every hobby one of them chose was ruined by another encroaching upon it, and they soon abandoned most things they started.',
  'They drew straws to see who would pursue what career, allowing the career of each to be determined completely by chance.',
  'Although very similar, they sought to differentiate themselves from each other by choosing different careers.',
 ],
 [[34,37], [46,51], [54,59]],
 [
  'The narrator calls the three brothers “extremely similar” and says they “purposefully avoided each other’s vocations” to have “distinct identities.”',
  'J restates both parts of that sentence: the siblings resemble one another, yet pursue different work to stand out as individuals. The piano and saxophone episode illustrates that impulse.',
  'Check each claim against the right people and the author’s qualifiers. An example about one brother changing instruments does not establish a rule about every hobby.',
 ], {
  quote: 'Трое братьев очень похожи и намеренно выбирают разные занятия, чтобы у каждого была своя distinct identity (отдельная, узнаваемая личность).',
  steps: ['В строках 54–56 автор прямо говорит, что братья extremely similar (очень похожи). Это первая половина J.',
   'В строках 57–59 назван их мотив: purposefully avoided each other’s vocations (намеренно выбирали разные профессии), чтобы отличаться друг от друга.',
   'Переход старшего брата с фортепиано на саксофон даёт конкретный случай. J формулирует общий вывод, который сам автор подводит к концу абзаца.'],
  rule: 'Для supported by the passage проверь весь вариант. Если одна его часть добавлена от себя, совпадения отдельных слов недостаточно.',
  example: ['The twins had similar interests, but one became a chef and the other a designer so each could build a separate identity.', 'У близнецов были схожие интересы, но один стал поваром, а другой дизайнером, чтобы у каждого был свой образ.'],
  remember: 'Слова similar, purposefully и distinct identities связывают обе части J.',
 }, {
  F: ['The all-nighters were with the narrator’s best friend. The claim about avoiding conversation does not appear even in that episode.', 'Ночные съёмки и фильмы были с лучшим другом, не с братьями. Цель меньше общаться напрямую вообще не объясняет этот эпизод в тексте.'],
  G: ['Only one instrument switch is described. “Every hobby” and abandoning “most things” invent a pattern the paragraph never gives.', 'Есть один случай смены инструмента. Слова every hobby (каждое увлечение) и most things (большинство начинаний) превращают единичный случай в несуществующее правило.'],
  H: ['No drawing of straws appears. “Purposefully” makes the career choices intentional, which conflicts with “completely by chance.”', 'Жребий никто не тянет. Purposefully (намеренно) показывает осознанный выбор, а H утверждает, что всё решилось случайно.'],
 });

export {questions as readingQuestions, evidenceRu as readingEvidenceRu};
