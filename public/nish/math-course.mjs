import { appendMath } from './math-notation.mjs';

function mathUrl() {
  return new URLSearchParams(location.search).get('grade') === '6'
    ? '/nish/practice?grade=6&subject=math' : '/nish/practice?subject=math';
}
const byId = id => document.getElementById(id);

export function showMathCourse({ name, quarters }, lessonId) {
  byId('subject-title').textContent = name;
  document.title = name + ' · НИШ space';

  const lessons = quarters.flatMap(quarter => [...quarter.topics, ...(quarter.unit?.topics ?? [])].flatMap(topic =>
    (topic.lessons ?? []).map((lesson, index) => ({ quarter, topic, lesson, index })),
  )).filter(({ lesson }) => lesson.id);
  const current = lessons.findIndex(({ lesson }) => lesson.id === lessonId);
  if (current !== -1) {
    renderLesson(lessons[current], lessons[current - 1]?.lesson, lessons[current + 1]?.lesson);
    return;
  }

  byId('missing-lesson').hidden = lessonId === null;
  const catalog = byId('math-catalog');
  catalog.append(...quarters.map(renderQuarter));
  catalog.hidden = false;
  if (location.hash.startsWith('#topic-')) {
    byId(location.hash.slice(1))?.scrollIntoView();
  }
}

function renderQuarter({ name, topics, unit }) {
  const section = element('section', '', 'course-quarter');
  section.append(element('h2', name));
  if (!topics.length) {
    section.append(element('p', 'Темы появятся позже.', 'catalog-note'));
    return section;
  }

  const list = element('ol', '', 'course-topics');
  list.start = topics[0].number;
  for (const { number, title, lessons } of topics) {
    const topic = element('li', '', 'course-topic');
    topic.id = 'topic-' + number;
    if (lessons) {
      topic.append(renderTopic(title, lessons));
    } else {
      topic.append(element('strong', title));
    }
    list.append(topic);
  }
  if (topics.every(topic => !topic.lessons)) {
    section.append(element('p', 'Задания появятся позже.', 'catalog-note'));
  }
  section.append(list);
  if (unit) {
    const block = element('section', '', 'course-unit');
    block.id = 'topic-' + unit.id;
    block.append(element('h3', unit.title));
    for (const { number, title, lessons } of unit.topics) {
      const group = renderTopic(number + '. ' + title, lessons, 'h4');
      group.id = 'topic-' + number;
      block.append(group);
    }
    section.append(block);
  }
  return section;
}

function renderTopic(title, lessons, headingTag = 'h3') {
  const content = element('div', '', 'topic-content');
  content.append(element(headingTag, title));
  const list = element('ol', '', 'lesson-links');
  lessons.forEach((lesson, index) => {
    const row = element('li');
    const link = lesson.id ? lessonLink(lesson, lesson.title) : element('span', lesson.title + ' · Скоро', 'planned-lesson');
    link.prepend(element('span', String(index + 1), 'lesson-number'));
    link.firstElementChild.setAttribute('aria-hidden', 'true');
    row.append(link);
    list.append(row);
  });
  content.append(list);
  return content;
}

function renderLesson({ quarter, topic, lesson, index }, previous, next) {
  const { id, title, lecture, examples, quiz, homework, diagram } = lesson;
  document.title = title + ' · НИШ space';
  const heading = byId('subject-title');
  heading.textContent = title;
  heading.parentElement.classList.add('lesson-heading');
  const context = byId('lesson-context');
  context.textContent = 'Математика · ' + quarter.name + ' · Тема ' + topic.number + ' · Подтема ' + (index + 1) + ' из ' + topic.lessons.length;
  context.hidden = false;

  const back = document.querySelector('.nav .outline');
  back.href = mathUrl() + '#topic-' + topic.number;
  back.textContent = 'К курсу математики';

  const lectureBody = byId('lesson-lecture');
  lectureBody.append(...lecture.map(paragraph => mathText('p', paragraph)));
  if (diagram) lectureBody.append(fractionFigure(diagram.rows, diagram.caption));
  if (lesson.animation) lectureBody.append(stepFigure(lesson.animation, lesson.animationBarValues));
  if (lesson.walkthrough) lectureBody.append(decimalFigure(lesson));
  if (id === 'common-denominator') lectureBody.append(fractionFigure([[2, 3], [4, 6]], 'Кусочков стало больше, но закрашенная длина осталась прежней.'));

  byId('lesson-examples').append(...examples.map(({ prompt, steps, level }, index) => {
    const example = element('div', '', 'worked-example');
    if (level) example.append(element('p', level + ' уровень', 'task-level'));
    example.append(mathText('h3', level ? (index + 1) + '. ' + prompt : prompt), stepList(steps));
    return example;
  }));
  if (lesson.previewSolutions) {
    byId('lesson-sections').hidden = false;
    byId('lesson-sections').querySelector('[href="#homework-title"]').hidden = !homework;
    byId('quiz-title').nextElementSibling.textContent = 'Выбери по одному ответу. Решение каждого задания можно открыть до проверки.';
  }
  setupQuiz(quiz, lesson.previewSolutions);
  if (homework) {
    byId('lesson-sections').hidden = false;
    byId('lesson-homework').hidden = false;
    for (const [index, task] of homework.entries()) {
      const card = element('div', '', 'worked-example');
      const solution = element('details');
      solution.append(element('summary', 'Сверить решение'), stepList(task.steps), mathText('p', 'Ответ — ' + task.answer));
      card.append(element('p', task.level + ' уровень', 'task-level'), mathText('h3', (index + 1) + '. ' + task.prompt), solution);
      byId('homework-tasks').append(card);
    }
  }

  for (const nav of document.querySelectorAll('[data-course-navigation]')) {
    if (previous) nav.append(lessonLink(previous, '← Назад · ' + previous.title, 'button outline'));
    if (next) nav.append(lessonLink(next, 'Дальше · ' + next.title + ' →', 'button outline'));
  }

  byId('math-lesson').hidden = false;
}

