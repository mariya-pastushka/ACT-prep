'use client';

import MathPractice from '../../math-practice';
import {mathQuestions} from '../../../../content/practice-13/math.mjs';
import MathFigure from './figures';

const test = {
 id:'math-13',
 title:'Practice 13',
 storageKey:'act-space-practice-13-math-v1',
 questions:mathQuestions,
 nav:[
  {label:'English',href:'/lessons/practice-13'},
  {label:'Mathematics',current:true},
  {label:'Reading',href:'/lessons/practice-13/reading'},
  {label:'Science',href:'/lessons/practice-13/science'},
 ],
 instructions:'Choose one answer per question. Use the given values and diagrams.',
 intro:'После сдачи под каждым вопросом откроется решение на русском с правилом, вычислениями и проверкой.',
};

export default function Practice13Math() {
 return <MathPractice test={test} MathFigure={MathFigure}/>;
}
