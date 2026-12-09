'use client';

import SciencePractice from '../../science/science-practice';
import {scienceQuestions} from '../../../../content/practice-14/science-questions.mjs';
import {scienceLecture,scienceVocabulary} from '../../../../content/practice-14/science-lecture.mjs';
import {ElectrophoresisPassage} from './science-sources';

const groups = [
 {id:'s14-electrophoresis',title:'Protein separation by gel electrophoresis',from:1,to:6,Passage:ElectrophoresisPassage},
];

export default function Practice14Science() {
 return <SciencePractice practiceNumber={14} subtitle="Part 1 · Gel electrophoresis"
  storageKey="act-space-practice-14-science-v1" groups={groups} questions={scienceQuestions}
  lecture={scienceLecture} vocabulary={scienceVocabulary}
  vocabularyTitle="Словарь · pH, белки и графики"/>;
}
