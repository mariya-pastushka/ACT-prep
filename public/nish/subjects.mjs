import { fractionLessons } from './fractions.mjs';
import { wordProblemLessons } from './word-problems.mjs';
import { decimalGroups } from './decimals.mjs';

export const subjects = {
  math: {
    name: 'Математика',
    quarters: [
      {
        name: 'I четверть',
        topics: [
          { number: 1, title: 'Натуральные числа и порядок действий' },
          { number: 2, title: 'Делимость чисел' },
          { number: 3, title: 'Периметр и площадь' },
          { number: 4, title: 'Текстовые задачи' },
        ],
      },
      {
        name: 'II четверть',
        topics: [{ number: 5, title: 'Действия с обыкновенными дробями', lessons: fractionLessons }],
      },
      {
        name: 'III четверть',
        unit: { id: 'decimals', title: 'Раздел 6. Десятичные дроби', topics: decimalGroups },
        topics: [{ number: 6, title: 'Текстовые задачи на дроби', lessons: wordProblemLessons }],
      },
      { name: 'IV четверть', topics: [] },
    ],
  },
  logic: {
    name: 'Логика',
  },
  russian: {
    name: 'Русский язык',
    topics: [
      'Безударные гласные в корне',
      'Части речи',
      'Главные члены предложения',
      'Знаки препинания при перечислении',
      'Главная мысль текста',
    ],
  },
  science: {
    name: 'Естествознание',
    topics: [
      'Свойства и состояния воды',
      'Воздух и погода',
      'Строение растений',
      'Животные и среда обитания',
      'Наблюдения и простые опыты',
    ],
  },
  english: {
    name: 'Английский',
    topics: [
      'Глагол to be',
      'Present Simple',
      'Present Continuous',
      'Предлоги места и времени',
      'Чтение коротких текстов',
    ],
  },
};
