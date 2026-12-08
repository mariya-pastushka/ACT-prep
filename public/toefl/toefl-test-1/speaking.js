(() => {
  const byId = id => document.getElementById(id);
  const storage = window.toeflSpeakingStorage;
  if (!window.toeflSpeaking?.length || !storage) {
    byId('speaking-load-error').hidden = false;
    return;
  }

  const parts = window.toeflSpeaking.flatMap(({ name, theme, instruction, seconds, items }) =>
    items.map(text => ({ name, theme, instruction, seconds, text })),
  );
  const answers = new Map();
  const persisted = new Set();
  const mode = byId('speaking-mode');
  const task = byId('speaking-task');
  const review = byId('speaking-review');
  const prompt = byId('speaking-prompt');
  const playback = byId('speaking-response');
  const start = byId('start-prompt');
  const stop = byId('stop-recording');
  const back = byId('speaking-back');
  const next = byId('speaking-next');
  const remove = byId('delete-response');
  const title = byId('speaking-title');
  const stage = byId('speaking-stage');
  const timer = byId('speaking-timer');
  const notice = byId('speaking-message');
  const privacy = document.querySelector('.recording-privacy');
  let current = 0;
  let prepSeconds = 0;
  let attempt = null;
  let pendingNavigation = false;
  let responseUrl = '';

  function setNotice(text = '') {
    notice.textContent = text;
    notice.hidden = !text;
  }

  function setStage(text, seconds = '') {
    stage.textContent = text;
    timer.textContent = seconds;
  }

  function showResponse() {
    const recording = answers.get(current + 1);
    const visible = Boolean(recording && !attempt);
    byId('no-response').hidden = visible || Boolean(attempt);
    byId('response-player').hidden = !visible;
    playback.pause();
    playback.removeAttribute('src');
    if (responseUrl) URL.revokeObjectURL(responseUrl);
    responseUrl = visible ? URL.createObjectURL(recording) : '';
    if (responseUrl) playback.src = responseUrl;
    else playback.load();
    start.textContent = recording ? 'Записать ответ заново' : 'Начать задание';
  }

  function showTask(index) {
    current = index;
    const part = parts[index];
    const number = index + 1;
    mode.hidden = true;
    review.hidden = true;
    task.hidden = false;
    prompt.src = './speaking-audio/' + String(number).padStart(2, '0') + '.mp3';
    byId('speaking-position').textContent = 'Задание ' + number + ' из ' + parts.length;
    title.textContent = part.name;
    byId('speaking-theme').textContent = part.theme;
    byId('speaking-instruction').textContent = part.instruction + ' На ответ — ' + part.seconds + ' сек.';
    byId('active-mode').textContent = prepSeconds ? 'Режим: 10 секунд на подготовку' : 'Режим: отвечать сразу';
    byId('speaking-transcript').textContent = part.text;
    byId('prompt-text').open = false;
    setStage('Готово к началу');
    setNotice();
    back.disabled = index === 0;
    next.textContent = index === parts.length - 1 ? 'К ответам' : 'Дальше';
    showResponse();
    title.focus();
  }

  function stopMicrophone(active) {
    active.stream?.getTracks().forEach(track => track.stop());
  }

  function releaseAttempt(active) {
    clearInterval(active.clock);
    stopMicrophone(active);
    if (attempt !== active) return;
    prompt.pause();
    attempt = null;
    start.disabled = false;
    stop.hidden = true;
    stop.disabled = false;
    showResponse();
  }

  function countdown(active, label, seconds, onDone) {
    const deadline = performance.now() + seconds * 1000;
    setStage(label, seconds + ' с');
    active.clock = setInterval(() => {
      if (attempt !== active) {
        clearInterval(active.clock);
        return;
      }
      const remaining = Math.max(0, Math.ceil((deadline - performance.now()) / 1000));
      timer.textContent = remaining + ' с';
      if (!remaining) {
        clearInterval(active.clock);
        onDone();
      }
    }, 100);
  }

  function stopRecording(active) {
    if (active.phase === 'saving') return active.finished;
    active.phase = 'saving';
    clearInterval(active.clock);
    stop.disabled = true;
    setStage('Сохраняю запись…');
    if (active.recorder.state !== 'inactive') active.recorder.stop();
    return active.finished;
  }

  function startRecording(active) {
    if (attempt !== active || active.stream.getAudioTracks().every(track => track.readyState === 'ended')) {
      if (attempt === active) {
        releaseAttempt(active);
        setStage('Запись недоступна');
        setNotice('Микрофон отключился. Подключи его и попробуй снова.');
      }
      return;
    }
    const recorder = active.recorder;
    const chunks = [];
    active.finished = new Promise(resolve => {
      recorder.addEventListener('dataavailable', event => {
        if (event.data.size) chunks.push(event.data);
      });
      recorder.addEventListener('error', () => {
        active.failed = true;
        if (attempt === active) {
          releaseAttempt(active);
          setStage('Ошибка записи');
          setNotice('Не удалось завершить запись. Попробуй ещё раз.');
        }
        resolve();
      }, { once: true });
      recorder.addEventListener('stop', async () => {
        stopMicrophone(active);
        if (attempt !== active || active.failed) {
          resolve();
          return;
        }
        const blob = new Blob(chunks, { type: recorder.mimeType || chunks[0]?.type });
        let saved = false;
        if (blob.size) {
          answers.set(active.number, blob);
          saved = await storage.write(active.number, blob);
          if (saved) persisted.add(active.number);
        }
        releaseAttempt(active);
        setStage(blob.size ? 'Ответ записан' : 'Запись пустая');
        if (!blob.size) setNotice('Попробуй записать ответ ещё раз.');
        else if (!saved) {
          privacy.textContent = 'Браузер не сохранил запись на устройстве. Она доступна до закрытия или обновления этой страницы.';
          setNotice('Можно прослушать ответ сейчас.');
        }
        resolve();
      }, { once: true });
    });
    try {
      recorder.start();
    } catch {
      releaseAttempt(active);
      setStage('Запись недоступна');
      setNotice('Браузер не смог начать запись. Попробуй открыть упражнение в другом браузере.');
      return;
    }
    active.phase = 'recording';
    stop.hidden = false;
    countdown(active, 'Запись ответа', parts[active.number - 1].seconds, () => stopRecording(active));
  }

  async function begin() {
    if (attempt || pendingNavigation) return;
    const active = { number: current + 1, phase: 'request' };
    attempt = active;
    start.disabled = true;
    showResponse();
    setNotice();
    setStage('Подключаю микрофон…');
    try {
      if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
        throw new Error('unsupported');
      }
      active.stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (attempt !== active) {
        stopMicrophone(active);
        return;
      }
      active.recorder = new MediaRecorder(active.stream);
      active.phase = 'prompt';
      setStage('Слушай задание');
      prompt.currentTime = 0;
      await prompt.play();
    } catch (error) {
      if (attempt !== active) return;
      releaseAttempt(active);
      setStage('Задание остановлено');
      if (active.phase === 'prompt') setNotice('Не удалось проиграть аудио. Нажми «Начать задание» ещё раз.');
      else if (error.message === 'unsupported') setNotice('Для записи открой упражнение через HTTPS в браузере с поддержкой микрофона.');
      else setNotice('Микрофон недоступен. Проверь разрешение браузера и подключение микрофона.');
    }
  }

  async function navigate(destination) {
    if (pendingNavigation) return;
    pendingNavigation = true;
    const active = attempt;
    if (active?.phase === 'recording' || active?.phase === 'saving') {
      await stopRecording(active);
    } else if (active) {
      releaseAttempt(active);
    }
    destination();
    pendingNavigation = false;
  }

  function showReview() {
    task.hidden = true;
    review.hidden = false;
    playback.pause();
    byId('speaking-summary').textContent = 'Записано ответов: ' + answers.size + ' из ' + parts.length + '. Выбери задание, чтобы прослушать или перезаписать ответ.';
    byId('speaking-review-list').replaceChildren(...parts.map((part, index) => {
      const item = document.createElement('li');
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = part.name + ' · ' + (answers.has(index + 1) ? 'запись есть' : 'без записи');
      button.setAttribute('aria-label', 'Задание ' + (index + 1) + ' · ' + button.textContent);
      button.addEventListener('click', () => showTask(index));
      item.append(button);
      return item;
    }));
    byId('speaking-review-title').focus();
  }

  prompt.addEventListener('ended', () => {
    const active = attempt;
    if (active?.phase !== 'prompt') return;
    if (!prepSeconds) {
      startRecording(active);
      return;
    }
    active.phase = 'preparing';
    countdown(active, 'Подготовка', prepSeconds, () => startRecording(active));
  });
  prompt.addEventListener('error', () => {
    if (attempt?.phase !== 'prompt') return;
    releaseAttempt(attempt);
    setStage('Задание остановлено');
    setNotice('Не удалось загрузить аудио задания.');
  });
  start.addEventListener('click', begin);
  stop.addEventListener('click', () => { if (attempt?.phase === 'recording') stopRecording(attempt); });
  back.addEventListener('click', () => navigate(() => showTask(current - 1)));
  next.addEventListener('click', () => navigate(() => {
    if (current + 1 === parts.length) showReview();
    else showTask(current + 1);
  }));
  byId('change-mode').addEventListener('click', () => navigate(() => {
    task.hidden = true;
    mode.hidden = false;
    playback.pause();
    byId('mode-title').focus();
  }));
  byId('return-to-speaking').addEventListener('click', () => showTask(current));
  remove.addEventListener('click', async () => {
    if (pendingNavigation || attempt) return;
    const number = current + 1;
    remove.disabled = true;
    const deleted = await storage.write(number, null);
    remove.disabled = false;
    if (deleted || !persisted.has(number)) {
      answers.delete(number);
      persisted.delete(number);
      if (current + 1 === number) {
        showResponse();
        setNotice('Запись удалена.');
        start.focus();
      }
    } else if (current + 1 === number) {
      setNotice('Не удалось удалить запись. Попробуй ещё раз.');
    }
  });
  window.addEventListener('pagehide', () => {
    if (attempt) {
      const active = attempt;
      releaseAttempt(active);
    }
  });

  storage.load().then(({ available, entries }) => {
    for (const { number, audio } of entries) {
      if (number < 1 || number > parts.length || !(audio instanceof Blob)) continue;
      answers.set(number, audio);
      persisted.add(number);
    }
    if (!available) privacy.textContent = 'Для записи понадобится доступ к микрофону. В этом режиме браузера записи доступны до закрытия или обновления страницы.';
    for (const button of mode.querySelectorAll('[data-prep]')) {
      button.disabled = false;
      button.addEventListener('click', () => {
        prepSeconds = Number(button.dataset.prep);
        showTask(current);
      });
    }
  });
})();
