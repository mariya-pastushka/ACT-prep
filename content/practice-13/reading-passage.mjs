import {paragraphTranslations} from './reading-translation.mjs';

// Each newline corresponds to a printed line in the supplied passage.
const printedParagraphs = [
 `I’m shivering in the air conditioning. I’ve never gotten
used to the swirl of chilled air in the apartment. I’d like to
open the window, to welcome in the hot bright yellow sun,
but the superintendent has painted all the building’s windows
shut for some unexplained reason.`,
 `Ramesh won’t be home from the university for several
hours, I know. The project he’s working on is keeping him at
the lab until later in the evenings these days. Still shivering, I
mull the choices for our evening meal, scanning the vegetables,
herbs, and spices I collected at the specialty food market this
morning. Even after five years in the United States, I find I
still seek the patterns of our life in India, including my daily
morning visits to the market to do the day’s food shopping.`,
 `As I pore over the curled turmeric roots and the bright
orange and red mangoes—both of which appeared in the
market’s bins today for the first time—I remember the first
time I went to an American-style supermarket. Intimidated by
the unfamiliar streets and landmarks of our new city, Ramesh
and I had spent the first month of our American life eating all
our meals at restaurants within walking distance of the flat.
Ramesh had concocted his lunches from items purchased at
the university’s “convenience store”; he joked that convenience
was really the only desirable thing the shop offered. Once we
had exhausted the menus at each of the nearby restaurants,
I promised that I would brave the supermarket so we could
both have a taste of the home we’d been aching for.`,
 `Naturally—or rather, unnaturally—the store was cold,
and I was glad I had decided to bring along my dupatta to
shield my otherwise bare shoulders.`,
 `At first, the enormous quantity of goods and the wildly
varied colors everywhere I looked were impressive. But then
I noticed that the produce section—it seemed surprisingly
tucked away on the end farthest from the doors, as if the store
were somehow ashamed of it—lacked items we considered
favorites or even staples: no dried lentils or chickpeas, no
cherimoyas or pomegranates. I wandered up and down the
aisles, wondering at the slabs of meat sealed within cocoons
of plastic, and at the seemingly infinite rows of boxes, each
of which somehow housed “dinner for the whole family.” Un-
able after a time to focus on the boxes’ labels, I turned to a
gangly, uniformed teenager who was pretending to straighten
the ginger ale bottles on the bottom shelf.`,
 `“Excuse me, please, I am wondering whether you could
help me find…” I began.`,
 `He glanced up at me, noting my sari with an eye that
felt at once piercing and uncritical. “Aisle 7, on the right,” he
squeaked, with a wide, unexpectedly amiable grin.`,
 `My irritation at having been so easily categorized faded
somewhat at discovering two shelves’ worth of jars of chutneys
and mixes, including one imported tandoori paste that had
been one of our favorites back in India. But as I unsteadily
but successfully navigated the checkout lines and paid for
my few, familiar products, I observed that the supermarket’s
fluorescent ceiling bulbs effectively bleached out the shelves’
contents. The bottles and boxes no longer seemed exotic or
glamorous. It seemed to me that no matter how insistently
the labels tried to draw attention to the wonders within their
containers, the vividness of their colors would inevitably ap-
pear flat and lifeless under the homogenizing light.`,
 `I still go to the supermarket sometimes, but recently
a colleague of Ramesh’s recommended that we go to the
outskirts of the city to shop at a new Indian market, where I
went this morning. The old woman who manages the place
moves quickly from stall to stall, urging customers to sample
pieces of fruit or explaining how adding one more ingredient
will perfect the planned dish. She reminds me, almost pain-
fully, of my grandmother, who was similarly convinced that
she could make others’ lives better through shared food or
wisdom—my grandmother, to whose image I’ve often come
back whenever I’ve needed consolation or company.`,
 `I trace my finger along the beige granite countertop, as if
conjuring up the rough wooden surface in my grandmother’s
kitchen. As a child, I’d believed the dark wood had retained
every nick from every vegetable chopped, and every stain
from every fruit that had yielded its sticky sweetness to my
grandmother’s swift, sure knife. I think of the fourteen dis-
tinct spices, each with its own grainy texture and subtle but
memorable color, that she pounded into dust with her mortar
and pestle. Then I recall the grayish, unfriendly curry powder
I’d seen in the American supermarket, so unlike the familiar
result of my grandmother’s efforts. I sigh.`,
 `I don’t really need to begin to prepare our dinner yet. I’ve
learned to combine the specialty market’s fresh produce with
the supermarket’s “quick prep” sauces and pastes, so making
dinner isn’t the all-day task it often was for my grandmother
and even my mother. Even so, I decide to ward off the cold
by shrugging on a sweatshirt embossed with the university’s
logo, and I set myself to work.`,
];

let number = 0;
const lineGroups = printedParagraphs.map(paragraph => {
 const rows = paragraph.split('\n');
 return rows.map((printedText, index) => {
  const splitWord = printedText.endsWith('-');
  return {
   number:++number,
   printedText,
   text:splitWord ? printedText.slice(0,-1) : printedText,
   joinAfter:splitWord || index === rows.length-1 ? '' : ' ',
  };
 });
});

export const readingPassage = {
 title:'A Passage to America',
 attribution:'PROSE FICTION: This passage is adapted from the novel A Passage to America by Aditi C. Thakur (© 2003 by Aditi Thakur).',
 source:'Line numbers and printed line breaks follow the supplied screenshots. On narrow screens the passage reflows and the evidence links retain the original line numbers.',
 sourceLines:lineGroups.flat(),
 lineRanges:lineGroups.map(lines => ({from:lines[0].number,to:lines.at(-1).number})),
 paragraphs:lineGroups.map(lines => lines.map(line => line.text + line.joinAfter).join('')),
 paragraphTranslations,
};
