import EnglishPractice from '../english-practice';
import {englishTest} from '../../../content/practice-11/english-test.mjs';

export const metadata = {
 title: 'Practice 11 · English · ACT space',
 description: 'Hats: On My Head, On My Mind. Fifteen ACT English questions with linked bilingual explanations and vocabulary.',
};

export default function Page() {
 return <EnglishPractice key={englishTest.id} test={englishTest}/>;
}
