# Teksty strony głównej — wersja 3

Dec 6, 2026 · склад і порядок секцій — у `docs/plan.md`, голос і звертання — у `docs/brand-voice.md`

Тут лише затверджені тексти. Решту секцій пишемо далі по одній і додаємо сюди, коли затвердимо.

Звертаємось до власника на «ty» з малої літери, просто й тепло. Про свою роботу — «я». Одна дія на сторінці: кнопка «Napisz, czego potrzebujesz» веде до форми. Цін на сторінці немає.

| № | Секція | Стан |
| --- | --- | --- |
| 1 | Навігація | меню: Usługi, Realizacje, O mnie, Kontakt |
| 2 | Hero | затверджено, нижче (у коді ще стара версія) |
| 3 | Usługi | затверджено, нижче |
| 4 | Realizacje | затверджено, нижче |
| 5 | Opinie | є на сайті |
| 6 | O mnie | затверджено, нижче |
| 7 | Formularz | затверджено, нижче |
| 8 | Stopka | затверджено, нижче (дані JDG і пошта — заглушки) |

---

## 2. Hero

Eyebrow над H1 немає: «małe firmy usługowe» знецінює бізнес власника (рішення 6.12.2026).

**H1 (капслоком):** Strona dla [mechaników], o którą nie musisz się martwić

Słowa w nawiasie: mechaników, fryzjerów, dentystów, szkół tańca, tatuatorów, lektorów, szkół jazdy

**Lead:** Ty zajmujesz się klientami, a ja stroną, także po jej uruchomieniu. Na wiadomości odpisuję w ciągu doby.

**Przycisk:** Napisz, czego potrzebujesz · **link obok:** Zobacz realizacje

У коді поки стара версія, замінити під час будови секцій: H1 «Strona dla [mechaników], o którą nie trzeba się martwić i która przyciąga klientów»; lead «Ty zajmujesz się klientami, a ja biorę na siebie projekt i wykonanie strony. Przejmuję opiekę nad stroną, nigdzie nie znikam, odpisuję w ciągu doby.»

---

## 3. Usługi

Три картки, як у плані. Технічне (SEO, оновлення, бекапи, безпека) стоїть у картці «Opieka po starcie», а не окремим рядком. Позицій у Google не обіцяємо: технічну основу роблю, а просування — окрема оферта. До 80 слів на весь блок.

**H2:** Projektuję i wdrażam stronę twojej firmy, a potem się nią opiekuję

**Lead:** Prosta strona jest zwykle gotowa w jeden dzień, większy projekt zajmuje tydzień lub dwa.

**Karta 1 — Strona firmy:** Klient od razu widzi, czym się zajmujesz i jak się z tobą skontaktować.

**Karta 2 — Marka dla nowej firmy:** Jeśli firma dopiero rusza, zacznę od identyfikacji wizualnej.

**Karta 3 — Opieka po starcie:** Przejmuję aktualizacje i kopie zapasowe, pilnuję też bezpieczeństwa. Dbam, żeby Google poprawnie odczytywał stronę. Pozycjonowanie to osobna usługa.

**Przycisk:** Napisz, czego potrzebujesz

---

## 4. Realizacje

Три картки `WorkCard`, Fresno першою. Кнопки в секції немає: кожна картка — посилання на кейс. До 80 слів на весь блок.

**H2:** Projekty dla firm z USA i Izraela

**Lead:** To doświadczenie wykorzystuję teraz w pracy z lokalnymi firmami w Polsce.

**Karta 1 — Fresno Samurai Arts:** Strona szkoły sztuk walki z Kalifornii. Zaprojektowałem ją i wdrożyłem samodzielnie w 2–3 tygodnie.

**Karta 2 — C-Octopus:** Izraelska firma, która dostarcza monitoring wideo dla zakładów produkcyjnych. Zaproponowałem kilka kierunków nowej marki, a na wybranym przez klienta zbudowałem stronę.

**Karta 3 — SimplePrint:** Amerykańska platforma print on demand. Przygotowałem identyfikację wizualną z logo i zaprojektowałem stronę z katalogiem produktów.

---

