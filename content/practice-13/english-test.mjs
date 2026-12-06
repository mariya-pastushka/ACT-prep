import {passage} from './english-passage.mjs';
import {questions,evidenceRu} from './english-questions.mjs';
import {lecture,lectureRu,vocabularyNotebook} from './english-lecture.mjs';

export const englishTest = {
 id:'practice-13-english',
 title:'Practice 13',
 storageKey:'act-space-practice-13-english-v1',
 nav:[
  {label:'English',current:true},
  {label:'Mathematics',href:'/lessons/practice-13/math'},
  {label:'Reading',href:'/lessons/practice-13/reading'},
  {label:'Science',href:'/lessons/practice-13/science'},
 ],
 passage,questions,evidenceRu,lecture,lectureRu,
 readingNotebook:vocabularyNotebook,
 instructions:'Read the passage and answer Questions 31–45. Select an underlined phrase or numbered marker to jump to its question. Question 36 refers to the numbered sentences in the first paragraph.',
 introNote:'После сдачи под каждым вопросом откроются разборы на английском и русском. Ссылки ведут к подсвеченным фрагментам текста.',
 lectureTitle:'Мини-конспект по Practice 13 English',
 notebook:[
  'Перед выбором прочитай всю фразу вместе с подстановкой.',
  'Отметь грамматические основы, владельца и слова, на которые ссылаются местоимения.',
  'В вопросе о цели выпиши каждую функцию и проверь её отдельно.',
 ],
};
