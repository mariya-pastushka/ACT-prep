import { logicLevels } from './logic-questions.mjs';
import { appendMath } from './math-notation.mjs';

const choices = {
  A: 'Значение в A больше',
  B: 'Значение в B больше',
  C: 'Значения равны',
  D: 'Данных для сравнения мало',
};
const secondsPerQuestion = 30;

export function showLogicTrial(subject) {
  const byId = id => document.getElementById(id);
  const setup = byId('logic-setup');
  const playing = byId('logic-playing');
  const finished = byId('logic-finished');
  const settings = byId('logic-settings');
  const form = byId('logic-answer-form');
  const position = byId('logic-position');
  const timer = byId('logic-timer');
  const timeStatus = byId('logic-time-status');
  const answers = byId('logic-answers');
  const next = byId('logic-next');
  const responses = [];
  let questions = [];
  let timed = false;
  let selected = null;
  let deadline = null;
  let interval;

  document.title = subject + ' · Пробный тест · НИШ space';
  byId('subject-title').textContent = subject;
  const context = byId('lesson-context');
  context.textContent = 'Пробный тест · Количественные характеристики';
  context.hidden = false;

  for (const [level, { title, questions }] of Object.entries(logicLevels)) {
    const option = radioOption('level', level, title + ' · ' + questions.length + ' заданий');
    option.firstElementChild.defaultChecked = level === 'easy';
    byId('logic-levels').append(option);
  }
  for (const [key, label] of Object.entries(choices)) {
    byId('logic-choices').append(radioOption('choice', key, label, key));
  }
  byId('logic-trial').hidden = false;

  settings.addEventListener('submit', event => {
    event.preventDefault();
    const options = new FormData(settings);
    questions = logicLevels[options.get('level')].questions;
    timed = options.has('timed');
    responses.length = 0;
    setup.hidden = true;
    playing.hidden = false;
    showQuestion();
  });

  answers.addEventListener('change', event => {
    if (checkDeadline()) {
      event.target.checked = false;
      if (selected) form.elements.namedItem('choice').value = selected;
      return;
    }
    selected = event.target.value;
    updateButton();
  });

  form.addEventListener('submit', event => {
    event.preventDefault();
    if (checkDeadline()) return;
    stopTimer();
    responses.push(selected);
    if (responses.length === questions.length) {
      showResult();
    } else {
      showQuestion();
    }
  });

  byId('logic-restart').addEventListener('click', () => {
    finished.hidden = true;
    setup.hidden = false;
    byId('logic-setup-title').focus();
  });

  function showQuestion() {
    const index = responses.length;
    form.reset();
    selected = null;
    answers.disabled = false;
    timeStatus.textContent = '';
    position.textContent = 'Задание ' + (index + 1) + ' из ' + questions.length;
    byId('logic-problem').replaceChildren(problemView(questions[index]));
    timer.hidden = !timed;
    if (timed) {
      deadline = performance.now() + secondsPerQuestion * 1000;
      checkDeadline();
      interval = setInterval(checkDeadline, 150);
    }
    updateButton();
    position.focus();
  }

  function updateButton() {
    if (responses.length === questions.length - 1) {
      next.textContent = 'Завершить тест';
    } else {
      next.textContent = selected || answers.disabled ? 'Дальше' : 'Пропустить задание';
    }
  }

  function checkDeadline() {
    if (deadline === null) return false;
    const remaining = Math.max(0, Math.ceil((deadline - performance.now()) / 1000));
    const label = remaining + ' с';
    if (timer.textContent !== label) timer.textContent = label;
    timer.classList.toggle('logic-timer-urgent', remaining <= 5);
    if (remaining > 0) return false;

    stopTimer();
    const moveFocus = answers.contains(document.activeElement);
    answers.disabled = true;
    timeStatus.textContent = selected ? 'Время вышло. Ответ сохранён.' : 'Время вышло. Задание пропущено.';
    updateButton();
    if (moveFocus) next.focus();
    return true;
  }

  function stopTimer() {
    clearInterval(interval);
    deadline = null;
  }

  function showResult() {
    playing.hidden = true;
    const correct = questions.filter(({ answer }, index) => answer === responses[index]).length;
    const skipped = responses.filter(answer => answer === null).length;
    const incorrect = questions.length - correct - skipped;
    byId('logic-score').textContent = 'Верных ответов — ' + correct + ' из ' + questions.length
      + '. Ошибок — ' + incorrect + '. Пропусков — ' + skipped + '.';
    byId('logic-review').replaceChildren(...questions.map((question, index) => reviewItem(question, responses[index])));
    finished.hidden = false;
    byId('logic-result-title').focus();
  }
}

function radioOption(name, value, label, key = '') {
  const input = element('input');
  input.type = 'radio';
  input.name = name;
  input.value = value;
  const option = element('label');
  option.append(input);
  if (key) option.append(element('strong', key));
  option.append(element('span', label));
  return option;
}

function problemView({ a, b, condition }) {
  const problem = element('div', '', 'logic-problem');
  if (condition) {
    const prompt = element('p');
    appendMath(prompt, condition);
    problem.append(prompt);
  }

  const table = element('table', '', 'logic-columns');
  const headers = table.createTHead().insertRow();
  const values = table.createTBody().insertRow();
  for (const [label, quantity] of [['A', a], ['B', b]]) {
    const header = element('th', 'Колонка ' + label);
    header.scope = 'col';
    headers.append(header);
    appendMath(values.insertCell(), quantity);
  }
  problem.append(table);
  return problem;
}

function reviewItem(question, selected) {
  const item = element('li');
  const details = element('details');
  const status = selected === null ? 'Пропущено' : selected === question.answer ? 'Верно' : 'Ошибка';
  details.append(element('summary', status + ' · Верный ответ ' + question.answer), problemView(question));
  const answer = selected === null ? 'Без ответа' : selected + ' — ' + choices[selected];
  details.append(element('p', 'Твой ответ — ' + answer));
  const explanation = element('p');
  appendMath(explanation, question.solution);
  details.append(explanation);
  item.append(details);
  return item;
}

function element(tag, text = '', className = '') {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}
