import { subjects } from './subjects.mjs';
import { showMathCourse } from './math-course.mjs';
import { showLogicTrial } from './logic-trial.mjs';

const params = new URLSearchParams(location.search);
const subject = params.get('subject');

if (params.get('grade') === '6') {
  document.querySelector('#course-grade').textContent = 'Подготовка к НИШ · 6 класс';
  document.querySelector('.nav .outline').href = '/nish#prep-6';
  document.querySelector('#missing-subject a').href = '/nish#prep-6';
  if (subject === 'math') {
    const { gradeSixMath } = await import('./ratios.mjs');
    showMathCourse(gradeSixMath, params.get('lesson'));
  } else if (Object.hasOwn(subjects, subject)) {
    const { name } = subjects[subject];
    document.title = name + ' · 6 класс · НИШ space';
    document.querySelector('#subject-title').textContent = name;
    document.querySelector('#grade-placeholder').hidden = false;
  } else {
    document.querySelector('#missing-subject').hidden = false;
  }
} else if (subject === 'math') {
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
