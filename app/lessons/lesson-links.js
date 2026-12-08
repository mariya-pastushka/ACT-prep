'use client';

import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {practices} from './lesson-catalog.mjs';
import styles from './lesson-navigation.module.css';

function sectionHref(practice, section) {
 if (!section || (practice.sections && !practice.sections.includes(section))) return practice.href;
 return `/lessons/practice-${practice.number}${section}`;
}

export default function LessonLinks() {
 const path = usePathname();
 const match = path?.match(/^\/lessons\/practice-(\d+)(\/(?:reading|math|science))?\/?$/);
 const index = practices.findIndex(practice => practice.number === Number(match?.[1]));
 const section = match?.[2] ?? '';
 const previous = index > 0 ? practices[index - 1] : null;
 const next = index >= 0 ? practices[index + 1] : path === '/lessons/trial' ? practices[0] : null;
 return <nav className={styles.links} aria-label="Practice navigation">
  <Link href="/lessons">← Lessons</Link>
  {previous && <Link href={sectionHref(previous, section)} className={styles.step}>← {previous.label}</Link>}
  {next && <Link href={sectionHref(next, section)} className={styles.step}
   aria-label={'Next practice: ' + next.label}>{next.label} →</Link>}
 </nav>;
}
