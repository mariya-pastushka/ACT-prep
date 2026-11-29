'use client';

import MathPractice from '../../math-practice';
import { mathQuestions, mathStorageKey } from '../../../../content/practice-11/math.mjs';
import MathFigure from './figures';

const test = {
 id: 'math-11',
 title: 'Practice 11',
 storageKey: mathStorageKey,
 questions: mathQuestions,
 nav: [
  {label: 'English', href: '/lessons/practice-11'},
  {label: 'Mathematics', current: true},
  {label: 'Reading', href: '/lessons/practice-11/reading'},
  {label: 'Science', href: '/lessons/practice-11/science'},
 ],
 instructions: 'Choose one answer per question. Use the labels and values shown in each figure.',
 intro: 'После проверки под каждой задачей откроется подробное решение на русском. В №6 формулировка восстановлена по графику и ключу. В №11 исправлен знак в варианте D.',
};

export default function Practice11Math() {
 return <MathPractice test={test} MathFigure={MathFigure} />;
}
