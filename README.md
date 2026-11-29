# ACT space

Приветственная страница подготовки к ACT. React + Next.js. Автор: Диас Муратов (@disanura).

## Запуск

Откройте терминал в этой папке:

```sh
npm install
npm run dev
```

Адрес: http://127.0.0.1:3000

## Сборка

```sh
npm run build
```

Для запуска сборки используйте `npm run start`. Сервер Next.js обрабатывает вход по телефону. На Vercel используйте preset Next.js и поле Output Directory по умолчанию.

## Вход учеников

Локально сервер читает массив записей из `.students.local.json`. У каждой записи есть `id` (цифры номера без плюса), `login` (номер с плюсом) и `passwordHash` (результат `hashPassword` из `lib/student-session.mjs`). Ключ сессий `ACT_SESSION_KEY` хранится в `.env.local`. Оба файла исключены из Git.

Для Vercel задайте серверные переменные `ACT_STUDENTS_JSON` (содержимое массива из JSON) и `ACT_SESSION_KEY` (случайный секрет длиной не менее 32 символов). При смене пароля сохраняйте `id` и `login`, меняйте `passwordHash` и обновляйте `ACT_STUDENTS_JSON` перед повторным деплоем.

Системные эмодзи отображаются в стиле Apple на устройствах Apple. На Windows используется Segoe UI Emoji. Шрифт Golos Text загружается из Google Fonts; без сети доступен Arial.

## Источники информации

Проверено 7 ноября 2026 года:
- https://global.act.org/content/global/en/products-and-services/the-act-non-us/test-preparation/test-enhancements.html
- https://www.act.org/content/act/en/products-and-services/the-act.html
- https://www.act.org/content/act/en/products-and-services/the-act/scores/understanding-your-scores.html

Калькулятор усредняет уже полученные шкальные баллы секций, а не переводит сырые ответы в баллы.
