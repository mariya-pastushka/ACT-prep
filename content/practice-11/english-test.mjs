import {passage} from './english-passage.mjs';
import {questions, evidenceRu} from './english-questions.mjs';
import {lecture, lectureRu, vocabularyNotebook} from './english-lecture.mjs';

export const englishTest = {
 id: 'practice-11-english',
 title: 'Practice 11',
 storageKey: 'act-space-practice-11-english-v1',
 nav: [
  {label: 'English', current: true},
  {label: 'Mathematics', href: '/lessons/practice-11/math'},
  {label: 'Reading', href: '/lessons/practice-11/reading'},
  {label: 'Science', href: '/lessons/practice-11/science'},
 ],
 passage,
 questions,
 evidenceRu,
 lecture,
 lectureRu,
 readingNotebook: vocabularyNotebook,
 instructions: 'Read the passage and answer Questions 1–15. Select an underlined phrase or numbered marker to jump to its question. Question 1 asks which replacement is NOT acceptable. Question 15 refers to the whole passage.',
 introNote: 'После проверки под каждым вопросом откроются доказательства на английском и пошаговый разбор на русском. Нажми ссылку в разборе, чтобы перейти к нужной фразе с подсветкой.',
 lectureTitle: 'Мини-конспект по Practice 11 English',
 notebook: [
  'Сначала читай весь отрывок вокруг подчёркивания. Для значения слова ищи подсказку в соседней фразе.',
  'Проверь подлежащее и сказуемое каждой части. Сравни конструкции think of myself, whose search и my family gave.',
  'Если выбираешь, оставить или добавить фразу, объясни её работу в абзаце и проверь, поддерживает ли она главную мысль.',
 ],
};
