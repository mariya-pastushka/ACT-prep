'use client';

import Link from 'next/link';
import {useEffect, useState} from 'react';
import {practices, trial} from './lesson-catalog.mjs';
import styles from './lesson-navigation.module.css';

function readMarks(key) {
 const value = JSON.parse(localStorage.getItem(key) ?? '[]');
 return Array.isArray(value) ? value : [];
}

export default function LessonList({scope}) {
 const key = 'act-space-practice-marks:' + scope;
 const [marks, setMarks] = useState([]);
 const [ready, setReady] = useState(false);
 const [error, setError] = useState(false);

 useEffect(() => {
  function refresh() {
   try { setMarks(readMarks(key)); }
   catch { setError(true); }
  }
  function sync(event) { if (event.key === key || event.key === null) refresh(); }
  refresh();
  setReady(true);
  window.addEventListener('storage', sync);
  return () => window.removeEventListener('storage', sync);
 }, [key]);

 function toggle(markKey) {
  try {
   const current = readMarks(key);
   const updated = current.includes(markKey) ? current.filter(item => item !== markKey) : [...current, markKey];
   localStorage.setItem(key, JSON.stringify(updated));
   setMarks(updated);
   setError(false);
  } catch {
   setError(true);
  }
 }

 return <>
  <p className={styles.hint} lang="ru">Нажми на квадрат рядом с тестом, чтобы отметить прохождение.</p>
  {error && <p className={styles.hint} role="alert" lang="ru">Браузер не смог сохранить отметку.</p>}
  <ul className={styles.catalog}>
   {[trial, ...practices].map(({label, href, description, markKey = href}) => {
    const marked = marks.includes(markKey);
    return <li key={href}>
     <div className={styles.controls}>
      <Link className={'button yellow ' + (marked ? styles.marked : '')} href={href}>
       <span>{label}</span><span aria-hidden="true">↗︎</span>
      </Link>
      <button type="button" className={styles.mark} aria-label={label + ' · completed'}
       title={marked ? 'Снять отметку' : 'Отметить как пройденное'}
       aria-pressed={marked} disabled={!ready} onClick={() => toggle(markKey)}>
       {marked && <span aria-hidden="true">✓</span>}
      </button>
     </div>
     <p className={styles.description}>{description}</p>
    </li>;
   })}
  </ul>
 </>;
}
