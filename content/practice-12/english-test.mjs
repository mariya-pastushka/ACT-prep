import {passage} from './english-passage.mjs';
import {questions, evidenceRu} from './english-questions.mjs';
import {lecture, lectureRu, vocabularyNotebook} from './english-lecture.mjs';

export const englishTest = {
 id: 'practice-12-english',
 title: 'Practice 12',
 storageKey: 'act-space-practice-12-english-v1',
 nav: [
  {label: 'English', current: true},
  {label: 'Mathematics', href: '/lessons/practice-12/math'},
  {label: 'Reading', href: '/lessons/practice-12/reading'},
  {label: 'Science', href: '/lessons/practice-12/science'},
 ],
 passage,
 questions,
 evidenceRu,
 lecture,
 lectureRu,
 readingNotebook: vocabularyNotebook,
 instructions: 'Read the passage and answer Questions 16–30. Select an underlined phrase or numbered marker to jump to its question. Question 24 asks which replacement is NOT acceptable.',
 introNote: 'После сдачи под каждым вопросом откроются объяснения на английском и подробный разбор на русском. Ссылки ведут к подсвеченному месту в тексте.',
 lectureTitle: 'Мини-конспект по Practice 12 English',
 notebook: [
  'Отметь время каждого действия и найди грамматическую основу в каждой части предложения.',
  'Прочитай замену вместе со словами до и после подчёркивания. Проверь, к чему относится оборот или местоимение.',
  'Для вопросов о содержании сформулируй задачу абзаца и объясни, как выбранный вариант её выполняет.',
 ],
};
