import { subjects } from './subjects.mjs';

const subject = new URLSearchParams(location.search).get('subject');

if (Object.hasOwn(subjects, subject)) {
  const { name, topics } = subjects[subject];
  document.title = name + ' · НИШ space';
  document.querySelector('#subject-title').textContent = name;

  const list = document.querySelector('#topic-list');
  for (const topic of topics) {
    const item = document.createElement('li');
    item.textContent = topic;
    list.append(item);
  }
  document.querySelector('#catalog').hidden = false;
} else {
  document.querySelector('#missing-subject').hidden = false;
}
