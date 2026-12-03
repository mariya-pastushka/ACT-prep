import { modules } from './modules.mjs';

const subject = new URLSearchParams(location.search).get('subject');
if (Object.hasOwn(modules, subject)) {
  showModule(modules[subject]);
} else {
  document.querySelector('#missing-module').hidden = false;
}

function showModule({ name, topic, questions }) {
  const main = document.querySelector('#main');
  const heading = main.querySelector('#subject-title');
  const form = main.querySelector('#module-form');
  const list = form.querySelector('#questions');
  const submit = form.querySelector('button[type="submit"]');
  const retry = form.querySelector('button[type="reset"]');
  const result = form.querySelector('#module-result');
  const questionViews = questions.map(renderQuestion);

  document.title = name + ' · НИШ space';
  heading.textContent = name;
  main.querySelector('#module-title').textContent = 'Модуль 1 · ' + topic;
  list.append(...questionViews.map(({ card }) => card));
  form.hidden = false;

  form.addEventListener('submit', event => {
    event.preventDefault();
    const answers = new FormData(form);
    let correctCount = 0;
    questions.forEach(({ answer, options }, index) => {
      const given = answers.get('question-' + index);
      const isCorrect = given === String(answer);
      if (isCorrect) correctCount += 1;

      const { fields, feedback, feedbackTitle } = questionViews[index];
      const message = given === null ? 'Без ответа.' : 'Неверно.';
      feedbackTitle.textContent = isCorrect ? 'Верно!' : message + ' Правильный ответ: ' + options[answer];
      feedback.dataset.kind = isCorrect ? 'correct' : 'retry';
      feedback.hidden = false;
      fields.disabled = true;
    });
    submit.disabled = true;
    retry.hidden = false;
    result.textContent = 'Правильных ответов: ' + correctCount + ' из ' + questions.length + '. Разбор под каждым заданием.';
    result.hidden = false;
    result.focus();
  });

  form.addEventListener('reset', () => {
    for (const { fields, feedback } of questionViews) {
      fields.disabled = false;
      feedback.hidden = true;
    }
    submit.disabled = false;
    retry.hidden = true;
    result.hidden = true;
    heading.tabIndex = -1;
    heading.focus();
  });
}

function renderQuestion({ prompt, options, explanation }, index) {
  const card = document.createElement('div');
  const fields = document.createElement('fieldset');
  const legend = document.createElement('legend');
  card.className = 'question';
  legend.textContent = (index + 1) + '. ' + prompt;
  const choices = document.createElement('div');
  choices.className = 'answer-options';

  if (subject === 'english') {
    fields.lang = 'en';
  }

  options.forEach((option, optionIndex) => {
    const label = document.createElement('label');
    const input = document.createElement('input');
    input.type = 'radio';
    input.name = 'question-' + index;
    input.value = optionIndex;
    label.append(input, option);
    choices.append(label);
  });
  fields.append(legend, choices);

  const feedback = document.createElement('div');
  const feedbackTitle = document.createElement('strong');
  const feedbackText = document.createElement('p');
  feedback.className = 'feedback';
  feedback.hidden = true;
  feedbackText.textContent = explanation;
  feedback.append(feedbackTitle, feedbackText);
  card.append(fields, feedback);

  return { card, fields, feedback, feedbackTitle };
}
