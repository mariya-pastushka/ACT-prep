(() => {
  const modules = window.toeflReading;
  const screens = modules.flatMap(({ number, screens }) =>
    screens.map(screen => ({ ...screen, module: number })),
  );
  const total = screens.reduce((count, screen) => count + screen.keys.length, 0);
  const byId = id => document.getElementById(id);
  const exercise = byId('exercise');
  const navigation = byId('modules');
  const reading = byId('reading');
  const results = byId('results');
  const responses = new Map();
  let current = 0;

  function element(tag, text, className) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function updateProgress() {
    const answered = [...responses.values()].filter(value => value.trim()).length;
    byId('answered').textContent = answered + ' of ' + total + ' answered';
    byId('progress').value = answered;
  }

  function renderScreen() {
    const screen = screens[current];
    const last = screen.start + screen.keys.length - 1;
    const range = last === screen.start ? 'Question ' + screen.start : 'Questions ' + screen.start + '–' + last;
    byId('position').textContent = 'Module ' + screen.module + ' · ' + range;
    byId('back').disabled = current === 0;
    byId('next').textContent = current === screens.length - 1 ? 'Finish' : 'Next';
    for (const button of navigation.querySelectorAll('button')) {
      if (Number(button.dataset.module) === screen.module) button.setAttribute('aria-current', 'true');
      else button.removeAttribute('aria-current');
    }
    exercise.replaceChildren(screen.passage ? renderChoice(screen) : renderCloze(screen));
    updateProgress();
  }

  function renderCloze({ start, text }) {
    const card = element('article', '', 'card cloze-card');
    const paragraph = element('p');
    let cursor = 0;
    let number = start;
    for (const match of text.matchAll(/([a-z]+)\[([a-z]+)\]/gi)) {
      const [pattern, prefix, suffix] = match;
      const questionNumber = number++;
      paragraph.append(text.slice(cursor, match.index));
      const blank = element('span', prefix, 'blank');
      const input = element('input');
      input.type = 'text';
      input.maxLength = suffix.length;
      input.autocomplete = 'off';
      input.autocapitalize = 'off';
      input.spellcheck = false;
      input.style.setProperty('--letters', suffix.length);
      input.setAttribute('aria-label', 'Question ' + questionNumber + ', complete ' + prefix + ', ' + suffix.length + ' missing letters');
      input.value = responses.get(questionNumber) ?? '';
      input.addEventListener('input', () => {
        responses.set(questionNumber, input.value);
        updateProgress();
      });
      blank.append(input);
      paragraph.append(blank);
      cursor = match.index + pattern.length;
    }
    paragraph.append(text.slice(cursor));
    card.append(element('h2', 'Fill in the missing letters in the paragraph.'), paragraph);
    return card;
  }

  function renderChoice({ start, passage, prompt, options }) {
    const layout = element('div', '', 'exercise-grid');
    const question = element('div', '', 'card answer-form');
    const fieldset = element('fieldset');
    fieldset.append(element('legend', prompt));
    options.forEach((option, index) => {
      const letter = 'ABCD'[index];
      const label = element('label', '', 'option');
      const input = element('input');
      input.type = 'radio';
      input.name = 'answer';
      input.value = letter;
      input.checked = responses.get(start) === letter;
      input.addEventListener('change', () => {
        responses.set(start, letter);
        updateProgress();
      });
      label.append(input, element('b', letter), element('span', option));
      fieldset.append(label);
    });
    question.append(fieldset);
    layout.append(renderPassage(passage), question);
    return layout;
  }

  function renderPassage({ instruction, title, details = [], paragraphs = [], items, table, note }) {
    const card = element('article', '', 'card passage');
    card.append(element('h2', instruction));
    if (title) card.append(element('h3', title));
    for (const [label, text] of details) {
      const line = element('p');
      line.append(element('strong', label), ' ' + text);
      card.append(line);
    }
    for (const text of paragraphs) card.append(element('p', text));
    if (items) {
      const list = element('ul');
      list.append(...items.map(item => element('li', item)));
      card.append(list);
    }
    if (table) card.append(renderTable(table));
    if (note) card.append(element('p', note));
    return card;
  }

  function renderTable({ caption, columns, rows }) {
    const container = element('div', '', 'table-scroll');
    container.tabIndex = 0;
    container.setAttribute('role', 'region');
    container.setAttribute('aria-label', caption);
    const table = element('table');
    table.createCaption().textContent = caption;
    const heading = table.createTHead().insertRow();
    for (const column of columns) {
      const cell = element('th', column);
      cell.scope = 'col';
      heading.append(cell);
    }
    const body = table.createTBody();
    for (const [name, ...values] of rows) {
      const row = body.insertRow();
      const cell = element('th', name);
      cell.scope = 'row';
      row.append(cell, ...values.map(value => element('td', value)));
    }
    container.append(table);
    return container;
  }

  function openScreen(index) {
    current = index;
    reading.hidden = false;
    results.hidden = true;
    renderScreen();
    exercise.focus();
  }

  function finish() {
    const review = document.createDocumentFragment();
    let correct = 0;
    let unanswered = 0;
    for (const screen of screens) {
      const words = screen.text ? [...screen.text.matchAll(/([a-z]+)\[([a-z]+)\]/gi)] : [];
      screen.keys.forEach((key, index) => {
        const number = screen.start + index;
        const response = responses.get(number)?.trim() ?? '';
        const matches = key.toLowerCase() === response.toLowerCase();
        if (matches) correct++;
        if (!response) unanswered++;
        const status = matches ? 'верно' : response ? 'неверно' : 'без ответа';
        const detail = element('details');
        detail.append(element('summary', 'Вопрос ' + number + ' · ' + status));
        const expected = screen.options ? key + '. ' + screen.options['ABCD'.indexOf(key)] : words[index][1] + key;
        const answer = element('span', expected);
        answer.lang = 'en';
        const line = element('p', 'Правильный ответ: ');
        line.append(answer);
        detail.append(line);
        if (response) detail.append(element('p', 'Твой ответ: ' + response));
        if (screen.explanation) detail.append(element('p', screen.explanation));
        review.append(detail);
      });
    }
    byId('summary').textContent = correct + ' из ' + total + ' верно. Без ответа: ' + unanswered + '.';
    byId('answers').replaceChildren(review);
    reading.hidden = true;
    results.hidden = false;
    byId('result-title').focus();
  }

  navigation.addEventListener('click', event => {
    const button = event.target.closest('[data-module]');
    if (button) openScreen(screens.findIndex(screen => screen.module === Number(button.dataset.module)));
  });
  byId('back').addEventListener('click', () => openScreen(current - 1));
  byId('next').addEventListener('click', () => {
    if (current === screens.length - 1) finish();
    else openScreen(current + 1);
  });
  byId('review').addEventListener('click', () => openScreen(current));
  byId('restart').addEventListener('click', () => {
    responses.clear();
    openScreen(0);
  });
  renderScreen();
})();
