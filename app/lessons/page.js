import Link from 'next/link';
import {cookies} from 'next/headers';
import {redirect} from 'next/navigation';
import {readSession, sessionCookie} from '../../lib/student-session.mjs';
import LessonList from './lesson-list';
import styles from './lesson-navigation.module.css';

export const metadata = {title: 'Lessons · ACT space'};

export default async function Lessons() {
 const session = readSession((await cookies()).get(sessionCookie)?.value);
 if (!session) redirect('/login?next=/lessons');
 return <div lang="en" className="wrap">
  <header className="nav">
   <Link href="/" className="brand"><svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="#a77abb" strokeWidth="1.7" aria-hidden="true"><path d="M12 1v22M1 12h22M4.2 4.2l15.6 15.6M4.2 19.8L19.8 4.2"/></svg> ACT<span className="brand-light">space.</span></Link>
   <div className={styles.logout}>
    <Link href="/">← Home</Link>
    <form action="/api/student-session" method="post"><button name="action" value="logout" type="submit" lang="ru">Выйти</button></form>
   </div>
  </header>
  <main style={{minHeight:'70vh',padding:'60px 0'}}>
   <span className="eyebrow">YOUR NEXT CHAPTER</span>
   <h1 style={{fontSize:'clamp(38px,6vw,64px)',lineHeight:1.1,letterSpacing:'-2px'}}>A little progress.<br/><span className="purple">One lesson at a time.</span></h1>
   <p>Explore your starting point with an interactive ACT diagnostic.</p>
   <LessonList key={session.scope} scope={session.scope}/>
  </main>
  <footer style={{padding:'20px 0',fontSize:12}}>Created by <a href="https://t.me/disanura">Диас Муратов · @disanura ↗︎</a></footer>
 </div>;
}
