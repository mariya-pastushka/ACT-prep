const practiceSets = new Map([
  ['cross-text-connections', { title: 'Cross-Text Connections', load: () => import('./cross-text-questions.js') }],
  ['text-structure-purpose', { title: 'Text Structure and Purpose', load: () => import('./text-structure-questions.js') }],
  ['words-in-context', { title: 'Words in Context', load: () => import('./words-in-context-questions.js') }],
  ['transitions', { title: 'Transitions', load: () => import('./transitions-questions.js') }],
  ['lines-angles-triangles', { title: 'Lines, angles, and triangles', isMath: true, load: () => import('./lines-angles-questions.js') }],
  ['equivalent-expressions', { title: 'Equivalent expressions', isMath: true, load: () => import('./equivalent-expressions-questions.js') }],
  ['nonlinear-equations', { title: 'Nonlinear equations in one variable and systems of equations', isMath: true, load: () => import('./nonlinear-equations-questions.js') }],
  ['nonlinear-functions', { title: 'Nonlinear functions', isMath: true, load: () => import('./nonlinear-functions-questions.js') }],
  ['linear-equations-one-variable', { title: 'Linear equations in one variable', isMath: true, load: () => import('./linear-equations-one-variable-questions.js') }],
  ['linear-equations-two-variables', { title: 'Linear equations in two variables', isMath: true, load: () => import('./linear-equations-two-variables-questions.js') }],
  ['linear-functions', { title: 'Linear functions', isMath: true, load: () => import('./linear-functions-questions.js') }],
  ['linear-inequalities', { title: 'Linear inequalities in one or two variables', isMath: true, load: () => import('./linear-inequalities-questions.js') }],
  ['systems-of-linear-equations', { title: 'Systems of two linear equations in two variables', isMath: true, load: () => import('./systems-of-linear-equations-questions.js') }],
  ['area-and-volume', { title: 'Area and volume', isMath: true, load: () => import('./area-and-volume-questions.js') }],
  ['evaluating-statistical-claims', { title: 'Evaluating statistical claims: observational studies and experiments', isMath: true, load: () => import('./evaluating-statistical-claims-questions.js') }],
]);
const requestedSet = new URLSearchParams(window.location.search).get('set');
const setName = practiceSets.has(requestedSet) ? requestedSet : 'cross-text-connections';
const practiceSet = practiceSets.get(setName);
const { questions, totalQuestions } = await practiceSet.load();
const isMath = Boolean(practiceSet.isMath);

const letters = ['A', 'B', 'C', 'D'];
const questionsById = new Map(questions.map((question) => [question.id, question]));
const storageKey = `sat:mockingjay:${setName}:v1`;
const ui = Object.fromEntries(Array.from(document.querySelectorAll('[id]'), (element) => [element.id, element]));
document.title = `${practiceSet.title} — SAT space`;
ui['practice-title'].textContent = practiceSet.title;
if (isMath) {
  ui['practice-return'].textContent = 'Mockingjay / Math';
  ui['question-support'].append(ui['reading-support']);
}
const state = { current: questions[0].id, responses: {}, elapsed: 0, paused: false, hideClock: false };
try {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  if (saved && typeof saved === 'object') Object.assign(state, saved);
} catch {}
if (!questionsById.has(state.current)) state.current = questions[0].id;
state.responses ??= {};

const more = document.querySelector('.practice-more');
let clockStart = state.paused || document.hidden ? null : performance.now();
let eliminateMode = false;
let selection;
let choiceControls = [];

const question = () => questionsById.get(state.current);
const response = () => state.responses[state.current] ??= {};
const isNumeric = (item) => typeof item.answer === 'number';

function readNumber(value) {
  const normalized = String(value ?? '').trim().replace(/^−/, '-');
  if (/^-?(?:\d+(?:\.\d*)?|\.\d+)$/.test(normalized)) {
    const number = Number(normalized);
    return Number.isFinite(number) ? number : undefined;
  }
  const fraction = /^(-?\d+)\/(\d+)$/.exec(normalized);
  if (!fraction || Number(fraction[2]) === 0) return undefined;
  const number = Number(fraction[1]) / Number(fraction[2]);
  return Number.isFinite(number) ? number : undefined;
}

function hasAnswer(item, work) {
  return isNumeric(item) ? readNumber(work?.selected) !== undefined : letters.includes(work?.selected);
}

