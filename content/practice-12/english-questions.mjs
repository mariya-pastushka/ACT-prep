import {sourceRefs} from './english-passage.mjs';

const records = [];
const replacement = 'Choose the best replacement for the underlined portion.';

function add(id, key, topic, refs, choices, evidence, why, rule, quote, steps, example, distractors, prompt = replacement) {
 const wrong = Object.entries(distractors);
 const labels = id % 2 ? 'ABCD' : 'FGHJ';
 records.push({
  question: {
   id, key, topic, prompt, section: 'english', evidence,
   choices: choices.map((text, index) => ({label: labels[index], text})),
   evidenceSources: refs.map(ref => sourceRefs[ref]),
   explanation: [why, rule[0], wrong.map(([label, [reason]]) => label + '. ' + reason)],
  },
  ru: {quote, steps, rule: rule[1], example, remember: rule[2],
   wrong: wrong.map(([label, [, reason]]) => label + '. ' + reason)},
 });
}

add(16, 'F', 'Past perfect · time order', ['recorders'],
 ['NO CHANGE', 'have been formerly', 'are now being', 'are formerly'],
 '“Beginning around 1963 … amateur songwriters were able to record songs that had been formerly undocumented.”',
 'The songs lacked documentation before the past point when amateur songwriters could record them. The past perfect “had been” places that earlier state before “were able to record.”',
 ['Use the past perfect when an earlier state is viewed from a later past event.', 'Past perfect образуется через had + третью форму глагола. Для be третья форма — been.','Расставь события по времени и найди прошлую точку отсчёта.'],
 'Примерно в 1963 году у авторов появилась возможность записывать песни, которые до того нигде не были задокументированы.',
 ['Точка отсчёта — were able to record (смогли записывать), событие в прошлом.', 'Состояние undocumented (не задокументированы) существовало ещё раньше. Had been formerly (до того были) связывает эти два момента.'],
 ['When the archive opened, the songs had been unavailable for years.', 'К моменту открытия архива песни уже много лет были недоступны.'],
 {G: ['“Have been” looks back from the present, while the sentence uses 1963 as its reference point.', 'Have been ведёт отсчёт от настоящего. Здесь смотрим назад из 1963 года.'],
 H: ['“Are now being” shifts to the present and describes an ongoing process, which also clashes with the remaining “undocumented.”', 'Are now being (прямо сейчас подвергаются действию) требует текущего процесса, а undocumented описывает прежнее отсутствие записей.'],
 J: ['Present-tense “are” clashes with “formerly,” which places this state in the past.', 'Are ставит состояние в настоящее, а formerly (прежде) помещает его в прошлое.']});

add(17, 'C', 'Conciseness · direct subject and verb', ['influence', 'contrast'],
 ['NO CHANGE', "there is the impression given by Diamond's songs that he was", "Diamond's songs suggest that he was", "it is the impression Diamond's songs give that he was"],
 '“influenced by many different popular artists of the day”',
 '“Diamond’s songs suggest that he was influenced” gives the evidence (“songs”) an active verb (“suggest”) and identifies Diamond as the person influenced. It also keeps the claim tentative.',
 ['Name the source of the inference and give it a direct verb.', 'Вынеси источник вывода в подлежащее и подбери один точный глагол.','Suggest (указывать, давать основания предположить) уже выражает осторожный вывод.'],
 'Следующие примеры показывают сходство песен с работами Паркера и Холли. По этому сходству автор судит о влиянии на Даймонда.',
 ['Читай вариант вместе с influenced by (испытал влияние). В C получается полная конструкция Diamond’s songs suggest that he was influenced.', 'Songs (песни) дают основание для вывода. He (он) обозначает Даймонда, который испытал влияние.'],
 ['The interviews suggest that she changed her mind.', 'Интервью дают основания предположить, что она передумала.'],
 {A: ['“Seemingly apparent” layers two signals of inference around the same assertion.', 'Seemingly (по всей видимости) и apparent (очевидно, по виду) громоздко наслаиваются друг на друга.'],
 B: ['“There is the impression given by” uses an empty opener and a passive phrase to say what “suggest” says directly.', 'There is the impression given by (создаётся впечатление, вызванное…) растягивает мысль вводным оборотом и пассивной конструкцией.'],
 D: ['“It is the impression Diamond’s songs give” makes the reader work through a long frame before reaching the claim.', 'It is the impression … give (это впечатление, которое создают…) отодвигает главную мысль, которую можно сразу ввести через suggest.']},
 'Which of the following choices provides the most stylistically effective and concise wording here?');

