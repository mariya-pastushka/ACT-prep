'use client';

import SciencePractice from '../../science/science-practice';
import {scienceQuestions} from '../../../../content/practice-11/science-questions.mjs';
import {scienceLecture, scienceVocabulary} from '../../../../content/practice-11/science-lecture.mjs';
import {HemoglobinPassage, SeismicPassage, QuestionExtras} from './science-sources';

const groups = [
 {id:'s11-hemoglobin', title:'Hemoglobin saturation', from:1, to:5, Passage:HemoglobinPassage},
 {id:'s11-seismic', title:'Seismic waves and earthquake data', from:6, to:10, Passage:SeismicPassage},
];

export default function Practice11Science() {
 return <SciencePractice practiceNumber={11} subtitle="Hemoglobin saturation and earthquakes"
  storageKey="act-space-practice-11-science-v1" groups={groups} questions={scienceQuestions}
  lecture={scienceLecture} vocabulary={scienceVocabulary} QuestionExtras={QuestionExtras}
  vocabularyTitle="Словарь · графики, гемоглобин и сейсмология" />;
}
