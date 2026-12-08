/* One screen per cloze passage or multiple-choice question. Brackets mark missing letters. */
window.toeflReading = (() => {
  const notice = {
    instruction: 'Read a notice.',
    title: 'Hartwell Library: Changes to the Third Floor',
    paragraphs: [
      'Starting March 2, the entire third floor will be a silent study area. Phone calls, group work, and food will no longer be allowed there. If you want to study with classmates, please use the group rooms on the second floor, which will now stay open until midnight. Lockers on the third floor are being removed, so please take your belongings out by February 27. Items left after that date will be sent to Lost and Found.',
    ],
  };
  const messages = {
    instruction: 'Read a text-message chain.',
    details: [
      ['Maya (4:12 PM):', 'Hey, are we still meeting at 6 to finish the slides for Thursday?'],
      ['Jordan (4:15 PM):', "About that... my manager just moved my shift at the café. I'm stuck there until 7."],
      ['Maya (4:16 PM):', 'No worries. Want to push it to 7:30? I can grab a table at the student center.'],
      ['Jordan (4:18 PM):', "Perfect. I'll bring my laptop. Could you print the handout? My printer is out of ink."],
      ['Maya (4:19 PM):', "Sure thing. I'll also email Dr. Lee and ask if we can present last on Thursday."],
      ['Jordan (4:20 PM):', 'Good call. We could use the extra time.'],
    ],
  };
  const email = {
    instruction: 'Read an email.',
    details: [
      ['From:', 'Residence Life Office'],
      ['To:', 'Carver Hall residents'],
      ['Subject:', 'Fire alarm test this Wednesday'],
    ],
    paragraphs: [
      'Hi everyone,',
      'This Wednesday between 10:00 a.m. and 2:00 p.m., technicians will test the fire alarm system throughout Carver Hall, including inside each room. The alarms may sound several times, but you will not need to leave the building. The technicians will knock before entering, and a Residence Life staff member will be with them the whole time. If you have a fish tank, a bookshelf, or anything else stored close to the smoke detector in your room, please move it at least three feet away before Wednesday morning.',
      'Thanks for your help,\nResidence Life',
    ],
  };
  const schedule = {
    instruction: 'Read a schedule.',
    title: 'Campus Shuttle: Weekend Service',
    paragraphs: [
      'On every route, buses leave every 30 minutes during service hours. The Airport Express runs on Sundays only, and seats must be booked online by 5:00 p.m. on Friday. All shuttles are free with a student ID. Visitors pay $2 per ride.',
    ],
    table: {
      caption: 'Weekend service (Saturday and Sunday)',
      columns: ['Route', 'Stops', 'First bus', 'Last bus'],
      rows: [
        ['Blue Line', 'Main Gate, Library, Science Park', '8:00 a.m.', '11:30 p.m.'],
        ['Green Line', 'Main Gate, Stadium, Riverside Apartments', '9:00 a.m.', '9:00 p.m.'],
        ['Gold Line', 'Library, Downtown Station, Harbor Mall', '10:00 a.m.', '6:00 p.m.'],
        ['Airport Express', 'Main Gate, City Airport', '7:00 a.m.', '3:00 p.m.'],
      ],
    },
  };
  const shipping = {
    instruction: 'Read an academic passage.',
    title: 'The Shipping Container',
    paragraphs: [
      'For most of history, loading a cargo ship was slow, costly work. Goods arrived at the docks in sacks, barrels, and crates of every size, and teams of dockworkers carried them on board piece by piece. A large ship could spend a week or more in port, and theft and damage were common.',
      'In 1956, an American trucking businessman named Malcolm McLean tried a different approach. He loaded fifty-eight metal truck containers onto an old tanker ship and sent them from New Jersey to Texas. Because the boxes were all the same shape, cranes could lift them straight from a truck to the ship and back again without anyone unpacking them.',
      "The idea spread slowly at first. Ports had to build new cranes and storage yards, and shipping companies had to agree on standard box sizes so that any container would fit on any ship, train, or truck. Once those standards were in place, however, the effects were dramatic. Loading times dropped from days to hours, insurance costs fell, and shipping goods across oceans became so cheap that manufacturers could build factories far from their customers. Many historians now count the humble container among the inventions that made today's global economy possible.",
    ],
  };
  const marketplace = {
    instruction: 'Read a social media post.',
    title: 'Campus Marketplace',
    details: [['Leo Tran', '· posted 2 hours ago']],
    paragraphs: [
      "Selling my Biology 101 textbook (8th edition). There are a few notes in pencil in the first two chapters, but otherwise it's like new. The campus bookstore charges $90 for a used copy, and I'm asking $45. I can meet anywhere on campus this week, but not after Friday, because I'm moving home for the summer. Send me a message if you're interested!",
    ],
  };
  const menu = {
    instruction: 'Read a menu.',
    title: 'Riverside Café: Student Lunch Specials',
    paragraphs: ['Monday to Friday, 11:00 a.m. to 2:00 p.m.'],
    items: ['Soup and half sandwich: $6', 'Pasta of the day with a drink: $8', 'Large salad: $7 (add chicken for $2)'],
    note: 'Show your student ID at the counter to get these prices. Specials are not available on weekends or for takeout orders. Water refills are free.',
  };

  function cloze(start, text) {
    return { start, text, keys: Array.from(text.matchAll(/\[([a-z]+)\]/g), ([, suffix]) => suffix) };
  }

  function choice(number, passage, prompt, options, answer, explanation) {
    return { start: number, passage, prompt, options, keys: [answer], explanation };
  }

  return [
    {
      number: 1,
      screens: [
        cloze(1, 'Desert plants have to survive long periods with almost no rain. Many o[f] them st[ore] water ins[ide] thick, fle[shy] stems a[nd] leaves th[at] swell af[ter] heavy sto[rms]. Their ro[ots] also ext[end] widely just under the ground, so they can collect rain before it dries up. Some species even keep their pores closed during the day and open them only at night, when the air is cooler and less water escapes.'),
        cloze(11, 'Large cities are often several degrees warmer than the countryside around them. This eff[ect] is cal[led] an ur[ban] heat isl[and]. Asphalt str[eets] and da[rk] rooftops abs[orb] sunlight dur[ing] the d[ay] and slo[wly] release that heat at night. Cities also have fewer trees, which cool the air by shading the ground and releasing water through their leaves. To reduce the problem, some cities now paint roofs white and plant trees along busy streets.'),
        choice(21, notice, 'What is the main purpose of the notice?', [
          'To explain how to book a group study room',
          'To announce that the library will stay open later every night',
          'To announce new rules for one part of the library',
          'To ask students to stop eating anywhere in the library',
        ], 'C', 'В объявлении вводят новые правила для третьего этажа. Упоминание групповых комнат поясняет, куда можно перейти.'),
        choice(22, notice, 'Three classmates want to work on a group project in the library at 11:00 p.m. in March. Where should they go?', [
          'To the silent area on the third floor', 'To a group room on the second floor',
          'To the Lost and Found office', 'Nowhere, because the library closes before 11:00 p.m.',
        ], 'B', 'Групповые комнаты на втором этаже открыты до полуночи. 11 вечера входит в этот промежуток.'),
        choice(23, messages, "What is the main purpose of Jordan's first message?", [
          'To ask Maya to work his shift at the café', 'To suggest a different place to meet',
          'To explain why the slides are not finished', 'To tell Maya that he cannot meet at the time they planned',
        ], 'D', 'Встреча назначена на шесть, а Джордан работает до семи. Сообщением о смене он объясняет, почему не сможет прийти вовремя.'),
        choice(24, messages, 'What does Maya agree to do?', [
          'Print the handout', "Buy ink for Jordan's printer", "Bring Jordan's laptop to the meeting", 'Reserve a table at the café',
        ], 'A', 'Джордан просит распечатать раздаточный материал, и Майя отвечает «Sure thing» (конечно).'),
        choice(25, messages, 'What does Jordan mean when he writes, "Good call"?', [
          'He wants Maya to phone Dr. Lee instead of emailing her.', 'He enjoyed talking with Maya on the phone.',
          "He thinks Maya's plan is a smart one.", 'He believes their presentation is already good enough.',
        ], 'C', '«Good call» (хорошее решение) выражает одобрение. Следующей фразой Джордан объясняет, чем им поможет дополнительное время.'),
        choice(26, email, 'What is the main purpose of the email?', [
          'To explain how to leave the building safely during a fire', 'To ask residents to report smoke detectors that do not work',
          'To announce new rules about what residents may keep in their rooms', 'To tell residents about a safety check and how to prepare for it',
        ], 'D', 'Письмо сообщает о проверке сигнализации и просит заранее освободить место возле датчиков.'),
        choice(27, email, 'Why does the email mention a fish tank?', [
          'As an example of something residents may need to move', 'To remind residents that pets are not allowed in Carver Hall',
          'Because a fish tank set off a false alarm in the past', 'To explain why technicians need to enter every room',
        ], 'A', 'Аквариум и книжный шкаф приводятся как примеры вещей, которые просят отодвинуть от датчика дыма.'),
        choice(28, schedule, 'A student who lives in Riverside Apartments wants to take the shuttle home from the stadium at 10:00 p.m. on Saturday. What problem will the student have?', [
          'The Green Line does not stop at the stadium.', 'The student will have to pay $2 for the ride.',
          'The last Green Line bus will already have left.', 'The student will need to book the ride online first.',
        ], 'C', 'Зелёная линия обслуживает стадион и Riverside Apartments. Последний автобус отправляется в 9 вечера, на час раньше нужного времени.'),
        choice(29, schedule, 'What is true about the Airport Express?', [
          'It runs on both Saturday and Sunday.', 'Riders must reserve a seat in advance.',
          'It is the only route that students pay for.', 'It leaves from the library.',
        ], 'B', 'В тексте указано, что места нужно бронировать онлайн до 5 вечера пятницы. Маршрут ходит только по воскресеньям.'),
        choice(30, schedule, 'Who has to pay to ride the shuttle?', [
          'Students who ride to the airport', 'Anyone who rides after 6:00 p.m.',
          'Students who ride more than twice in one day', 'Riders who do not have a student ID',
        ], 'D', 'Со студенческим билетом проезд бесплатный на всех маршрутах. Для посетителей проезд стоит $2.'),
        choice(31, shipping, 'According to paragraph 1, what was one problem with loading ships before containers were used?', [
          'Goods were often stolen or damaged.', 'Each ship could carry only one kind of goods.',
          'Dockworkers refused to carry barrels.', 'Ports had too few ships to carry all the goods.',
        ], 'A', 'В конце первого абзаца «theft and damage were common» означает, что грузы часто крали или повреждали.'),
        choice(32, shipping, 'The word dramatic in paragraph 3 is closest in meaning to', [
          'emotional', 'short-lived', 'very large', 'predictable',
        ], 'C', 'После dramatic (значительные) идут примеры масштаба изменений. Погрузка сократилась с дней до часов, а доставка сильно подешевела.'),
        choice(33, shipping, 'Why does the author point out in paragraph 2 that the boxes "were all the same shape"?', [
          "To suggest that McLean's trucks were too small for his business", 'To show that standard container sizes were agreed on in 1956',
          'To describe the material the containers were made from', 'To explain why cranes could move them without anyone unpacking them',
        ], 'D', 'Because (поскольку) связывает одинаковую форму контейнеров с возможностью перегружать их краном целиком.'),
        choice(34, shipping, 'What can be inferred from paragraph 3 about the years soon after 1956?', [
          'Most ports adopted containers almost immediately.', 'Containers of different sizes were in use, which limited their value.',
          'Loading a ship took longer than it had before.', 'Manufacturers began building factories close to the ports.',
        ], 'B', 'Стандарты ещё предстояло согласовать. Из этого следует, что разные размеры мешали свободно переносить контейнеры между видами транспорта.'),
        choice(35, shipping, 'Which statement best expresses the main idea of the passage?', [
          'A simple standard box greatly changed the speed and cost of world trade.',
          'Malcolm McLean was the most successful trucking businessman of his time.',
          'New cranes made the work of dockworkers more dangerous.', 'Ports in New Jersey and Texas competed for international trade.',
        ], 'A', 'Вариант охватывает весь текст: трудности погрузки, появление стандартного контейнера и влияние на скорость и стоимость торговли.'),
      ],
    },
    {
      number: 2,
      screens: [
        cloze(36, 'The first bicycles, built in the early 1800s, had no pedals at all. Riders pus[hed] themselves al[ong] with th[eir] feet, mu[ch] like chil[dren] on bal[ance] bikes to[day]. Pedals we[re] added t[o] the fr[ont] wheel several decades later, but these machines were heavy and very uncomfortable to ride on rough roads. The modern design, with two wheels of equal size and a chain that drives the back wheel, appeared in the 1880s and quickly became popular.'),
        choice(46, marketplace, 'Why does Leo want to sell the book this week?', [
          'He will leave campus after Friday.', 'He needs money for a new textbook.', 'The bookstore will not buy it back.', 'He finished the course early.',
        ], 'A', 'Лео пишет, что после пятницы встретиться не сможет, потому что уезжает домой на лето.'),
        choice(47, marketplace, 'What does Leo say about the book?', [
          'It is the newest edition.', 'It has some writing in it.', 'The bookstore no longer sells it.', 'He will lower the price after Friday.',
        ], 'B', '«A few notes in pencil» (несколько пометок карандашом) в первых двух главах означает, что в книге уже есть записи.'),
        choice(48, menu, 'What is the menu mainly about?', [
          'New opening hours for the café', 'Cheaper lunches for students on weekdays',
          'Food that customers can order online', "A change to the café's weekend menu",
        ], 'B', 'Заголовок указывает на студенческие обеды по специальным ценам, а расписание ограничивает их буднями.'),
        choice(49, menu, 'A student orders a large salad with chicken at noon on a Tuesday and shows her student ID. How much does she pay?', [
          '$2', '$7', '$8', '$9',
        ], 'D', 'Вторник в полдень входит в часы действия предложения. Большой салат стоит $7, а курица добавляет $2, итого $9.'),
        choice(50, menu, 'Which student cannot get a special price?', [
          'A student who arrives at 1:30 p.m. on a Wednesday', 'A student who orders soup and half a sandwich',
          'A student who orders pasta to take back to the library', 'A student who asks for more water',
        ], 'C', 'Специальные цены не действуют на takeout orders (заказы навынос). Студент берёт пасту с собой в библиотеку.'),
      ],
    },
  ];
})();
