export const trial = {
 label: 'Trial Lesson', href: '/lessons/trial',
 description: '45-minute guided lesson · 25 questions + a writing task',
};

const subjects = 'English + Mathematics + Reading + Science';
const totals = [50, 52, 53, 51, 51, 53, 50, 52, 51, 52, 50];

export const practices = [...totals.map((total, index) => {
 const number = index + 1;
 const detail = number <= 2 ? ' · mini-lectures' : number === 9 || number === 10 ? ' · evidence + review' : '';
 return {
  number, label: 'Practice ' + number, href: '/lessons/practice-' + number,
  description: subjects + ' · ' + total + ' questions' + detail,
 };
}), {
 number: 12,
 label: 'Practice 12',
 href: '/lessons/practice-12',
 markKey: '/lessons/practice-12/math',
 description: subjects + ' · 51 questions',
}, {
 number: 13,
 label: 'Practice 13',
 href: '/lessons/practice-13',
 description: subjects + ' · 51 questions',
 sections: ['', '/math', '/reading', '/science'],
}, {
 number: 14,
 label: 'Practice 14',
 href: '/lessons/practice-14',
 description: 'English + Mathematics + Reading · 40 questions',
 sections: ['', '/math', '/reading'],
}, {
 number: 16,
 label: 'Practice 16',
 href: '/lessons/practice-16/math',
 description: 'Mathematics · 15 questions',
 sections: ['/math'],
}];
