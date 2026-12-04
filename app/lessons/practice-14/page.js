import EnglishPractice from '../english-practice';
import {englishTest} from '../../../content/practice-14/english-test.mjs';

export const metadata = {
 title:'Practice 14 · English · ACT space',
 description:'Black Holes—Astronomy’s Great Mystery. ACT English questions 46–60 with linked bilingual explanations and vocabulary.',
};

export default function Page() {
 return <EnglishPractice key={englishTest.id} test={englishTest}/>;
}
