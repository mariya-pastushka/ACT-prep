// Preserve the printed rows and remove only discretionary hyphens when the text reflows.
const printedParagraphs = [
 `In the future, we may be painting the walls of our houses
or choosing the color of our cars by looking at the wings of a
butterfly. Dr Pete Vukusic, a researcher at Exeter University
in the United Kingdom, has been researching the source of
brilliant iridescent color on butterfly wings; he hopes natural
design will improve manmade devices as scientists learn to
replicate nature’s photonic architecture. Vukusic’s research
focuses on animals that create brilliant color not through
pigmentation, but through physical structure.`,
 `Instead of pigments—chemicals that color the skin of
humans and many other animals—the butterfly wings’ iri-
descent color is produced by tiny nanostructures that look
similar to upside-down Christmas trees. When light strikes
these structures, each wavelength is reflected at different
angles, striking different descending branches. Eventually,
only one wavelength is reflected back in the direction of the
viewer, producing the brilliant single wavelength of irides-
cent color, brighter and more luminous than any individual
color produced by pigment. It is similar to looking into the
ocean and seeing not just the surface of the water, but also
schools of fish and plant life below. This color-producing
element of butterfly wings is the inspiration for a range of
potential applications from paints, fabrics, and displays to
anti-counterfeiting measures or the ultimate radar camouflage
for planes. One of the most immediate applications, however,
may be in the use of cosmetics.`,
 `L’Oreal, a major cosmetics company, is using Dr. Vu-
kusic’s research to develop lip, eye, and nail color that the
company claims will give customers surrealistic effects they
could never obtain with traditional makeup. While humans
will use these effects primarily to enhance their appearance,
creatures like winged insects and peacocks use chemistry to
produce color for various reasons; for example, a bright blue
morpho butterfly might use its intense color to be visible to
its peers from far away, while another creature might employ
it as a type of camouflage.`,
 `To re-create the brilliant colors that appear in nature,
scientists vary the thickness of nano-scale layers of material
like mica, liquid crystals, or silica. When these techniques
are applied to cosmetics, the makeup appears white, but
once applied and exposed to light, vibrant color will show
and change depending on the angle from which it’s viewed.
Vukusic concedes that some may find more important or
serious applications for this technology, including optical
computing, car paint, and anti-counterfeit measures for credit
cards, but he contends that there’s no way to say which ap-
plications are more or less useful or technologically more or
less valuable.`,
 `As research continues, scientists may also find that their
best inventions inadvertently replicate the technology of nature.
For example, in 2001, Alexei Erchak and colleagues at the
Massachusetts Institute of Technology (MIT) demonstrated
a method for building a more efficient light-emitting diode
(LED). Most light emitted from standard LEDs cannot escape,
resulting in what scientists call a low extraction efficiency of
light. The LED developed at MIT used a two-dimensional
(2D) photonic crystal to enhance the extraction of light and
layered structures called Bragg reflectors to control the emis-
sion direction.`,
 `Pete Vukusic and Ian Hooper at Exeter have now shown
that swallowtail butterflies evolved an identical method for
signaling to each other in the wild; they depend on their
fluorescence to establish territory and communicate with
other butterflies of the same species. Swallowtails have dark
wings with bright blue or blue-green patches; the wing scales
on these swallowtails act as 2D photonic crystals, infused
with pigment and structured in such a way that they produce
intense fluorescence. Pigment on the butterflies’ wings absorbs
ultraviolet light that is then re-emitted, using fluorescence,
as brilliant blue-green light. Most of this light would be lost
were it not for the pigment’s location in a region of the wing
which has evenly spaced micro-holes through it—essentially
mother nature’s version of a 2D photonic crystal. Like its
counterpart in a high emission LED, it prevents the fluores-
cent color from being trapped inside the structure and from
being emitted sideways. The scales also have a type of mirror
underneath them to upwardly reflect fluorescent light emitted
downward, working just like Bragg reflectors in high emission
LEDs. Dr. Vukusic contends that the way light is extracted
from the butterfly’s system is more than an analogy; it’s all
but identical in design to the LED.`,
 `Vukusic is quick to point out that the idea of substitut-
ing light for pigments in creating colors isn’t new. At least
since Isaac Newton’s seventeenth-century book Opticks:
or, a Treatise of the Reflexions, Refractions, Inflexions and
Colours of Light, which describes, among other things, how
color is produced in peacock feathers, scientists have believed
pigments aren’t the only things that can produce colors. But
it wasn’t until recently that scientists began learning how to
re-create the same effect using nano-scale particles. Despite
years of research in the field, there appears to be little danger
that Dr. Vukusic and his colleagues will run out of avenues to
explore. Taking into account the fact that tens of thousands of
species employ iridescence—not just butterflies, but beetles,
birds, and fish as well—there’s much work still to be done,
and many discoveries yet to be made.`,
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
 title: 'Dr. Pete Vukusic, Exeter University',
 attribution: 'NATURAL SCIENCE: This passage is adapted from the entry “Dr. Pete Vukusic, Exeter University” from Thirty Contemporary Scientists (© 2007 Beekman and The Rat Publishers).',
 source: 'Line numbers and printed line breaks follow the supplied screenshots. On phones the text reflows and the evidence links retain the original line numbers.',
 sourceLines: lineGroups.flat(),
 lineRanges: lineGroups.map(lines => ({from: lines[0].number, to: lines.at(-1).number})),
 paragraphs: lineGroups.map(lines => lines.map(line => line.text + line.joinAfter).join('')),
};
