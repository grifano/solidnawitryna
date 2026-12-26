# Головна solidnawitryna.pl — опис сторінки

Dec 6, 2026 · зведено з `docs/plan.md` (склад секцій), `docs/teksty-glowna.md` (тексти) і [таблиці поведінки](https://docs.google.com/spreadsheets/d/1ifeZ1eBCdNBE2pS3n13bf054QHR5NuNoSDn_cczjYEA/edit) (375, 768, 1024, 1440). Рішення 6.12.2026; тексти звірено з v6 26.12.2026. Оновлено 26.12.2026: рух, колір секцій, рядки Usługi, великі картки Realizacje, три фото, FAQ, форма на картці, меню (референс — hannamokrytska.com). Де опис розходиться з таблицею, діє цей документ.

Тексти тут дослівно з `docs/teksty-glowna.md`; якщо текст змінюється, правимо спершу там.

**Загальне:**

- **375:** поля 16 px (`px-4`), між секціями 64 px. Горизонтальної прокрутки немає.
- **768 і 1024:** поля 64 px (`px-16`), між секціями 96 px.
- **1440:** як 768, вміст до 1312 px (`max-w-page`) по центру.

**Колір секцій** (рішення 26.12.2026). Уся сторінка на `canvas`. Інший фон має лише O mnie: темно-синій `#14245a` в обох темах. Вона відділяє пропозицію від розповіді про автора. Коли O mnie доходить до середини екрана, фон сторінки плавно (600–900 мс) переходить у її колір, а після неї повертається до `canvas`.

- `#14245a` — це `surface` з Dark, нового кольору немає. У коді секція матиме `data-theme="dark"` і фон `bg-surface`, тоді всі токени в ній будуть із Dark і в Light. Зараз `data-theme="dark"` працює лише на `<html>`: у `globals.css` треба додати блок `[data-theme="dark"]`.
- Увесь текст на ній кольором `text` (`#f2f5ff`, контраст 13,5 : 1), без `text-muted`. Фокус-кільце `accent` (5,1 : 1).
- Картки в решті секцій мають заливку `surface`, щоб не губилися на `canvas`.
- Без JS кожна секція просто має свій фон. При `motion-reduce` колір змінюється без переходу.

**Курсор** (рішення 26.12.2026). Лише для миші (`hover: hover` і `pointer: fine`), на телефоні його немає.

- Замість стрілки біла крапка 10 px. На білому вона стає `accent`, на `accent` знову біла (друге рішення Сергія 26.12.2026, замінює крапку `accent` із difference). Компонент `CursorDot` сам вибирає колір, контрастніший до тексту й тла під нею, тож у Light крапка зазвичай `accent`. Якщо обидва видно погано (текст `accent` на світлому фоні), крапка біла з обідком `accent`.
- Над посиланнями, кнопками й іншими інтерактивними елементами замість крапки з'являється рука з пальчиком (системний `pointer`, рішення 26.12.2026). Над полями форми й вимкненими елементами теж системний курсор. Без JS курсор звичайний.
- Над карткою кейсу чи мініатюрою проєкту крапка виростає в коло з написом «Zobacz», пульсує 2–3 рази й стоїть спокійно. Нова картка — пульсація знову.
- Над вимкненою карткою (кейсу ще немає) лишається крапкою.
- Це прикраса (`aria-hidden`, кліків не ловить): посиланням є сама картка. При `motion-reduce` коло з'являється без росту й пульсації.

**Фонова сітка** (рішення 26.12.2026). На весь сайт, за вмістом: лінії 2 px з круглими кінцями на 20 %. Для миші там, де пройшов курсор, лінії світлішають до 100 % і за 1–1,5 с гаснуть назад. На телефоні й при `motion-reduce` сітка просто стоїть. Крапка курсора лежить поверх сліду.

## 1. Навігація · id: — (не секція; у коді `header`)

**Зміст:** лого (веде на `#top`), фото й «by Serhii Orlenko», меню з п'яти пунктів: Usługi → `#services`, Realizacje → `#cases`, Cennik → `#pricing`, O mnie → `#about`, Kontakt → `#form`.

**Шапка під час скролу (рішення 26.12.2026):** щойно починається скрол, шапка плавно (до 300 мс) перетворюється на пігулку: `rounded-control`, заливка `surface`, відступ 8 px зверху, зліва й справа, м'яка тінь, щоб вона ніби левітувала над сторінкою. На темному фоні тінь майже не видно, тому пігулка має ще й рамку `line`. Тінь — токен `shadow-floating`, колір із `scene-ink`, нових кольорів немає. Вона лишається на екрані, а вгорі сторінки повертається у звичайний вигляд. Так на всіх ширинах. Якорі не ховаються під нею (`scroll-margin`). При `motion-reduce` вигляд змінюється без переходу.

**Відкрите меню (до 1024 px, рішення 26.12.2026):** розкривається колом від кнопки «Menu» на весь екран (700 мс). Пункти великі, виїжджають знизу по черзі. Унизу екрана — кнопка «Napisz, czego potrzebujesz» (веде до форми й закриває меню) і пошта (`mailto:`). LinkedIn, Behance й Upwork тут немає: вони лише у футері. Поки меню відкрите, сторінка не прокручується. При `motion-reduce` меню відкривається одразу.

- **375:** лого зліва, кнопка «Menu» справа. Унизу відкритого меню: кнопка на всю ширину, пошта, фото й «by Serhii Orlenko». Закривається кнопкою, Escape або вибором пункту.
- **768:** як на 375, але фото й «by Serhii Orlenko» стоять біля лого в шапці, у меню їх немає.
- **1024:** пункти меню в рядок праворуч, кнопки «Menu» немає.
- **1440:** як на 1024, шапка не ширша за сторінку.

## 2. Hero (із заставкою) · id: `top`

**Зміст:** заставка на весь екран раз за сесію (знак, адреса сайту, фото). Заголовок капсом стоїть одразу під нею й окремої появи не має (так у коді).

**H1:** Strona dla twórców, o którą nie musisz się martwić

Słowa w H1: twórców, lektorów, szkół, warsztatów, gabinetów, salonów

**Рух слова (рішення 26.12.2026):** слово кольором `accent`, без дужок, друкується по літері з кареткою в темпі ease in-out (починає, коли заставка піднялася), стоїть 1 секунду, стирається, і друкується наступне. Один прохід по списку, на останньому слові зупиняється (WCAG 2.2.2). Кома стоїть одразу за словом. Місце під найдовше слово зарезервоване, тож рядки нижче не стрибають. Скрінрідер читає всі слова переліком; без JS і при `motion-reduce` стоїть перше слово.

**Lead:** Projektuję strony internetowe dla firm i opiekuję się nimi po publikacji, a ty możesz skupić się na klientach. Odzywam się w ciągu doby.

**Przycisk:** Napisz, czego potrzebujesz · **link obok:** Zobacz realizacje

- **375:** знак і фото заставки по центру екрана. Заголовок 32 px, слово переноситься на окремий рядок. Кнопка на всю ширину, посилання під нею. Фото в шапці немає: після заставки воно просто зникає.
- **768:** заголовок 64 px. Кнопка за шириною тексту, посилання поруч в одному рядку.
- **1024:** слово стоїть окремим рядком під «Strona dla», так само на 1440.
- **1440:** як на 1024, лід не ширший за 576 px.

## 3. Usługi · id: `services`

**H2:** Strona internetowa dla firmy wraz ze stałą opieką

**Lead:** Prosta strona jest zwykle gotowa w jeden dzień, większy projekt zajmuje tydzień lub dwa.

Три широкі рядки один під одним (рішення 26.12.2026, замість трьох карток). У кожному: ілюстрація, назва з описом, мініатюри проєктів. Мініатюра веде на кейс; сам рядок не натискається, своєї кнопки не має.

**Wiersz 1 — Strona firmy:** Przedstawiam twoją ofertę tak, aby klient szybko zrozumiał, czym się zajmujesz i jak się z tobą skontaktować. · мініатюри: Fresno Samurai Arts, C-Octopus, SimplePrint

**Wiersz 2 — Logo na start:** Firmie bez logo projektuję prosty znak i dobieram do niego kolory oraz krój pisma. Jest to wliczone w opłatę startową. · мініатюри: C-Octopus, SimplePrint

**Wiersz 3 — Opieka po starcie:** Po publikacji aktualizuję stronę, wykonuję kopie zapasowe i monitoruję jej działanie. Pozycjonowanie to osobna usługa. · без мініатюр: проєкту з такою опікою ще немає

**Przycisk:** Napisz, czego potrzebujesz

- **375:** рядок стає карткою: ілюстрація зверху, під нею назва, опис і мініатюри в ряд. Кнопка під рядками на всю ширину. Технічне (безпека, оновлення, бекапи, SEO) — у рядку «Opieka po starcie».
- **768:** ілюстрація ліворуч, праворуч назва, опис і мініатюри під ним. Кнопка за шириною тексту.
- **1024:** усе в один ряд: ілюстрація, назва з описом, мініатюри праворуч.
- **1440:** як на 1024.

## 4. Realizacje · id: `cases`

**H2:** Projekty dla firm z USA i Izraela

**Lead:** Doświadczenie zdobyte przy tych projektach wykorzystuję teraz we współpracy z firmami w Polsce.

**Karta 1 — Fresno Samurai Arts:** Strona szkoły sztuk walki z Kalifornii. Na podstawie logo i tekstów klienta zaprojektowałem i wdrożyłem całość w 2–3 tygodnie.

**Karta 2 — C-Octopus:** Izraelska firma dostarczająca monitoring wideo dla zakładów produkcyjnych. Opracowałem kilka propozycji nowej identyfikacji, a na podstawie wybranej zaprojektowałem i wdrożyłem stronę.

**Karta 3 — SimplePrint:** Amerykańska platforma druku na żądanie. Zaprojektowałem logo z identyfikacją wizualną oraz stronę z katalogiem produktów.

Кнопки в секції немає: кожна картка веде на кейс.

**Рух (рішення 26.12.2026):** заголовок і лід — перший кадр, далі великі картки в один ряд. Знизу смужка прогресу.

- **375:** заголовок і лід зверху, під ними ряд карток, який гортають пальцем. Картка майже на всю ширину, видно край наступної. Обкладинка 4:3. Вертикальний скрол не перехоплюємо.
- **768:** як на 375, видно півтори-дві картки.
- **1024:** секція закріплюється на екрані, і під час скролу вниз ряд їде вбік: заголовок, Fresno, C-Octopus, SimplePrint. Після останньої картки сторінка їде далі. Над карткою курсор «Zobacz».
- **1440:** як на 1024, картки більші.
- **Клавіатура:** Tab веде по картках, картка у фокусі сама заїжджає в екран.
- **Без JS і при `motion-reduce`:** секція не закріплюється, ряд гортається вбік звичайною прокруткою.

## 5. Opinie · id: `reviews`

Тексти — `docs/teksty-glowna.md`, розділ 5 (відгуки дослівно там).

**Eyebrow:** Opinie klientów (лишаємо; єдиний eyebrow на сторінці, рішення 6.12.2026)

**H2:** Jak klienci oceniają współpracę ze mną

**Lead:** Opinie pochodzą z platformy Upwork i zostały przetłumaczone na język polski. Oryginał możesz rozwinąć pod każdym tłumaczeniem.

**Chips:** 100% Job Success na Upwork · 39 zrealizowanych projektów

**Картки:** три відгуки (Randy G., Ryan K., Alexey K.): переклад, оригінал, посилання на профіль Upwork, де є, — на сайт клієнта.

**Przycisk:** Napisz, czego potrzebujesz

- **375:** відгуки один під одним, плашки переносяться, кнопка на всю ширину.
- **768:** дві колонки, третій відгук на весь ряд. Кнопка за шириною тексту.
- **1024:** три в ряд.
- Картки вирівняні по верху, кожна своєї висоти: довша картка не розтягує сусідні (рішення 26.12.2026). Коли відгуків стане більше, сітка буде як у Pinterest.
- **1440:** як на 1024.

## 5a. Велика фраза · id: немає (у меню її немає)

Нова секція між Opinie й Cennik (рішення 26.12.2026): перед цінами нагадує, навіщо фірмі добрий сайт. Лише текст, без кнопки й картинки, фон `canvas`.

**Fraza:** Dobrą firmę widać od pierwszego kliknięcia

**Pod nią:** Zanim klient zadzwoni, zagląda na twoją stronę.

- Фраза капсом у три рядки: «Dobrą firmę widać / od pierwszego / kliknięcia». Найдовший рядок займає всю ширину вмісту, тому розмір росте разом з екраном: близько 38 px на 375, 146 px на 1440. Колір `text`, рядок під нею — `text-heading`, `text-muted`.
- **375, 768, 1024, 1440:** вигляд однаковий, змінюється лише розмір. Ширше за 1440 фраза не росте.
- **Рух (рішення 26.12.2026):** під час скролу слова «Dobrą firmę widać» заливаються зліва направо з `text` у `accent`. Заливка йде за скролом. При `motion-reduce` і без JS вони одразу `accent`. Перевірити на телефоні й планшеті.

## 6. Cennik · id: `pricing`

Тексти й ціни — `docs/teksty-glowna.md`, розділ 6, цифри тільки з `docs/monetyzacja.md`. Порядок: заголовок і лід, дві картки (Pakiet Rozszerzony, Pakiet Podstawowy), пояснення під картками, zasady, «Co wyceniam osobno», кнопка «Napisz, czego potrzebujesz».

Поведінка (рішення 26.12.2026):

У картці назва, старт і місячна ціна двома великими рядками, під ними netto й brutto дрібним, далі список того, що входить, із SVG-галочками. Окремої картки Start немає (рішення 26.12.2026). Під картками два пояснення: що входить у старт і що однакове в обох пакетах.

- **375:** картки одна під одною, пояснення теж. Кнопка на всю ширину.
- **768:** дві картки поруч, однакової висоти, пояснення під ними у дві колонки. Кнопка за шириною тексту.
- **1024:** як на 768.
- **1440:** як на 1024.

## 7. O mnie · id: `about`

**H2:** Nazywam się Serhii i projektuję strony dla firm z całej Polski

**Akapit 1:** Prowadziłem kiedyś kawiarnię, dlatego wiem, ile czasu i uwagi wymaga własna firma. Strona internetowa często schodzi wtedy na dalszy plan. Projektuję dla szkół, studiów, gabinetów i warsztatów, ale chętnie pracuję też z firmami z innych branż.

**Akapit 2:** Nie jestem agencją, dlatego wszystko ustalasz bezpośrednio ze mną. Poprawki w tekście i nowe zdjęcia wprowadzam zwykle w ciągu jednego lub dwóch dni roboczych. W pracy korzystam z AI i nie ograniczają mnie szablony kreatorów, więc dopasowuję stronę do potrzeb twojej firmy.

**Chips (o mnie):** Mieszkam w Koszalinie · Pochodzę z Ukrainy · W Polsce od 2015 roku · Polskie obywatelstwo i korzenie · Polski, angielski, ukraiński · Ponad 3 lata w projektowaniu stron · Product designer

**Chips (po pracy):** Podróże · Muzyka i gitara · Rower · Gry z dziećmi · Psychologia

**Фото (рішення 26.12.2026):** одне велике й два малих поруч із ним, одне над одним. На кожному короткий підпис на плашці, шрифт наш (DM Sans). Велике — портрет Serhii; малі: за роботою і щось особисте. Фон секції темно-синій (`surface` з Dark) в обох темах.

- **375:** фото над текстом: велике ліворуч, два малих праворуч. Текст на всю ширину.
- **768:** як на 375, текст і фото не ширші за 576 px.
- **1024:** текст ліворуч, фото праворуч. Фото стоять на місці (sticky), поки текст прокручується.
- **1440:** як на 1024.

## 8. FAQ · id: `faq`

Нова секція (рішення 26.12.2026). Тексти — `docs/teksty-glowna.md`, розділ 8, факти тільки з `docs/monetyzacja.md`. У меню пункту немає.

**H2:** Pytania o współpracę

**Питання:** Ile trwa przygotowanie strony? · Co z domeną, którą już mam? · Kto jest właścicielem strony? · Czy mogę zrezygnować przed upływem roku? · Jak zgłosić zmianę na stronie? · Czy strona będzie na pierwszym miejscu w Google?

**Поведінка:** відкрите лише одне питання, перше відкрите одразу. Натискається весь рядок питання; плюс праворуч перетворюється на хрестик. Між питаннями лінія `line`. Залитої кнопки немає, лише посилання на форму в ліді.

- **375:** заголовок і лід, під ними питання на всю ширину.
- **768:** як на 375.
- **1024:** заголовок і лід ліворуч, питання праворуч.
- **1440:** як на 1024.

## 9. Formularz · id: `form` (пункт меню «Kontakt»)

**H2:** Napisz, czego potrzebujesz

**Lead:** Opisz w kilku zdaniach swoją firmę i to, czego oczekujesz od nowej strony. Szczegóły ustalimy wspólnie.

**Поля** (мітки над полями, без підказок усередині): Imię · Adres e-mail · Wiadomość (до 1000 знаків).

**Кнопка:** Wyślij wiadomość do Serhiiego (під час надсилання: Wysyłanie…)

**Рядок під кнопкою:** Odezwę się w ciągu doby.

**Pod przyciskiem (RODO):** Administratorem twoich danych jest Serhii Orlenko. Wykorzystuję je wyłącznie do odpowiedzi na twoją wiadomość. Więcej w [polityce prywatności].

**Помилки й повідомлення** — дослівно з таблиці в `docs/teksty-glowna.md`, розділ 9: порожні поля, формат пошти, понад 1000 знаків, успіх, збій.

**Поведінка помилок** (пропозиція Сергія 26.12.2026):

- **Де:** під тим полем, у якому сталася помилка. Кілька помилок — кожна під своїм полем.
- **Вигляд:** межа поля `border-danger` (2 px), під полем через 8 px (`gap-2`) іконка й текст `text-caption text-danger`. Мітка й введений текст лишаються `text`, заливки кольором `danger` немає. Це вже вміє `FormField` (проп `error`).
- **Коли:** перевірка після натискання кнопки; фокус переходить на перше поле з помилкою. Помилка зникає, щойно людина виправила поле. Введене не стирається.
- **Збій надсилання:** повідомлення тим самим стилем (`text-caption text-danger` з іконкою) під кнопкою, бо стосується всієї форми. Скрінрідер читає його одразу (`role="alert"`).
- **Успіх:** `text-body text-text`; зеленого токена для тексту немає, нового не додаємо.
- **768 і 1024:** Imię й Adres e-mail стоять поруч і вирівняні по верху, тож помилка під одним полем не зсуває друге.

**Вигляд (рішення 26.12.2026):** форма стоїть на картці `surface` (`rounded-card`), поля мають заливку `canvas`, фон секції `canvas`. Заголовок великий (`text-display` від 768 px). Кнопка на всю ширину картки.

- **375:** одна колонка: заголовок, лід, картка з полями, кнопка, під нею речення про RODO.
- **768:** одна колонка, ширина форми до 576 px. Imię й Adres e-mail поруч.
- **1024:** заголовок і лід ліворуч, картка з формою праворуч.
- **1440:** як на 1024.

## 10. Stopka · id: `footer`

**Вигляд (рішення 26.12.2026, макет у Figma):** великий напис на всю ширину, під ним контакти й профілі, унизу тонка смуга. Фон `canvas`.

**Wielki napis:** Zaczynamy?

**Pod napisem:** Dobra strona zaczyna się od rozmowy.

**Nad linkami:** Znajdziesz mnie też na · **Linki:** LinkedIn · Behance · Upwork

**E-mail:** Wolisz napisać bezpośrednio? [adres e-mail]

**Przycisk (pod adresem):** Napisz, czego potrzebujesz

**Dolny pasek:** © 2026 SolidnaWitryna · Projektuję i prowadzę strony firm z całej Polski. · [pełna nazwa firmy z CEIDG] · NIP [numer] · [adres firmy z CEIDG] · Polityka prywatności

- Напис капсом займає всю ширину вмісту: близько 58 px на 375, 222 px на 1440, ширше не росте. Колір `text`. Рядок під ним — `text-heading`, `text-muted`. Пошта й назви профілів — `text-heading`, `text`.
- Кнопка стоїть праворуч під написом, щоб після «Zaczynamy?» її можна було одразу натиснути. Сам напис не посилання.
- **Рух:** коли людина докручує до футера, літери по черзі виринають знизу, один раз (літера до 300 мс, усе слово до 900 мс). Скрінрідер читає слово цілим. При `motion-reduce` і без JS слово просто стоїть.
- **375:** усе одне під одним: напис, рядок під ним, пошта й кнопка на всю ширину, профілі одне під одним, нижня смуга (©, опис, дані JDG, Polityka prywatności одне під одним).
- **768:** під написом один ряд: ліворуч профілі, праворуч пошта й кнопка за шириною тексту. Нижня смуга у два рядки: © й Polityka prywatności, під ними опис і дані JDG.
- **1024:** як на 768, нижня смуга в один рядок, якщо вміщається.
- **1440:** як на 1024, футер не ширший за сторінку, нижня смуга в один рядок.

---

## Зауваження по секціях

**Загальне**

- **id:** у коді лише англійські слова (рішення 6.12.2026): `top`, `services`, `cases`, `reviews`, `pricing`, `about`, `faq`, `form`, `footer`.
- **Немає сторінок:** кейсів (×3, шаблон) і `/polityka-prywatnosci`. У `src/app` лише головна.

**1. Навігація**

- Компоненти: `SiteHeader`, `Logo`, `Navigation`. Уже в коді: пігулка під час скролу, меню колом, унизу меню кнопка, фото й підпис (`panelFooter`).
- Пошту в меню додати, коли буде справжня адреса (зараз лише тимчасова tempmail@mail.com).

**2. Hero**

- Компоненти: `Button` (`primary`), текстове посилання, `RotatingWord`, сцена із заставкою `HeroStage`. Уже в коді.
- Неоднозначно: таблиця не описує заставку на 768+ (де знак і фото). Кнопка й посилання на 1024/1440 — лише через «як 768».

**3. Usługi**

- Компоненти: новий рядок послуги ×3, `Button` (`primary`).
- Бракує трьох ілюстрацій.

**4. Realizacje**

- Компоненти: `WorkCard` ×3 (більший вигляд), новий ряд із закріпленням, новий курсор.
- Бракує обкладинок Fresno і C-Octopus (у `src/assets` лише `simpleprint-cover.jpeg`).
- Немає сторінок: кейси. Поки їх немає — `WorkCard disabled` з `disabledReason`.

**5. Opinie**

- Компоненти: `TestimonialCard`, `Chip`, `Button` (`primary`). Уже в коді. Змінити: зараз картки в ряду однакової висоти, а мають бути вирівняні по верху.
- Тексти в `teksty-glowna.md`, розділ 5.

**5a. Велика фраза**

- Новий компонент із заливкою за скролом. Потрібен новий розмір `text-statement` (див. «Типографіка» в `CLAUDE.md`).

**6. Cennik**

- Компоненти: нова картка пакета ×2 зі списком і SVG-галочками, `Button` (`primary`).

**7. O mnie**

- Компоненти: `Chip` (два списки; у секції з `data-theme="dark"` кольори беруться самі), три фото. Є лише `serhii.jpg`, бракує двох малих і підписів польською.
- Неоднозначно: чи мають два ряди плашок видимі підписи; де стоять плашки на 1024 (під абзацами в лівій колонці?).

**8. FAQ**

- Компоненти: новий акордеон (`<details name>`, працює без JS).
- Тексти затверджено 26.12.2026.

**9. Formularz**

- Компоненти: `FormField` (Imię, Adres e-mail), `Button` (`primary`, відправка), текстове посилання (політика).
- Бракує: багаторядкового поля для «Wiadomość» (`FormField` вміє лише `input`) і, можливо, лічильника знаків; стану надсилання в `Button` («Wysyłanie…»); повідомлення про успіх чи збій; поля-пастки від спаму (пастка чи Turnstile — не вирішено).
- Немає сторінки: «polityce prywatności».
- Адреса tempmail@mail.com тимчасова.

**10. Stopka**

- Компоненти: великий напис (новий, разом із секцією 5a), `Button` (`primary`), текстові посилання (LinkedIn, Behance, Upwork у новій вкладці, `mailto:`, Polityka prywatności).
- Великий напис потребує нових розмірів тексту (див. «Типографіка» в `CLAUDE.md`).
- Немає сторінки: Polityka prywatności. Пошта, рік і дані JDG — заглушки.
