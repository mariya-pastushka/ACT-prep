(() => {
  const get = (id) => document.getElementById(id);
  const sentences = window.toeflMemorySentences;
  if (sentences?.length !== 30) {
    get('load-error').hidden = false;
    return;
  }

  const levels = ['Лёгкий уровень', 'Средний уровень', 'Сложный уровень'];
  const levelButtons = document.querySelectorAll('[data-level-start]');
  const attempts = sentences.map(() => ({ draft: '', opened: false, reviewed: false, result: null }));
  const audio = get('prompt-audio');
  const response = get('response');
  const showReview = get('show-review');
  const check = get('check');
  const stop = get('stop');
  const audioStatus = get('audio-status');
  const defaultAudioStatus = 'Английская фраза прозвучит после нажатия.';
  let position = 0;
  let playRequest = 0;

  function words(text) {
    return text.match(/[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)*/gu) || [];
  }

  function normalize(word) {
    return word.toLowerCase().replaceAll('’', "'");
  }

  function compare(reference, draft) {
    const expected = words(reference);
    const entered = words(draft);
    const target = expected.map(normalize);
    const input = entered.map(normalize);
    // Keep the longest sequence of words in order, including repeated words.
    const common = Array.from({ length: target.length + 1 }, () => Array(input.length + 1).fill(0));
    for (let i = target.length - 1; i >= 0; i--) {
      for (let j = input.length - 1; j >= 0; j--) {
        common[i][j] = target[i] === input[j]
          ? 1 + common[i + 1][j + 1]
          : Math.max(common[i + 1][j], common[i][j + 1]);
      }
    }

    const missed = [];
    const extra = [];
    let i = 0;
    let j = 0;
    while (i < target.length && j < input.length) {
      if (target[i] === input[j]) {
        i++;
        j++;
      } else if (common[i + 1][j] >= common[i][j + 1]) {
        missed.push(expected[i++]);
      } else {
        extra.push(entered[j++]);
      }
    }
    missed.push(...expected.slice(i));
    extra.push(...entered.slice(j));
    return { matched: common[0][0], total: target.length, missed, extra };
  }

  function renderProgress() {
    const reviewed = attempts.filter((attempt) => attempt.reviewed).length;
    get('lesson-progress').value = reviewed;
    get('progress-label').textContent = 'Разобрано ' + reviewed + ' из ' + sentences.length;
    return reviewed;
  }

  function renderReview() {
    const attempt = attempts[position];
    const result = attempt.result;
    get('review').hidden = !attempt.opened;
    showReview.setAttribute('aria-expanded', String(attempt.opened));
    showReview.textContent = attempt.opened ? 'Скрыть разбор' : 'Показать разбор';
    get('comparison').hidden = !result;
    if (result) {
      const extra = result.extra;
      const missed = result.missed;
      get('match-score').textContent = missed.length || extra.length
        ? 'Совпало по порядку ' + result.matched + ' из ' + result.total + ' слов.'
        : 'Все слова совпали.';
      get('missed-line').hidden = missed.length === 0;
      get('extra-line').hidden = extra.length === 0;
      get('missed-words').textContent = missed.join(', ');
      get('extra-words').textContent = extra.join(', ');
    }
  }

  function stopAudio(message) {
    playRequest++;
    audio.pause();
    stop.disabled = true;
    audioStatus.textContent = message;
  }

  async function play(rate) {
    stopAudio('Загружаю аудио…');
    const request = playRequest;
    stop.disabled = false;
    try {
      audio.currentTime = 0;
      audio.playbackRate = rate;
      await audio.play();
      if (request === playRequest && !audio.ended) {
        audioStatus.textContent = rate === 1 ? 'Обычная скорость.' : 'Замедленное воспроизведение.';
      }
    } catch {
      if (request === playRequest) {
        stopAudio('Аудио не запустилось. Попробуй снова.');
      }
    }
  }

  function openExercise(index, moveFocus = true) {
    position = index;
    const level = Math.floor(position / 10);
    const task = sentences[position];
    const title = get('exercise-title');
    stopAudio(defaultAudioStatus);
    audio.src = './audio/' + String(position + 1).padStart(2, '0') + '.mp3';
    get('finish').hidden = true;
    get('exercise').hidden = false;
    title.textContent = 'Задание ' + (position + 1) + ' из ' + sentences.length;
    get('level-label').textContent = levels[level];
    levelButtons.forEach((button, idx) => button.setAttribute('aria-pressed', String(idx === level)));
    response.value = attempts[position].draft;
    check.disabled = words(response.value).length === 0;
    get('answer-chunks').replaceChildren(...task.chunks.map((chunk) => {
      const item = document.createElement('li');
      item.textContent = chunk;
      return item;
    }));
    get('translation').textContent = task.translation;
    get('exercise-tip').textContent = task.tip;
    get('previous').disabled = position === 0;
    get('next').textContent = position === sentences.length - 1 ? 'Завершить' : 'Дальше →';
    renderReview();
    if (moveFocus) title.focus();
  }

  function finish() {
    stopAudio(defaultAudioStatus);
    get('exercise').hidden = true;
    get('finish').hidden = false;
    const reviewed = renderProgress();
    get('finish-count').textContent = 'Разобрано ' + reviewed + ' из ' + sentences.length + ' предложений.';
    get('resume').textContent = reviewed === sentences.length ? 'К первой фразе' : 'К первой фразе без разбора';
    get('finish-title').focus();
  }

  get('listen').addEventListener('click', () => play(1));
  get('slow').addEventListener('click', () => play(.8));
  stop.addEventListener('click', () => {
    stopAudio('Воспроизведение остановлено.');
    get('listen').focus();
  });
  audio.addEventListener('ended', () => {
    stop.disabled = true;
    audioStatus.textContent = 'Теперь повтори фразу вслух.';
  });
  response.addEventListener('input', () => {
    const attempt = attempts[position];
    attempt.draft = response.value;
    attempt.result = null;
    check.disabled = words(attempt.draft).length === 0;
    renderReview();
  });
  check.addEventListener('click', () => {
    const attempt = attempts[position];
    attempt.result = compare(sentences[position].chunks.join(' '), attempt.draft);
    attempt.opened = true;
    attempt.reviewed = true;
    renderProgress();
    renderReview();
  });
  showReview.addEventListener('click', () => {
    const attempt = attempts[position];
    attempt.opened = !attempt.opened;
    attempt.reviewed = true;
    renderProgress();
    renderReview();
  });
  levelButtons.forEach((button) => button.addEventListener('click', () => openExercise(Number(button.dataset.levelStart))));
  get('previous').addEventListener('click', () => openExercise(position - 1));
  get('next').addEventListener('click', () => {
    if (position === sentences.length - 1) finish();
    else openExercise(position + 1);
  });
  get('return-last').addEventListener('click', () => openExercise(sentences.length - 1));
  get('resume').addEventListener('click', () => {
    const firstNew = attempts.findIndex((attempt) => !attempt.reviewed);
    openExercise(Math.max(0, firstNew));
  });

  openExercise(0, false);
  get('trainer').hidden = false;
})();
