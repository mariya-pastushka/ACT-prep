export const totalQuestions = 246;

const prompt = 'Which choice completes the text with the most logical transition?';

export const questions = [
  {
    id: 1,
    difficulty: 'Easy',
    texts: [
      'In Jonas Abara’s short story “The Quiet Shop,” a clockmaker named Wren opens her shop the same way every morning. She unlocks the door and raises the blinds. Next, she winds each of the forty clocks on the wall, one by one. _____ she sets the kettle on the stove and sits down to wait for her first customer.',
    ],
    choices: ['Finally,', 'In contrast,', 'For example,', 'Therefore,'],
    answer: 'A',
    strategy: 'Прежде чем смотреть на варианты, назови связь между предложениями. Здесь «Next» (затем) уже показывает порядок действий. После пропуска героиня заканчивает утренние приготовления и садится ждать первого покупателя.',
    explanations: [
      '«Finally» (наконец) вводит последний шаг. Сначала Рен открывает дверь и поднимает жалюзи, затем заводит часы, а в конце ставит чайник.',
      '«In contrast» (напротив) обозначает противопоставление. Действия с часами и чайником идут одно за другим и составляют один распорядок.',
      '«For example» (например) вводит пример общей мысли. Чайник появляется как следующий шаг после завода часов, а не как пример того, как Рен их заводит.',
      '«Therefore» (поэтому) вводит следствие. Текст сообщает, что Рен ставит чайник после завода часов, но не говорит, что завод часов заставляет её это сделать.',
    ],
  },
  {
    id: 2,
    difficulty: 'Medium',
    texts: [
      'From a distance, the aspen grove known as Pando, in Utah, looks like a forest of tens of thousands of separate trees. _____ genetic testing has shown that all of its trunks are identical and joined by a single root system, making Pando one enormous organism rather than many.',
    ],
    choices: ['In addition,', 'However,', 'Therefore,', 'For example,'],
    answer: 'B',
    strategy: 'Заметь разницу между «looks like» (выглядит как) и «genetic testing has shown» (генетический анализ показал). Если новое предложение исправляет первое впечатление, ищи переход со значением противопоставления.',
    explanations: [
      '«In addition» (кроме того) добавляет ещё один факт в поддержку основной мысли. Генетический анализ меняет вывод о том, что перед нами отдельные деревья.',
      '«However» (однако) подчёркивает контраст между внешним видом рощи и результатом исследования. Кажется, что деревьев много, но общая корневая система объединяет стволы в один организм.',
      '«Therefore» (поэтому) выражает следствие. Внешний вид рощи сам по себе не позволяет сделать вывод об общей корневой системе.',
      '«For example» (например) вводит частный случай. Анализ не даёт пример отдельного дерева, а показывает, почему впечатление об отдельных деревьях оказалось ошибочным.',
    ],
  },
  {
    id: 3,
    difficulty: 'Easy',
    texts: [
      'Io, Europa, and Ganymede have very different compositions and internal histories. _____ the Galilean moons display strikingly different environments.',
    ],
    choices: ['Likewise,', 'In contrast,', 'Consequently,', 'Specifically,'],
    answer: 'C',
    strategy: 'Спроси, можно ли связать две мысли словами «because of this» (из-за этого). Разные состав и внутреннее развитие объясняют, почему условия на спутниках так сильно различаются.',
    explanations: [
      '«Likewise» (аналогично) связывает параллельные наблюдения. Здесь второе различие объясняется первым, поэтому сходство формулировок ещё не определяет переход.',
      '«In contrast» (напротив) означало бы, что второе наблюдение расходится с первым. Различия в окружающих условиях согласуются с различиями в строении.',
      '«Consequently» (вследствие этого) показывает результат: у спутников с разным составом и разной историей сформировались разные условия.',
      '«Specifically» (а именно) обещает конкретную деталь. Во втором предложении нет ни названий отдельных условий, ни уточнения, чем именно различаются составы.',
    ],
  },
  {
    id: 4,
    difficulty: 'Hard',
    texts: [
      "In the mid-twentieth century, many laboratory studies of reaction time were run by experimenters who knew which participants had been given a stimulant, and many of those studies reported that the drug sped up responses. Psychologist Oren Valdés suspected that the experimenters' knowledge was shaping the results, perhaps through small differences in how the experimenters delivered instructions. He repeated one such study twice, once with experimenters who knew which participants had taken the drug and once with experimenters who had no idea. _____ the stimulant's apparent benefit, large in the first version of the study, all but disappeared in the second.",
    ],
    choices: ['Even so,', 'Sure enough,', 'Instead,', 'Specifically,'],
    answer: 'B',
    strategy: 'В задании с экспериментом найди сначала предположение, затем наблюдение. Слово «suspected» (предположил) задаёт ожидание: если знание экспериментаторов влияет на результат, без этого знания видимый эффект ослабнет.',
    explanations: [
      '«Even so» (и всё же) подошло бы, если бы результат оказался неожиданным. Исчезновение видимого эффекта согласуется с предположением Вальдеса.',
      '«Sure enough» (и действительно) указывает на подтверждение ожидания. Когда экспериментаторы не знали, кто получил стимулятор, его «apparent benefit» (видимая польза) почти исчезла.',
      '«Instead» (вместо этого) показывает замену действия или ожидаемого результата. Здесь автор связывает наблюдение с уже высказанной гипотезой, которой оно соответствует.',
      '«Specifically» (а именно) уточняет уже сообщённый факт. Перед пропуском описано, как провели эксперимент, а после впервые сообщено, что в нём обнаружили.',
    ],
  },
  {
    id: 5,
    difficulty: 'Easy',
    texts: [
      'Uranus lies too faint for ancient observers to recognize as a planet. _____ its identification as a planet depended on telescopic observation.',
    ],
    choices: ['Specifically,', 'In contrast,', 'Consequently,', 'Likewise,'],
    answer: 'C',
    strategy: 'Конструкция «too faint … to recognize» (слишком тусклый, чтобы распознать) задаёт ограничение. Посмотри, какую необходимость это ограничение создаёт в следующем предложении.',
    explanations: [
      '«Specifically» (а именно) обещает уточнение первого факта, например насколько тусклым кажется Уран. Здесь объясняется, почему для его распознавания понадобился телескоп.',
      '«In contrast» (напротив) выражает противопоставление. Потребность в телескопе согласуется с невозможностью распознать планету при наблюдениях без него.',
      '«Consequently» (вследствие этого) связывает причину и следствие. Уран был слишком тусклым для распознавания, поэтому его идентификация зависела от «telescopic observation» (наблюдения в телескоп).',
      '«Likewise» (аналогично) вводит схожий случай. Оба предложения описывают одну задачу: распознавание Урана как планеты.',
    ],
  },
  {
    id: 6,
    difficulty: 'Hard',
    texts: [
      "Inside the bombardier beetle, two harmless chemicals are stored apart until danger threatens, when they are combined in a reinforced chamber. _____ a boiling, caustic spray bursts from the beetle's abdomen straight at the attacker.",
    ],
    choices: ['As a result,', 'For example,', 'Nevertheless,', 'Meanwhile,'],
    answer: 'A',
    strategy: 'Различай последовательность и причинность. Когда второе событие возникает из первого, переход со значением следствия передаёт больше, чем простое указание на время.',
    explanations: [
      '«As a result» (в результате) связывает смешивание веществ с выбросом жидкости. Первое предложение описывает процесс, а второе — его результат.',
      '«For example» (например) вводит пример общей категории. Выброс жидкости здесь прямо следует из процесса смешивания, а не служит примером смешивания.',
      '«Nevertheless» (тем не менее) означает, что событие произошло вопреки сказанному. Безвредность веществ по отдельности не означает, что текст ожидает безопасную смесь.',
      '«Meanwhile» (тем временем) показывает параллельность. Оно оставляет без объяснения, что выброс возникает в результате смешивания.',
    ],
  },
  {
    id: 7,
    difficulty: 'Medium',
    texts: [
      'Valles Marineris, a canyon system on Mars, stretches for about 2,400 miles, nearly the width of the continental United States. _____ the entire system can be viewed at once only from orbit.',
    ],
    choices: ['As a result,', 'However,', 'Similarly,', 'For example,'],
    answer: 'A',
    strategy: 'Найди, что объясняет ограничение «only from orbit» (только с орбиты). Указание на огромную протяжённость каньонов даёт причину, почему их так трудно увидеть целиком.',
    explanations: [
      '«As a result» (в результате) связывает размер системы с условием наблюдения. Именно из-за протяжённости увидеть её «at once» (целиком за один раз) можно только с орбиты.',
      '«However» (однако) означало бы поворот против ожидания. Ограничение обзора согласуется с гигантским размером каньонов.',
      '«Similarly» (аналогично) вводит параллельное наблюдение. Упоминание ширины США служит сравнением длины, а второе предложение объясняет, как можно увидеть марсианские каньоны.',
      '«For example» (например) вводит пример. Предложение об орбите показывает практическое следствие длины, а не ещё один способ привести её величину.',
    ],
  },
  {
    id: 8,
    difficulty: 'Hard',
    texts: [
      "Into the early twentieth century, astronomers had no dependable way to measure the distance to faraway stars. _____ Henrietta Leavitt's discovery of a regular relationship in the brightness of Cepheid variable stars gave them a reliable cosmic yardstick.",
    ],
    choices: ['Similarly,', 'However,', 'Therefore,', 'For example,'],
    answer: 'B',
    strategy: 'Сопоставь «no dependable way» (не было надёжного способа) и «a reliable cosmic yardstick» (надёжный космический измеритель расстояний). Появление решения меняет ситуацию из первого предложения.',
    explanations: [
      '«Similarly» (аналогично) вводит сходство. Первое предложение описывает отсутствие надёжного метода, а второе — его появление.',
      '«However» (однако) отмечает поворот. Открытие Ливитт дало астрономам надёжный способ измерять расстояния, которого им раньше не хватало.',
      '«Therefore» (поэтому) означало бы, что отсутствие метода вызвало открытие. Из текста известно, что открытие решило проблему, а его причину автор не обсуждает.',
      '«For example» (например) представило бы открытие как иллюстрацию отсутствия метода. Оно показывает противоположную ситуацию: надёжный метод появился.',
    ],
  },
  {
    id: 9,
    difficulty: 'Hard',
    texts: [
      'Dialect geographers summarize their surveys with isoglosses, lines drawn between places where speakers use one form of a word and places where they use another. Because such lines often bunch together along rivers or old county boundaries, they have long been read as evidence that dialects divide sharply. Linguist Tomasz Ruelas contends that this reading mistakes the instrument for the thing it measures: an isogloss, in his view, records where a form stops being reported, not where it stops being used. _____ a line on the map marks the last locality in which a fieldworker wrote the form down, and speakers well beyond it may go on using the form, if less often or only in certain company.',
    ],
    choices: ['Still,', 'For instance,', 'Moreover,', 'That is,'],
    answer: 'D',
    strategy: 'Различай перефразирование и пример. Обрати внимание на пару «reported» (зафиксированная в опросе) и «used» (употребляемая в речи). Последнее предложение раскрывает это же различие на языке работы исследователя.',
    explanations: [
      '«Still» (и всё же) сигнализирует об оговорке. Последнее предложение развивает тезис Руэласа, а оговорки к нему не добавляет.',
      '«For instance» (например) подошло бы перед конкретным случаем: определённым словом, местом или результатом опроса. Здесь описано, что означает линия на карте в общем случае.',
      '«Moreover» (более того) вводит дополнительный самостоятельный довод. Здесь те же две идеи — фиксация формы и фактическое употребление — просто объясняются подробнее.',
      '«That is» (то есть) вводит перефразирование. «Stops being reported» (перестаёт фиксироваться в опросе) раскрывается через последнее место записи, а «stops being used» (перестаёт употребляться) — через вопрос, используют ли форму дальше за линией.',
    ],
  },
  {
    id: 10,
    difficulty: 'Hard',
    texts: [
      "Historians of the book often present paper as the quiet precondition of the printing press: parchment, made from animal skins, was too costly to feed presses on a large scale, while paper, which had reached Europe from the Islamic world by the twelfth century, was far cheaper. Historian Mira Castellanos accepts this account of what made printing practical. _____ she cautions against reading paper's earlier European history in its light, noting that for some two centuries before the press, Europeans used paper for drafts, merchants' accounts, and letters, purposes that owed nothing to a technology no one yet foresaw.",
    ],
    choices: ['Admittedly,', 'Indeed,', 'Accordingly,', 'Still,'],
    answer: 'D',
    strategy: 'Найди глаголы «accepts» (принимает) и «cautions against» (предостерегает от). Историк согласна с первым выводом, но ограничивает то, насколько широко его можно применять.',
    explanations: [
      '«Admittedly» (надо признать) обычно вводит уступку. Уступка уже сделана в предыдущем предложении: Кастельянос признала роль бумаги в развитии печати. Дальше идёт её оговорка.',
      '«Indeed» (действительно) усилило бы уже принятое объяснение. Перечень писем, черновиков и торговых записей показывает, что ранняя история бумаги шире истории печати.',
      '«Accordingly» (соответственно) подаёт вторую мысль как следствие первой. Практичность печати на бумаге сама по себе не объясняет, почему её более ранние применения следует рассматривать отдельно.',
      '«Still» (и всё же) сохраняет согласие и вводит ограничение. Бумага сделала печать практичной, но её использование в Европе начали определять потребности, существовавшие задолго до печатного станка.',
    ],
  },
].map((question) => ({ ...question, prompt }));
