'use client';

import SciencePractice from '../../science/science-practice';
import {scienceQuestions} from '../../../../content/practice-7/science-questions.mjs';
import {scienceLecture, scienceVocabulary} from '../../../../content/practice-7/science-lecture.mjs';
import {OceanPassage, AntibioticPassage} from './science-sources';

const groups = [
 {id: 'ocean-title', title: 'Ocean zones', from: 1, to: 5, Passage: OceanPassage},
 {id: 'antibiotic-title', title: 'Bacterial elimination', from: 6, to: 10, Passage: AntibioticPassage},
];

export default function Practice7Science() {
 return <SciencePractice practiceNumber={7} subtitle="Ocean zones and bacterial elimination"
  storageKey="act-space-practice-7-science-v1" groups={groups} questions={scienceQuestions}
  lecture={scienceLecture} vocabulary={scienceVocabulary} vocabularyTitle="Словарь к двум текстам" />;
}
