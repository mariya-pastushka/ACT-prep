import {passage} from './english-passage.mjs';
import {questions,evidenceRu} from './english-questions.mjs';
import {lecture,lectureRu,vocabularyNotebook} from './english-lecture.mjs';

export const englishTest = {
 id:'practice-14-english',
 title:'Practice 14',
 storageKey:'act-space-practice-14-english-v1',
 nav:[
  {label:'English',current:true},
  {label:'Mathematics',href:'/lessons/practice-14/math'},
  {label:'Reading',href:'/lessons/practice-14/reading'},
  {label:'Science',href:'/lessons/practice-14/science'},
 ],
 passage,questions,evidenceRu,lecture,lectureRu,
 readingNotebook:vocabularyNotebook,
 instructions:'Read the passage and answer Questions 46–60. Select an underlined phrase or numbered marker to jump to its question. Question 54 asks for the alternative that is NOT acceptable. Question 60 refers to the whole passage.',
 introNote:'После сдачи под каждым вопросом откроются разборы на английском и русском. Ссылки ведут к подсвеченным фрагментам текста.',
 lectureTitle:'Мини-конспект по Practice 14 English',
 notebook:[
  'Найди грамматическую основу и прочитай замену вместе со словами за границей подчёркивания.',
  'Определи, что связывает две мысли: уступка, контраст, причина или следствие.',
  'Для перехода, удаления и цели проверь, что утверждает сам текст и что из него можно вывести.',
 ],
};