function isCorrect(item, work) {
  if (!isNumeric(item)) return work?.selected === item.answer;
  const value = readNumber(work?.selected);
  return value === item.answer || Boolean(item.decimalAnswers?.includes(value));
}

function elapsedMilliseconds() {
  return state.elapsed + (clockStart === null ? 0 : performance.now() - clockStart);
}

function save() {
  try {
    localStorage.setItem(storageKey, JSON.stringify({ ...state, elapsed: elapsedMilliseconds() }));
  } catch {}
}

function syncClock() {
  const seconds = Math.floor(elapsedMilliseconds() / 1000);
  ui.elapsed.textContent = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
  ui.elapsed.hidden = state.hideClock;
  ui['clock-visibility'].textContent = state.hideClock ? 'Show timer' : 'Hide timer';
  ui['pause-clock'].textContent = state.paused ? 'Resume timer' : 'Pause timer';
}

function syncRunningState() {
  state.elapsed = elapsedMilliseconds();
  clockStart = state.paused || document.hidden ? null : performance.now();
  syncClock();
  save();
}

function element(tag, content, className) {
  const node = document.createElement(tag);
  if (content !== undefined) node.textContent = content;
  if (className) node.className = className;
  return node;
}

function renderPassages() {
  ui.passages.replaceChildren();
  question().texts?.forEach((text, index) => {
    const article = element('article', undefined, 'practice-passage');
    const content = element('p');
    content.dataset.passage = index;
    let position = 0;
    for (const [start, end] of response().highlights?.[index] ?? []) {
      content.append(text.slice(position, start), element('mark', text.slice(start, end)));
      position = end;
    }
    content.append(text.slice(position));
    article.append(element('h2', question().texts.length === 1 ? 'Passage' : `Text ${index + 1}`), content);
    ui.passages.append(article);
  });
}

function renderContent(node, content) {
  node.replaceChildren();
  for (const part of Array.isArray(content) ? content : [content]) {
    if (typeof part === 'string') node.append(part);
    else node.insertAdjacentHTML('beforeend', part.math);
  }
  return node;
}

function renderQuestionContext(data) {
  const context = ui['question-context'];
  context.replaceChildren();
  context.hidden = !data;
  if (!data) return;

  const intro = element('p', data.text);
  intro.id = 'question-context-text';
  intro.tabIndex = -1;
  const table = element('table');
  table.setAttribute('aria-labelledby', intro.id);
  const header = table.createTHead().insertRow();
  for (const label of data.columns) {
    const cell = element('th', label);
    cell.scope = 'col';
    header.append(cell);
  }
  const body = table.createTBody();
  for (const values of data.rows) {
    const row = body.insertRow();
    for (const value of values) row.append(element('td', String(value).replace('-', '−')));
  }
  context.append(intro, table);
}

function renderReadingSupport() {
  const { vocabulary, translation } = question();
  ui['vocabulary-panel'].open = false;
  ui['translation-panel'].open = false;
  ui['vocabulary-panel'].hidden = !vocabulary?.length;
  ui['translation-panel'].hidden = !translation?.length;
  ui['reading-support'].hidden = ui['vocabulary-panel'].hidden && ui['translation-panel'].hidden;

  const terms = (vocabulary ?? []).map(([term, part, meaning]) => {
    const row = element('div');
    const word = element('dt', term);
    word.lang = 'en';
    row.append(word, element('dd', part, 'practice-part-of-speech'), element('dd', meaning));
    return row;
  });
  ui.vocabulary.replaceChildren(...terms);
  ui.translation.replaceChildren(...(translation ?? []).map((paragraph) => renderContent(element('p'), paragraph)));
}

function captureSelection() {
  const selected = window.getSelection();
  if (!selected?.rangeCount || selected.isCollapsed) return;
  const range = selected.getRangeAt(0);
  const passageOf = (node) => (node.nodeType === Node.TEXT_NODE ? node.parentElement : node).closest?.('[data-passage]');
  const passage = passageOf(range.startContainer);
  if (!passage || passage !== passageOf(range.endContainer)) {
    selection = undefined;
    return;
  }
  const prefix = document.createRange();
  prefix.selectNodeContents(passage);
  prefix.setEnd(range.startContainer, range.startOffset);
  const start = prefix.toString().length;
  selection = { index: Number(passage.dataset.passage), start, end: start + range.toString().length };
}