add(18, 'H', 'Semicolon · independent clauses', ['contrast'],
 ['NO CHANGE', 'opposite of the song is sounding', 'opposite; the song sounds', 'opposite the song sounds'],
 '“However, another song is the opposite … of Buddy Holly.”',
 'The two complete thoughts are “another song is the opposite” and “the song sounds like the straightforward rock of Buddy Holly.” A semicolon joins those closely related independent clauses.',
 ['Test both sides of a semicolon as standalone sentences.', 'Точка с запятой может разделить две связанные по смыслу части, если каждая может быть отдельным предложением.','Сначала найди две грамматические основы, затем выбери знак между ними.'],
 'Сначала автор говорит, что вторая песня резко отличается от первой, а затем уточняет, на что она похожа.',
 ['В первой части подлежащее another song, сказуемое is. После opposite мысль закончена.', 'Во второй части своя основа the song sounds. H ставит между ними точку с запятой.'],
 ['The first track is slow; the second sounds energetic.', 'Первая композиция медленная. Вторая звучит энергично.'],
 {F: ['“Of” cannot take the complete clause “the song sounds like …” as its object here.', 'После opposite of ждём название того, чему противопоставлена песня. The song sounds — самостоятельная основа.'],
 G: ['Changing “sounds” to “is sounding” leaves the same faulty “opposite of + clause” structure.', 'Is sounding меняет форму глагола, но сохраняет проблему с of и двумя основами.'],
 J: ['The clauses run together without punctuation or a coordinating conjunction.', 'Две самостоятельные части стоят подряд без знака или сочинительного союза.']});

add(19, 'B', 'Relevant detail · lyrical subject matter', ['contrast', 'lyrics'],
 ['NO CHANGE', 'dealing mostly with dating and automobiles.', 'and he mostly uses rhymed couplets and alliteration.', "which are easy to understand because of Diamond's enunciation."],
 '“The lyrics are very similar as well”',
 '“Dating and automobiles” specifies what the lyrics are about. It turns a general comparison into one the reader can understand through concrete topics.',
 ['For subject matter, ask “What is it about?”', 'Subject matter (тематика) — это предмет разговора, песни или текста.','Подставь ответ после «текст песни о…».'],
 'Автор уже сравнил звучание и теперь переходит к содержанию слов. Вопрос просит уточнить именно содержание.',
 ['Найди слово lyrics (текст песни). В задании lyrical subject matter относится к темам этого текста.', 'Dating and automobiles (свидания и автомобили) называют две темы. Оборот dealing mostly with (касающиеся главным образом) относится к lyrics.'],
 ['The lyrics deal with friendship, while the verses use rhyme.', 'В тексте песни речь о дружбе, а в куплетах используется рифма.'],
 {A: ['Wondering what inspired the lyrics raises a question without identifying any topic.', 'Автор задаётся вопросом об источнике вдохновения. О чём поётся, читатель всё ещё не узнаёт.'],
 C: ['Rhymed couplets and alliteration describe how the lyrics are written.', 'Рифмованные двустишия и аллитерация описывают устройство текста.'],
 D: ['Enunciation describes how clearly the words are pronounced.', 'Enunciation (отчётливость произношения) помогает расслышать слова, но не называет темы песни.']},
 'Given that all the choices are true, which of the following would best provide further detail about the lyrical subject matter?');

