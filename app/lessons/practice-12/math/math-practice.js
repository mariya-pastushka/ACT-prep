'use client';

import MathPractice from '../../math-practice';
import {mathQuestions} from '../../../../content/practice-12/math.mjs';
import MathFigure from './figures';

const test = {
 id: 'math-12',
 title: 'Practice 12',
 storageKey: 'act-space-practice-12-math-v1',
 questions: mathQuestions,
 nav: [
  {label:'English', href:'/lessons/practice-12'},
  {label:'Mathematics', current:true},
  {label:'Reading', href:'/lessons/practice-12/reading'},
  {label:'Science', href:'/lessons/practice-12/science'},
 ],
 instructions: 'Choose one answer per question. Use the labeled quantities and the shapes of the graphs.',
 intro: 'После сдачи под каждой задачей появится разбор на русском: нужное правило, шаги решения и проверка.',
};

export default function Practice12Math() {
 return <MathPractice test={test} MathFigure={MathFigure}/>;
}
