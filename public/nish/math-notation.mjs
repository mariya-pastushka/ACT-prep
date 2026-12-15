const mathNamespace = 'http://www.w3.org/1998/Math/MathML';

export function appendMath(node, text) {
  let end = 0;
  for (const { 0: match, 1: whole, 2: top, 3: bottom, index } of text.matchAll(/\b(?:(\d+) )?(\d+)\/(\d+)\b/g)) {
    const fraction = mathElement('mfrac');
    fraction.append(mathElement('mn', top), mathElement('mn', bottom));
    const math = mathElement('math');
    if (whole) {
      const mixed = mathElement('mrow');
      const space = mathElement('mspace');
      space.setAttribute('width', '0.15em');
      mixed.append(mathElement('mn', whole), space, fraction);
      math.append(mixed);
    } else {
      math.append(fraction);
    }
    node.append(text.slice(end, index), math);
    end = index + match.length;
  }
  node.append(text.slice(end));
}

function mathElement(tag, text = '') {
  const node = document.createElementNS(mathNamespace, tag);
  if (text) node.textContent = text;
  return node;
}
