import {readingPassage} from './reading-passage.mjs';
import {readingQuestions, readingEvidenceRu} from './reading-questions.mjs';
import {readingLecture, readingLectureRu, readingNotebook} from './reading-lecture.mjs';

export const readingTest = {
 id:'practice-12-reading',
 title:'Practice 12',
 sectionLabel:'Reading',
 storageKey:'act-space-practice-12-reading-v1',
 passage:readingPassage,
 questions:readingQuestions,
 evidenceRu:readingEvidenceRu,
 lecture:readingLecture,
 lectureRu:readingLectureRu,
 readingNotebook,
 nav:[
  {label:'English', href:'/lessons/practice-12'},
  {label:'Mathematics', href:'/lessons/practice-12/math'},
  {label:'Reading', current:true},
  {label:'Science', href:'/lessons/practice-12/science'},
 ],
 instructions:'Read the passage and answer Questions 1–10. On desktop and tablet, scroll the passage and questions separately. After checking, select a line reference to highlight the evidence.',
 introNote:'После сдачи откроются объяснения на английском и подробные разборы на русском. Нажми на ссылку со строками, чтобы подсветить нужный отрывок.',
 lectureTitle:'Мини-конспект по Practice 12 Reading',
 lectureTag:'reading strategies and vocabulary',
 lectureLocked:'The reading strategies and vocabulary open after you check your answers.',
 notebook:[
  'Запиши значение employ и lost именно в этом отрывке. К каждому выпиши слова, которые помогли понять смысл.',
  'Стрелками покажи путь света в наноструктуре и отдельно подпиши роль пигмента, отверстий и зеркального слоя у парусников.',
  'Для вопроса с NOT найди, где есть результат, а где прямо поясняется причина.',
 ],
};
