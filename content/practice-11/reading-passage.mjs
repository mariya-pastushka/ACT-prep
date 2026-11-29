// Preserve the source's printed line breaks and rejoin split words on phones.
const printedParagraphs = [
 `My economics professor was finally getting through to
me. He was explaining the concepts of comparative advantage
and opportunity cost, stating that individuals, companies, and
countries choose their economic goals by comparing their ease
of attaining those goals to that of their competition as well as
by considering what opportunities they would be forsaking
in the process. For example, if it’s easier to grow bananas in
New Zealand than it is in Madagascar, then New Zealand has
a comparative advantage in that industry. However, if the land
New Zealand would use to grow its bananas could otherwise
be used to grow timber for the logging industry, then whichever
commodity is sacrificed so that the other can be produced
becomes the opportunity cost of that choice. As my professor
continued applying these concepts to other global scenarios, I
started thinking that the same thought process takes place as
each of us carves out his personality and ambitions.`,
 `No choice is made in a vacuum. An incoming freshman
doesn’t arbitrarily major in journalism any more than a country
would haphazardly make bananas one of its chief exports.
The rational decision-making process we see in either case
is a demonstration of self- and environmental analysis: what
are my strengths, what are my priorities, and how good is
my competition? As someone who teaches law school prep
classes, I am often confronted by my students’ quizzical
looks when I tell them I am not interested in pursuing law
myself. Occasionally, I find myself quite tempted to venture
down that arduous but rewarding path; however, I remind
myself of how much I value my free time and how much of it
would be sacrificed by my becoming a lawyer. On mornings
when I bike down to the beach with my guitar slung over my
shoulder so that I can write songs in sandy tranquility, I am
reminded of the immense trade-off between financial security
and personal freedom.`,
 `In high school, my best (and practically only) friend and
I would routinely pull “all-nighters”: filming music videos,
playing hours of table tennis, and falling asleep trying to ap-
preciate classic movies like The Godfather. For the most part,
our peers at school recognized us as a single unit; maybe we
were opposites, one “yin” and the other “yang,” but we fused
together as one entity. My best friend was not viewed admirably
by many, and several times I was entreated to ditch him so
that I could be included in some other group. Although loyalty
was a huge reason to remain his friend, I definitely weighed
the opportunity costs of having one, unassailable friendship
versus having a multitude of more superficial friends.`,
 `When my older brother started playing piano at age
eight, I idolized him and began taking piano lessons shortly
thereafter. Within a few months, my piano abilities caught
up with his. He decided, rather than sharing the instrument
with his brother, that he would abandon the piano in favor of
the saxophone. Although his nine-year-old brain did not see
it necessary to saddle me with guilt, he is quick to remind
me today of how my encroachment upon his territory as the
family’s pianist led him to seek a new interest. My two broth-
ers and I are extremely similar, eerily clone-like versions of
each other. While any one of us could have ended up being
the filmmaker, the musician, or the novelist, we seem to have
purposefully avoided each other’s vocations so that we could
have our own distinct identities.`,
 `The need to craft a personal identity is intrinsic to any-
one’s life. Americans’ central ethos, especially if you listen to
advertisers, is the expression of individuality. We conveniently
forget that, in selecting our personalities, we are almost
invariably making choices that thousands of others like us
are making, thereby negating any hope of true individuality.
However, like economic ventures, our “gimmick” has to be
unique only in our local context, whether that be our family,
our circle of friends, our school, etc. Opening a barber shop is
hardly treading on untouched entrepreneurial territory, but if
there is no barber shop in the neighborhood, such a business
could be a welcome and prosperous presence. Similarly, I
don’t consider myself an innovator for pursuing a career in
professional music, but within the context of my family that
career choice has distinction.`,
 `While having an identifiable trait is a helpful way for
people to categorize and remember you, our habitual gravita-
tion towards labeling people according to their predominant
features troubles me. When I consider every fork in the road
my life has reached, I can envision any number of alternate
universes in which I am studying astrophysics, already rais-
ing a family, or backpacking across the Appalachian Trail.
The potential energy to realize any of these scenarios was in
me, but as soon as I chose one path, all the others seemingly
imploded. I am reluctant to accept any rigidity to my person-
ality or occupation, knowing that there are untold numbers
of concurrent directions my life could take. We are all that
way: physicians who could be poets, dancers who could be
real estate moguls, married people who could still be single.
To oversimplify people by acknowledging only what we
currently see them doing is to ignore the deep reservoirs of
possibility that brew just under the surfaces of their choices.`,
];

let number = 0;
const lineGroups = printedParagraphs.map(paragraph => {
 const rows = paragraph.split('\n');
 return rows.map((printedText, index) => {
  const splitWord = printedText.endsWith('-');
  return {
   number: ++number,
   printedText,
   text: splitWord ? printedText.slice(0, -1) : printedText,
   joinAfter: splitWord || index === rows.length - 1 ? '' : ' ',
  };
 });
});

export const readingPassage = {
 title: 'Who I Was to Become',
 attribution: 'HUMANITIES: This passage is adapted from the memoir Who I Was to Become by Arnold C. Tiepolo (© 2008 by Arnold Tiepolo).',
 source: 'Line numbers and printed line breaks follow the supplied screenshots. On phones the text reflows and the evidence links retain the original line numbers.',
 sourceLines: lineGroups.flat(),
 lineRanges: lineGroups.map(lines => ({from: lines[0].number, to: lines.at(-1).number})),
 paragraphs: lineGroups.map(lines => lines.map(line => line.text + line.joinAfter).join('')),
};
