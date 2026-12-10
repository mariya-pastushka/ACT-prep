import { topics } from './vocabulary.js';

const get = id => document.getElementById(id);
const node = (tag, text, className) => {
  const element = document.createElement(tag);
  if (text) element.textContent = text;
  if (className) element.className = className;
  return element;
};
const partLabels = {
  n: ['noun', 'существительное'],
  v: ['verb', 'глагол'],
  adj: ['adjective', 'прилагательное'],
  adv: ['adverb', 'наречие'],
};
const levelLabels = { basic: 'A2–B1', advanced: 'B2–C1' };
const storageKey = 'toefl-lesson-5-vocabulary';
const levelFilter = get('level-filter');
const repeatFilter = get('repeat-only');
const search = get('word-search');
const flip = get('flip');
const term = get('card-term');
const previous = get('previous');
const next = get('next');
const again = get('again');
const known = get('known');
const cardsPanel = get('cards');
const listPanel = get('word-list');
const topicButtons = new Map();
let marks = readMarks();
let currentTopic;
let deck = [];
let position = 0;
let revealed = false;
let listView = false;

function parseTopic(topic) {
  const entries = Object.keys(levelLabels).flatMap(level => topic[level].split('\n').map(line => {
    const [word, part, translation] = line.split('|');
    if (!word || !partLabels[part] || !translation) throw new Error('Invalid vocabulary in ' + topic.id);
    return { word, part, translation, level, id: topic.id + ':' + word + ':' + part };
  }));
  return { ...topic, entries };
}

function readMarks() {
  try {
    const value = JSON.parse(window.localStorage.getItem(storageKey) || '{}');
    if (value && typeof value === 'object' && !Array.isArray(value)) return value;
  } catch {
    get('save-status').textContent = 'Отметки доступны до закрытия или обновления этой страницы.';
  }
  return {};
}

function countMarked(topic, mark) {
  return topic.entries.filter(entry => marks[entry.id] === mark).length;
}

function partButton(entry) {
  const [label, translation] = partLabels[entry.part];
  const button = node('button', '', 'part');
  const text = node('span', label);
  text.lang = 'en';
  text.setAttribute('aria-live', 'polite');
  button.type = 'button';
  button.setAttribute('aria-describedby', 'pos-help');
  button.append(text);
  let restore;
  button.addEventListener('click', () => {
    window.clearTimeout(restore);
    text.lang = 'ru';
    text.textContent = translation;
    restore = window.setTimeout(() => {
      text.lang = 'en';
      text.textContent = label;
    }, 1000);
  });
  return button;
}

function addTopic(topic) {
  const button = node('button', '', 'topic-button');
  const count = node('small');
  button.type = 'button';
  button.setAttribute('aria-controls', 'study');
  button.setAttribute('aria-pressed', 'false');
  button.append(node('strong', topic.title), count);
  button.addEventListener('click', () => {
    history.replaceState(null, '', '#' + topic.id);
    selectTopic(topic);
    get('topic-title').focus();
  });
  topicButtons.set(topic, { button, count });
  get('topic-list').append(button);
}

function updateProgress() {
  for (const [topic, { button, count }] of topicButtons) {
    const mastered = countMarked(topic, 'known');
    button.setAttribute('aria-pressed', String(topic === currentTopic));
    count.textContent = mastered ? 'Знаю ' + mastered + ' из ' + topic.entries.length : topic.entries.length + ' слов';
  }
  const mastered = countMarked(currentTopic, 'known');
  const repeat = countMarked(currentTopic, 'again');
  get('topic-progress').textContent = 'Знаю ' + mastered + ' из ' + currentTopic.entries.length + ' · На повтор ' + repeat;
}

function matchingEntries() {
  const level = levelFilter.value;
  return currentTopic.entries.filter(entry =>
    (level === 'all' || entry.level === level) && (!repeatFilter.checked || marks[entry.id] === 'again'),
  );
}

function selectTopic(topic) {
  currentTopic = topic;
  search.value = '';
  repeatFilter.checked = false;
  levelFilter.value = 'all';
  get('topic-title').textContent = topic.title;
  get('topic-english').textContent = topic.english;
  get('study').hidden = false;
  updateProgress();
  rebuildDeck();
}

function rebuildDeck() {
  deck = matchingEntries();
  position = 0;
  revealed = false;
  renderView();
}

function renderView() {
  cardsPanel.hidden = listView;
  listPanel.hidden = !listView;
  get('card-view').setAttribute('aria-pressed', String(!listView));
  get('list-view').setAttribute('aria-pressed', String(listView));
  if (listView) renderList();
  else renderCard();
}

