(() => {
  const byId = id => document.getElementById(id);
  if (!window.toeflListening?.length) {
    byId('load-error').hidden = false;
    return;
  }

  let questionNumber = 0;
  const tracks = window.toeflListening.map(track => ({
    ...track,
    questions: track.questions.map(([prompt, options, answer, translation, explanation]) => ({
      number: ++questionNumber,
      prompt,
      options,
      answer,
      translation,
      explanation,
    })),
  }));
  const total = questionNumber;
  const responses = new Map();
  const picker = byId('track-select');
  const audio = byId('listening-audio');
  const audioError = byId('audio-error');
  const transcript = byId('listening-notes');
  const title = byId('track-title');
  const exercise = byId('listening-exercise');
  const results = byId('listening-results');
  const progress = byId('listening-progress');
  const back = byId('listening-back');
  const next = byId('listening-next');
  let current = 0;

  function element(tag, text, className) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function updateProgress() {
    byId('listening-answered').textContent = responses.size + ' of ' + total + ' answered';
    progress.value = responses.size;
  }

  function answerLine(label, options, index) {
    const line = element('p', label + ' ');
    const option = element('span', 'ABCD'[index] + '. ' + options[index]);
    option.lang = 'en';
    line.append(option);
    return line;
  }

  function renderExplanation({ options, answer, translation, explanation }) {
    const block = element('div', '', 'answer-detail');
    block.lang = 'ru';
    block.append(
      answerLine('Правильный ответ:', options, answer),
      element('p', 'Перевод: ' + translation),
      element('p', explanation),
    );
    return block;
  }

  function renderQuestion(question) {
    const { number, prompt, options } = question;
    const fields = element('fieldset');
    fields.append(element('legend', number + '. ' + prompt));
    for (const [index, option] of options.entries()) {
      const label = element('label', '', 'option');
      const radio = element('input');
      radio.type = 'radio';
      radio.name = 'listening-' + number;
      radio.checked = responses.get(number) === index;
      radio.addEventListener('change', () => {
        responses.set(number, index);
        updateProgress();
      });
      label.append(radio, element('b', 'ABCD'[index]), element('span', option));
      fields.append(label);
    }
    const solution = element('details', '', 'question-solutions');
    solution.lang = 'ru';
    solution.append(element('summary', 'Показать решение'), renderExplanation(question));
    fields.append(solution);
    return fields;
  }

  function renderTrack(index, focus = true) {
    current = index;
    const track = tracks[current];
    const first = track.questions[0].number;
    const last = track.questions.at(-1).number;
    const range = first === last ? 'Question ' + first : 'Questions ' + first + '–' + last;
    const audioPath = './listening-audio/' + track.id + '.mp3';

    audio.pause();
    audioError.hidden = true;
    audio.src = audioPath;
    byId('audio-file').href = audioPath;
    transcript.open = false;
    title.textContent = track.type;
    byId('track-position').textContent = 'Track ' + (index + 1) + ' of ' + tracks.length + ' · ' + range;
    byId('track-notes').replaceChildren(...track.script.map(([speaker, text]) => {
      const line = element('p');
      if (track.script.length > 1) line.append(element('strong', speaker + ': '));
      line.append(text);
      return line;
    }));
    byId('listening-questions').replaceChildren(...track.questions.map(renderQuestion));
    picker.value = String(index);
    byId('track-picker').hidden = false;
    back.disabled = current === 0;
    next.textContent = current === tracks.length - 1 ? 'Finish' : 'Next track';
    results.hidden = true;
    exercise.hidden = false;
    updateProgress();
    if (focus) title.focus();
  }

  function finish() {
    audio.pause();
    let correct = 0;
    const review = tracks.flatMap(track => track.questions.map(item => {
      const { number, prompt, options, answer } = item;
      const given = responses.get(number);
      const isCorrect = given === answer;
      if (isCorrect) correct++;
      const status = given === undefined ? 'без ответа' : isCorrect ? 'верно' : 'неверно';
      const detail = element('details');
      const question = element('p', prompt);
      question.lang = 'en';
      detail.append(element('summary', 'Вопрос ' + number + ' · ' + status), question);
      if (given !== undefined && !isCorrect) {
        detail.append(answerLine('Твой ответ:', options, given));
      }
      detail.append(renderExplanation(item));
      return detail;
    }));
    byId('listening-summary').textContent = correct + ' из ' + total + ' верно. Без ответа: ' + (total - responses.size) + '.';
    byId('answers').replaceChildren(...review);
    byId('track-picker').hidden = true;
    exercise.hidden = true;
    results.hidden = false;
    byId('listening-result-title').focus();
  }

  byId('test-count').textContent += ' · ' + total + ' questions';
  progress.max = total;
  tracks.forEach((track, index) => picker.add(new Option((index + 1) + '. ' + track.type, index)));
  picker.addEventListener('change', () => renderTrack(Number(picker.value)));
  audio.addEventListener('error', () => { audioError.hidden = false; });
  back.addEventListener('click', () => renderTrack(current - 1));
  next.addEventListener('click', () => {
    if (current < tracks.length - 1) renderTrack(current + 1);
    else finish();
  });
  byId('listening-questions').addEventListener('submit', event => event.preventDefault());
  byId('listening-review').addEventListener('click', () => renderTrack(current));
  byId('listening-restart').addEventListener('click', () => {
    responses.clear();
    renderTrack(0);
  });
  renderTrack(0, false);
})();
