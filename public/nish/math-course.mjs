import { appendMath } from './math-notation.mjs';

function mathUrl() {
  return new URLSearchParams(location.search).get('grade') === '6'
    ? '/nish/practice?grade=6&subject=math' : '/nish/practice?subject=math';
}
const byId = id => document.getElementById(id);

export function showMathCourse({ name, quarters }, lessonId) {
  byId('subject-title').textContent = name;
  document.title = name + ' · НИШ space';

  const lessons = quarters.flatMap(quarter => quarter.topics.flatMap(topic =>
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

function renderQuarter({ name, topics }) {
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
  return section;
}

function renderTopic(title, lessons) {
  const content = element('div', '', 'topic-content');
  content.append(element('h3', title));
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
  if (lesson.animation) lectureBody.append(stepFigure(lesson.animation));
  if (id === 'common-denominator') lectureBody.append(fractionFigure([[2, 3], [4, 6]], 'Кусочков стало больше, но закрашенная длина осталась прежней.'));

  byId('lesson-examples').append(...examples.map(({ prompt, steps, level }, index) => {
    const example = element('div', '', 'worked-example');
    if (level) example.append(element('p', level + ' уровень', 'task-level'));
    example.append(mathText('h3', level ? (index + 1) + '. ' + prompt : prompt), stepList(steps));
    return example;
  }));
  setupQuiz(quiz);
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

function stepFigure(frames) {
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
      display.append(element('div', label + ' — ' + value), bar);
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

function setupQuiz(quiz) {
  const form = byId('lesson-quiz');
  const check = byId('check-quiz');
  const retry = byId('retry-quiz');
  const result = byId('quiz-result');
  const views = quiz.map(renderQuestion);
  byId('quiz-questions').append(...views.map(view => view.card));

  form.addEventListener('submit', event => {
    event.preventDefault();
    const answers = new FormData(form);
    let score = 0;
    for (const { name, answer, fields, feedback, feedbackTitle } of views) {
      const correct = answers.get(name) === answer;
      if (correct) score += 1;
      feedbackTitle.replaceChildren();
      appendMath(feedbackTitle, correct ? 'Верно!' : 'Правильный ответ — ' + answer);
      feedback.dataset.correct = String(correct);
      feedback.hidden = false;
      fields.disabled = true;
    }
    result.textContent = 'Верных ответов — ' + score + ' из ' + quiz.length + '. Решения показаны под заданиями.';
    check.disabled = true;
    retry.hidden = false;
    result.hidden = false;
    result.focus();
  });

  form.addEventListener('reset', () => {
    for (const { fields, feedback } of views) {
      fields.disabled = false;
      feedback.hidden = true;
    }
    result.hidden = true;
    retry.hidden = true;
    check.disabled = false;
    views[0].fields.querySelector('input').focus();
  });
}

function renderQuestion({ prompt, options, answer, steps, level }, index) {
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
  card.append(fields, feedback);
  return { name, answer, card, fields, feedback, feedbackTitle };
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
