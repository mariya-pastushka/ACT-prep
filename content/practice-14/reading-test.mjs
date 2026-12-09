import {readingPassage} from './reading-passage.mjs';
import {readingQuestions,readingEvidenceRu} from './reading-questions.mjs';
import {readingLecture,readingLectureRu,readingNotebook} from './reading-lecture.mjs';

export const readingTest = {
 id:'practice-14-reading',
 title:'Practice 14',
 sectionLabel:'Reading',
 storageKey:'act-space-practice-14-reading-v1',
 passage:readingPassage,
 questions:readingQuestions,
 evidenceRu:readingEvidenceRu,
 lecture:readingLecture,
 lectureRu:readingLectureRu,
 readingNotebook,
 nav:[
  {label:'English',href:'/lessons/practice-14'},
  {label:'Mathematics',href:'/lessons/practice-14/math'},
  {label:'Reading',current:true},
  {label:'Science',href:'/lessons/practice-14/science'},
 ],
 instructions:'Read the passage and answer Questions 1–10. On desktop and tablet, scroll the passage and questions separately. After checking, select a line reference to highlight the evidence.',
 introNote:'Под каждым абзацем можно открыть перевод. После сдачи появятся объяснения на английском и русском со ссылками на строки текста.',
 lectureTitle:'Мини-конспект по Practice 14 Reading',
 lectureTag:'reading strategies and vocabulary',
 lectureLocked:'The reading strategies and vocabulary open after you check your answers.',
 notebook:[
  'Подписывай у каждого числа то, что посчитали, и период, к которому оно относится.',
  'В вопросах о причине найди слова because или since и проверь, какая мысль объясняет другую.',
  'В вопросах с EXCEPT сначала найди опору для трёх утверждений.',
 ],
};
