export const totalQuestions = 41;

const wordsRandomSelection = ['selected at random', 'глаг. выражение', 'отобрали случайным образом'];
const wordsRandomAssignment = ['randomly assigned', 'глаг. выражение', 'случайным образом распределили по группам'];
const wordsConclusion = ['most appropriate conclusion', 'сущ. выражение', 'наиболее обоснованный вывод'];
const wordsAverage = ['on average', 'выражение', 'в среднем'];
const wordsVolunteered = ['volunteered', 'глаг.', 'добровольно согласились участвовать'];

export const questions = [
  {
    id: 1,
    prompt: "A state's education department selected 50 of the state's 400 public high schools at random. Starting in the fall, all 50 selected schools moved the start of their school day 1 hour later. At the end of the school year, the mean attendance rate of the 50 schools was higher than it had been at those schools during the previous school year. Which of the following is the most appropriate conclusion?",
    choices: [
      "The study doesn't show that the later start time caused the higher attendance rate, because the 50 schools weren't selected at random.",
      "The later start time likely caused a higher attendance rate at the state's 400 public high schools, because the schools in the study were selected at random.",
      'The later start time likely caused a higher attendance rate, but only at the 50 schools in the study.',
      "The study doesn't show that the later start time caused the higher attendance rate, because there was no comparison group of schools that kept the earlier start time during the same school year.",
    ],
    answer: 'D',
    vocabulary: [wordsRandomSelection, ['mean attendance rate', 'сущ. выражение', 'средний показатель посещаемости'], ['comparison group', 'сущ. выражение', 'группа сравнения'], ['previous school year', 'сущ. выражение', 'предыдущий учебный год']],
    translation: ['Департамент образования штата случайным образом отобрал 50 из 400 государственных старших школ штата. С осени все 50 выбранных школ стали начинать учебный день на час позже. К концу учебного года средняя посещаемость в этих 50 школах оказалась выше, чем в тех же школах в предыдущем учебном году. Какой вывод наиболее обоснован?'],
    strategy: 'При сравнении «до и после» проверь, была ли в тот же период группа со старым расписанием.',
    steps: [
      { text: 'Все 50 школ перешли на новое расписание. Результат сравнили с прошлым годом. За это время могли измениться и другие обстоятельства, например правила учёта посещаемости.' },
      { text: 'Чтобы отделить эффект расписания от изменений между годами, нужна группа школ, которая сохранила бы раннее начало в том же учебном году. Такого сравнения в исследовании нет. Ответ D.' },
      { text: 'Вариант A неверно описывает отбор: он был случайным. В B случайный отбор ошибочно принимают за основание для причинного вывода. В C тот же вывод ограничили 50 школами, но сравнение с прошлым годом всё равно не позволяет выделить причину.' },
    ],
  },
  {
    id: 2,
    prompt: 'A company has 3,000 employees who work at its headquarters and 5,000 employees who work at its other offices. A researcher selected 200 employees at random from those who work at the headquarters. Half of the selected employees were randomly assigned to use standing desks, and the other half were assigned to use standard desks. After 3 months, the employees who used standing desks reported fewer days with back pain, on average, than the employees who used standard desks. Which of the following is the most appropriate conclusion?',
    choices: [
      "Using a standing desk is likely to reduce the number of days with back pain for employees who work at the company's headquarters.",
      "Using a standing desk is associated with fewer days with back pain for employees who work at the headquarters, but the study doesn't show that standing desks cause this reduction.",
      "Using a standing desk is likely to reduce the number of days with back pain for all of the company's employees.",
      'Using a standing desk is likely to reduce the number of days with back pain only for the 100 employees who used standing desks in the study.',
    ],
    answer: 'A',
    vocabulary: [['headquarters', 'сущ.', 'головной офис'], wordsRandomSelection, wordsRandomAssignment, ['standing desk', 'сущ. выражение', 'стол для работы стоя'], wordsAverage],
    translation: ['В головном офисе компании работают 3 000 сотрудников, а в других офисах — 5 000 сотрудников. Исследователь случайным образом отобрал 200 сотрудников головного офиса. Одну половину отобранных сотрудников случайным образом назначили работать за столами для работы стоя, другую — за обычными столами. Через три месяца сотрудники, работавшие стоя, сообщили в среднем о меньшем числе дней с болью в спине, чем сотрудники за обычными столами. Какой вывод наиболее обоснован?'],
    strategy: 'Отдельно проверь, откуда набрали участников и как им назначили условия.',
    steps: [
      { text: '200 человек случайно отобрали из сотрудников головного офиса. Поэтому результаты можно обобщить на персонал головного офиса. Сотрудники других офисов не входили в список для отбора.' },
      { text: 'Столы назначили случайно, а обычные столы служили условием для сравнения. Такое распределение помогает уравновесить исходные различия между группами и поддерживает вывод о том, что тип стола мог повлиять на число дней с болью. Ответ A.' },
      { text: 'B ограничивается наблюдаемой связью и упускает случайное распределение. C распространяет вывод на другие офисы. D сужает вывод до одной экспериментальной группы, хотя обе группы пришли из случайной выборки сотрудников головного офиса.' },
    ],
  },
  {
    id: 3,
    prompt: 'A researcher surveys people leaving a gym and concludes that most residents of the city exercise daily. Which of the following best explains why this conclusion is unreliable?',
    choices: [
      'Surveys can never estimate a population.',
      'Exercise habits cannot be measured by a survey.',
      'The sample was not randomly selected from all residents.',
      'The sample size was too small to matter.',
    ],
    answer: 'C',
    vocabulary: [['surveys', 'глаг.', 'опрашивает'], ['residents', 'сущ.', 'жители'], ['exercise daily', 'глаг. выражение', 'заниматься спортом каждый день'], ['sample', 'сущ.', 'выборка'], ['unreliable', 'прил.', 'ненадёжный']],
    translation: ['Исследователь опрашивает людей, выходящих из спортзала, и заключает, что большинство жителей города занимается спортом каждый день. Какое утверждение лучше всего объясняет, почему этот вывод ненадёжен?'],
    strategy: 'Сравни людей, которых опросили, с группой, о которой сделали вывод.',
    steps: [
      { text: 'Вывод касается всех жителей города. На вопросы отвечали люди, выходящие из спортзала. У жителей, которые туда не ходят, не было возможности попасть в такой опрос.' },
      { text: 'Посетители спортзала могут заниматься спортом чаще, чем горожане в целом. Поэтому способ отбора может завысить оценку доли тех, кто тренируется ежедневно. Ответ C.' },
      { text: 'Хорошо организованный опрос может оценить долю во всей совокупности и собрать сведения о привычках, поэтому A и B слишком категоричны. Размер выборки не указан, а даже большой опрос у одного спортзала не устранил бы смещение. D не объясняет проблему.' },
    ],
  },
  {
    id: 4,
    prompt: "A school district wants to determine whether a new after-school tutoring program causes higher math scores among the students in the district's middle schools. Which of the following study designs is most appropriate for reaching a conclusion that can be applied to all middle school students in the district?",
    choices: [
      'Select 300 students at random from all middle school students in the district, and then randomly assign half of the selected students to the tutoring program and the other half to no tutoring program.',
      'Enroll the first 300 students who volunteer in the tutoring program, and compare their math scores at the end of the year with their scores at the beginning of the year.',
      "Select 300 students at random from all middle school students in the district, and compare the math scores of the selected students who choose to join the tutoring program with those of the selected students who don't.",
      "Select 300 students at random from one of the district's middle schools, and then randomly assign half of them to the tutoring program and the other half to no tutoring program.",
    ],
    answer: 'A',
    vocabulary: [['after-school tutoring program', 'сущ. выражение', 'программа дополнительных занятий после уроков'], ['higher math scores', 'сущ. выражение', 'более высокие баллы по математике'], ['study design', 'сущ. выражение', 'план исследования'], ['can be applied to', 'глаг. выражение', 'можно распространить на']],
    translation: ['Школьный округ хочет определить, повышает ли новая программа дополнительных занятий после уроков баллы по математике у учеников средних школ округа. Какой план исследования лучше всего позволит сделать вывод, который можно распространить на всех учеников средних школ округа?'],
    strategy: 'Здесь нужно и проверить причину, и распространить вывод на округ. Ищи план с двумя отдельными случайными этапами.',
    steps: [
      { text: 'В A 300 учеников случайно отбирают среди всех учеников средних школ округа. Каждый ученик из целевой группы может попасть в выборку, поэтому она подходит для обобщения на округ.' },
      { text: 'Затем участников случайно делят на две группы, с занятиями и без них. Так можно сравнить итоговые баллы при разных условиях и оценить эффект занятий. Ответ A.' },
      { text: 'В B участвуют добровольцы, а рост баллов за год сравнивается без контрольной группы. В C ученики сами решают, заниматься ли, поэтому группы могут различаться по мотивации. В D случайное распределение есть, но выборку берут только из одной школы.' },
    ],
  },
  {
    id: 5,
    prompt: 'A study of the students at an elementary school with grades 1 through 5 found that the students who know more vocabulary words tend to be able to jump farther in a standing long jump. Which of the following is the most likely explanation for this association?',
    choices: [
      'Older students tend to know more vocabulary words and tend to be able to jump farther than younger students.',
      'The association must be due to chance, because the number of vocabulary words a student knows and how far the student can jump are unrelated.',
      'Learning more vocabulary words causes students to be able to jump farther.',
      'Practicing the standing long jump causes students to learn more vocabulary words.',
    ],
    answer: 'A',
    vocabulary: [['association', 'сущ.', 'статистическая связь'], ['tend to', 'глаг. выражение', 'обычно, имеют тенденцию'], ['standing long jump', 'сущ. выражение', 'прыжок в длину с места'], ['due to chance', 'выражение', 'объясняется случайностью']],
    translation: ['Исследование учеников начальной школы с первого по пятый класс показало, что дети, которые знают больше слов, обычно прыгают дальше в прыжке в длину с места. Чем вероятнее всего объясняется эта связь?'],
    strategy: 'Когда два показателя меняются вместе, поищи третий фактор, связанный с обоими.',
    steps: [
      { text: 'В исследовании смешаны ученики пяти классов. Старшие дети обычно успели выучить больше слов и благодаря возрасту и физическому развитию могут прыгать дальше.' },
      { text: 'Возраст может объяснить, почему оба результата в среднем выше у одних и тех же детей. Это пример смешивающего фактора. Ответ A.' },
      { text: 'B без оснований объявляет связь случайной. C и D приписывают одному навыку прямое влияние на другой. Исследование только наблюдало навыки учеников, поэтому само по себе такого влияния не показывает.' },
    ],
  },
  {
    id: 6,
    prompt: "A university has 640 student athletes. The university's athletic department invited all of them to take part in a study comparing two hydration plans, and 85 of them volunteered. The researchers randomly assigned each volunteer to one of the two hydration plans and then compared the volunteers' performance on an endurance test. Which of the following is the largest group to which the results of the study can appropriately be applied?",
    choices: [
      'The 85 student athletes who volunteered',
      'All student athletes at universities in the same state',
      'Only the volunteers who were assigned to the hydration plan that led to better performance',
      'All 640 student athletes at the university',
    ],
    answer: 'A',
    vocabulary: [wordsVolunteered, wordsRandomAssignment, ['hydration plan', 'сущ. выражение', 'режим питья'], ['endurance test', 'сущ. выражение', 'тест на выносливость'], ['largest group', 'сущ. выражение', 'наибольшая группа']],
    translation: ['В университете 640 студентов-спортсменов. Спортивный отдел пригласил всех участвовать в исследовании, сравнивающем два режима питья, и 85 человек вызвались добровольцами. Исследователи случайно назначили каждому добровольцу один из двух режимов, а затем сравнили результаты теста на выносливость. На какую наибольшую группу обоснованно распространить результаты исследования?'],
    strategy: 'Чтобы определить границы вывода, проверь, как люди попали в исследование, ещё до распределения по группам.',
    steps: [
      { text: 'Приглашение получили все 640 спортсменов, но участие выбрали сами 85. Добровольцы могут отличаться от остальных, например готовностью пробовать новый режим.' },
      { text: 'Случайное назначение режима помогает сравнить его эффект внутри группы добровольцев. Оно не делает самих добровольцев случайной выборкой из 640 спортсменов. Наибольшая обоснованная группа — все 85 добровольцев. Ответ A.' },
      { text: 'D распространяет результаты на тех, кто не участвовал, B — ещё и на другие университеты. C оставляет только одну группу, хотя исследование сравнивало две группы и обе участвовали в эксперименте.' },
    ],
  },
  {
    id: 7,
    prompt: "A public library has 18,000 members. Last year, 5,400 of the members checked out at least one e-book, and 3,000 of those 5,400 members also attended at least one library event. Members who attend library events tend to check out more books than other members do. A researcher selected 200 members at random from these 3,000 members and randomly assigned 100 of the selected members to receive weekly email reminders about new books. The other 100 selected members received no reminders. Over the next 6 months, the members who received the reminders checked out more books, on average, than the members who didn't. Which of the following is the most appropriate conclusion?",
    choices: [
      'The reminders cause an increase in the number of books checked out by library members who checked out at least one e-book last year.',
      'The reminders cause an increase in the number of books checked out by library members who attended at least one library event last year.',
      "The reminders are associated with an increase in the number of books checked out by library members who checked out at least one e-book and attended at least one library event last year, but a cause-and-effect relationship can't be concluded.",
      'The reminders cause an increase in the number of books checked out by library members who checked out at least one e-book and attended at least one library event last year.',
    ],
    answer: 'D',
    vocabulary: [['check out a book', 'глаг. выражение', 'взять книгу из библиотеки'], ['at least one', 'выражение', 'хотя бы один'], ['weekly email reminders', 'сущ. выражение', 'еженедельные напоминания по электронной почте'], wordsRandomAssignment, ['cause-and-effect relationship', 'сущ. выражение', 'причинно-следственная связь']],
    translation: ['У публичной библиотеки 18 000 читателей. В прошлом году 5 400 из них взяли хотя бы одну электронную книгу, а 3 000 из этих 5 400 ещё и посетили хотя бы одно мероприятие библиотеки. Читатели, посещающие мероприятия, обычно берут больше книг, чем другие читатели. Исследователь случайно отобрал 200 человек из этих 3 000 и случайным образом назначил 100 отобранным участникам еженедельные письма с напоминаниями о новых книгах. Остальные 100 участников напоминаний не получали. В следующие шесть месяцев те, кто получал напоминания, брали в среднем больше книг, чем те, кто их не получал. Какой вывод наиболее обоснован?'],
    figure: { file: 'library-study-design.svg', alt: 'Из 18 000 читателей 5 400 брали электронные книги. Из них 3 000 также посещали мероприятия. Из этих 3 000 случайно отобрали 200 и случайно распределили по 100 человек в группы с письмами и без писем.', caption: 'Отбор определяет, на кого можно распространить вывод. Распределение по группам позволяет проверить эффект напоминаний.' },
    strategy: 'Сначала найди точную группу, из которой отбирали участников. Затем проверь, кто решал, кому получать письма.',
    steps: [
      { text: '200 человек случайно выбрали из 3 000 читателей, которые выполнили оба условия в прошлом году: брали хотя бы одну электронную книгу и посетили хотя бы одно мероприятие. Именно на эту группу можно обобщить результат.' },
      { text: 'Внутри выборки письма назначили случайно. Остальные 100 человек составили группу сравнения. При таком распределении разницу в среднем числе взятых книг можно обоснованно связать с напоминаниями. Ответ D.' },
      { text: 'A охватывает всех пользователей электронных книг, даже тех, кто не ходил на мероприятия. B охватывает всех посетителей мероприятий, даже тех, кто не брал электронных книг. C верно называет группу, но упускает случайное распределение и сводит вывод к простой связи.' },
    ],
  },
  {
    id: 8,
    prompt: "To estimate the percent of a town's adult residents who work full-time jobs outside their homes, a researcher selected 300 addresses at random from a list of all the residential addresses in the town. The researcher visited each address between 1:00 p.m. and 3:00 p.m. on a weekday and interviewed an adult who was at home. Which of the following is most likely true about the researcher's estimate?",
    choices: [
      'It is likely to be less than the true percent, because adults who work full-time jobs outside their homes are less likely to be at home at those times.',
      'It is likely to be less than the true percent, because 300 addresses is too small a sample.',
      'It is not likely to be biased, because the addresses were selected at random.',
      'It is likely to be greater than the true percent, because adults who work full-time jobs outside their homes are less likely to be at home at those times.',
    ],
    answer: 'A',
    vocabulary: [['estimate', 'глаг. / сущ.', 'оценивать / оценка'], ['full-time job', 'сущ. выражение', 'работа с полной занятостью'], ['residential address', 'сущ. выражение', 'жилой адрес'], ['on a weekday', 'выражение', 'в будний день'], ['biased', 'прил.', 'систематически смещённый']],
    translation: ['Чтобы оценить долю взрослых жителей города, которые работают полный день вне дома, исследователь случайно отобрал 300 адресов из списка всех жилых адресов города. Он посетил каждый адрес в будний день между 13:00 и 15:00 и опросил взрослого, который был дома. Что скорее всего верно об оценке исследователя?'],
    strategy: 'После случайного отбора проверь, кого реально удалось опросить. Чтобы определить направление смещения, найди группу, которая реже попадает в ответы.',
    steps: [
      { text: 'Адреса выбирали случайно, но опрашивали только взрослых, которые были дома в будни с 13:00 до 15:00. Люди, работающие полный день вне дома, в это время чаще отсутствуют.' },
      { text: 'Именно тех, чью долю пытаются оценить, в ответах будет слишком мало. Поэтому оценка скорее всего ниже истинной доли. Ответ A.' },
      { text: 'Малый объём выборки сам по себе не указывает, будет оценка выше или ниже, поэтому B не подходит. C игнорирует время опроса, а D меняет направление смещения на противоположное.' },
    ],
  },
  {
    id: 9,
    prompt: "A water utility wants to estimate the percent of its residential customers who are satisfied with its service. Which of the following methods of choosing customers to survey is most likely to produce an estimate that can be generalized to all of the utility's residential customers?",
    choices: [
      "Select 400 customers at random from the utility's list of all of its residential customers.",
      "Post the survey on the utility's website, and use the responses of the first 400 residential customers who choose to respond.",
      "Select 400 customers at random from the residential customers who called the utility's help line during the past year.",
      "Survey the first 400 residential customers who pay their bills in person at the utility's main office.",
    ],
    answer: 'A',
    vocabulary: [['water utility', 'сущ. выражение', 'организация водоснабжения'], ['residential customers', 'сущ. выражение', 'бытовые абоненты'], ['satisfied with', 'прил. выражение', 'довольны'], ['can be generalized to', 'глаг. выражение', 'можно обобщить на'], ['in person', 'выражение', 'лично']],
    translation: ['Организация водоснабжения хочет оценить долю бытовых абонентов, довольных её услугами. Какой способ отбора абонентов для опроса скорее всего даст оценку, которую можно обобщить на всех бытовых абонентов организации?'],
    strategy: 'Ищи способ, при котором случайный отбор начинается с полного списка именно той группы, о которой нужен вывод.',
    steps: [
      { text: 'Целевая группа — все бытовые абоненты. В A исследователь случайно выбирает 400 человек из полного списка этой группы. Поэтому A лучше всего подходит для обобщения.' },
      { text: 'В B отвечают те, кто сам решил заполнить опрос на сайте. В C случайность помогает только внутри группы звонивших на горячую линию. Их опыт может отличаться от опыта других абонентов.' },
      { text: 'D охватывает только тех, кто пришёл лично платить в главный офис. Во всех вариантах опрашивают 400 человек, но обоснованность вывода зависит от того, кого можно было выбрать.' },
    ],
  },
  {
    id: 10,
    prompt: "A researcher selected 300 dairy farms at random from all dairy farms in a state. On average, the selected farms that use a certain feed supplement produced more milk per cow than the selected farms that don't use it. Which of the following changes to the study would allow the researcher to conclude that the feed supplement causes greater milk production per cow on the dairy farms in the state?",
    choices: [
      'Select 600 farms at random from all dairy farms in the state instead of 300 farms.',
      'Compare only the selected farms that have used the feed supplement for at least 5 years with the selected farms that have never used it.',
      'Select the 300 farms at random from all dairy farms in the country instead of from all dairy farms in the state.',
      'Randomly assign half of the 300 selected farms to use the feed supplement and the other half not to use it, and then compare the milk production per cow of the two groups.',
    ],
    answer: 'D',
    vocabulary: [['dairy farm', 'сущ. выражение', 'молочная ферма'], ['feed supplement', 'сущ. выражение', 'кормовая добавка'], ['milk production per cow', 'сущ. выражение', 'надой в расчёте на одну корову'], wordsRandomAssignment, wordsAverage],
    translation: ['Исследователь случайным образом отобрал 300 молочных ферм из всех молочных ферм штата. Выбранные фермы, которые используют определённую кормовую добавку, в среднем давали больше молока на одну корову, чем выбранные фермы, которые её не используют. Какое изменение исследования позволило бы сделать вывод, что добавка повышает надой в расчёте на одну корову на молочных фермах штата?'],
    strategy: 'Для причинного вывода замени сравнение уже сложившихся групп экспериментом со случайным назначением условий.',
    steps: [
      { text: 'Фермы случайно отобраны по всему штату, но изначально исследователь сравнивает те, которые уже используют добавку, с теми, которые её не используют. Группы могут отличаться, например, условиями содержания коров.' },
      { text: 'В D эти же 300 ферм случайно распределяют в две группы: с добавкой и без неё. Такое распределение помогает уравновесить другие различия, поэтому сравнение надоев позволяет оценить причинный эффект. Ответ D.' },
      { text: 'A увеличивает выборку, но сохраняет прежний способ сравнения. B усиливает различие в истории применения добавки и по-прежнему использует уже сложившиеся группы. C меняет территорию отбора, но не вводит случайное назначение добавки.' },
    ],
  },
];