add(20, 'F', 'Word choice · economy and precision', ['genres'],
 ['NO CHANGE', 'without any strain or effort', 'relatively simple and free of struggle', 'totally free of complication'],
 '“Diamond found it completely effortless to switch back and forth between very different musical genres.”',
 '“Completely effortless” directly describes how easy Diamond found the change. It fits “found it ___ to switch” and conveys the critic’s judgment compactly.',
 ['Choose a concise adjective that fits both the sentence frame and the intended degree of meaning.', 'В конструкции find it + прилагательное + to do прилагательное оценивает, насколько легко или трудно сделать действие.','Подставь каждый вариант между found it и to switch.'],
 'Критик говорит, что Даймонду было совсем легко переходить между жанрами.',
 ['Found it … to switch значит «считал переход …». Пустое место удобно заполнить прилагательным effortless (не требующий усилий).', 'Completely (совершенно) передаёт степень лёгкости. В итоге получаем краткое и естественное описание.'],
 ['She found it easy to switch styles.', 'Ей было легко переключаться между стилями.'],
 {G: ['“Found it without any strain or effort to switch” is awkward in this frame, and “strain” and “effort” overlap.', 'Without any strain or effort (без напряжения или усилий) плохо встаёт сразу после found it. Два близких по смыслу существительных утяжеляют фразу.'],
 H: ['“Relatively simple” weakens the claim, and “free of struggle” repeats the idea of ease.', 'Relatively simple (относительно просто) ослабляет мысль. Free of struggle (без борьбы) затем повторяет идею лёгкости.'],
 J: ['“Free of complication” is a roundabout description of complexity and is less natural for the musician’s ease.', 'Totally free of complication (совершенно без осложнений) звучит тяжеловесно и смещает акцент на сложность процесса.']});

add(21, 'A', 'Apostrophe · singular possessive', ['verse'],
 ['NO CHANGE', 'verse,', "verses'", 'verses'],
 '“an upbeat verse. The verse’s tempo and tone”',
 'The text introduces one verse. The tempo and tone belong to it, so the singular possessive is “verse’s.”',
 ['Use singular noun + ’s to show possession or association.', 'Для существительного в единственном числе добавь апостроф и s, когда следующее слово называет то, что ему принадлежит или его характеризует.','Посчитай обладателей, а затем найди то, что к ним относится.'],
 'Вступление переходит в один бодрый куплет. Затем речь идёт о темпе и тоне этого куплета.',
 ['An upbeat verse (один бодрый куплет) показывает единственное число.', 'Спроси «чьи темп и тон?». Ответ — куплета, поэтому verse’s.'],
 ['The song’s chorus is short.', 'Припев этой песни короткий.'],
 {B: ['A comma after “verse” does not show that the tempo and tone belong to it.', 'Запятая после verse не выражает принадлежность и разрывает выражение.'],
 C: ['“Verses’” is a plural possessive, but the sentence refers back to one verse.', 'Verses’ означает «куплетов». В предыдущем предложении назван один куплет.'],
 D: ['“Verses” is simply plural and has no possessive marker.', 'Verses — обычное множественное число «куплеты». Принадлежность не оформлена.']});

