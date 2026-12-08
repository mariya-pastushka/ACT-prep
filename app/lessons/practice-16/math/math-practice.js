'use client';

import MathPractice from '../../math-practice';
import {mathQuestions} from '../../../../content/practice-16/math.mjs';
import MathFigure from './figures';

const test = {
 id:'math-16',
 title:'Practice 16',
 storageKey:'act-space-practice-16-math-v2',
 previousStorageKey:'act-space-practice-16-math-v1',
 questions:mathQuestions,
 nav:[{label:'Mathematics',current:true}],
 instructions:'Choose one answer per question. Use the given values and diagrams.',
 intro:'После сдачи под каждым вопросом откроется решение на русском с правилом, вычислениями и проверкой.',
};

export default function Practice16Math() {
 return <MathPractice test={test} MathFigure={MathFigure}/>;
}
