import {readingPassage} from './reading-passage.mjs';
import {readingQuestions, readingEvidenceRu} from './reading-questions.mjs';
import {readingLecture, readingLectureRu, readingNotebook} from './reading-lecture.mjs';

export const readingTest = {
 id: 'practice-11-reading',
 title: 'Practice 11',
 sectionLabel: 'Reading',
 storageKey: 'act-space-practice-11-reading-v1',
 passage: readingPassage,
 questions: readingQuestions,
 evidenceRu: readingEvidenceRu,
 lecture: readingLecture,
 lectureRu: readingLectureRu,
 readingNotebook,
 nav: [
  {label: 'English', href: '/lessons/practice-11'},
  {label: 'Mathematics', href: '/lessons/practice-11/math'},
  {label: 'Reading', current: true},
  {label: 'Science', href: '/lessons/practice-11/science'},
 ],
 instructions: 'Read the passage and answer Questions 1–10. On desktop and tablet, scroll the passage and questions separately. After checking, select a line reference to highlight the cited passage.',
 introNote: 'После проверки откроются разборы на английском и русском со ссылками на строки. В конце есть мини-конспект, словарь и короткие упражнения.',
 lectureTitle: 'Мини-конспект по Practice 11 Reading',
 lectureTag: 'reading strategies and vocabulary',
 lectureLocked: 'The reading strategies and vocabulary open after you check your answers.',
 notebook: [
  'Для значения слова проверь предложение и ближайшие примеры. Для местоимения прочитай, кого перечисляют после него.',
  'При EXCEPT найди три подтверждения. Для вопроса о возрасте или профессии подпиши, к кому относится каждая деталь.',
  'Для вопросов о главной мысли и её применении сформулируй идею без имён, затем проверь вариант на этой схеме.',
 ],
};