add(22, 'G', 'Pronoun consistency · clear reference', ['emotion'],
 ['NO CHANGE', 'he remains conflicted.', 'they were conflicted.', 'he is conflicting.'],
 '“that he has overcome some emotional wounds but that one remains conflicted”',
 'Both “that” clauses report something about Diamond. “He remains conflicted” keeps the same subject and describes his continuing mixed feelings.',
 ['Check the subject and the meaning on both sides of a parallel structure.', 'Сравни обе части после that. Если они сообщают о том же человеке, сохрани ясное местоимение.','Remains conflicted означает «по-прежнему испытывает противоречивые чувства».'],
 'Песня передаёт две мысли об одном человеке: Даймонд пережил часть душевных травм и всё ещё испытывает внутренний конфликт.',
 ['Первое that уже вводит he (Даймонд). После but that нужно снова сказать, что чувствует он.', 'Remains (по-прежнему остаётся) связывает прошлое преодоление травм с теперешним состоянием.'],
 ['She says that she accepts the change but that she remains uncertain.', 'Она говорит, что принимает перемену, но всё ещё сомневается.'],
 {F: ['“One” shifts to a generic person instead of keeping Diamond as the subject.', 'One звучит как «человек вообще» и сбивает ясную отсылку к Даймонду.'],
 H: ['“They” does not refer to Diamond in this context, and “were” changes the time of his state.', 'They не сохраняет установленное he. Ближайшее множественное wounds (травмы) не может испытывать чувства, а were ещё и сдвигает состояние в прошлое.'],
 J: ['“Conflicting” describes things that clash or people actively clashing, while “conflicted” describes mixed feelings.', 'Conflicting — «противоречащий» или «вступающий в конфликт». Для внутренней двойственности здесь нужно conflicted.']});

add(23, 'C', 'Adding a sentence · paragraph focus', ['voice', 'verse', 'chorus', 'emotion'],
 ["Yes, because it shows the writer's compassionate feelings toward Diamond's difficult situation.", "Yes, because it adds extra emphasis to the subject matter of one of Diamond's most well known songs.", "No, because it strays from the paragraph's main focus on Diamond's unique songwriting voice.", 'No, because it encourages readers to think about sad events in their own lives.'],
 '“unique artistic voice—an interesting combination of jazz, bluegrass, and gospel styles”',
 'The paragraph illustrates Diamond’s distinctive voice through the intro, verse, chorus, and emotional contrast. The proposed generalization about everyone’s sadness does not develop that musical point.',
 ['Judge an addition by the job it would do in this paragraph.', 'Сформулируй тему абзаца одним предложением. Затем назови, что добавляет новая фраза именно к этой теме.','В вопросах Yes/No проверяй и решение, и причину.'],
 'Абзац объясняет самобытность Даймонда через построение песни: печальное вступление, бодрый куплет и припев, объединяющий элементы обоих.',
 ['Новая фраза начинает с We have all experienced sad events (все мы переживали печальные события). Фокус сразу смещается с конкретного музыканта на общий опыт читателей.', 'C точно описывает, какую тему ослабит вставка: уникальный авторский голос Даймонда.'],
 ['A paragraph about a painter’s use of light benefits from a detail about shadows in one painting.', 'Абзац об использовании света художником можно развить деталью о тенях в конкретной картине.'],
 {A: ['The sentence describes shared experience, and sympathy for Diamond is not the paragraph’s purpose.', 'Общий опыт печали не показывает ничего о музыкальном стиле и не выражает сочувствия конкретной ситуации Даймонда.'],
 B: ['It adds no specific detail about the song, and the paragraph does not establish its popularity.', 'Вставка не добавляет подробностей о песне. О том, что песня особенно известна, в абзаце не сказано.'],
 D: ['It identifies a possible reader reaction, but C explains the actual mismatch with the paragraph’s focus.', 'Читатель действительно может вспомнить о себе. Для ответа важно точно назвать, почему это мешает абзацу о стиле Даймонда.']},
 'At this point, the writer is thinking of adding the following sentence:\n\nWe have all experienced sad events and know very well what it is like to feel conflicted.\n\nShould the writer make this addition here?');

