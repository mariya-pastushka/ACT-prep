import EnglishPractice from '../english-practice';
import {englishTest} from '../../../content/practice-13/english-test.mjs';

export const metadata = {
 title:'Practice 13 · English · ACT space',
 description:'Going Underground. ACT English questions 31–45 with bilingual explanations, linked evidence, and vocabulary.',
};

export default function Page() {
 return <EnglishPractice key={englishTest.id} test={englishTest}/>;
}
