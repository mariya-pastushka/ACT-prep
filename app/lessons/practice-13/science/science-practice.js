'use client';

import SciencePractice from '../../science/science-practice';
import {scienceQuestions} from '../../../../content/practice-13/science-questions.mjs';
import {scienceLecture, scienceVocabulary} from '../../../../content/practice-13/science-lecture.mjs';
import {YeastPassage, VirusPassage} from './science-sources';

const groups = [
 {id:'s13-yeast', title:'Yeast and the citric cycle', from:1, to:6, Passage:YeastPassage},
 {id:'s13-virus', title:'Seasonal infection and mortality data', from:7, to:11, Passage:VirusPassage},
];

export default function Practice13Science() {
 return <SciencePractice practiceNumber={13} subtitle="Yeast pathways and seasonal data"
  storageKey="act-space-practice-13-science-v1" groups={groups} questions={scienceQuestions}
  lecture={scienceLecture} vocabulary={scienceVocabulary}
  vocabularyTitle="Словарь · ферменты, таблицы и графики"/>;
}
