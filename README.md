# Веб-программирование

[Открыть все лабораторные работы](https://qena23.github.io/web-labs/) · [Отчёт по Node.js](lab10/report.pdf)

| № | Работа на GitHub Pages | Тема | Исходники |
|:--:|---|---|---|
| 1 | [Сайт-визитка](https://qena23.github.io/web-labs/lab1/) | HTML | [lab1](lab1/) |
| 2 | [Сравнение IDE и форма обратной связи](https://qena23.github.io/web-labs/lab2/) | HTML, формы и таблицы | [lab2](lab2/) |
| 3 | [Визитка и страница группы](https://qena23.github.io/web-labs/lab3/) | HTML, CSS | [lab3](lab3/) |
| 4 | [Абсолютное позиционирование облаков](https://qena23.github.io/web-labs/lab4/) | CSS, Google Fonts | [lab4](lab4/) |
| 5 | [TinDog · Навигация и сетка](https://qena23.github.io/web-labs/lab5/) | Bootstrap | [lab5](lab5/) |
| 6 | [TinDog · Отзывы и тарифы](https://qena23.github.io/web-labs/lab6/) | Карусель и карточки Bootstrap | [lab6](lab6/) |
| 7 | [Числа, строки и арифметика](https://qena23.github.io/web-labs/lab7/) | JavaScript | [lab7](lab7/) |
| 8 | [Условия, массивы и четыре задачи](https://qena23.github.io/web-labs/lab8/) | JavaScript | [lab8](lab8/) |
| 9 | [Барабанная установка](https://qena23.github.io/web-labs/lab9/) | DOM, Audio | [lab9](lab9/) |
| 10 | [Таймеры и расчёт срока сдачи](https://qena23.github.io/web-labs/lab10/) | Node.js, Day.js | [lab10](lab10/) |
| 11 | [Десять заданий на React](https://qena23.github.io/web-labs/lab11/) | React, JSX, хуки | [lab11](lab11/) |
| 12 | [API пользователей](https://qena23.github.io/web-labs/lab12/) | Express, HTTP, JSON | [lab12](lab12/) |

## Как проверить работы

- **№7.** Результаты вычислений выводятся на страницу и в консоль браузера.
- **№9.** Нажмите на барабан или используйте клавиши W, A, S, D, J, K, L.
- **№10.** На сайте доступны браузерные примеры и [отчёт](lab10/report.pdf). Для запуска исходных программ в Node.js откройте терминал в папке `lab10` и выполните `npm ci`, затем `npm start`.
- **№11.** В [списке заданий](https://qena23.github.io/web-labs/lab11/) выберите пример. Исходный код находится в папках `task1`–`task10`. После изменения кода в папке `lab11` выполните `npm ci` и `npm run build`.
- **№12.** На GitHub Pages ответы формируются в браузере. Для проверки настоящих запросов к Express выполните в папке `lab12` команды `npm ci` и `npm start`, затем откройте [локальную страницу](http://127.0.0.1:3000/).

### Запросы к серверу в работе №12

| Запрос | Результат |
|---|---|
| `GET /api/users` | Список пользователей |
| `GET /api/users/2` | Пользователь с указанным ID |
| `POST /api/users` | Имя, должность, случайный ID и время создания. Код ответа 201 |

При некорректных данных сервер возвращает 400, при отсутствии пользователя — 404. Новая запись не сохраняется.

Имена и контакты в примерах учебные. Форма обратной связи проверяет заполнение полей без отправки личных данных.
