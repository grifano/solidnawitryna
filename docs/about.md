# Сторінка «Про мене» (`/about`): опис сторінки

29.12.2026 · сторінку дозволив Сергій 29.12.2026 (`docs/plan.md`). Код: `src/app/(site)/about/page.tsx`. Навігація, футер і обгортка — `docs/layout.md`.

Тексти сторінки дослівно тут; якщо текст змінюється, правимо спершу цей файл.

**Навіщо:** людина бачить, хто робитиме її сайт, з ким він працював і як проходить співпраця, а потім пише.

**Загальне:**

- **375:** поля 16 px, відступ секції зверху і знизу 64 px. Горизонтальної прокрутки немає.
- **768:** поля 64 px, відступ секції 96 px.
- **1024:** те саме, секції у дві колонки.
- **1440:** те саме, вміст до 1312 px по центру.

Між секціями лінія `line`. Фон `canvas`.

| № | Секція | id |
| --- | --- | --- |
| 1 | Знайомство | `about-intro` |
| 2 | Досвід | `about-experience` |
| 3 | Співпраця | `about-work` |
| 4 | Заклик | `about-cta` |

## 1. Знайомство · id: `about-intro`

**H1:** Nazywam się Serhii Orlenko

**Lead:** Projektuję strony internetowe dla firm i opiekuję się nimi po publikacji.

**Akapit 1:** Pierwsze zlecenia na strony wziąłem w 2021 roku. Najbardziej lubię patrzeć, jak z luźnego pomysłu powstaje coś, z czego ludzie naprawdę korzystają.

**Akapit 2:** Latem 2025 roku sam byłem po drugiej stronie i przez cały sezon prowadziłem punkt z lodami. Przygotowałem dla niego stronę, ulotki i profil na Facebooku. Wiem więc, jak trudno znaleźć na to czas, kiedy masz na głowie całą firmę.

**Akapit 3:** Po pracy jeżdżę na rowerze i gram na gitarze.

**Фото:** ті самі три, що в O mnie на головній. Підписи: Serhii Orlenko · Z lodami · Na rowerze.

- **375:** заголовок і текст, під ними фото: велике ліворуч, два малих праворуч одне над одним.
- **768:** так само, текст і фото не ширші за 576 px.
- **1024:** текст ліворуч, фото праворуч.
- **1440:** те саме, що на 1024.

**Компоненти:** `CaptionedPhoto` ×3 (спільний блок `src/components/sections/AboutPhotos.tsx`), `Glow`.

## 2. Досвід · id: `about-experience`

**H2:** Z kim pracowałem

**Akapit 1:** Na Upwork zrealizowałem 39 projektów i mam tam 100% Job Success. Projektowałem między innymi dla szkoły sztuk walki z Kalifornii i izraelskiej firmy od monitoringu wideo.

**Akapit 2:** Dłużej, od 2023 do 2025 roku, pracowałem nad SimplePrint, amerykańską platformą do zamawiania nadruków na koszulkach i innych produktach. Założyciel przyszedł z pierwszymi pomysłami na logo. Zostawiłem jego symbol listka, dobrałem krój pisma i kolory, a potem zaprojektowałem i wdrożyłem stronę z katalogiem. Postępy omawialiśmy co tydzień.

**Akapit 3:** Teraz projektuję dla firm w Polsce: szkół, studiów, gabinetów i warsztatów. Jeśli działasz w innej branży, też napisz.

**Посилання:** Zobacz realizacje → `/#cases`

**Відгук** (Upwork, 2022, вибрав Сергій 29.12.2026): Elena B., Klientka z Upwork. „Serhii ukończył stronę, nad którą długo pracowali inni freelancerzy i którą w zasadzie porzucili. Uratował projekt i doprowadził go do końca. (…) Nadal będę z nim współpracować przy aktualizacjach strony.” (tłumaczenie)
Оригінал: "Serhii successfully completed a website that was a long time in the making by other freelancers who basically abandoned it. He saved the project, and took it to the finish line. (…) I will continue working with him on website updates."

**Akapit 4** (для рекрутерів): Ukończyłem półroczny kurs UX/UI w GoIT, a teraz rozwijam też własną aplikację mobilną. Więcej o moim doświadczeniu znajdziesz na LinkedIn. · LinkedIn веде на профіль

**Ілюстрація:** профіль фрилансера з оцінками й готовими проєктами, поруч глобус (варіант B, вибрав Сергій 29.12.2026). Коли до неї докрутили, елементи з'являються по черзі: картка, профіль, зірки, список, глобус, а тоді одна за одною відмічаються галочки. Один раз, ~2,7 с, у темпі сцени першого екрана; без JS і при `motion-reduce` одразу готова (30.12.2026).

- **375:** заголовок, ілюстрація, текст, посилання, відгук і абзац для рекрутерів одне під одним.
- **768:** так само, текст та ілюстрація до 576 px.
- **1024:** заголовок та ілюстрація під ним ліворуч, решта праворуч. Ліва колонка стоїть на місці (sticky), поки прокручується текст, як у FAQ (рішення 30.12.2026).
- **1440:** те саме, що на 1024.

**Компоненти:** `TextLink` (`md`), `TestimonialCard`, ілюстрація `ExperienceIllustration` (`src/components/sections/AboutIllustrations.tsx`).

## 3. Співпраця · id: `about-work`

**H2:** Jak wygląda współpraca

**Akapit 1:** Pracuję sam, więc od pierwszej wiadomości po opiekę nad stroną rozmawiasz bezpośrednio ze mną. Najpierw pytam, po co ci strona, kim są twoi klienci i jak dziś do ciebie trafiają: dzwonią, piszą czy rezerwują przez aplikację.

**Akapit 2:** Jeśli w jakiejś sprawie mam inne zdanie, najpierw cię wysłucham, a potem wyjaśnię swoje. Gdy klienci oglądają twoją stronę głównie na telefonie, od telefonu zaczniemy. A jeśli tekst będzie za długi, zaproponuję, co skrócić.

**Akapit 3:** Korzystam też z AI. Przyspiesza pracę, ale o tym, co trafia na stronę, decydujemy my: ty i ja.

**Ілюстрація:** одна людина за ноутбуком відповідає на дзвінок (варіант A, вибрав Сергій 29.12.2026). З'являється так само, як ілюстрація в «Z kim pracowałem»: стіл, людина, ноутбук, горня, а тоді хвилі дзвінка й репліка. Один раз, ~2,7 с (30.12.2026).

- **375:** заголовок, ілюстрація, під ним три абзаци.
- **768:** так само, текст та ілюстрація до 576 px.
- **1024:** заголовок та ілюстрація під ним ліворуч, абзаци праворуч. Ліва колонка стоїть на місці (sticky), поки прокручується текст, як у FAQ (рішення 30.12.2026); помітно це буде, лише коли текст довший за неї.
- **1440:** те саме, що на 1024.

**Компоненти:** ілюстрація `WorkIllustration` (`src/components/sections/AboutIllustrations.tsx`).

## 4. Заклик · id: `about-cta`

**H2:** Opowiedz mi o swojej firmie

**Tekst:** Wystarczy kilka zdań. Odezwę się w ciągu doby.

**Кнопка:** Napisz do mnie → `/contact`

- **375:** кнопка під текстом, на всю ширину.
- **768:** кнопка під текстом, за шириною напису.
- **1024:** текст ліворуч, кнопка праворуч.
- **1440:** те саме, що на 1024.

**Компоненти:** `Button` (`primary`, `lg`).
