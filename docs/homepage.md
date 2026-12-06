# Головна solidnawitryna.pl — опис сторінки

Dec 6, 2026 · зведено з `docs/plan.md` (склад секцій), `docs/teksty-glowna.md` (тексти) і [таблиці поведінки](https://docs.google.com/spreadsheets/d/1ifeZ1eBCdNBE2pS3n13bf054QHR5NuNoSDn_cczjYEA/edit) (375, 768, 1024, 1440). Рішення заняття 7.

Тексти тут дослівно з `docs/teksty-glowna.md`; якщо текст змінюється, правимо спершу там.

**Загальне:**

- **375:** поля 16 px (`px-4`), між секціями 64 px. Горизонтальної прокрутки немає.
- **768 і 1024:** поля 64 px (`px-16`), між секціями 96 px.
- **1440:** як 768, вміст до 1312 px (`max-w-page`) по центру.

## 1. Навігація · id: — (не секція; у коді `header`)

**Зміст:** лого (веде на `#top`), фото й «by Serhii Orlenko», меню з чотирьох пунктів: Usługi → `#services`, Realizacje → `#cases`, O mnie → `#about`, Kontakt → `#form`.

- **375:** лого зліва, кнопка «Menu» справа. Меню відкривається на весь екран поверх сторінки. Фото й «by Serhii Orlenko» стоять унизу відкритого меню. Закривається кнопкою, Escape або вибором пункту.
- **768:** як на 375, але фото й «by Serhii Orlenko» стоять біля лого в шапці, у меню їх немає.
- **1024:** пункти меню в рядок праворуч, кнопки «Menu» немає.
- **1440:** як на 1024, шапка не ширша за сторінку.

## 2. Hero (із заставкою) · id: `top`

**Зміст:** заставка на весь екран раз за сесію (знак, адреса сайту, фото). Після неї заголовок капсом виринає рядками.

**H1:** Strona dla [mechaników], o którą nie musisz się martwić

Słowa w nawiasie: mechaników, fryzjerów, dentystów, szkół tańca, tatuatorów, lektorów, szkół jazdy

**Lead:** Ty zajmujesz się klientami, a ja stroną, także po jej uruchomieniu. Na wiadomości odpisuję w ciągu doby.

**Przycisk:** Napisz, czego potrzebujesz · **link obok:** Zobacz realizacje

- **375:** знак і фото заставки по центру екрана. Заголовок 32 px, рядок переноситься лише перед «[słowo],». Кнопка на всю ширину, посилання під нею. Фото в шапці немає: після заставки воно просто зникає.
- **768:** заголовок 64 px. Кнопка за шириною тексту, посилання поруч в одному рядку.
- **1024:** «Strona dla [słowo],» в одному рядку.
- **1440:** як на 1024, лід не ширший за 576 px.

## 3. Usługi · id: `services`

**H2:** Projektuję i wdrażam stronę twojej firmy, a potem się nią opiekuję

**Lead:** Prosta strona jest zwykle gotowa w jeden dzień, większy projekt zajmuje tydzień lub dwa.

**Karta 1 — Strona firmy:** Klient od razu widzi, czym się zajmujesz i jak się z tobą skontaktować.

**Karta 2 — Marka dla nowej firmy:** Jeśli firma dopiero rusza, zacznę od identyfikacji wizualnej.

**Karta 3 — Opieka po starcie:** Przejmuję aktualizacje i kopie zapasowe, pilnuję też bezpieczeństwa. Dbam, żeby Google poprawnie odczytywał stronę. Pozycjonowanie to osobna usługa.

**Przycisk:** Napisz, czego potrzebujesz

- **375:** три картки одна під одною. Технічне (безпека, оновлення, бекапи, SEO) стоїть у картці «Opieka po starcie», окремого рядка під картками немає.
- **768:** як на 375.
- **1024:** три в ряд.
- **1440:** як на 1024.

## 4. Realizacje · id: `cases`

**H2:** Projekty dla firm z USA i Izraela

**Lead:** To doświadczenie wykorzystuję teraz w pracy z lokalnymi firmami w Polsce.

**Karta 1 — Fresno Samurai Arts:** Strona szkoły sztuk walki z Kalifornii. Zaprojektowałem ją i wdrożyłem samodzielnie w 2–3 tygodnie.

**Karta 2 — C-Octopus:** Izraelska firma, która dostarcza monitoring wideo dla zakładów produkcyjnych. Zaproponowałem kilka kierunków nowej marki, a na wybranym przez klienta zbudowałem stronę.

**Karta 3 — SimplePrint:** Amerykańska platforma print on demand. Przygotowałem identyfikację wizualną z logo i zaprojektowałem stronę z katalogiem produktów.

Кнопки в секції немає: кожна картка веде на кейс.

- **375:** картки одна під одною, обкладинка 4:3 на всю ширину.
- **768:** як на 375, одна колонка.
- **1024:** три в ряд.
- **1440:** як на 1024.

## 5. Opinie · id: `reviews`

Тексти цієї секції поки є лише в коді (`src/app/page.tsx`), у `docs/teksty-glowna.md` їх немає.

**Eyebrow:** Opinie klientów (лишаємо; єдиний eyebrow на сторінці, рішення 6.12.2026)

**H2:** Co mówią ci, którzy już ze mną pracowali

**Lead:** Opinie z platformy Upwork, przetłumaczone na polski. Oryginał każdej opinii można rozwinąć pod tłumaczeniem.

**Chips:** 100% Job Success na Upwork · 39 zrealizowanych projektów

**Картки:** три відгуки (Randy G., Ryan K., Alexey K.): переклад, оригінал, посилання на профіль Upwork, де є, — на сайт клієнта.

**Przycisk:** Napisz, czego potrzebujesz

- **375:** відгуки один під одним, плашки переносяться, кнопка на всю ширину.
- **768:** дві колонки, третій відгук на весь ряд. Кнопка за шириною тексту.
- **1024:** три в ряд.
- **1440:** як на 1024.

## 6. O mnie · id: `about`

**H2:** Jestem Serhii, projektuję strony dla firm z całej Polski

**Akapit 1:** Sam prowadziłem kiedyś kawiarnię, więc wiem, że właściciel firmy nie ma czasu na stronę. Pracuję ze szkołami, studiami, gabinetami, warsztatami i z każdą firmą, która potrzebuje pomocy ze stroną.

**Akapit 2:** Nie jestem agencją, za to zawsze rozmawiasz bezpośrednio ze mną. Zmianę tekstu czy zdjęcia wprowadzam w dzień lub dwa. Korzystam z AI, więc strona nie ma ograniczeń kreatora i robi to, czego potrzebuje twoja firma.

**Chips (o mnie):** Mieszkam w Koszalinie · Urodzony w Ukrainie · W Polsce od 2015 roku · Polskie obywatelstwo i korzenie · Polski, angielski, ukraiński · Projektuję od ponad 3 lat · Kurs UX/UI, GoIT · AI UX/UI Engineer

**Chips (po pracy):** Podróże · Muzyka i gitara · Rower · Gry z dziećmi · Psychologia

- **375:** фото над текстом, текст на всю ширину. Портрет 1:1, близько 343 px.
- **768:** як на 375, текст і фото не ширші за 576 px.
- **1024:** текст ліворуч, фото праворуч.
- **1440:** як на 1024.

## 7. Formularz · id: `form` (пункт меню «Kontakt»)

**H2:** Napisz, czego potrzebujesz

**Lead:** Wystarczy kilka zdań o twojej firmie i o tym, co ma się zmienić dzięki nowej stronie.

**Поля** (мітки над полями, без підказок усередині): Imię · Adres e-mail · Wiadomość (до 1000 знаків).

**Кнопка:** Wyślij wiadomość do Serhiiego (під час надсилання: Wysyłanie…)

**Рядок під кнопкою:** Odpiszę w ciągu doby.

**Pod przyciskiem (RODO):** Administratorem danych jest Serhii Orlenko. Używam ich tylko po to, żeby odpowiedzieć na twoją wiadomość. Więcej w [polityce prywatności].

**Помилки й повідомлення** — дослівно з таблиці в `docs/teksty-glowna.md`, розділ 7: порожні поля, формат пошти, понад 1000 знаків, успіх, збій.

- **375:** одна колонка: заголовок, лід, поля, кнопка на всю ширину, під нею речення про RODO.
- **768:** одна колонка, ширина форми до 576 px.
- **1024:** заголовок і лід ліворуч, форма праворуч.
- **1440:** як на 1024.

## 8. Stopka · id: `footer`

**Tekst obok logo:** Projektuję i prowadzę strony firm z całej Polski.

**E-mail:** Wolisz napisać bezpośrednio? [adres e-mail]

**Przycisk:** Napisz, czego potrzebujesz

**Nad linkami:** Znajdziesz mnie też na · **Linki:** LinkedIn · Behance · Upwork

**Dane firmy (nad dolnym paskiem):** [pełna nazwa firmy z CEIDG] · NIP [numer] · [adres firmy z CEIDG]

**Dolny pasek:** © 2026 [nazwa firmy] · Polityka prywatności

Порядок блоків за планом: текст біля лого, пошта, кнопка, посилання на профілі, дані JDG, нижня смуга. Polityka prywatności стоїть у нижній смузі поруч із ©, а не серед посилань на профілі.

- **375:** усе одне під одним у порядку плану: лого з текстом, пошта, кнопка на всю ширину, «Znajdziesz mnie też na» і посилання LinkedIn, Behance, Upwork одне під одним, дані JDG, нижня смуга (© і Polityka prywatności одне під одним).
- **768:** лого з текстом; пошта й кнопка в рядок; посилання в рядок; дані JDG; нижня смуга в рядок: © ліворуч, Polityka prywatności праворуч.
- **1024:** верхній ряд: ліворуч лого з текстом, пошта й кнопка; праворуч «Znajdziesz mnie też na» і посилання. Під ним дані JDG, далі нижня смуга, як на 768.
- **1440:** як на 1024, футер не ширший за сторінку.

---

## Зауваження по секціях

**Загальне**

- **id:** у коді лише англійські слова (рішення 6.12.2026): `top`, `services`, `cases`, `reviews`, `about`, `form`, `footer`. У `src/app/page.tsx` секція відгуків ще має `id="opinie"` і `opinie-title`: перейменувати на `reviews` і `reviews-title`, коли будуємо секції.
- **Немає сторінок:** кейсів (×3, шаблон) і `/polityka-prywatnosci`. У `src/app` лише головна.

**1. Навігація**

- Компоненти: `Logo`, `Navigation`.
- Бракує: у `Navigation` немає місця під фото внизу відкритого меню на 375. Новий проп (наприклад, `panelFooter`), оновити історію й docs.

**2. Hero**

- Компоненти: `Button` (`primary`, `link`), `RotatingWord`, заставка `Intro`.
- Код треба оновити за текстами: там ще стара версія H1 і ліду.
- Неоднозначно: таблиця не описує заставку на 768+ (де знак і фото). Кнопка й посилання на 1024/1440 — лише через «як 768».

**3. Usługi**

- Компоненти: `Button` (`primary`).
- Бракує: неінтерактивної картки послуги (`WorkCard` — вся картка посилання). Новий компонент, наприклад `ServiceCard`, з історією й docs.

**4. Realizacje**

- Компоненти: `WorkCard` ×3.
- Бракує обкладинок Fresno і C-Octopus (у `src/assets` лише `simpleprint-cover.jpeg`).
- Немає сторінок: кейси. Поки їх немає — `WorkCard disabled` з `disabledReason`.

**5. Opinie**

- Компоненти: `TestimonialCard`, `Chip`, `Button` (`primary`). Уже в коді й відповідає таблиці.
- Тексти лише в коді, не в `teksty-glowna.md`.
- Ризик: розгорнутий оригінал робить картку вищою; перевірити сусідні картки.

**6. O mnie**

- Компоненти: `Chip` (два списки), фото `serhii.jpg` (`aspect-portrait`, `rounded-control`).
- Неоднозначно: чи мають два ряди плашок видимі підписи; де стоять плашки на 1024 (під абзацами в лівій колонці?).

**7. Formularz**

- Компоненти: `FormField` (Imię, Adres e-mail), `Button` (`primary`, відправка), `Button variant="link"` (політика).
- Бракує: багаторядкового поля для «Wiadomość» (`FormField` вміє лише `input`) і, можливо, лічильника знаків; стану надсилання в `Button` («Wysyłanie…»); повідомлення про успіх чи збій; поля-пастки від спаму (пастка чи Turnstile — не вирішено).
- Немає сторінки: «polityce prywatności».
- Адреса tempmail@mail.com тимчасова.

**8. Stopka**

- Компоненти: `Logo`, `Button` (`primary`), `Button variant="link"` (LinkedIn, Behance, Upwork у новій вкладці, `mailto:`, Polityka prywatności).
- Розкладку дописано за планом (рішення 6.12.2026): таблиця не описувала лого з текстом, дані JDG і нижню смугу, а Polityka prywatności ставила серед посилань на профілі. Рядок футера в таблиці поведінки оновлено так само.
- Немає сторінки: Polityka prywatności. Пошта, рік і дані JDG — заглушки.