function decimalFigure({ id, visual: [title, labels, values, caption], walkthrough }) {
  const figure = element('figure', '', 'decimal-figure');
  figure.append(mathText('h3', title));
  if (id === 'decimal-ray') {
    const ray = element('div', '', 'decimal-ray');
    ray.setAttribute('aria-hidden', 'true');
    for (let tick = 0; tick <= 10; tick++) {
      const text = tick === 0 ? '2' : tick === 3 ? '2,3' : tick === 10 ? '3' : '';
      ray.append(element('span', text, tick === 3 ? 'marked' : ''));
    }
    figure.append(ray);
  }
  if (id === 'decimal-multiply-decimal') {
    const grid = element('div', '', 'decimal-grid');
    grid.setAttribute('aria-hidden', 'true');
    for (let cell = 0; cell < 100; cell++) {
      grid.append(element('span', '', cell < 20 && cell % 10 < 3 ? 'marked' : ''));
    }
    figure.append(grid);
  }
  const tiles = element('dl', '', 'decimal-tiles');
  labels.forEach((label, index) => {
    const tile = element('div');
    tile.append(element('dt', label), mathText('dd', values[index]));
    tiles.append(tile);
  });
  figure.append(tiles, mathText('figcaption', caption));

  const example = element('section', '', 'decimal-walkthrough');
  example.append(element('h3', 'Разберём по шагам'), mathText('p', walkthrough.prompt));
  const steps = stepList(walkthrough.steps);
  const button = element('button', 'Открыть первый шаг', 'button outline');
  button.type = 'button';
  const items = [...steps.children];
  items.forEach(item => { item.hidden = true; });
  steps.setAttribute('aria-live', 'polite');
  let shown = 0;
  button.addEventListener('click', () => {
    if (shown === items.length) {
      items.forEach(item => { item.hidden = true; });
      shown = 0;
    } else {
      items[shown++].hidden = false;
    }
    button.textContent = shown === items.length ? 'Свернуть разбор' : shown ? 'Открыть следующий шаг' : 'Открыть первый шаг';
  });
  example.append(steps, button);
  const container = element('div');
  container.append(figure, example);
  return container;
}

function stepFigure(frames, showBarValues = true) {
  const figure = element('figure', '', 'fraction-figure');
  const display = element('div');
  display.setAttribute('aria-live', 'polite');
  const previous = element('button', '← Назад', 'button outline');
  const next = element('button', 'Следующий шаг →', 'button outline');
  previous.type = next.type = 'button';
  const controls = element('div', '', 'quiz-actions');
  controls.append(previous, next);
  figure.append(display, controls);
  const max = Math.max(...frames.flatMap(([, , bars]) => bars.map(([, value]) => value)));
  let index = 0;
  function draw() {
    const [formula, caption, bars] = frames[index];
    display.replaceChildren(element('small', 'Шаг ' + (index + 1) + ' из ' + frames.length), mathText('h3', formula), mathText('p', caption));
    for (const [label, value] of bars) {
      const bar = element('div', '', 'ratio-bar');
      bar.style.width = (100 * value / max) + '%';
      display.append(element('div', showBarValues ? label + ' — ' + value : label), bar);
    }
    previous.disabled = index === 0;
    next.disabled = index === frames.length - 1;
  }
  previous.addEventListener('click', () => { index--; draw(); });
  next.addEventListener('click', () => { index++; draw(); });
  draw();
  return figure;
}