function highlightSelection() {
  captureSelection();
  if (!selection) {
    ui['highlight-status'].textContent = 'Select a phrase within one passage first.';
    return;
  }
  const { index, start, end } = selection;
  const highlights = response().highlights ??= {};
  const sorted = [...(highlights[index] ?? []), [start, end]].sort((first, second) => first[0] - second[0]);
  const merged = [];
  for (const range of sorted) {
    const last = merged.at(-1);
    if (last && range[0] <= last[1]) last[1] = Math.max(last[1], range[1]);
    else merged.push([...range]);
  }
  highlights[index] = merged;
  selection = undefined;
  window.getSelection()?.removeAllRanges();
  renderPassages();
  ui['highlight-status'].textContent = 'Blue highlight saved.';
  save();
}

function choiceText(choice) {
  const text = element('span', undefined, 'practice-choice-text');
  if (typeof choice === 'string') {
    text.textContent = choice;
    return text;
  }
  if (Array.isArray(choice) || choice.math) return renderContent(text, choice);
  const mathNode = (tag) => document.createElementNS('http://www.w3.org/1998/Math/MathML', tag);
  const math = mathNode('math');
  const fraction = mathNode('mfrac');
  for (const value of [choice.numerator, choice.denominator]) {
    const number = mathNode('mn');
    number.textContent = value;
    fraction.append(number);
  }
  math.append(fraction);
  text.append(math);
  return text;
}

function updateReference() {
  const visible = Boolean(question().texts?.length) || isNumeric(question()) || !ui['notes-panel'].hidden;
  ui['practice-reference'].hidden = !visible;
  ui['practice-reference'].parentElement.classList.toggle('practice-layout-single', !visible);
}

function renderChoices() {
  const numeric = isNumeric(question());
  ui.choices.hidden = numeric;
  ui['number-response'].hidden = !numeric;
  ui['number-directions'].hidden = !numeric;
  ui.eliminate.hidden = numeric;
  ui.highlight.hidden = isMath;
  ui['clear-highlights'].hidden = isMath;
  ui['highlight-status'].hidden = isMath;
  ui['number-answer'].value = numeric ? response().selected ?? '' : '';
  updateReference();
  choiceControls = (question().choices ?? []).map((choice, index) => {
    const letter = letters[index];
    const row = element('div', undefined, 'practice-choice-row');
    const label = element('label', undefined, 'practice-choice');
    const input = element('input');
    input.type = 'radio';
    input.name = 'practice-answer';
    input.value = letter;
    input.addEventListener('change', () => choose(letter));
    label.append(input, element('span', letter, 'practice-letter'), choiceText(choice));
    const remove = element('button', `Cross out ${letter}`, 'practice-control practice-cross');
    remove.type = 'button';
    remove.addEventListener('click', () => toggleCrossed(letter));
    row.append(label, remove);
    return { letter, row, input, remove };
  });
  ui.choices.replaceChildren(...choiceControls.map(({ row }) => row));
}

function updateAnswerControls() {
  const work = response();
  const item = question();
  const { selected, checked, crossed = [], flagged } = work;
  const correct = isCorrect(item, work);
  for (const { letter, row, input, remove } of choiceControls) {
    input.checked = selected === letter;
    input.disabled = Boolean(checked) || crossed.includes(letter);
    row.classList.toggle('is-selected', selected === letter);
    row.classList.toggle('is-correct', Boolean(checked) && letter === question().answer);
    row.classList.toggle('is-missed', Boolean(checked) && selected === letter && selected !== question().answer);
    row.classList.toggle('is-crossed', crossed.includes(letter));
    remove.hidden = !eliminateMode || Boolean(checked);
    remove.textContent = `${crossed.includes(letter) ? 'Restore' : 'Cross out'} ${letter}`;
  }
  ui['number-answer'].disabled = Boolean(checked);
  if (isNumeric(item)) {
    ui['number-preview'].textContent = !selected ? '—' : hasAnswer(item, work) ? selected : 'Enter a valid number.';
  }
  ui.check.disabled = !hasAnswer(item, work) || Boolean(checked);
  ui.review.setAttribute('aria-pressed', String(Boolean(flagged)));
  ui.eliminate.setAttribute('aria-pressed', String(eliminateMode));
  ui.eliminate.disabled = Boolean(checked);
  ui.feedback.textContent = !checked ? '' : correct
    ? 'Correct.'
    : `Incorrect. Correct answer: ${item.answerLabel ?? item.answer}.`;
  ui.feedback.dataset.result = !checked ? '' : correct ? 'correct' : 'missed';
}

