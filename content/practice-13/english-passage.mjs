const part = (id, en, ru, text, questionAfter) => ({id:'underground13-' + id, en, ru, text, questionAfter});

const paragraphs = [
 [
  part('first', 'Sentence 1 · the narrator’s experience', 'Предложение 1 · опыт рассказчицы', "[1] When I left my home in rural Missouri to attend college in New York City, I didn't consider myself {{31|a veteran subway rider.}}"),
  part('second', 'Sentence 2 · overcoming fear', 'Предложение 2 · как она справилась со страхом', '[2] Luckily, I was able to overcome this fear by having my first trip by subway guided by a {{32|neighbor, named}} Sasha.'),
  part('third', 'Sentence 3 · Sasha’s knowledge of the routes', 'Предложение 3 · знание маршрутов', '[3] He had grown up in Manhattan, so he was familiar with the {{33|dense, intricacy}} subway routes.'),
  part('fourth', 'Sentence 4 · Sasha’s past experience', 'Предложение 4 · опыт Саши', '[4] {{34|During his childhood, he had taken}} the subway almost every day as a child with his family, and so I was encouraged to set off with him to learn the ins and outs of the New York subways.'),
  part('fifth', 'Sentence 5 · the source of the fear', 'Предложение 5 · причина страха', "[5] Because of {{35|my family's warnings,}} I was afraid to take the subway at first.", 36),
 ],
 [
  part('street', 'From the street to the station', 'От улицы до станции', 'Sasha showed me to the stop nearest our building and led me down the steps from the busy street, steering me skillfully through the fast-moving crowd.'),
  part('token', 'Two token sellers', 'Две продавщицы жетонов', "I couldn't decide whether to buy my token from the imposing-looking woman on the left or from the imposing-looking woman on the right, but Sasha confidently tugged me right up to {{37|them.}}"),
  part('window', 'One woman sells the token', 'Одна продавщица выдаёт жетон', 'I managed to squeak out, “Canal Street, please,” and the woman silently scooped up my change and slipped a token through the slot in the window.'),
 ],
 [
  part('landmarks', 'Finding the right platform', 'Поиск нужной платформы', "I couldn't tell to which platform to {{38|descend, if}} I had always used landmarks to find my way around my hometown."),
  part('sign', 'Finding the sign after searching', 'Табличка после поисков', 'After a little {{39|searching, though,}} I saw the sign that read “Canal St.” suspended above the escalator, so Sasha and I climbed aboard and rode down to our platform.'),
 ],
 [
  part('waiting', 'Waiting on the platform', 'Ожидание на платформе', '{{40|I felt very conspicuous standing on the platform, waiting for our train to arrive.}}'),
  part('performer', 'Sasha distracts the narrator', 'Саша отвлекает рассказчицу', 'Sasha distracted me by pointing out a performer across the tracks on the other platform.'),
  part('confused', 'Realizing what the performer is doing', 'Что делает артист', 'At first, I was {{41|confused like a whirlwind in my mind}} about what the man was doing. Then I saw that he was juggling all kinds of objects: milk crates, thick books, and even bowling balls.'),
  part('return', 'Wondering about the return trip', 'Мысль об обратном пути', 'I wondered if he {{42|would of been}} there when we returned.'),
 ],
 [
  part('pride', 'Sasha’s expression and the narrator’s inference', 'Выражение лица Саши и догадка рассказчицы', 'When we were seated on the train, Sasha looked at me with a pleased {{43|expression, I suppose,}} he was proud of how well he had served as a guide.'),
  part('reaction', 'Two people react in turn', 'Два человека действуют по очереди', '“You look like you belong here in the big city,” he said, nudging me playfully in the {{44|side, which I}} shrugged and elbowed him back.'),
  part('reflection', 'The narrator looks at her reflection', 'Рассказчица смотрит на отражение', 'I gazed at my reflection in the window and wondered if I had already changed.'),
 ],
 [
  part('arrival', 'Coming back above ground', 'Возвращение на поверхность', 'We arrived at the Canal Street station, and we rode up the escalator toward the street, taking care to stand well to one side to let more impatient passengers by.'),
  part('caverns', 'The trip compared to exploration', 'Поездка как путешествие первооткрывателя', '{{45|I might just as well have been exploring an undiscovered continent and was emerging, with treasures and new wonders, from fantastic caverns.}}'),
  part('ending', 'What going underground means now', 'Как изменился смысл going underground', 'I’ll always remember my first subway ride, when “going underground” took on an entirely new meaning.'),
 ],
];

export const passage = {
 title:'Going Underground',
 source:'Transcribed from the supplied screenshots. The tested wording and punctuation are preserved.',
 paragraphs,
};

export const sourceRefs = Object.fromEntries(paragraphs.flatMap((paragraph, index) =>
 paragraph.map(({id,en,ru}) => [id.slice('underground13-'.length),{
  id:'passage-' + id,
  en:'Show in text · Paragraph ' + (index+1) + ' · ' + en,
  ru:'Показать в тексте · Абзац ' + (index+1) + ' · ' + ru,
 }])
));
