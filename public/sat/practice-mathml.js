function symbols(text) {
  return (text.match(/\d+(?:\.\d+)?|[^\s]/gu) ?? []).map((token) => {
    const tag = /^\d/.test(token) ? 'mn' : /^[a-z]$/i.test(token) ? 'mi' : 'mo';
    const value = token === '<' ? '&lt;' : token === '>' ? '&gt;' : token;
    return `<${tag}>${value}</${tag}>`;
  }).join('');
}

const row = (content) => `<mrow>${content}</mrow>`;
const frac = (top, bottom) => `<mfrac>${row(top)}${row(bottom)}</mfrac>`;
const sup = (base, exponent) => `<msup>${row(base)}${row(exponent)}</msup>`;
const pow = (base, exponent) => sup(symbols(base), symbols(exponent));
const root = (content) => `<msqrt>${row(content)}</msqrt>`;
const cubeRoot = (content) => `<mroot>${row(content)}<mn>3</mn></mroot>`;

function expr(pieces, ...parts) {
  return pieces.map((piece, index) => symbols(piece) + (parts[index] ?? '')).join('');
}

const math = (content) => ({ math: `<math xmlns="http://www.w3.org/1998/Math/MathML">${row(content)}</math>` });
const m = (pieces, ...parts) => math(expr(pieces, ...parts));
const equation = (pieces, ...parts) => m(pieces, ...parts).math;

export { symbols, frac, sup, pow, root, cubeRoot, expr, math, m, equation };