function choose(letter) {
  const work = response();
  if (isNumeric(question()) || work.checked || work.crossed?.includes(letter)) return;
  work.selected = letter;
  updateAnswerControls();
  save();
}

function toggleCrossed(letter) {
  const work = response();
  if (work.checked) return;
  const crossed = new Set(work.crossed);
  if (crossed.has(letter)) crossed.delete(letter);
  else {
    crossed.add(letter);
    if (work.selected === letter) delete work.selected;
  }
  work.crossed = [...crossed];
  updateAnswerControls();
  save();
}

function checkAnswer() {
  if (!hasAnswer(question(), response()) || response().checked) return;
  response().checked = true;
  updateAnswerControls();
  save();
}

function toggleFlag() {
  response().flagged = !response().flagged;
  updateAnswerControls();
  save();
}

function renderExplanation() {
  const { answer, answerLabel = answer, strategy, explanations, steps, figure } = question();
  const heading = element('h3', `Разбор · правильный ответ ${answerLabel}`);
  heading.id = 'explanation-title';
  if (steps) {
    const list = element('ol', undefined, 'math-steps');
    for (const { text, formula } of steps) {
      const item = element('li');
      item.append(element('p', text));
      if (formula) {
        const line = element('div', undefined, 'math-formula');
        if (formula.startsWith('<math ')) line.innerHTML = formula;
        else line.textContent = formula;
        item.append(line);
      }
      list.append(item);
    }
    ui.explanation.replaceChildren(heading, element('p', strategy));
    if (figure) {
      const drawing = element('figure', undefined, 'math-figure');
      const image = element('img');
      image.src = `/sat/${figure.file}`;
      image.alt = figure.alt;
      drawing.append(image, element('figcaption', figure.caption));
      ui.explanation.append(drawing);
    }
    ui.explanation.append(list);
    return;
  }
  const list = element('ul');
  explanations.forEach((text, index) => {
    const item = element('li');
    item.append(element('strong', letters[index]), element('span', text));
    if (letters[index] === answer) item.className = 'is-correct';
    list.append(item);
  });
  ui.explanation.replaceChildren(heading, element('p', strategy), list);
}

function renderQuestion() {
  eliminateMode = false;
  selection = undefined;
  ui.number.textContent = state.current;
  const { difficulty } = question();
  ui.difficulty.textContent = difficulty ?? '';
  ui.difficulty.hidden = !difficulty;
  renderQuestionContext(question().table);
  renderContent(ui.prompt, question().prompt);
  ui['question-notes'].value = response().notes ?? '';
  ui['highlight-status'].textContent = 'Select text in either passage to highlight it in blue.';
  ui.explanation.hidden = true;
  ui.explain.setAttribute('aria-expanded', 'false');
  ui.map.textContent = `Question ${state.current} of ${totalQuestions}`;
  const index = questions.indexOf(question());
  ui.previous.disabled = index === 0;
  ui.next.textContent = index === questions.length - 1 ? 'Results' : 'Next';
  renderPassages();
  renderReadingSupport();
  renderChoices();
  updateAnswerControls();
  renderExplanation();
}

function goTo(id) {
  if (!questionsById.has(id)) return;
  state.current = id;
  renderQuestion();
  save();
  const questionStart = ui['question-context'].querySelector('p') ?? ui.prompt;
  questionStart.focus({ preventScroll: true });
  window.scrollTo(0, 0);
}

