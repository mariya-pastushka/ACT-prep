'use client';

import MathPractice from '../../math-practice';
import {mathQuestions} from '../../../../content/practice-14/math.mjs';
import MathFigure from './figures';

const test = {
 id:'math-14',
 title:'Practice 14',
 storageKey:'act-space-practice-14-math-v1',
 questions:mathQuestions,
 nav:[
  {label:'English',href:'/lessons/practice-14'},
  {label:'Mathematics',current:true},
  {label:'Reading',href:'/lessons/practice-14/reading'},
  {label:'Science',href:'/lessons/practice-14/science'},
 ],
 instructions:'Choose one answer per question. Use the given values and diagrams.',
 intro:'После сдачи под каждым вопросом откроется решение на русском с правилом, вычислениями и проверкой.',
};

export default function Practice14Math() {
 return <MathPractice test={test} MathFigure={MathFigure}/>;
}
