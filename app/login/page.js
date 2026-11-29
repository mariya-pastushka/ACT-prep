import styles from '../access-gate.module.css';
import {returnPath} from '../../lib/student-session.mjs';

export const metadata = {title: 'Вход · ACT space'};

export default async function LoginPage({searchParams}) {
 const {next, error} = await searchParams;
 const invalid = error === 'invalid';
 return <main className={styles.screen}>
  <section className={styles.card} aria-labelledby="access-title">
   <span className={styles.brand}>ACT space.</span>
   <h1 id="access-title">Вход на сайт</h1>
   <p>Введи номер телефона и пароль, чтобы открыть уроки и тесты.</p>
   <form action="/api/student-session" method="post">
    <input type="hidden" name="next" value={returnPath(next)}/>
    <label htmlFor="access-login">Логин:</label>
    <input id="access-login" name="login" type="tel" autoComplete="username" placeholder="+7…" maxLength={32} required aria-invalid={invalid}/>
    <label htmlFor="access-password">Пароль:</label>
    <input id="access-password" name="password" type="password" autoComplete="current-password" maxLength={128} required aria-invalid={invalid}/>
    {invalid && <p className={styles.error} role="alert">Неверный логин или пароль.</p>}
    {error === 'unavailable' && <p className={styles.error} role="alert">Вход пока недоступен. Свяжись с преподавателем.</p>}
    <button type="submit">Войти →</button>
   </form>
  </section>
 </main>;
}
