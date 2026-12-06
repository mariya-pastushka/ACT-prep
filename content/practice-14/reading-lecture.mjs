const lessons = [
 {
  en:['Keep numbers attached to their facts','Track the quantity, the unit and the time marker together. Distinguish an observation from an inference.','Over 900 is a past count of store closures. Twenty to thirty percent is a decline in CD sales since 1999.'],
  title:'Числа, даты и границы вывода',
  explain:[
   'В №1 рядом стоят over 900 (свыше 900 уже закрывшихся магазинов) и fewer than 2,000 remain (осталось менее 2 000). Определи, что посчитали, и только потом смотри на цифры.',
   'В №6 since 1999 (с 1999 года) относится к уменьшению продаж CD. Вопрос спрашивает про более ранний период. F следует из логики описанного роста скачиваний. Какой именно процент был до 1999 года, статья не измеряет и не называет.',
   'В №10 will be years before (пройдут годы, прежде чем) отделяет начало работы магазина от момента, когда он окупится.',
  ],
  formula:'Что измерено → за какой период → это сказано прямо или это вывод?',
  examples:[['Since June, online sales have risen by 20%. In May, five shops closed.', 'С июня онлайн-продажи выросли на 20%. В мае закрылись пять магазинов. Переносить процент на магазины или на май нельзя.']],
  notebook:'Выпиши число из №1 или №6 и подпиши рядом единицу и период.',
 },
 {
  en:['Trace causes and identify the speaker','Follow connectors such as because and separate a speaker’s concession from the author’s argument.','Expected sales volume explains low margins. Spelling accepts cheaper CDs when shoppers already know what they want.'],
  title:'Причины, уступки и голос говорящего',
  explain:[
   'В №7 Because (потому что) вводит причину низкой маржи: большой ожидаемый объём продаж. Склады и стартовый капитал тоже есть в абзаце, но выполняют другую роль.',
   'В №8 связь состоит из двух шагов. Уолтон разработал модель супермаркета, а этот формат конкурирует с музыкальными магазинами. Проверь оба звена по тексту.',
   'В №4 Спеллинг признаёт, что человеку с заранее выбранным диском выгоднее искать лучшую цену. Сохрани его условие if you already know what you want (если уже знаешь, что хочешь).',
  ],
  formula:'Кто говорит? Что утверждает? Какая фраза задаёт причину или условие?',
  examples:[['Because the market expects many buyers, it can charge less per item.', 'Рынок может брать меньше за каждый товар, потому что ждёт много покупателей. Причина стоит после because.']],
  notebook:'В №7 выдели причину отдельно от результата. В №4 подчеркни условие после if.',
 },
 {
  en:['Explain what a detail is doing','Identify the target of figurative language and connect an opening example to the larger argument.','The “silver lining” is customer loyalty, and “downright prehistoric” sums up a comparison of portability and capacity.'],
  title:'Образный язык и роль абзаца',
  explain:[
   'В №2 silver lining (светлая сторона неприятной ситуации) объясняется сразу после идиомы. Магазины теряют покупателей, однако часть людей остаётся верна им.',
   'В №3 downright prehistoric (совсем допотопный) подводит итог сравнению CD и MP3-плеера по двум признакам: размеру и вместимости.',
   'В №5 редкие записи и ещё более редкие покупатели образуют контраст. Следующие абзацы расширяют этот частный пример до кризиса целой отрасли.',
  ],
  formula:'Что названо образно → что объясняет образ → какую мысль он поддерживает?',
  examples:[['The only bright spot in the slow season is the return of our regulars.', 'Единственный плюс в сезон низких продаж — возвращение постоянных клиентов.']],
  notebook:'Перескажи silver lining одним простым предложением без метафоры.',
 },
 {
  en:['Verify each option on EXCEPT questions','Confirm the three supported ideas. Watch for an option that uses a real detail to introduce an unsupported motive.','The article mentions music experts, but it never claims that shoppers avoid stores because they fear them.'],
  title:'Как решать вопросы с EXCEPT',
  explain:[
   'В №9 найди по одной короткой опоре для каждой причины. Цифровой формат, низкая цена и покупки в одном месте объясняются в трёх разных частях текста.',
   'Фраза music “experts” (знатоки музыки) встречается в финале. Обрати внимание на её роль: общение с ними помогало открывать группы. Страх быть отвергнутым добавлен только в варианте B.',
  ],
  formula:'Подтверди три утверждения по тексту → выбери оставшееся.',
  examples:[['The theater is far away and tickets are costly. Visitors praise the staff.', 'Театр далеко, билеты дорогие. Зрители хвалят персонал. Страх перед персоналом не назван причиной редких визитов.']],
  notebook:'Напротив каждого варианта в №9 поставь номер одной строки или пометку «нет текстовой опоры».',
 },
];

