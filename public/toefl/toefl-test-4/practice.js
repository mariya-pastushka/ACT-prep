(() => {
  const get = id => document.getElementById(id);
  const node = (tag, text, className) => {
    const element = document.createElement(tag);
    if (text) element.textContent = text;
    if (className) element.className = className;
    return element;
  };
  const english = element => {
    element.lang = 'en';
    return element;
  };
  const setup = get('setup');
  const session = get('session');
  const results = get('results');
  const clock = get('clock');
  const clockControl = get('clock-control');
  const clockVisibility = get('clock-visibility');
  const configurations = {
    reading: { data: window.lessonFourReading, names: ['Reading · Module 1', 'Reading · Module 2'], minutes: [21, 9] },
    writing: { data: window.lessonFourWriting, names: ['Build a Sentence', 'Write an Email', 'Write for an Academic Discussion'], minutes: [6, 7, 10] },
  };
  const typeNames = { cloze: 'Complete the Words', daily: 'Read in Daily Life', academic: 'Read an Academic Passage' };
  const letters = /([a-z]+)\[([a-z]+)\]/gi;
  const optionLabel = index => String.fromCharCode(65 + index);
  const isDraft = item => item.type === 'email' || item.type === 'discussion';
  const countWords = text => (text.match(/[\p{L}\p{N}]+(?:['’\-][\p{L}\p{N}]+)*/gu) || []).length;
  let stages = [];
  let section;
  let stageIndex = 0;
  let taskIndex = 0;
  let practice = false;
  let runClock = false;
  let deadline = null;
  let interval = null;
  let total = 0;

  if (!configurations.reading.data || !configurations.writing.data) {
    get('load-error').hidden = false;
    return;
  }
  get('begin').disabled = false;
  if (location.hash === '#writing') setup.elements.section.value = 'writing';
  setup.addEventListener('change', event => {
    if (event.target.name === 'mode') get('auto-clock').checked = event.target.value === 'exam';
  });

  function createStages(config) {
    total = 0;
    return config.data.map((tasks, index) => ({
      title: config.names[index],
      remaining: config.minutes[index] * 60 * 1000,
      tasks: tasks.map(task => {
        const slots = task.type === 'cloze' ? Array.from(task.text.matchAll(letters)) : [];
        const item = { ...task, slots, number: total + 1, response: slots.map(() => '') };
        if (task.type === 'build') item.response = [];
        else if (!slots.length) item.response = isDraft(task) ? '' : null;
        total += slots.length || 1;
        return item;
      }),
    }));
  }

  function answersGiven(item) {
    if (item.slots.length) return item.response.filter(value => value.trim()).length;
    if (item.type === 'build') return Number(item.response.length === item.chunks.length);
    return Number(isDraft(item) ? Boolean(item.response.trim()) : item.response !== null);
  }

  function progress() {
    const answered = stages.flatMap(stage => stage.tasks).reduce((sum, item) => sum + answersGiven(item), 0);
    get('answered').textContent = 'Отвечено ' + answered + ' из ' + total;
  }

  function renderCloze(item) {
    const article = english(node('article', '', 'panel cloze-card'));
    article.append(node('p', 'Fill in the missing letters in the paragraph.', 'task-instruction'));
    const paragraph = node('p', '', 'cloze');
    let cursor = 0;
    item.slots.forEach(([match, prefix, suffix], index) => {
      const offset = item.slots[index].index;
      paragraph.append(item.text.slice(cursor, offset));
      const word = node('span', prefix, 'cloze-word');
      const input = node('input');
      input.type = 'text';
      input.setAttribute('aria-label', 'Question ' + (item.number + index) + ', ' + prefix + ', ' + suffix.length + (suffix.length === 1 ? ' letter' : ' letters'));
      input.autocomplete = 'off';
      input.autocapitalize = 'off';
      input.setAttribute('autocorrect', 'off');
      input.spellcheck = false;
      input.maxLength = suffix.length;
      input.style.setProperty('--letters', suffix.length);
      input.value = item.response[index];
      input.addEventListener('input', () => {
        input.value = input.value.replace(/[^a-z]/gi, '');
        item.response[index] = input.value;
        progress();
      });
      word.append(input);
      paragraph.append(word);
      cursor = offset + match.length;
    });
    paragraph.append(item.text.slice(cursor));
    article.append(paragraph);
    return article;
  }

  function renderChoice(item) {
    const layout = node('div', '', 'task-grid');
    const passage = english(node('article', '', 'panel passage'));
    passage.append(node('h3', item.title));
    item.paragraphs.forEach(text => passage.append(node('p', text)));
    const options = english(node('fieldset', '', 'panel options'));
    options.append(node('legend', item.prompt));
    item.options.forEach((choice, index) => {
      const label = node('label', '', 'option');
      const input = node('input');
      input.name = 'answer';
      input.type = 'radio';
      input.checked = item.response === index;
      input.addEventListener('change', () => {
        item.response = index;
        progress();
      });
      label.append(input, node('span', optionLabel(index), 'option-letter'), node('span', choice));
      options.append(label);
    });
    layout.append(passage, options);
    return layout;
  }

  function renderBuilder(item) {
    const panel = node('article', '', 'panel sentence-card');
    const chosen = english(node('div', '', 'tokens chosen-tokens'));
    const available = english(node('div', '', 'tokens'));
    chosen.setAttribute('aria-label', 'Your sentence');
    available.setAttribute('aria-label', 'Available pieces');
    chosen.setAttribute('role', 'group');
    available.setAttribute('role', 'group');
    const clear = node('button', 'Очистить', 'control');
    clear.type = 'button';
    panel.append(english(node('p', item.prompt, 'task-instruction')), node('p', 'Части реплики', 'muted'), available,
      node('p', 'Твоя реплика. Нажми на часть, чтобы вернуть её.', 'muted'), chosen, clear);

    function draw(focusTarget) {
      available.replaceChildren();
      chosen.replaceChildren();
      const addToken = (index, selected) => {
        const token = node('button', item.chunks[index], 'control');
        token.type = 'button';
        token.addEventListener('click', () => {
          item.response = selected ? item.response.filter(value => value !== index) : [...item.response, index];
          draw(selected ? available : chosen);
          progress();
        });
        (selected ? chosen : available).append(token);
      };
      item.order.filter(index => !item.response.includes(index)).forEach(index => addToken(index, false));
      item.response.forEach(index => addToken(index, true));
      clear.disabled = !item.response.length;
      focusTarget?.lastElementChild?.focus();
    }
    clear.addEventListener('click', () => {
      item.response = [];
      draw(available);
      progress();
    });
    draw();
    return panel;
  }

  function renderDraft(item) {
    const layout = node('div', '', 'task-grid');
    const prompt = english(node('article', '', 'panel passage'));
    prompt.append(node('h3', item.title));
    item.paragraphs.forEach(text => prompt.append(node('p', text)));
    const goals = node('ul');
    item.goals.forEach(text => goals.append(node('li', text)));
    prompt.append(goals);
    const draft = node('div', '', 'panel');
    const label = node('label', item.type === 'email' ? 'Твоё письмо' : 'Твой ответ в обсуждении');
    label.htmlFor = 'draft';
    const area = english(node('textarea'));
    area.id = 'draft';
    area.rows = 14;
    area.spellcheck = false;
    area.setAttribute('autocorrect', 'off');
    area.value = item.response;
    const counter = node('p', '', 'muted');
    const updateCount = () => { counter.textContent = 'Слов: ' + countWords(area.value); };
    area.addEventListener('input', () => {
      item.response = area.value;
      updateCount();
      progress();
    });
    draft.append(label, area, counter);
    updateCount();
    layout.append(prompt, draft);
    return layout;
  }

  function showTask() {
    const stage = stages[stageIndex];
    const item = stage.tasks[taskIndex];
    const range = item.slots.length ? item.number + '–' + (item.number + item.slots.length - 1) : String(item.number);
    const title = get('position');
    title.textContent = stage.title + ' · ' + range + ' / ' + total;
    const task = get('task');
    const instruction = typeNames[item.type];
    task.replaceChildren();
    if (instruction) task.append(english(node('p', instruction, 'task-type')));
    if (item.type === 'cloze') task.append(renderCloze(item));
    else if (item.type === 'build') task.append(renderBuilder(item));
    else if (isDraft(item)) task.append(renderDraft(item));
    else task.append(renderChoice(item));
    get('back').disabled = taskIndex === 0 && (!practice || stageIndex === 0);
    const lastInStage = taskIndex === stage.tasks.length - 1;
    get('next').textContent = lastInStage ? (stageIndex === stages.length - 1 ? 'Завершить и проверить' : 'Следующий блок') : 'Дальше';
    progress();
    title.focus();
  }

  function timeRemaining() {
    return deadline === null ? stages[stageIndex].remaining : Math.max(0, deadline - Date.now());
  }

  function stopClock() {
    stages[stageIndex].remaining = timeRemaining();
    deadline = null;
    window.clearInterval(interval);
    interval = null;
  }

  function renderClock() {
    const seconds = Math.ceil(timeRemaining() / 1000);
    clock.textContent = Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');
    clockControl.textContent = deadline === null ? 'Запустить таймер' : (practice ? 'Пауза' : 'Таймер запущен');
    clockControl.disabled = seconds === 0 || (!practice && deadline !== null);
  }

  function tick() {
    renderClock();
    if (deadline !== null && timeRemaining() === 0) {
      stopClock();
      renderClock();
      if (practice) get('session-status').textContent = 'Время блока вышло. Можно закончить задание в своём темпе.';
      else advanceStage('Время предыдущего блока вышло.');
    }
  }

  function startClock() {
    const remaining = stages[stageIndex].remaining;
    if (remaining <= 0) return;
    deadline = Date.now() + remaining;
    interval = window.setInterval(tick, 250);
    renderClock();
  }

  function openStage(index, itemIndex, message = '') {
    stopClock();
    stageIndex = index;
    taskIndex = itemIndex;
    get('session-status').textContent = message;
    showTask();
    renderClock();
    if (runClock) startClock();
  }

  function advanceStage(message = '') {
    if (stageIndex === stages.length - 1) {
      stopClock();
      finish();
    } else openStage(stageIndex + 1, 0, message);
  }

  function checkItem(item) {
    if (item.slots.length) return item.slots.filter(([, , suffix], index) => item.response[index].toLowerCase() === suffix).length;
    if (item.type === 'build') {
      return Number(item.response.length === item.chunks.length && item.response.every((value, index) => value === index));
    }
    return Number(item.response === item.answer);
  }

  function reviewItem(item) {
    const details = node('details', '', 'panel review-item');
    const correct = checkItem(item);
    const range = item.slots.length ? item.number + '–' + (item.number + item.slots.length - 1) : String(item.number);
    const name = typeNames[item.type] || (item.type === 'build' ? 'Build a Sentence' : item.title);
    const outcome = isDraft(item) ? 'образец и самопроверка' : (item.slots.length ? correct + ' из ' + item.slots.length : (correct ? 'верно' : 'к разбору'));
    details.append(node('summary', range + ' · ' + name + ' · ' + outcome));
    if (item.slots.length) {
      details.append(english(node('p', item.text.replace(letters, '$1$2'))));
      const list = node('ol');
      list.start = item.number;
      item.slots.forEach(([, prefix, suffix], index) => {
        const line = node('li');
        line.append(english(node('strong', prefix + suffix)), ' · твой ответ: ' + (item.response[index] || '—') + '. ' + item.hints[index] + '.');
        list.append(line);
      });
      details.append(list);
    } else if (isDraft(item)) {
      details.append(node('p', 'Сверь свой ответ с пунктами задания и образцом. Так можно проверить полноту и развитие мысли.'));
      const goals = english(node('ul'));
      item.goals.forEach(goal => goals.append(node('li', goal)));
      details.append(goals, node('h3', 'Твой ответ'));
      details.append(english(node('p', item.response.trim() || '—', 'preserve-lines')), node('h3', 'Образец'));
      const sample = english(node('div', '', 'example'));
      item.model.forEach(text => sample.append(node('p', text, 'preserve-lines')));
      details.append(sample, node('p', item.feedback));
    } else {
      details.append(english(node('p', item.prompt, 'task-instruction')));
      if (item.type === 'build') {
        details.append(node('p', 'Твой ответ · ' + (item.response.map(index => item.chunks[index]).join(' ') || '—')));
        details.append(english(node('p', item.chunks.join(' '), 'example')));
      } else {
        const user = item.response === null ? '—' : optionLabel(item.response) + '. ' + item.options[item.response];
        details.append(node('p', 'Твой ответ · ' + user));
        details.append(english(node('p', optionLabel(item.answer) + '. ' + item.options[item.answer], 'example')));
      }
      details.append(node('p', item.explanation));
    }
    return details;
  }

  function finish() {
    const items = stages.flatMap(stage => stage.tasks);
    const marked = items.filter(item => !isDraft(item)).reduce((sum, item) => sum + checkItem(item), 0);
    get('score').textContent = section === 'reading' ? 'Reading · ' + marked + ' из ' + total + ' верно.'
      : 'Build a Sentence · ' + marked + ' из 10 верно. Письмо и пост можно сверить с образцами.';
    get('review').replaceChildren(...items.map(reviewItem));
    session.hidden = true;
    results.hidden = false;
    get('result-title').focus();
  }

  setup.addEventListener('submit', event => {
    event.preventDefault();
    const settings = new FormData(setup);
    section = settings.get('section');
    practice = settings.get('mode') === 'practice';
    runClock = get('auto-clock').checked;
    stages = createStages(configurations[section]);
    stageIndex = 0;
    setup.hidden = true;
    results.hidden = true;
    session.hidden = false;
    openStage(0, 0);
  });
  get('next').addEventListener('click', () => {
    if (taskIndex === stages[stageIndex].tasks.length - 1) advanceStage();
    else {
      taskIndex++;
      showTask();
    }
  });
  get('back').addEventListener('click', () => {
    if (taskIndex === 0 && practice && stageIndex > 0) {
      openStage(stageIndex - 1, stages[stageIndex - 1].tasks.length - 1);
    } else if (taskIndex > 0) {
      taskIndex--;
      showTask();
    }
  });
  clockControl.addEventListener('click', () => {
    if (deadline !== null && practice) {
      runClock = false;
      stopClock();
      renderClock();
    } else if (deadline === null) {
      runClock = true;
      startClock();
      if (!practice) clockVisibility.focus();
    }
  });
  clockVisibility.addEventListener('click', () => {
    clock.hidden = !clock.hidden;
    clockVisibility.textContent = clock.hidden ? 'Показать время' : 'Скрыть время';
    clockVisibility.setAttribute('aria-expanded', String(!clock.hidden));
  });
  get('restart').addEventListener('click', () => {
    results.hidden = true;
    setup.hidden = false;
    get('begin').focus();
  });
})();
