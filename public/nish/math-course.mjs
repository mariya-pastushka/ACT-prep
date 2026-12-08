const mathUrl = '/nish/practice?subject=math';
const mathNamespace = 'http://www.w3.org/1998/Math/MathML';
const byId = id => document.getElementById(id);

export function showMathCourse({ name, quarters }, lessonId) {
  byId('subject-title').textContent = name;
  document.title = name + ' · НИШ space';

  for (const quarter of quarters) {
    for (const topic of quarter.topics) {
      const index = topic.lessons?.findIndex(lesson => lesson.id === lessonId) ?? -1;
      if (index !== -1) {
        renderLesson(quarter, topic, index);
        return;
      }
    }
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
    const link = lessonLink(lesson, lesson.title);
    link.prepend(element('span', String(index + 1), 'lesson-number'));
    link.firstElementChild.setAttribute('aria-hidden', 'true');
    row.append(link);
    list.append(row);
  });
  content.append(list);
  return content;
}

function renderLesson(quarter, topic, index) {
  const { id, title, lecture, examples, quiz } = topic.lessons[index];
  document.title = title + ' · НИШ space';
  const heading = byId('subject-title');
  heading.textContent = title;
  heading.parentElement.classList.add('lesson-heading');
  const context = byId('lesson-context');
  context.textContent = 'Математика · ' + quarter.name + ' · Тема ' + topic.number + ' · Подтема ' + (index + 1) + ' из ' + topic.lessons.length;
  context.hidden = false;

  const back = document.querySelector('.nav .outline');
  back.href = mathUrl + '#topic-' + topic.number;
  back.textContent = 'К курсу математики';

  const lectureBody = byId('lesson-lecture');
  lectureBody.append(...lecture.map(paragraph => mathText('p', paragraph)));
  if (id === 'common-denominator') lectureBody.append(equivalentFractionsFigure());

  byId('lesson-examples').append(...examples.map(({ prompt, steps }) => {
    const example = element('div', '', 'worked-example');
    example.append(mathText('h3', prompt), stepList(steps));
    return example;
  }));
  setupQuiz(quiz);

  const nav = byId('lesson-nav');
  const previous = topic.lessons[index - 1];
  const next = topic.lessons[index + 1];
  if (previous) nav.append(lessonLink(previous, '← Предыдущая подтема', 'button outline'));
  if (next) nav.append(lessonLink(next, 'Следующая подтема →', 'button outline'));

  byId('math-lesson').hidden = false;
}

function equivalentFractionsFigure() {
  const figure = element('figure', '', 'fraction-figure');
  for (const [numerator, denominator] of [[2, 3], [4, 6]]) {
    const row = element('div', '', 'fraction-figure-row');
    const bar = element('div', '', 'fraction-bar');
    bar.setAttribute('aria-hidden', 'true');
    for (let index = 0; index < denominator; index += 1) {
      bar.append(element('span', '', index < numerator ? 'shaded' : ''));
    }
    row.append(mathText('span', numerator + '/' + denominator), bar);
    figure.append(row);
  }
  figure.append(element('figcaption', 'Кусочков стало больше, но закрашенная длина осталась прежней.'));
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

function renderQuestion({ prompt, options, answer, steps }, index) {
  const name = 'question-' + index;
  const card = element('div', '', 'quiz-card');
  const fields = element('fieldset');
  fields.append(mathText('legend', (index + 1) + '. ' + prompt));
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
  link.href = mathUrl + '&lesson=' + id;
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

function appendMath(node, text) {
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
