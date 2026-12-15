import { subjects } from './subjects.mjs';
import { showMathCourse } from './math-course.mjs';
import { showLogicTrial } from './logic-trial.mjs';

const params = new URLSearchParams(location.search);
const subject = params.get('subject');

if (subject === 'math') {
  showMathCourse(subjects.math, params.get('lesson'));
} else if (subject === 'logic') {
  showLogicTrial(subjects.logic.name);
} else if (Object.hasOwn(subjects, subject)) {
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