add(24, 'H', 'Transitions · contrast or cause', ['scarcity'],
 ['Despite the fact that', 'Although', 'Since', 'Whereas'],
 '“sources of music from major music towns … are abundant, little is known about Lexington’s music scene”',
 'The sentence contrasts abundant sources elsewhere with sparse information about Lexington. “Since” would imply that other cities’ abundant sources caused the lack of knowledge about Lexington. The sentence gives a different cause: Lexington lacked a real recording studio.',
 ['Name the relationship before you pick a connector. This question asks for the exception.', 'Союз должен передавать конкретную связь между частями: противопоставление, уступку, причину или время.','Увидев NOT acceptable, выбери союз, который ломает нужную связь.'],
 'В крупных музыкальных городах источников много, а о Лексингтоне сведений мало. Причину второго факта автор прямо называет: в Лексингтоне не было настоящей студии.',
 ['While здесь значит «тогда как». Слова abundant (в изобилии) и little is known (мало известно) противопоставлены.', 'Since в этой подстановке читалось бы как «поскольку». Оно превратило бы сведения о других городах в причину ситуации в Лексингтоне.'],
 ['Whereas the cities had studios, the town had none.', 'Если в крупных городах студии были, то в этом городе их не было.'],
 {F: ['“Despite the fact that” is wordier but still expresses the intended concession.', 'Despite the fact that (несмотря на то что) многословно, но сохраняет смысл уступки.'],
 G: ['“Although” keeps the contrast between abundance elsewhere and scarcity in Lexington.', 'Although (хотя) сохраняет противопоставление.'],
 J: ['“Whereas” directly marks a contrast between the two locations.', 'Whereas (тогда как) прямо выражает контраст между городами.']},
 'Which of the following choices would NOT be an acceptable alternative to the underlined portion?');

add(25, 'D', 'Delete · causal relevance', ['recorders', 'scarcity', 'culture'],
 ['NO CHANGE', 'because a built-in microphone recorded them,', 'being that he played the songs into the recorder,', 'DELETE the underlined portion.'],
 '“little is known about Lexington’s music scene because the town lacked a real recording studio”',
 'The recordings are a rare historical source because Lexington’s music scene is poorly documented. Deleting the interruption lets “Therefore” connect that scarcity directly to the value of the songs.',
 ['After a cause-and-effect transition, trace the effect back to the actual reason.', 'После Therefore (поэтому) проверь, какой факт из предыдущего предложения объясняет вывод.','Способ записи и причина исторической ценности — разные вопросы.'],
 'Предыдущее предложение объясняет, почему о музыке города известно мало. Отсюда следует, почему сохранившиеся песни важны историкам.',
 ['Прочитай связку: «О местной сцене мало известно. Поэтому записи Даймонда дают редкую возможность узнать о ней».', 'Фраза о способе записи встаёт посреди этой связки. После удаления остаётся ясная основа Diamond’s songs … offer (песни Даймонда дают).'],
 ['Few diaries from the town survive. Therefore, this diary is especially valuable.', 'Из этого города сохранилось мало дневников. Поэтому этот дневник особенно ценен.'],
 {A: ['The tape format does not explain the historical value and is unsupported by the description of cassette recording.', 'Двухдюймовая лента не объясняет редкость источника. В начале отрывка говорится о кассетных магнитофонах.'],
 B: ['A built-in microphone explains how the songs were captured, without establishing why they give a rare view of Lexington.', 'Встроенный микрофон объясняет, как появилась запись. Историческую ценность определяет нехватка других источников.'],
 C: ['Playing into the recorder is incidental to the conclusion, and “being that” makes the connection less direct.', 'Игра перед магнитофоном — деталь процесса, а being that (ввиду того что) пытается сделать её причиной вывода.']});

