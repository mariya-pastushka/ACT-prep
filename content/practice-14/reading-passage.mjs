import {paragraphTranslations} from './reading-translation.mjs';

const printedParagraphs = [
 `Glenn Spelling’s Northern Virginia record store is on the
verge of closing. He has rare collectibles in 8-track, vinyl, tape,
and cassette format, but the rarest commodity in his store is
a customer. His landlord would not renew the store’s lease
on the building but allows Spelling to remain open until new
tenants arrive.`,
 `“It’s pretty sad to be living on borrowed time,” sighs
Spelling, “knowing it’s only a matter of days until you run
out of inventory or the landlord kicks you out.”`,
 `Spelling may not be the only record store owner whose
days in the business are numbered. Over 900 independent
record stores have perished since the rise of digital music
sales in 2003. Current estimates suggest that fewer than
2,000 remain in the U.S. The ones that are hanging on are
seeing their customer bases slowly erode, particularly among
younger crowds. This slump in business is not isolated to the
mom-and-pop independents.`,
 `Nationwide chain Tower Records was forced to declare
bankruptcy in 2004.`,
 `Whereas large record store chains used to be essential
ingredients in the lucrative hype machine of record labels, radio
stations, and artists, record stores nowadays are not required
for the recipe. Two different but simultaneous economic trends
have effectively rendered record stores as obsolete as some
of the bands they carry.`,
 `One giant threat to record stores is the rise of digital music
downloads. Younger music consumers are increasingly will-
ing and likely to buy their music one song at a time over the
internet and listen to it on their portable MP3 players. Since
1999, digital downloads have reduced CD sales by twenty to
thirty percent. Recent technology allows thousands of songs
to be held by a device the size of a pack of gum. This makes
the notion of buying a physical commodity like a CD, which
is harder to put in one’s pocket than an MP3 player and holds
less than 1% as much music, seem downright prehistoric.`,
 `The second factor contributing to record stores’ demise is
the emergence of the “Superstore,” franchises such as Target
and Wal-Mart, which have a range of inventory as wide as
that of an entire shopping mall. As recently as ten years ago,
consumers expected to go to any number of different special-
ized stores to buy such disparate items as groceries, clothing,
and music. Superstores hold the allure of allowing a shopper
to make all those purchases at the same cash register.`,
 `Because superstores expect to sell a larger volume of
goods than that of a specialized store, superstores can slash
their prices to razor-thin profit margins (or sometimes even
sell items such as CDs at a small loss just to get customers in
the door). This is an ambitious business model, developed by
Sam Walton; it involves an incredible amount of initial capital
to build the titanic warehouses that encase superstores and
to buy the immense cornucopia of goods that will fill them.
Furthermore, to attract customers, the stores need to keep
prices lower than those of their competition, which means it
will be years before a superstore recovers the initial money
put into building it. However, once established, superstores
have so much leverage in the marketplace and loyalty from
their customer base that they can prosper indefinitely.`,
 `Record stores are economically powerless to match those
prices. “Everyone’s getting their CDs at the record label’s
wholesale price,” explains Eric Tasker, owner of Funktown
Records in Cincinnati. “If we marked up our CDs as little as
[superstores] do, we wouldn’t have enough revenue to pay for
labor and expenses, let alone turn a profit.” Tasker says that
giant stores like Best Buy and Wal-Mart are able to buy in
such bulk that they can often broker special deals with record
labels that lower the wholesale price, further disadvantaging
smaller chains and independent stores.`,
 `Some record store owners such as Spelling concede
the greater affordability of superstore prices and struggle
to come up with a reason why record stores deserve to stick
around. “If you already know what you want, then I can see
buying a CD wherever it’s cheapest, but if you want to be
able to talk to people about music and discover new bands,
you need a record store. I guess most people don’t want to
do that anymore.”`,
 `Some do, however, and it’s about the only silver lining to
the dark cloud hovering over the record store industry. Well,
it’s a gray lining actually. Older men, ages 40–60, comprise
the largest segment of record store consumers, and they don’t
seem to be lured away by the cheaper superstore prices or the
more efficient digital downloads. For these shoppers, many
of their formative musical memories from childhood revolve
around hanging out at their local record store, absorbing the
alternative culture transmitted through posters on the wall
and provocative album covers. They discovered many of their
favorite bands by discussing music with the “experts” who
work at record stores. Buying music is not merely shopping
around for the cheapest price; it is an experience of immersion
into the world of music, something that allows them to escape
from their grown-up, career-driven lives and reconnect with
their youthful inspirations.`,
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
 title:'Record Lows',
 attribution:'SOCIAL SCIENCE: This passage is excerpted from “Record Lows” by Clarence Tetley. The article comes from the book Can Music Survive the Digital Revolution? by Clarence Tetley and Lawrence Twinnings (© 2008 by Clarence Tetley).',
 source:'Line numbers and printed line breaks follow the supplied screenshots. On narrow screens the passage reflows while evidence links retain the original line numbers.',
 sourceLines:lineGroups.flat(),
 lineRanges:lineGroups.map(lines => ({from:lines[0].number,to:lines.at(-1).number})),
 paragraphs:lineGroups.map(lines => lines.map(line => line.text + line.joinAfter).join('')),
 paragraphTranslations,
};
