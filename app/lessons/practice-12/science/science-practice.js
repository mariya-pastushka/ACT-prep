'use client';

import SciencePractice from '../../science/science-practice';
import {scienceQuestions} from '../../../../content/practice-12/science-questions.mjs';
import {scienceLecture, scienceVocabulary} from '../../../../content/practice-12/science-lecture.mjs';
import {SoilPassage, CandyPassage} from './science-sources';

const groups = [
 {id:'s12-soil', title:'Soil composition', from:1, to:6, Passage:SoilPassage},
 {id:'s12-candy', title:'Rock candy and cooling', from:7, to:11, Passage:CandyPassage},
];

export default function Practice12Science() {
 return <SciencePractice practiceNumber={12} subtitle="Soil composition and rock candy"
  storageKey="act-space-practice-12-science-v1" groups={groups} questions={scienceQuestions}
  lecture={scienceLecture} vocabulary={scienceVocabulary}
  vocabularyTitle="Словарь · почва, графики и охлаждение"/>;
}
