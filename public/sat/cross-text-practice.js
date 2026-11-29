const isTransitions = new URLSearchParams(window.location.search).get('set') === 'transitions';
const setName = isTransitions ? 'transitions' : 'cross-text-connections';
const { questions, totalQuestions } = isTransitions
  ? await import('./transitions-questions.js')
  : await import('./cross-text-questions.js');

const letters = ['A', 'B', 'C', 'D'];
const questionsById = new Map(questions.map((question) => [question.id, question]));
const storageKey = `sat:mockingjay:${setName}:v1`;
const ui = Object.fromEntries(Array.from(document.querySelectorAll('[id]'), (element) => [element.id, element]));
if (isTransitions) {
  document.title = 'Transitions — SAT space';
  ui['practice-title'].textContent = 'Transitions';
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
  question().texts.forEach((text, index) => {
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

function renderChoices() {
  choiceControls = question().choices.map((choice, index) => {
    const letter = letters[index];
    const row = element('div', undefined, 'practice-choice-row');
    const label = element('label', undefined, 'practice-choice');
    const input = element('input');
    input.type = 'radio';
    input.name = 'practice-answer';
    input.value = letter;
    input.addEventListener('change', () => choose(letter));
    label.append(input, element('span', letter, 'practice-letter'), element('span', choice, 'practice-choice-text'));
    const remove = element('button', `Cross out ${letter}`, 'practice-control practice-cross');
    remove.type = 'button';
    remove.addEventListener('click', () => toggleCrossed(letter));
    row.append(label, remove);
    return { letter, row, input, remove };
  });
  ui.choices.replaceChildren(...choiceControls.map(({ row }) => row));
}

function updateAnswerControls() {
  const { selected, checked, crossed = [], flagged } = response();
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
  ui.check.disabled = !selected || Boolean(checked);
  ui.review.setAttribute('aria-pressed', String(Boolean(flagged)));
  ui.eliminate.setAttribute('aria-pressed', String(eliminateMode));
  ui.eliminate.disabled = Boolean(checked);
  ui.feedback.textContent = !checked ? '' : selected === question().answer
    ? 'Correct.'
    : `Incorrect. Correct answer: ${question().answer}.`;
  ui.feedback.dataset.result = !checked ? '' : selected === question().answer ? 'correct' : 'missed';
}

function choose(letter) {
  const work = response();
  if (work.checked || work.crossed?.includes(letter)) return;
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
  if (!response().selected || response().checked) return;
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
  const { answer, strategy, explanations } = question();
  const heading = element('h3', `Разбор · правильный ответ ${answer}`);
  heading.id = 'explanation-title';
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
  ui.difficulty.textContent = question().difficulty;
  ui.prompt.textContent = question().prompt;
  ui['question-notes'].value = response().notes ?? '';
  ui['highlight-status'].textContent = 'Select text in either passage to highlight it in blue.';
  ui.explanation.hidden = true;
  ui.explain.setAttribute('aria-expanded', 'false');
  ui.map.textContent = `Question ${state.current} of ${totalQuestions}`;
  const index = questions.indexOf(question());
  ui.previous.disabled = index === 0;
  ui.next.textContent = index === questions.length - 1 ? 'Results' : 'Next';
  renderPassages();
  renderChoices();
  updateAnswerControls();
  renderExplanation();
}

function goTo(id) {
  if (!questionsById.has(id)) return;
  state.current = id;
  renderQuestion();
  save();
  ui.prompt.focus({ preventScroll: true });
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
      ? work.selected === available.answer ? 'Correct' : 'Missed'
      : work?.selected ? 'Selected' : 'Unanswered';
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
  for (const { id, answer } of questions) {
    const work = state.responses[id];
    if (!work?.selected) continue;
    answered += 1;
    if (work.selected === answer) correct += 1;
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