add(26, 'J', 'Modifier placement · attach to the right idea', ['home', 'scarcity', 'culture'],
 ['where it is now.', 'after the word historians.', 'after the word taste.', 'after the word culture.'],
 '“offer music historians a rare taste of the musical culture in the 1960s”',
 'After “culture,” “in a city like Lexington” identifies the location of the musical culture the recordings reveal. The end of the sentence then supplies both place and time.',
 ['Place a modifier close to the noun or idea it is meant to describe.', 'Фраза о месте должна стоять рядом с тем, чьё местоположение она уточняет.','Спроси, что именно находится или происходило в указанном месте.'],
 'Важно, какую музыкальную культуру могут изучить историки по этим записям: культуру города вроде Лексингтона в 1960-е.',
 ['Проверяем, к чему относится in a city like Lexington (в таком городе, как Лексингтон). Речь о месте, где существовала эта культура.', 'После culture фраза стоит прямо рядом со своим смысловым центром: the musical culture in a city like Lexington in the 1960s.'],
 ['The photos reveal urban life in Chicago in the 1930s.', 'Фотографии показывают городскую жизнь в Чикаго в 1930-е.'],
 {F: ['The current position attaches the location most naturally to “Diamond’s songs.”', 'Сразу за songs оборот читается как характеристика самих песен, а не музыкальной культуры, о которой они рассказывают.'],
 G: ['Placed after “historians,” it suggests that the historians are in Lexington.', 'После historians получается, что в таком городе находятся историки.'],
 H: ['Placed after “taste,” it ties the location to the figurative glimpse and separates “a rare taste” from “of the musical culture.”', 'После taste место относится к «знакомству» с культурой. Заодно оборот разрывает связку taste of (представление о).']},
 'The best place for the underlined portion would be:');

add(27, 'B', 'Word choice · affect and effect', ['local', 'influence'],
 ['NO CHANGE', 'affected by', 'affected with', 'effected with'],
 '“No one knows how much Diamond was … other musicians in Lexington”',
 '“Affected by” means “influenced by.” Other musicians are the possible source of influence, so “by” introduces them in the passive construction.',
 ['As verbs, affect means influence and effect means bring about.', 'Affect (влиять) и effect (осуществлять, вызывать) — разные глаголы. В пассивном залоге источник влияния вводится через by.','Подставь influenced by и проверь, сохраняется ли смысл.'],
 'Автор не знает, насколько на Даймонда повлияли другие музыканты Лексингтона.',
 ['В активной версии Other musicians affected Diamond другие музыканты влияют на музыканта.', 'В исходном предложении первым стоит Diamond. Переводим в пассив: Diamond was affected by other musicians.'],
 ['The delay affected the schedule. The schedule was affected by the delay.', 'Задержка повлияла на расписание. Расписание изменилось под влиянием задержки.'],
 {A: ['“Effected by” would mean brought about by, which does not express influence on Diamond.', 'Effected by значит «осуществлён благодаря». Здесь речь о влиянии на уже существующего человека.'],
 C: ['“Affected” is the right verb, but “with” does not introduce the people exerting the influence.', 'Affected выбрано верно, однако with не обозначает здесь того, кто оказал влияние.'],
 D: ['“Effected” changes the meaning, and “with” fails to mark the source of influence.', 'Effected меняет значение глагола, а with не вводит источник влияния.']});

add(28, 'F', 'Parallelism · venue phrases', ['local'],
 ['NO CHANGE', 'at a dance hall where jazz was played.', 'as a musician at a jazz dance hall.', 'playing jazz music at a dance hall.'],
 '“perform regularly at a local blues bar and less frequently at a jazz dance hall”',
 '“At a local blues bar” and “at a jazz dance hall” are compact, parallel phrases naming two venues. “Regularly” and “less frequently” distinguish how often he played at each.',
 ['When a sentence compares actions, check whether the paired details answer the same question.', 'Параллельные части удобно строить одинаково. Здесь обе части отвечают на вопрос «где выступал?».','Прочитай обе части после одного и того же глагола.'],
 'По смыслу здесь сопоставляются две площадки и частота выступлений на них.',
 ['Мысленно повтори did perform перед второй частью. Получается perform regularly at … и perform less frequently at … .', 'Jazz dance hall уже коротко обозначает тип площадки. F сохраняет форму и смысл сравнения.'],
 ['She played often at a café and occasionally at a theater.', 'Она часто играла в кафе и иногда в театре.'],
 {G: ['It still names a venue, but “where jazz was played” takes more words to give the same venue information.', 'Место указано, но придаточное where jazz was played (где играли джаз) длиннее передаёт тот же тип площадки.'],
 H: ['“As a musician” repeats the role implied by “perform” and interrupts the parallel venue phrases.', 'As a musician (в качестве музыканта) дублирует роль, понятную из perform и контекста, и мешает прямому сравнению площадок.'],
 J: ['“Playing jazz music” shifts toward what he played, while the sentence is comparing where and how often he performed.', 'Playing jazz music уточняет, что играл сам Даймонд. Предложение сопоставляет, где и как часто он выступал.']});

