const fragment = (id, en, ru, text, questionAfter) => ({id: 'diamond12-' + id, en, ru, text, questionAfter});

const paragraphs = [
 [
  fragment('recorders', 'What changed around 1963', 'Что изменилось примерно в 1963 году', 'Beginning around 1963, when people became able to buy cassette recorders with built-in microphones, amateur songwriters were able to record songs that {{16|had been formerly}} undocumented.'),
  fragment('home', 'The home recordings in Lexington', 'Домашние записи в Лексингтоне', 'One guitarist and saxophonist, Bruce Diamond, recorded nearly a hundred songs from his home in Lexington, Kentucky.'),
  fragment('interest', 'Why the recordings are being studied', 'Почему записями заинтересовались', 'Recently, hundreds of these rough recordings have been re-mastered. They have captured the attention of musicologists for a number of reasons.'),
 ],
 [
  fragment('influence', 'Influences from popular artists', 'Влияние популярных исполнителей', "First, {{17|it is seemingly apparent that Diamond's songs were}} influenced by many different popular artists of the day."),
  fragment('contrast', 'Charlie Parker’s jazz and Buddy Holly’s rock', 'Джаз Чарли Паркера и рок Бадди Холли', 'One song sounds very similar to a complicated jazz song by Charlie Parker. However, another song is the {{18|opposite of the song sounds}} like the straightforward rock of Buddy Holly.'),
  fragment('lyrics', 'The song lyrics', 'Тексты песен', 'The lyrics are very similar as well, {{19|and one is led to wonder what inspired them.}}'),
  fragment('genres', 'Switching between musical genres', 'Переход от одного жанра к другому', 'One music critic observed that Diamond found it {{20|completely effortless}} to switch back and forth between very different musical genres.'),
 ],
 [
  fragment('voice', 'Diamond’s distinctive artistic voice', 'Самобытный стиль Даймонда', "Diamond's recordings are noteworthy for their unique artistic voice—an interesting combination of jazz, bluegrass, and gospel styles."),
  fragment('verse', 'The introduction and the verse', 'Вступление и куплет', "In one piece, Diamond starts with a long soulful intro leading into an upbeat verse. The {{21|verse's}} tempo and tone provide an interesting contrast to the mournful opening."),
  fragment('chorus', 'The chorus combines the two sections', 'Припев объединяет две части', 'The chorus combines elements of both in an unexpected but balanced way.'),
  fragment('emotion', 'The song’s mixed emotions', 'Смешанные чувства в песне', 'Diamond seems to express in this song that he has overcome some emotional wounds but that {{22|one remains conflicted.}}', 23),
 ],
 [
  fragment('scarcity', 'A contrast between music cities', 'Контраст между музыкальными городами', "{{24|While}} sources of music from major music towns like New Orleans, Detroit, and Nashville are abundant, little is known about Lexington's music scene because the town lacked a real recording studio."),
  fragment('culture', 'What the recordings reveal', 'Что можно узнать из записей', "Therefore, {{25|since they were recorded on two-inch tape,}} Diamond's songs {{26|in a city like Lexington}} offer music historians a rare taste of the musical culture in the 1960s."),
 ],
 [
  fragment('local', 'Local influence and performance venues', 'Местное влияние и концертные площадки', 'No one knows how much Diamond was {{27|effected by}} other musicians in Lexington, but he did perform regularly at a local blues bar and less frequently {{28|at a jazz dance hall.}}'),
  fragment('closing', 'The collection and the essay’s conclusion', 'Сборник песен и финал эссе', 'One thing, though, is for sure: he {{29|records}} an interesting portfolio of songs, {{30|and he may soon be a famous saxophonist.}}'),
 ],
];

export const passage = {
 title: 'A Diamond in the Rough',
 source: 'Transcribed from the supplied screenshots. The tested wording and punctuation are preserved.',
 paragraphs,
};

export const sourceRefs = Object.fromEntries(paragraphs.flatMap((paragraph, index) =>
 paragraph.map(({id, en, ru}) => [id.slice('diamond12-'.length), {
  id: 'passage-' + id,
  en: 'Show in text · Paragraph ' + (index + 1) + ' · ' + en,
  ru: 'Показать в тексте · Абзац ' + (index + 1) + ' · ' + ru,
 }])
));
