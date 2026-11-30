import EnglishPractice from '../english-practice';
import {englishTest} from '../../../content/practice-12/english-test.mjs';

export const metadata = {
 title: 'Practice 12 · English · ACT space',
 description: 'A Diamond in the Rough. ACT English questions 16–30 with linked bilingual explanations and vocabulary.',
};

export default function Page() {
 return <EnglishPractice key={englishTest.id} test={englishTest}/>;
}