function renderCard(announce = false) {
  const entry = deck[position];
  get('card-stack').hidden = !entry;
  get('empty-deck').hidden = Boolean(entry);
  get('shuffle').disabled = deck.length < 2;
  if (!entry) {
    get('empty-deck').textContent = 'В этом наборе пока нет слов на повтор. Измени уровень или отключи фильтр.';
    return;
  }
  const front = get('direction').value;
  const englishSide = (front === 'en') !== revealed;
  term.textContent = englishSide ? entry.word : entry.translation;
  term.lang = englishSide ? 'en' : 'ru';
  flip.setAttribute('aria-pressed', String(revealed));
  get('card-level').textContent = levelLabels[entry.level];
  const part = get('card-pos');
  if (part.dataset.part !== entry.part) {
    part.replaceChildren(partButton(entry));
    part.dataset.part = entry.part;
  }
  const mark = marks[entry.id];
  get('card-status').textContent = mark === 'known' ? 'Знаю' : (mark === 'again' ? 'На повтор' : '');
  get('position').textContent = (position + 1) + ' / ' + deck.length;
  previous.disabled = position === 0;
  next.disabled = position === deck.length - 1;
  again.disabled = known.disabled = !revealed;
  if (announce) get('card-announcement').textContent = term.textContent;
}

function move(offset) {
  position += offset;
  revealed = false;
  renderCard(true);
  if (document.activeElement.disabled) flip.focus();
}

function handleCardKey(event) {
  if (!deck.length || listView || event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  const focused = event.target;
  if (focused.closest('input, select, textarea, [contenteditable]')) return;

  // Keyboard users can start from the section heading. Mouse users can also
  // use shortcuts after scrolling to an unfocused card.
  const { top, bottom } = flip.getBoundingClientRect();
  const cardInView = top < window.innerHeight && bottom > 0;
  if (!get('study').contains(focused) && (focused !== document.body || !cardInView)) return;

  let action;
  if (event.key === 'ArrowLeft') action = previous;
  if (event.key === 'ArrowRight') action = next;
  if (event.key === 'ArrowUp' || event.key === 'ArrowDown') action = flip;
  if ((event.key === ' ' || event.key === 'Enter') && !focused.closest('button, a')) action = flip;
  if (!action) return;
  event.preventDefault();
  if (!event.repeat && !action.disabled) action.click();
}

function rate(mark) {
  if (!revealed || !deck[position]) return;
  const entry = deck[position];
  marks = { ...marks, ...readMarks(), [entry.id]: mark };
  try {
    window.localStorage.setItem(storageKey, JSON.stringify(marks));
  } catch {
    get('save-status').textContent = 'Отметки доступны до закрытия или обновления этой страницы.';
  }
  if (repeatFilter.checked && mark === 'known') {
    deck.splice(position, 1);
    position = Math.max(0, Math.min(position, deck.length - 1));
  } else position = Math.min(position + 1, deck.length - 1);
  revealed = false;
  updateProgress();
  renderCard();
  (deck.length ? flip : repeatFilter).focus();
}

function renderList() {
  const normalize = text => text.trim().toLowerCase().replaceAll('ё', 'е');
  const query = normalize(search.value);
  const visible = matchingEntries().filter(entry => normalize(entry.word).includes(query) || normalize(entry.translation).includes(query));
  const rows = visible.map(entry => {
    const row = node('tr');
    const name = node('th');
    name.scope = 'row';
    const word = node('span', entry.word);
    word.lang = 'en';
    name.append(word, node('small', levelLabels[entry.level], 'word-level'));
    const part = node('td');
    part.append(partButton(entry));
    row.append(name, node('td', entry.translation), part);
    return row;
  });
  get('word-rows').replaceChildren(...rows);
  get('word-table').hidden = !rows.length;
  get('empty-list').hidden = Boolean(rows.length);
  get('search-count').textContent = 'Найдено: ' + rows.length;
}

try {
  const collections = topics.map(parseTopic);
  collections.forEach(addTopic);
  selectTopic(collections.find(topic => location.hash === '#' + topic.id) || collections[0]);
  flip.addEventListener('click', () => {
    revealed = !revealed;
    renderCard(true);
  });
  previous.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  document.addEventListener('keydown', handleCardKey);
  again.addEventListener('click', () => rate('again'));
  known.addEventListener('click', () => rate('known'));
  get('direction').addEventListener('change', () => {
    revealed = false;
    renderCard();
  });
  get('shuffle').addEventListener('click', () => {
    for (let i = deck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [deck[i], deck[j]] = [deck[j], deck[i]];
    }
    position = 0;
    revealed = false;
    renderCard(true);
  });
  levelFilter.addEventListener('change', rebuildDeck);
  repeatFilter.addEventListener('change', rebuildDeck);
  search.addEventListener('input', renderList);
  get('card-view').addEventListener('click', () => {
    listView = false;
    renderView();
  });
  get('list-view').addEventListener('click', () => {
    listView = true;
    renderView();
  });
} catch {
  get('load-error').hidden = false;
}
