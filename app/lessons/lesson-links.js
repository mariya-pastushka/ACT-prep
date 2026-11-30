'use client';

import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {practices} from './lesson-catalog.mjs';
import styles from './lesson-navigation.module.css';

export default function LessonLinks() {
 const path = usePathname();
 const match = path?.match(/^\/lessons\/practice-(\d+)(\/(?:reading|math|science))?\/?$/);
 const number = match ? Number(match[1]) : 0;
 const section = match?.[2] ?? '';
 const previous = number > 1 ? practices[number-2] : null;
 const next = number || path === '/lessons/trial' ? practices[number] : null;
 return <nav className={styles.links} aria-label="Practice navigation">
  <Link href="/lessons">← Lessons</Link>
  {previous && <Link href={previous.href + section} className={styles.step}>← {previous.label}</Link>}
  {next && <Link href={next.mathOnly ? next.href : next.href + section} className={styles.step}
   aria-label={'Next practice: ' + next.label + (next.mathOnly ? ' · Mathematics' : '')}>{next.label} →</Link>}
 </nav>;
}
