import EnglishPractice from '../../english-practice';
import {readingTest} from '../../../../content/practice-12/reading-test.mjs';
import layout from '../../practice-9/reading/reading.module.css';

export const metadata = {
 title:'Practice 12 · Reading · ACT space',
 description:'Ten ACT Reading questions on butterfly wings, structural color, and LEDs, with linked bilingual explanations and vocabulary.',
};

const ranges = new Map(readingTest.questions.flatMap(question => question.evidenceLines));
for (const {from, to} of readingTest.readingNotebook.vocabulary) {
 if (!ranges.has(from)) ranges.set(from, to);
}

const highlightSelectors = [...ranges].filter(([from, to]) => from < to).map(([from, to]) => {
 const lines = Array.from({length:to - from + 1}, (_, index) => '#source-line-' + (from + index));
 return '[data-practice="practice-12-reading"]:has(#source-line-' + from + ':target) :is(' + lines.join(',') + ')';
});

const highlight = highlightSelectors.join(',') + ` {
 background: #f4db85;
 border-radius: 3px;
 text-decoration: underline;
 text-decoration-color: #805096;
 text-decoration-thickness: 2px;
 text-underline-offset: 3px;
}`;

export default function Page() {
 return (
  <div className={layout.page} data-practice={readingTest.id}>
   <style>{highlight}</style>
   <EnglishPractice key={readingTest.id} test={readingTest} splitReading />
  </div>
 );
}
