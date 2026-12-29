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

**Akapit:** Zanim zająłem się projektowaniem, prowadziłem własną kawiarnię. Pamiętam, jak łatwo odłożyć stronę na później, kiedy na miejscu czekają klienci i dostawy. Dlatego przejmuję cały ten temat: od pierwszego szkicu po poprawki, gdy strona już działa.

**Фото:** ті самі три, що в O mnie на головній. Підписи: Serhii Orlenko · W kawiarni · Na rowerze.

- **375:** заголовок і текст, під ними фото: велике ліворуч, два малих праворуч одне над одним.
- **768:** так само, текст і фото не ширші за 576 px.
- **1024:** текст ліворуч, фото праворуч.
- **1440:** те саме, що на 1024.

**Компоненти:** `CaptionedPhoto` ×3 (спільний блок `src/components/sections/AboutPhotos.tsx`), `Glow`.

## 2. Досвід · id: `about-experience`

**H2:** Z kim pracowałem

**Akapit 1:** Na Upwork zrealizowałem 39 projektów i mam tam 100% Job Success. Współpracowałem między innymi ze szkołą sztuk walki z Kalifornii, izraelską firmą od monitoringu wideo i amerykańską platformą druku na żądanie. Teraz pracuję z firmami w Polsce.

**Akapit 2:** Projektuję dla szkół, studiów, gabinetów i warsztatów, ale chętnie pracuję też z firmami z innych branż.

**Посилання:** Zobacz realizacje → `/#cases`

**Ілюстрація:** профіль фрилансера з оцінками й готовими проєктами, поруч глобус (варіант B, вибрав Сергій 29.12.2026).

- **375:** заголовок, ілюстрація, текст і посилання одне під одним.
- **768:** так само, текст та ілюстрація до 576 px.
- **1024:** заголовок та ілюстрація під ним ліворуч, текст і посилання праворуч.
- **1440:** те саме, що на 1024.

**Компоненти:** `TextLink` (`md`), ілюстрація `ExperienceIllustration` (`src/components/sections/AboutIllustrations.tsx`).

## 3. Співпраця · id: `about-work`

**H2:** Jak wygląda współpraca

**Akapit 1:** Pracuję sam, dlatego od pierwszej wiadomości po opiekę nad stroną masz kontakt z jedną osobą. Najpierw pytam o twoją firmę i klientów, a dopiero potem projektuję.

**Akapit 2:** Korzystam przy tym z AI. Przyspiesza pracę, ale o tym, co trafia na stronę, decydujemy my: ty i ja.

**Ілюстрація:** одна людина за ноутбуком відповідає на дзвінок (варіант A, вибрав Сергій 29.12.2026).

- **375:** заголовок, ілюстрація, під ним два абзаци.
- **768:** так само, текст та ілюстрація до 576 px.
- **1024:** заголовок та ілюстрація під ним ліворуч, абзаци праворуч.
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
