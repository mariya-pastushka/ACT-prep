'use client';

import SciencePractice from '../../science/science-practice';
import {scienceQuestions} from '../../../../content/practice-14/science-questions.mjs';
import {scienceLecture,scienceVocabulary} from '../../../../content/practice-14/science-lecture.mjs';
import {ElectrophoresisPassage,GravityPassage} from './science-sources';
import VelocityChoice from './velocity-choice';
import css from './science.module.css';

const groups = [
 {id:'s14-electrophoresis',title:'Protein separation by gel electrophoresis',from:1,to:6,Passage:ElectrophoresisPassage},
 {id:'s14-gravity',title:'Gravity and falling objects',from:7,to:13,Passage:GravityPassage},
];

const choiceLayouts = {
 'velocity-graphs':{Content:VelocityChoice,gridClass:css.graphChoices,choiceClass:css.graphChoice},
};

export default function Practice14Science() {
 return <SciencePractice practiceNumber={14} subtitle="Gel electrophoresis and falling objects"
  storageKey="act-space-practice-14-science-v2" previousStorageKey="act-space-practice-14-science-v1"
  groups={groups} questions={scienceQuestions} choiceLayouts={choiceLayouts}
  lecture={scienceLecture} vocabulary={scienceVocabulary}
  vocabularyTitle="Словарь · pH, белки и движение тел"/>;
}
