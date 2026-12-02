import { cities, getRows, years } from './archive.mjs';

const number = new Intl.NumberFormat('ru-KZ');
const byId = id => document.getElementById(id);
const form = byId('score-form');
const total = byId('total');
const qualification = byId('qualification');
const initialMessage = qualification.textContent;

function clearResult() {
  total.textContent = '—';
  qualification.textContent = initialMessage;
}

form.addEventListener('submit', event => {
  event.preventDefault();
  const scores = Array.from(form.querySelectorAll('input'), input => input.valueAsNumber);
  const [math, reasoning] = scores;
  const missing = [];
  if (math < 140) missing.push(`по математике — ${140 - math}`);
  if (reasoning < 120) missing.push(`по количественным характеристикам — ${120 - reasoning}`);
  total.textContent = number.format(scores.reduce((sum, score) => sum + score, 0));
  qualification.textContent = missing.length
    ? `Не хватает баллов до порога: ${missing.join(', ')}.`
    : 'Оба порога набраны. Грант зависит от места в рейтинге выбранной школы.';
});
form.addEventListener('input', clearResult);
form.addEventListener('reset', clearResult);

const year = byId('year');
const city = byId('city');
const note = byId('archive-note');
const table = byId('archive-rows');
const empty = byId('archive-empty');
const archiveSources = byId('archive-sources');

for (const name of cities) city.add(new Option(name, name));

function renderArchive() {
  const selectedYear = Number(year.value);
  const data = years[selectedYear];
  const rows = getRows(selectedYear, city.value);
  const method = data.note ?? 'Минимум среди обладателей гранта по годовому отчёту НИШ.';
  note.textContent = `${selectedYear}–${selectedYear + 1} учебный год · до ${number.format(data.max)} баллов. ${method}`;
  byId('score-heading').textContent = selectedYear < 2023 ? 'Минимальный балл' : 'Первая волна';
  byId('reserve-heading').hidden = selectedYear !== 2026;
  table.replaceChildren();
  empty.hidden = rows.length > 0;
  for (const { name, score, reserve } of rows) {
    const row = table.insertRow();
    const school = document.createElement('th');
    school.scope = 'row';
    school.textContent = 'НИШ ' + name;
    row.append(school);
    row.insertCell().textContent = number.format(score);
    if (reserve !== null) row.insertCell().textContent = number.format(reserve);
  }
  archiveSources.replaceChildren();
  for (const [label, url] of data.sources) {
    if (archiveSources.childNodes.length) archiveSources.append(' · ');
    const link = document.createElement('a');
    link.href = url;
    link.textContent = label;
    archiveSources.append(link);
  }
}

year.addEventListener('change', renderArchive);
city.addEventListener('change', renderArchive);
renderArchive();
