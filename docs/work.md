# Сторінки «Realizacje» (`/work`) і кейс (`/work/[slug]`): опис

29.12.2026 · сторінки дозволив Сергій 29.12.2026 (`docs/plan.md`). Код: `src/app/(site)/work`. Навігація, футер і обгортка — `docs/layout.md`.

Тексти самих сторінок дослівно тут; якщо текст змінюється, правимо спершу цей файл. Вміст кейсів (назва, опис, обкладинка, текст) живе в адмінці, а не тут.

## `/work` · id: `work-list`

**H1:** Realizacje

**Lead:** Przy każdym projekcie opisuję zadanie, swoje decyzje i to, co dziś zrobiłbym inaczej.

**Картки:** опубліковані кейси за полем «Порядок», `WorkCard` із роллю, роком, тегами й написом «Zobacz projekt».

**Поки кейсів немає:** Pełne opisy projektów są w przygotowaniu. · **Посилання:** Zobacz skrót na stronie głównej → `/#cases`

- **375:** картки одна під одною.
- **768, 1024, 1440:** дві колонки, вміст до 1312 px.

**Компоненти:** `Glow`, `WorkCard`, `Chip`, `TextLink`. Секція — `WorkList.tsx`.

## Кейс · `/work/[slug]`

**Зверху:** посилання «Wszystkie realizacje» → `/work`, назва (H1), короткий опис, роль і рік (підписи «Rola», «Rok»), теги, обкладинка 4:3. Незаповнене не показуємо.

**Текст:** заголовки H2 і H3, абзаци, списки, цитата, лінія, посилання, картинки. Колонка до 576 px (`max-w-reading`).

**Inne realizacje** (id `other-works`): до трьох інших опублікованих кейсів. Якщо інших немає, блока немає.

- **375 і 768:** обкладинка під заголовком. «Inne realizacje»: одна колонка, від 768 дві.
- **1024 і 1440:** заголовок ліворуч, обкладинка праворуч. «Inne realizacje» у три колонки.

**Секції:** `CaseArticle.tsx`, `CaseBody.tsx`, `OtherWorks.tsx`.

## Сторінка 404

**H1:** Nie ma takiej strony · **Lead:** Adres mógł się zmienić albo wkradła się w nim literówka. · **Кнопка:** Przejdź na stronę główną

Її бачить людина на неіснуючій адресі, зокрема неіснуючого кейсу й чернетки. Секція — `NotFoundMessage.tsx`.

## Адмінка

- Адреса `/keystatic`, вхід через GitHub. Налаштування — `src/keystatic.config.ts`. Без шапки, футера й стилів сайту, закрита від Google.
- Кожне збереження — коміт у репозиторій. Коміт у `main` публікує сайт, тож новий кейс з'являється після збірки на Vercel.
- Записи лежать у `src/content/work`, картинки в `src/assets/work`.
- Статус «Чернетка» ховає кейс зі списку, з «Inne realizacje» і з прямої адреси (404). Репозиторій публічний, тож сам файл чернетки на GitHub видно всім.
- **Прев'ю:** кнопка в адмінці відкриває `/preview/start`. Чернетку бачить лише той, хто має право запису в репозиторій. Унизу екрана смуга «Oglądasz podgląd wersji roboczej» із кнопкою виходу. Якщо чернетку не прочитано (застарів вхід), замість 404 стоїть «Nie udało się wczytać podglądu» з кнопкою до адмінки (`PreviewFailed.tsx`).

## Звідки ведуть посилання

Пункт меню Realizacje → `/work`. Картки й мініатюри на головній ведуть на кейс, щойно його опубліковано з адресою `fresno-samurai-arts`, `c-octopus` чи `simpleprint`; до того — на `/#cases`, без напису «Zobacz projekt».
