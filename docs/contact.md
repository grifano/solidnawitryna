# Сторінка «Контакти» (`/contact`): опис сторінки

29.12.2026 · сторінку дозволив Сергій 29.12.2026 (`docs/plan.md`). Код: `src/app/contact/page.tsx`. Навігація, футер і обгортка — `docs/layout.md`.

Тексти сторінки дослівно тут; якщо текст змінюється, правимо спершу цей файл. Тексти самої форми — `docs/teksty-glowna.md`, розділ 9.

**Навіщо:** людина вибирає зручний спосіб написати: пошта, профіль (LinkedIn, Behance, Upwork) або форма.

**Загальне:**

- **375:** поля 16 px, відступ секції зверху і знизу 64 px. Горизонтальної прокрутки немає.
- **768:** поля 64 px, відступ секції 96 px.
- **1024:** те саме, секції у дві колонки.
- **1440:** те саме, вміст до 1312 px по центру.

Між секціями лінія `line`. Фон `canvas`.

| № | Секція | id |
| --- | --- | --- |
| 1 | Способи зв'язку | `contact-intro` |
| 2 | Форма | `contact-form` |

## 1. Способи зв'язку · id: `contact-intro`

**H1:** Porozmawiajmy o twojej stronie

**Lead:** Wybierz wygodny sposób. Na wiadomości odpowiadam w ciągu doby, także w weekendy.

**Пошта:** адреса з `src/app/company.ts` (`EMAIL`) текстом, посилання `mailto:`.

**Кнопка:** Skopiuj adres. Після натискання 2 с показує «Skopiowano», при збої «Nie udało się skopiować», потім повертає свій напис. Скрінрідер чує результат через `role="status"`.

**Посилання** (одне під одним, нова вкладка, адреси з `src/app/company.ts`): Zobacz mój profil na LinkedIn → `LINKEDIN_PROFILE` · Zobacz mój profil na Behance → `BEHANCE_PROFILE` · Zobacz mój profil na Upwork → `UPWORK_PROFILE`. LinkedIn і Behance додано 29.12.2026.

- **375:** усе одне під одним, кнопка на всю ширину під адресою.
- **768:** адреса й кнопка в ряд, профілі під ними.
- **1024:** заголовок і лід ліворуч, канали праворуч (три п'ятих і дві п'ятих ширини, щоб «Porozmawiajmy» вмістилося). Адреса й кнопка в ряд не вміщаються, тож кнопка під адресою.
- **1440:** заголовок і лід ліворуч, канали праворуч, адреса й кнопка в ряд.

**Компоненти:** `TextLink` (`lg` і `md`), `Button` (`secondary`, `md`) у `src/components/sections/CopyEmailButton.tsx`.

## 2. Форма · id: `contact-form`

**H2:** Napisz przez formularz

**Lead:** Napisz, czym zajmuje się twoja firma i co ma się znaleźć na stronie.

**Форма:** той самий компонент `ContactForm`, що на головній (`docs/homepage.md`, розділ 9): поля, помилки, успіх і збій однакові. Id секції задає сторінка.

- **375:** заголовок і лід над формою, поля одне під одним.
- **768:** так само, форма до 576 px, Imię й Adres e-mail поруч.
- **1024:** заголовок і лід ліворуч, форма праворуч, поля одне під одним.
- **1440:** те саме, що на 1024, але Imię й Adres e-mail поруч.

Ілюстрації з літачком тут немає: після надсилання видно лише картку успіху.

**Компоненти:** `ContactForm` (`FormField` ×3, `Button`, `TextLink`).
