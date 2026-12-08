(() => {
  const byId = (id) => document.getElementById(id);

  function startBuilder(tasks) {
    const builder = byId('builder');
    const available = byId('available-words');
    const chosen = byId('chosen-words');
    const prompt = byId('build-prompt');
    const feedback = byId('build-feedback');
    const back = byId('build-back');
    const next = byId('build-next');
    const check = byId('build-check');
    const clear = byId('build-clear');
    const attempts = tasks.map(() => ({ tokens: [], checked: false }));
    let position = 0;

    function tokenButton(task, token, index, take) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = task.chunks[token];
      if (!take) button.setAttribute('aria-label', 'Убрать «' + task.chunks[token] + '»');
      button.addEventListener('click', () => {
        const attempt = attempts[position];
        attempt.tokens = take ? [...attempt.tokens, token] : attempt.tokens.filter((item) => item !== token);
        attempt.checked = false;
        render();
        const remainingGroup = take ? available : chosen;
        const nextToken = remainingGroup.children[Math.min(index, remainingGroup.children.length - 1)];
        (nextToken || (take ? check : available.firstElementChild))?.focus();
      });
      return button;
    }

    function render() {
      const task = tasks[position];
      const attempt = attempts[position];
      byId('build-progress').textContent = 'Задание ' + (position + 1) + ' из ' + tasks.length;
      prompt.textContent = task.prompt;
      byId('build-context').textContent = task.context;

      const remaining = task.order.filter((token) => !attempt.tokens.includes(token));
      available.replaceChildren(...remaining.map((token, index) => tokenButton(task, token, index, true)));
      chosen.replaceChildren(...attempt.tokens.map((token, index) => tokenButton(task, token, index, false)));

      back.disabled = position === 0;
      next.disabled = position === tasks.length - 1;
      clear.disabled = attempt.tokens.length === 0;
      check.disabled = attempt.tokens.length !== task.chunks.length;
      feedback.hidden = !attempt.checked;
      if (attempt.checked) {
        const correct = attempt.tokens.every((token, index) => token === index);
        feedback.toggleAttribute('data-incorrect', !correct);
        byId('build-result').textContent = correct ? 'Верно!' : 'Проверь порядок слов';
        byId('build-answer').textContent = task.chunks.join(' ');
        byId('build-explanation').textContent = task.explanation;
      }
    }

    function move(offset) {
      position += offset;
      render();
      prompt.focus();
    }

    back.addEventListener('click', () => move(-1));
    next.addEventListener('click', () => move(1));
    check.addEventListener('click', () => {
      attempts[position].checked = true;
      render();
    });
    clear.addEventListener('click', () => {
      attempts[position] = { tokens: [], checked: false };
      render();
      available.firstElementChild.focus();
    });
    builder.hidden = false;
    render();
  }

  function startDraftTools(card) {
    const draft = card.querySelector('.writing-draft');
    const count = card.querySelector('.word-count');
    const timer = card.querySelector('.timer-display');
    const start = card.querySelector('.timer-start');
    const reset = card.querySelector('.timer-reset');
    const status = card.querySelector('.timer-status');
    const duration = Number(card.dataset.writingMinutes) * 60;
    const plural = new Intl.PluralRules('ru');
    const forms = { one: 'слово', few: 'слова', many: 'слов', other: 'слов' };
    let interval;

    function countWords() {
      const words = draft.value.match(/[\p{L}\p{N}]+(?:['’\-][\p{L}\p{N}]+)*/gu)?.length ?? 0;
      count.textContent = words + ' ' + forms[plural.select(words)];
    }

    function display(seconds) {
      timer.textContent = Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');
    }

    draft.addEventListener('input', countWords);
    window.addEventListener('pageshow', countWords);
    countWords();
    start.addEventListener('click', () => {
      const deadline = Date.now() + duration * 1000;
      reset.disabled = false;
      status.textContent = 'Таймер запущен.';
      display(duration);
      window.clearInterval(interval);
      start.disabled = true;
      reset.focus();
      interval = window.setInterval(() => {
        const seconds = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
        display(seconds);
        if (seconds === 0) {
          window.clearInterval(interval);
          start.disabled = false;
          status.textContent = 'Время вышло. Черновик доступен для проверки.';
        }
      }, 250);
    });
    reset.addEventListener('click', () => {
      window.clearInterval(interval);
      display(duration);
      status.textContent = 'Таймер сброшен.';
      start.disabled = false;
      reset.disabled = true;
      start.focus();
    });
    card.querySelector('.timer-tools').hidden = false;
  }

  if (window.toeflWritingSentences?.length) {
    startBuilder(window.toeflWritingSentences);
  } else {
    byId('builder-load-error').hidden = false;
  }
  document.querySelectorAll('.draft-card').forEach(startDraftTools);
})();
