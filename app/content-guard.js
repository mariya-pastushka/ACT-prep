'use client';

import { useEffect } from 'react';
import styles from './content-guard.module.css';

export default function ContentGuard({ children }) {
  useEffect(() => {
    const keyboard = event => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'p') {
        event.preventDefault();
      }
    };
    document.addEventListener('keydown', keyboard);
    return () => document.removeEventListener('keydown', keyboard);
  }, []);

  return <div className={styles.protected}>{children}</div>;
}
