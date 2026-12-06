import {readingPassage} from './reading-passage.mjs';
import {readingQuestions,readingEvidenceRu} from './reading-questions.mjs';
import {readingLecture,readingLectureRu,readingNotebook} from './reading-lecture.mjs';

export const readingTest = {
 id:'practice-13-reading',
 title:'Practice 13',
 sectionLabel:'Reading',
 storageKey:'act-space-practice-13-reading-v1',
 passage:readingPassage,
 questions:readingQuestions,
 evidenceRu:readingEvidenceRu,
 lecture:readingLecture,
 lectureRu:readingLectureRu,
 readingNotebook,
 nav:[
  {label:'English',href:'/lessons/practice-13'},
  {label:'Mathematics',href:'/lessons/practice-13/math'},
  {label:'Reading',current:true},
  {label:'Science',href:'/lessons/practice-13/science'},
 ],
 instructions:'Read the passage and answer Questions 1–10. On desktop and tablet, scroll the passage and questions separately. After checking, select a line reference to highlight the evidence.',
 introNote:'После сдачи откроются объяснения на английском и подробные разборы на русском. Нажми на ссылку со строками, чтобы подсветить нужный отрывок.',
 lectureTitle:'Мини-конспект по Practice 13 Reading',
 lectureTag:'reading strategies and vocabulary',
 lectureLocked:'The reading strategies and vocabulary open after you check your answers.',
 notebook:[
  'Отметь, где настоящее, а где воспоминание. Для вопроса об изменении выпиши улику из каждого периода.',
  'Для вопроса об эмоциях проверь, чьё поведение описано и кому принадлежит реакция.',
  'Для слова в контексте прочитай следующее предложение или сравнение. Затем подставь выбранное значение.',
 ],
};