## 6. O mnie

Справжнє фото поруч із текстом. Основний текст до 80 слів; факти про мене й особисте — компонентом `Chip` (два ряди), щоб не розтягувати абзаци.

**H2:** Jestem Serhii, projektuję strony dla firm z całej Polski

**Akapit 1:** Sam prowadziłem kiedyś kawiarnię, więc wiem, że właściciel firmy nie ma czasu na stronę. Pracuję ze szkołami, studiami, gabinetami, warsztatami i z każdą firmą, która potrzebuje pomocy ze stroną.

**Akapit 2:** Nie jestem agencją, za to zawsze rozmawiasz bezpośrednio ze mną. Zmianę tekstu czy zdjęcia wprowadzam w dzień lub dwa. Korzystam z AI, więc strona nie ma ograniczeń kreatora i robi to, czego potrzebuje twoja firma.

**Chips (o mnie):** Mieszkam w Koszalinie · Urodzony w Ukrainie · W Polsce od 2015 roku · Polskie obywatelstwo i korzenie · Polski, angielski, ukraiński · Projektuję od ponad 3 lat · Kurs UX/UI, GoIT · AI UX/UI Engineer

**Chips (po pracy):** Podróże · Muzyka i gitara · Rower · Gry z dziećmi · Psychologia

---

## 7. Formularz

**H2:** Napisz, czego potrzebujesz

**Lead:** Wystarczy kilka zdań o twojej firmie i o tym, co ma się zmienić dzięki nowej stronie.

**Pod przyciskiem (RODO):** Administratorem danych jest Serhii Orlenko. Używam ich tylko po to, żeby odpowiedzieć na twoją wiadomość. Więcej w [polityce prywatności].

Мітки над полями, без підказок усередині. Помилка для порожнього поля — інструкція, для порушеного правила — опис правила; слова з мітки повторюємо. Без «proszę», «przepraszamy», «ups», «nieprawidłowy», «To pole jest wymagane». Адреса tempmail@mail.com — тимчасова, замінити на справжню. Поля «Adres strony» і мініаудиту поки немає (рішення 6.12.2026).

| Поле або ситуація | Текст |
| --- | --- |
| Мітка: ім'я | Imię |
| Мітка: пошта | Adres e-mail |
| Мітка: повідомлення | Wiadomość |
| Кнопка | Wyślij wiadomość do Serhiiego |
| Рядок під кнопкою | Odpiszę w ciągu doby. |
| Imię порожнє | Wpisz imię. |
| Adres e-mail порожній | Wpisz adres e-mail. |
| Adres e-mail у неправильному форматі | Adres e-mail powinien mieć znak @ i domenę, np. anna@firma.pl. |
| Wiadomość порожня | Napisz wiadomość. |
| Wiadomość довша за 1000 знаків | Wiadomość może mieć do 1000 znaków. Teraz ma {liczba}. |
| Успішне надсилання | Wiadomość dotarła. Odezwę się na podany adres e-mail w ciągu doby. |
| Збій надсилання | Nie udało się wysłać wiadomości. Twój tekst został w formularzu, więc spróbuj jeszcze raz albo napisz bezpośrednio na tempmail@mail.com. |
| Кнопка під час надсилання | Wysyłanie… |

---

## 8. Stopka

Посилання на LinkedIn, Behance й Upwork — лише тут (і на картках відгуків): людина бачить, що я реальний. Адресу пошти й рік підставити справжні. Дані JDG — дослівно як у CEIDG (ті самі, що в політиці конфіденційності й RODO під формою).

**Tekst obok logo:** Projektuję i prowadzę strony firm z całej Polski.

**E-mail:** Wolisz napisać bezpośrednio? [adres e-mail]

**Przycisk:** Napisz, czego potrzebujesz

**Nad linkami:** Znajdziesz mnie też na

**Linki:** LinkedIn · Behance · Upwork

**Dane firmy (nad dolnym paskiem):** [pełna nazwa firmy z CEIDG] · NIP [numer] · [adres firmy z CEIDG]

**Dolny pasek:** © 2026 [nazwa firmy] · Polityka prywatności
