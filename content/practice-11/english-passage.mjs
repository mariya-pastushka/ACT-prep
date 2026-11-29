const fragment = (id, en, ru, text, questionAfter) => ({id: 'hats11-' + id, en, ru, text, questionAfter});

const paragraphs = [
 [
  fragment('habit', 'An unusual habit', 'Необычная привычка', 'I do not remember how I came to like wearing a hat. Friends view it as an odd habit of mine, since so few people wear hats today.'),
  fragment('proclaim', 'What a hat says about its wearer', 'Что шляпа сообщает о человеке', 'I think my fondness for hats comes down to the desire to {{1|proclaim}} what type of person I am.'),
  fragment('brim', 'The job of a hat', 'Задача головного убора', 'Telling the world what kind of person resides directly below its brim is one of the principal jobs of any hat worth the name.'),
 ],
 [
  fragment('topic', 'Judging people by their hats', 'Как судят о людях по их головным уборам', 'Even if we are not supposed to judge a book by its cover, we very often judge a person by his or her hat.', 2),
  fragment('narrow', 'Specific roles and occasions', 'Конкретные роли и события', 'In a narrow sense, a top hat indicates to all that you are a magician, just as a mortarboard and tassel tells the world you just graduated.'),
  fragment('general', 'Broader impressions of personality', 'Более общие впечатления о характере', '{{3|More generally,}} a cowboy hat may say you are the strong, silent type, while a beret {{4|suggests, you are artistic and creative.}}'),
  fragment('moral', 'Hats as a moral code', 'Головные уборы как знак характера', 'We even use hats as a kind of code for moral character, letting “white hats” and “black hats” serve as metaphors for “good guys” and “bad guys.”'),
  fragment('show', 'Hats in figures of speech', 'Шляпы в образных выражениях', 'Hats show {{5|way up}} in our figures of speech as well.'),
  fragment('ring', 'Idioms about home and ambition', 'Выражения о доме и желании побороться за место', 'Home is where you hang your hat, while declaring your desire to win a position is throwing your hat into the ring.'),
  fragment('attitude', 'The question at the end of the paragraph', 'Вопрос в конце абзаца', 'How could anyone not want to wear a hat, {{6|especially because it makes your hair messy?}}'),
 ],
 [
  fragment('everyday', 'Hats in everyday life', 'Шляпы в повседневной жизни', 'A hat can do even more things in everyday life.'),
  fragment('off', 'Taking a hat off to someone', 'Выражение «снимаю шляпу»', '{{7|Deserving}} congratulations, I say that my hat is off to them—and then I can literally do exactly that.'),
  fragment('news', 'Exciting news and secret news', 'Захватывающая и секретная новость', 'When someone has exciting news for me, he can tell me to hold on to {{8|my hat, if the news}} has to be kept secret, I can promise to keep it under my hat.'),
  fragment('hatter', 'An expression about a mad hatter', 'Выражение о безумном шляпнике', 'He could even tell me to remain calm and not be a mad hatter.', 9),
 ],
 [
  fragment('escape', 'Getting away from everyday life', 'Возможность отойти от повседневной роли', 'Maybe the real reason I like wearing a hat, however, has to do with getting away from everyday life.'),
  fragment('possibility', 'Using a hat to take on a different identity', 'Шляпа помогает примерить другой образ', 'What I find so interesting is the {{10|possibility of using a hat,}} to make myself more like someone very different from my everyday self.'),
  fragment('fedora', 'Imagining oneself as a detective', 'Рассказчик представляет себя детективом', 'A fedora helps me to think of {{11|me}} as more of a street-smart tough-guy private eye.'),
  fragment('adventurer', 'The adventurer and his search', 'Искатель приключений и его поиски', 'Another hat, appropriately battered, helps me feel like a daring adventurer {{12|his}} search for fabulous treasures will succeed against all odds.'),
 ],
 [
  fragment('family', 'A gift from the narrator’s family', 'Подарок от семьи рассказчика', 'On my last birthday, my family {{13|that}} gave me a Napoleon hat.'),
  fragment('ending', 'The family’s possible message', 'Возможное послание семьи', 'I wonder, what are they trying to tell me?', 14),
 ],
];

export const passage = {
 title: 'Hats: On My Head, On My Mind',
 source: 'Transcribed from the supplied screenshots. The tested wording and punctuation are preserved.',
 paragraphs,
};

export const sourceRefs = Object.fromEntries(paragraphs.flatMap((paragraph, index) =>
 paragraph.map(({id, en, ru}) => [id.slice('hats11-'.length), {
  id: 'passage-' + id,
  en: 'Show in text · Paragraph ' + (index + 1) + ' · ' + en,
  ru: 'Показать в тексте · Абзац ' + (index + 1) + ' · ' + ru,
 }])
));