export const readingLecture = lessons.map(({en:[title,en,example]})=>({title,en,example}));
export const readingLectureRu = lessons.map(({en,...lesson})=>lesson);

const word = (word,meaning,from,to,context,contextRu,example,exampleRu) =>
 ({word,meaning,from,to,context,contextRu,example,exampleRu});

export const readingNotebook = {
 title:'Вокабуляр к Record Lows',
 intro:'Открой фразу в тексте, сравни с переводом и проверь то же значение на новом примере.',
 vocabulary:[
  word('on the verge of','оборот · на грани, вот-вот',1,6,'on the verge of closing','на грани закрытия','The library was on the verge of closing.','Библиотека была на грани закрытия.'),
  word('on borrowed time','идиома · держаться ещё немного, когда конец уже близок',7,9,'living on borrowed time','существовать лишь благодаря короткой отсрочке','The old café is living on borrowed time.','Старое кафе держится благодаря короткой отсрочке.'),
  word('erode','глагол · постепенно сокращаться, ослабевать',14,17,'seeing their customer bases slowly erode','видят, как постепенно сокращается число покупателей','Local support began to erode.','Поддержка местных жителей начала ослабевать.'),
  word('obsolete','прилагательное · устаревший, вышедший из употребления',23,25,'rendered record stores as obsolete as some of the bands they carry','сделали музыкальные магазины такими же устаревшими, как некоторые группы в их ассортименте','The new system made the old equipment obsolete.','Из-за новой системы прежнее оборудование устарело.'),
  word('downright','наречие · совершенно, просто-таки',31,35,'seem downright prehistoric','кажется совсем допотопным','The first estimate was downright misleading.','Первоначальная оценка попросту вводила в заблуждение.'),
  word('razor-thin profit margins','словосочетание · минимальная прибыль с продажи',44,49,'slash their prices to razor-thin profit margins','резко снизить цены до уровня почти нулевой прибыли','Independent cafés may operate on razor-thin profit margins.','У независимых кафе прибыль может быть совсем небольшой.'),
  word('wholesale price','существительное · оптовая цена',58,63,'at the record label’s wholesale price','по оптовой цене звукозаписывающей компании','The retailer paid the wholesale price.','Розничный продавец заплатил оптовую цену.'),
  word('concede','глагол · признать, согласиться с доводом',68,75,'concede the greater affordability of superstore prices','признают, что цены в супермаркетах доступнее','She conceded that the other shop was cheaper.','Она признала, что в другом магазине дешевле.'),
  word('silver lining','идиома · светлая сторона неприятной ситуации',76,81,'the only silver lining to the dark cloud','единственный просвет на фоне мрачной ситуации','The silver lining of the delay was extra time to prepare.','У задержки был плюс: появилось лишнее время на подготовку.'),
  word('lure away','фразовый глагол · переманивать',79,81,'they don’t seem to be lured away by the cheaper superstore prices','похоже, их не переманивают более низкие цены супермаркетов','The discount lured shoppers away from the old market.','Скидка переманила покупателей со старого рынка.'),
 ],
 exercises:[
  {title:'Разведи две цифры',en:'“Since April, e-book sales have doubled. Nine bookstores closed in March.” Was the number nine a measure of e-book sales?',ru:'Подпиши, к чему относится каждое число и о каком времени идёт речь.',answerEn:'No. Nine counts bookstores that closed in March. E-book sales doubled from April onward.',answerRu:'Девять — число закрытий в марте. Удвоение относится к продажам электронных книг с апреля.'},
  {title:'Найди лишнюю причину',en:'“The concert was cheaper to stream, and some fans lived too far away. Others loved the venue staff.” Which reason is unsupported: distance, price, or fear of staff?',ru:'Проверь каждую причину по предложению.',answerEn:'Fear of staff is unsupported. The passage mentions price and distance as reasons, and the staff in a positive context.',answerRu:'Страх перед персоналом не подтверждён. Текст называет цену и расстояние, а персонал описывает положительно.'},
 ],
};