add(29, 'B', 'Verb tense · completed past action', ['recorders', 'home', 'local', 'closing'],
 ['NO CHANGE', 'recorded', 'is recording', 'has recorded'],
 '“Beginning around 1963” and “Bruce Diamond, recorded nearly a hundred songs”',
 'The final sentence looks back at the same completed recordings described earlier. The simple past “recorded” matches that historical account.',
 ['Use simple past for a completed action located in a past period.', 'Past simple обозначает завершённое действие в прошлом. Найди время действия по всему абзацу или отрывку.','Отдели, когда сделали записи, от того, когда исследователи ими пользуются.'],
 'Записи появились в прошлом, во времена описанной музыкальной сцены. Их нынешняя ценность не переносит саму запись песен в настоящее.',
 ['В начале текста то же действие уже названо через recorded. В последнем абзаце did perform тоже описывает прошлое.', 'Финал подводит итог тому, что Даймонд записал. Recorded (записал) сохраняет эту временную рамку.'],
 ['He recorded the tracks in 1963. Researchers study them today.', 'Он записал композиции в 1963 году. Сегодня их изучают исследователи.'],
 {A: ['“Records” suggests a present habit.', 'Records описывает привычное действие в настоящем.'],
 C: ['“Is recording” suggests the recording is happening now.', 'Is recording означает, что процесс записи идёт сейчас.'],
 D: ['“Has recorded” frames the action from the present, while the passage places the act in a finished historical period.', 'Has recorded подводит итог к настоящему моменту. Здесь сам факт записи привязан к завершённому периоду прошлого.']});

add(30, 'G', 'Conclusion · return to a main point', ['interest', 'scarcity', 'culture', 'closing'],
 ['NO CHANGE', 'and now they provide scholars with an example of Lexington music.', 'and he probably never had to buy another cassette recorder.', 'and he may have performed in other cities besides Lexington.'],
 '“captured the attention of musicologists” and “offer music historians a rare taste of the musical culture”',
 'G closes the essay by connecting the portfolio to its value for scholars. “They” refers to the songs, and “now” distinguishes their present use from Diamond’s past recording work.',
 ['A conclusion can return to a main claim and say why the details matter.', 'Хороший финал связывает конкретные детали с одной из идей, которую текст уже развил.','Посмотри, какую тему объединяют вступление, предпоследний абзац и последняя фраза.'],
 'Во вступлении записями интересуются музыковеды. Ближе к концу становится понятно почему: сохранилось мало сведений о музыке Лексингтона.',
 ['В G they обозначает songs (песни), а now (теперь) показывает их нынешнюю ценность для исследователей.', 'Финал замыкает цепочку «Даймонд записал песни → историки получили редкий пример музыки города».'],
 ['She kept the letters, and today they show historians how the town changed.', 'Она сохранила письма, и сегодня они помогают историкам понять, как изменился город.'],
 {F: ['Predicting fame introduces a new topic and leaves the collection’s historical importance undeveloped.', 'Прогноз о будущей славе открывает новую тему. Ценность песен для изучения города остаётся без итогового акцента.'],
 H: ['Replacing a cassette recorder is a side detail unrelated to what scholars learn.', 'Покупка магнитофона — бытовая деталь, которая ничего не добавляет к пониманию музыки города.'],
 J: ['Possible performances elsewhere shift attention away from the documented Lexington connection.', 'Предположение о других городах уводит от той связи с Лексингтоном, которую текст уже объяснил.']},
 'Given that all the choices are true, which of the following would provide the best conclusion to this essay in relation to one of its main points?');

export const questions = records.map(({question}) => question);
export const evidenceRu = Object.fromEntries(records.map(({question, ru}) => [question.id, ru]));
