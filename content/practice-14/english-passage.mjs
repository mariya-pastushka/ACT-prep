const part = (id,en,ru,text,questionAfter) => ({id:'blackholes14-' + id,en,ru,text,questionAfter});

const paragraphs = [
 [
  part('opening','Opening claim','Вступительное утверждение','Black holes are {{46|likely and possibly}} the most fascinating topic facing contemporary astronomy.'),
  part('definition','Definition of a black hole','Определение чёрной дыры','The concept of a black hole—a region of space with such intense gravitational pull that nothing can escape—is truly the stuff of science fiction.'),
  part('einstein','Einstein’s reaction to his prediction','Реакция Эйнштейна на собственное предсказание','That is what Albert Einstein believed, at least. His general theory of relativity predicted their existence, but he {{47|thought}} of his prediction as an error to be corrected, not a predictor of one of the strangest astronomical phenomena yet discovered.'),
 ],
 [
  part('cygnus','Einstein and the later observation','Эйнштейн и более позднее наблюдение',"{{48|Because}} Einstein didn't live to see it, the universe proved the accuracy of his calculations in 1970, when Cygnus X-1 was discovered about 7,000 light-years from Earth."),
  part('diameter','Mass and diameter','Масса и диаметр','It is about 8.7 times as massive as our Sun yet has a {{49|small}} diameter of only about 50 km.'),
  part('scale','The preceding sentence about scale','Предложение, которое помогает представить масштаб','When you consider that the diameter of the Sun could accommodate over 100 Earths, it becomes clear that fitting a mass almost nine times greater than that into a space of about 31 miles is truly remarkable.',50),
 ],
 [
  part('transition','The opening question about formation','Вопрос в начале абзаца об образовании чёрных дыр','{{51|How do these singularities come into existence?}}'),
  part('theories','Theories of formation','Теории образования','{{52|There are}} several theories to explain the process.'),
  part('hypothesis','What the first hypothesis proposes','Что предполагает первая гипотеза','The most popular hypothesis suggests that black holes are fairly common and {{53|involving}} the disintegration of a massive star {{54|near}} the end of its lifecycle.'),
  part('supply','The star’s hydrogen supply','Запас водорода звезды','At that stage, the star has nearly exhausted its hydrogen {{55|supply, consequently}} losing its ability to burn at a sufficiently high temperature to prevent its collapse.'),
  part('layers','The star’s outer and inner layers','Наружные и внутренние слои звезды','The {{56|stars exterior,}} layers are blown away in a supernova, while the interior layers collapse into a highly dense core, which ultimately becomes the black hole.'),
 ],
 [
  part('alternative','An alternative theory','Другая теория','Other theorists {{57|suggesting}} that black holes are the result of a galactic game of bumper cars.'),
  part('neutron','What happens when the stars are considered individually','Отдельные нейтронные звёзды','The universe is teeming with neutron stars. These are highly compact, very hot stars formed during the supernova of smaller stars that are not sufficiently massive to create black holes.'),
  part('collision','What changes when the stars collide','Что меняется при столкновении звёзд','{{58|Likewise,}} on occasion these stars will actually collide with each other and together become massive enough to form a black hole.'),
 ],
 [
  part('mini','The remaining puzzle about small black holes','Нерешённый вопрос о малых чёрных дырах','Perhaps the most bizarre observation made about these phenomena involves the existence of “micro” or “mini” black holes. These peculiar items are very small, astronomically speaking.'),
  part('explain','What the scientific community cannot explain','Чего пока не могут объяснить учёные','They have a mass far less than that of our Sun, and, frankly, the scientific community {{59|cannot explain and articulate fully}} how stars with so little mass could have formed black holes at all.'),
  part('future','An open question for future inquiry','Открытый вопрос для будущих исследований','That is a question for future generations of scientists to explore.'),
 ],
];

export const passage = {
 title:"Black Holes—Astronomy's Great Mystery",
 source:'Transcribed from the supplied screenshots. The tested wording and punctuation are preserved.',
 paragraphs,
};

export const sourceRefs = Object.fromEntries(paragraphs.flatMap((paragraph,index)=>
 paragraph.map(({id,en,ru})=>[id.slice('blackholes14-'.length),{
  id:'passage-' + id,
  en:'Show in text · Paragraph ' + (index+1) + ' · ' + en,
  ru:'Показать в тексте · Абзац ' + (index+1) + ' · ' + ru,
 }])
));