function fractionFigure(rows, caption) {
  const figure = element('figure', '', 'fraction-figure');
  for (const [numerator, denominator] of rows) {
    const row = element('div', '', 'fraction-figure-row');
    const bar = element('div', '', 'fraction-bar');
    bar.setAttribute('aria-hidden', 'true');
    for (let index = 0; index < denominator; index += 1) {
      bar.append(element('span', '', index < numerator ? 'shaded' : ''));
    }
    row.append(mathText('span', numerator + '/' + denominator), bar);
    figure.append(row);
  }
  figure.append(mathText('figcaption', caption));
  return figure;
}

function setupQuiz(quiz, previewSolutions = false) {
  const form = byId('lesson-quiz');
  const check = byId('check-quiz');
  const retry = byId('retry-quiz');
  const result = byId('quiz-result');
  const views = quiz.map((question, index) => renderQuestion(question, index, previewSolutions));
  byId('quiz-questions').append(...views.map(view => view.card));

  form.addEventListener('submit', event => {
    event.preventDefault();
    const answers = new FormData(form);
    let score = 0;
    for (const { name, answer, fields, feedback, feedbackTitle, toggle } of views) {
      const correct = answers.get(name) === answer;
      if (correct) score += 1;
      feedbackTitle.replaceChildren();
      appendMath(feedbackTitle, correct ? 'Верно!' : 'Правильный ответ — ' + answer);
      feedback.dataset.correct = String(correct);
      feedback.hidden = false;
      if (toggle) toggle.hidden = true;
      fields.disabled = true;
    }
    result.textContent = 'Верных ответов — ' + score + ' из ' + quiz.length + '. Решения показаны под заданиями.';
    check.disabled = true;
    retry.hidden = false;
    result.hidden = false;
    result.focus();
  });

  form.addEventListener('reset', () => {
    for (const { fields, feedback, toggle } of views) {
      fields.disabled = false;
      feedback.hidden = true;
      delete feedback.dataset.correct;
      if (toggle) {
        toggle.hidden = false;
        toggle.textContent = 'Показать решение';
        toggle.setAttribute('aria-expanded', 'false');
      }
    }
    result.hidden = true;
    retry.hidden = true;
    check.disabled = false;
    views[0].fields.querySelector('input').focus();
  });
}

function renderQuestion({ prompt, options, answer, steps, level }, index, previewSolutions) {
  const name = 'question-' + index;
  const card = element('div', '', 'quiz-card');
  const fields = element('fieldset');
  const legend = mathText('legend', (index + 1) + '. ' + prompt);
  if (level) legend.prepend(element('span', level + ' уровень', 'task-level'));
  fields.append(legend);
  const choices = element('div', '', 'quiz-choices');
  for (const option of options) {
    const label = element('label');
    const input = element('input');
    input.type = 'radio';
    input.name = name;
    input.value = option;
    input.required = true;
    label.append(input, mathText('span', option));
    choices.append(label);
  }
  fields.append(choices);
  const feedback = element('div', '', 'quiz-feedback');
  const feedbackTitle = element('strong');
  feedback.hidden = true;
  feedback.append(feedbackTitle, stepList(steps));
  card.append(fields);
  let toggle;
  if (previewSolutions) {
    feedback.id = name + '-solution';
    toggle = element('button', 'Показать решение', 'button outline solution-toggle');
    toggle.type = 'button';
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-controls', feedback.id);
    toggle.addEventListener('click', () => {
      feedbackTitle.replaceChildren();
      appendMath(feedbackTitle, 'Ответ — ' + answer);
      feedback.hidden = !feedback.hidden;
      toggle.setAttribute('aria-expanded', String(!feedback.hidden));
      toggle.textContent = feedback.hidden ? 'Показать решение' : 'Скрыть решение';
    });
    card.append(toggle);
  }
  card.append(feedback);
  return { name, answer, card, fields, feedback, feedbackTitle, toggle };
}

function stepList(steps) {
  const list = element('ol', '', 'solution-steps');
  list.append(...steps.map(step => mathText('li', step)));
  return list;
}

function lessonLink({ id }, label, className = '') {
  const link = element('a', label, className);
  link.href = mathUrl() + '&lesson=' + id;
  return link;
}

function element(tag, text = '', className = '') {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function mathText(tag, text) {
  const node = element(tag);
  appendMath(node, text);
  return node;
}