function showMap() {
  more.open = false;
  ui['map-availability'].textContent = `${questions.length} of ${totalQuestions} questions available.`;
  const cells = [];
  for (let id = 1; id <= totalQuestions; id += 1) {
    const available = questionsById.get(id);
    const work = state.responses[id];
    const status = !available ? 'Coming later' : work?.checked
      ? isCorrect(available, work) ? 'Correct' : 'Missed'
      : hasAnswer(available, work) ? 'Selected' : 'Unanswered';
    const cell = element('button', id, 'practice-map-cell');
    cell.type = 'button';
    cell.disabled = !available;
    if (status === 'Selected') cell.classList.add('is-answered');
    if (status === 'Correct') cell.classList.add('is-correct');
    if (status === 'Missed') cell.classList.add('is-missed');
    if (work?.flagged) cell.classList.add('is-review');
    if (id === state.current) cell.setAttribute('aria-current', 'true');
    cell.setAttribute('aria-label', `Question ${id}: ${status}${work?.flagged ? ', for review' : ''}`);
    cell.addEventListener('click', () => {
      ui['question-map'].close();
      goTo(id);
    });
    cells.push(cell);
  }
  ui['question-grid'].replaceChildren(...cells);
  ui['question-map'].showModal();
}

function showResults({ finish = false } = {}) {
  more.open = false;
  let answered = 0;
  let correct = 0;
  for (const item of questions) {
    const work = state.responses[item.id];
    if (!hasAnswer(item, work)) continue;
    answered += 1;
    if (isCorrect(item, work)) correct += 1;
    if (finish) work.checked = true;
  }
  if (finish) {
    state.paused = true;
    syncRunningState();
    updateAnswerControls();
  }
  ui['result-summary'].textContent = `${correct} correct · ${answered} answered · ${questions.length - answered} unanswered across ${questions.length} available questions.`;
  ui['result-dialog'].showModal();
}

function move(offset) {
  const target = questions[questions.indexOf(question()) + offset];
  if (target) goTo(target.id);
}

ui.previous.addEventListener('click', () => move(-1));
ui.next.addEventListener('click', () => {
  if (question() === questions.at(-1)) showResults();
  else move(1);
});
ui.check.addEventListener('click', checkAnswer);
ui['number-answer'].addEventListener('input', () => {
  response().selected = ui['number-answer'].value;
  updateAnswerControls();
  save();
});
ui['number-answer'].addEventListener('keydown', (event) => {
  if (event.key === 'Enter') checkAnswer();
});
ui.review.addEventListener('click', toggleFlag);
ui.eliminate.addEventListener('click', () => {
  eliminateMode = !eliminateMode;
  updateAnswerControls();
});
ui.explain.addEventListener('click', () => {
  ui.explanation.hidden = !ui.explanation.hidden;
  ui.explain.setAttribute('aria-expanded', String(!ui.explanation.hidden));
});
ui.map.addEventListener('click', showMap);
ui.jump.addEventListener('click', showMap);
ui.results.addEventListener('click', () => showResults({ finish: true }));
ui['review-results'].addEventListener('click', () => ui['result-dialog'].close());
ui['toggle-notes'].addEventListener('click', () => {
  ui['notes-panel'].hidden = !ui['notes-panel'].hidden;
  ui['toggle-notes'].setAttribute('aria-expanded', String(!ui['notes-panel'].hidden));
  updateReference();
});
ui.highlight.addEventListener('pointerdown', captureSelection);
ui.highlight.addEventListener('click', highlightSelection);
ui['clear-highlights'].addEventListener('click', () => {
  delete response().highlights;
  selection = undefined;
  window.getSelection()?.removeAllRanges();
  renderPassages();
  ui['highlight-status'].textContent = 'Highlights cleared for this question.';
  save();
});
ui['question-notes'].addEventListener('input', () => {
  response().notes = ui['question-notes'].value;
  save();
});
ui['clock-visibility'].addEventListener('click', () => {
  state.hideClock = !state.hideClock;
  syncClock();
  save();
});
ui['pause-clock'].addEventListener('click', () => {
  state.paused = !state.paused;
  more.open = false;
  syncRunningState();
});
document.addEventListener('selectionchange', captureSelection);
document.addEventListener('visibilitychange', syncRunningState);
window.addEventListener('pagehide', save);
document.addEventListener('keydown', (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey || more.open || ui['question-map'].open ||
      ui['result-dialog'].open || event.target.closest('input, textarea, button, a, summary, [contenteditable]')) return;
  const shortcuts = {
    1: () => choose('A'), 2: () => choose('B'), 3: () => choose('C'), 4: () => choose('D'),
    Enter: checkAnswer, ArrowLeft: () => move(-1), ArrowRight: () => move(1), m: toggleFlag,
  };
  const action = shortcuts[event.key];
  if (!action) return;
  event.preventDefault();
  action();
});
setInterval(syncClock, 250);
renderQuestion();
syncClock();
