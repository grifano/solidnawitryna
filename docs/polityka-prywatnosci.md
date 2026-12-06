# Polityka prywatności — чернетка v2

Dec 6, 2026 · статус: **на затвердженні**

Текст сторінки `/polityka-prywatnosci` польською. Це юридичний документ, тому він написаний звичайною офіційною мовою польських політик конфіденційності, у третій особі («Administrator», «Użytkownik»), а не голосом марки з `docs/brand-voice.md`. Посилання на неї стоїть під кнопкою форми і у футері.

## Що перевірити перед затвердженням

Я не юрист. Текст спирається на статті 13 і 15–21 RODO і на те, що сайт робить зараз. Перед публікацією варто, щоб його переглянула людина, яка знається на RODO.

- [ ] **Дані JDG** — повна назва фірми, адреса й NIP дослівно як у CEIDG (ті самі, що у футері).
- [ ] **Пошта** — справжня адреса замість `tempmail@mail.com`.
- [ ] **Сервіс для листів із форми** — ще не вибраний (план, «Розробимо пізніше»). Вписати назву й країну, коли виберемо.
- [ ] **Захист від спаму** — якщо буде Cloudflare Turnstile, пункти про нього лишаються; якщо поле-пастка, прибрати.
- [ ] **Передача до США** — перевірити, чи Vercel (і сервіс листів) є в списку EU-US Data Privacy Framework на dataprivacyframework.gov. Якщо ні, підставою лишаються стандартні договірні клаузули, і речення треба поправити.
- [ ] **Термін зберігання листів** — пропоную 12 місяців від останнього листа, якщо до договору не дійшло. Це моя пропозиція, не вимога закону.
- [ ] **Логи хостингу** — уточнити, скільки Vercel зберігає логи запитів на моєму тарифі.
- [ ] **Аналітика** — зараз її немає. Якщо додамо, політику треба оновити до запуску аналітики.
- [ ] **Дата** — поставити дату публікації.

Що сайт зберігає в браузері, я перевірив у коді: лише `sessionStorage` з ключем `sw-splash-seen` (заставку вже показано). Cookies сайт не ставить, шрифт DM Sans лежить на нашому сервері (`next/font`), до Google браузер не звертається.

---

## Polityka prywatności serwisu solidnawitryna.pl

Data ostatniej aktualizacji: [data publikacji]

### 1. Postanowienia ogólne

1. Niniejsza polityka prywatności określa zasady przetwarzania danych osobowych Użytkowników serwisu internetowego dostępnego pod adresem solidnawitryna.pl (dalej: „Serwis”).
2. Dane osobowe są przetwarzane zgodnie z Rozporządzeniem Parlamentu Europejskiego i Rady (UE) 2016/679 z dnia 27 kwietnia 2016 r. (dalej: „RODO”) oraz ustawą z dnia 10 maja 2018 r. o ochronie danych osobowych.

### 2. Administrator danych

1. Administratorem danych osobowych jest Serhii Orlenko, prowadzący działalność gospodarczą pod firmą [pełna nazwa firmy z CEIDG], z siedzibą pod adresem [adres firmy z CEIDG], NIP [numer] (dalej: „Administrator”).
2. W sprawach dotyczących danych osobowych można kontaktować się z Administratorem pod adresem e-mail: [adres e-mail].

### 3. Zakres przetwarzanych danych

1. W przypadku przesłania wiadomości za pomocą formularza kontaktowego Administrator przetwarza: imię, adres e-mail oraz treść wiadomości, w tym inne dane, które Użytkownik zamieści w wiadomości z własnej inicjatywy.
2. Podczas korzystania z Serwisu dostawca hostingu automatycznie rejestruje dane techniczne, w szczególności adres IP, typ przeglądarki, datę i godzinę żądania oraz adres odwiedzanej podstrony.
3. Podanie danych w formularzu jest dobrowolne, lecz niezbędne do udzielenia odpowiedzi na wiadomość.

### 4. Cele i podstawy prawne przetwarzania

Dane osobowe są przetwarzane w następujących celach:

1. udzielenie odpowiedzi na wiadomość oraz podjęcie działań na żądanie Użytkownika przed zawarciem umowy, w tym przygotowanie oferty — na podstawie art. 6 ust. 1 lit. b RODO;
2. prowadzenie korespondencji w sprawach niezwiązanych z zawarciem umowy — na podstawie art. 6 ust. 1 lit. f RODO, przy czym prawnie uzasadnionym interesem Administratora jest odpowiadanie na kierowane do niego zapytania;
3. zapewnienie prawidłowego działania i bezpieczeństwa Serwisu, w tym ochrony formularza przed spamem — na podstawie art. 6 ust. 1 lit. f RODO.

Administrator nie wykorzystuje danych do celów marketingowych, nie podejmuje wobec Użytkownika decyzji opartych wyłącznie na zautomatyzowanym przetwarzaniu i nie stosuje profilowania.

### 5. Okres przechowywania danych

1. Dane przekazane za pomocą formularza są przechowywane przez czas prowadzenia korespondencji, a w przypadku niezawarcia umowy — przez 12 miesięcy od dnia ostatniej wiadomości, chyba że Użytkownik wcześniej zażąda ich usunięcia lub wniesie skuteczny sprzeciw.
2. W przypadku zawarcia umowy okres przechowywania danych określa umowa oraz przepisy prawa, w szczególności przepisy podatkowe i rachunkowe.
3. Dane techniczne, o których mowa w pkt 3.2, są przechowywane przez dostawcę hostingu przez okres wynikający z jego zasad, nie dłuższy niż [okres].

### 6. Odbiorcy danych

1. Administrator nie sprzedaje danych osobowych i nie udostępnia ich podmiotom trzecim w celach marketingowych.
2. Dane mogą być przekazywane podmiotom przetwarzającym je na zlecenie Administratora wyłącznie w zakresie niezbędnym do działania Serwisu:
   - Vercel Inc. (USA) — hosting Serwisu;
   - [nazwa usługi] ([kraj]) — przekazywanie wiadomości z formularza kontaktowego;
   - [dostawca poczty e-mail] — obsługa skrzynki pocztowej Administratora;
   - Cloudflare, Inc. (USA) — ochrona formularza przed spamem (Cloudflare Turnstile).

### 7. Przekazywanie danych poza Europejski Obszar Gospodarczy

W związku z korzystaniem z usług podmiotów mających siedzibę w Stanach Zjednoczonych dane mogą być przekazywane poza Europejski Obszar Gospodarczy. Przekazanie odbywa się na podstawie decyzji wykonawczej Komisji Europejskiej stwierdzającej odpowiedni stopień ochrony danych (EU-US Data Privacy Framework) lub standardowych klauzul umownych przyjętych przez Komisję Europejską (art. 46 ust. 2 lit. c RODO).

### 8. Prawa Użytkownika

1. Użytkownikowi przysługuje prawo:
   - dostępu do swoich danych oraz otrzymania ich kopii (art. 15 RODO);
   - sprostowania danych (art. 16 RODO);
   - usunięcia danych (art. 17 RODO);
   - ograniczenia przetwarzania (art. 18 RODO);
   - przenoszenia danych (art. 20 RODO);
   - wniesienia sprzeciwu wobec przetwarzania opartego na prawnie uzasadnionym interesie Administratora (art. 21 RODO).
2. W celu skorzystania z powyższych praw należy skontaktować się z Administratorem pod adresem e-mail wskazanym w pkt 2.2. Administrator udziela odpowiedzi bez zbędnej zwłoki, nie później niż w terminie miesiąca od otrzymania żądania.
3. Użytkownikowi przysługuje również prawo wniesienia skargi do Prezesa Urzędu Ochrony Danych Osobowych (ul. Stawki 2, 00-193 Warszawa), jeżeli uzna, że przetwarzanie jego danych narusza przepisy RODO.

### 9. Pliki cookies i pamięć przeglądarki

1. Serwis nie wykorzystuje plików cookies ani narzędzi analitycznych i reklamowych.
2. Serwis zapisuje w pamięci sesji przeglądarki (sessionStorage) wyłącznie informację o tym, że animacja powitalna została już wyświetlona. Informacja ta nie stanowi danych osobowych i jest usuwana po zamknięciu karty przeglądarki.
3. Usługa Cloudflare Turnstile może zapisywać w przeglądarce dane niezbędne do weryfikacji, że formularz jest wysyłany przez człowieka. Dane te są wykorzystywane wyłącznie w celu ochrony przed spamem.

### 10. Zmiany polityki prywatności

Administrator może aktualizować niniejszą politykę prywatności, w szczególności w przypadku zmiany sposobu przetwarzania danych lub przepisów prawa. Aktualna wersja jest zawsze dostępna w Serwisie wraz z datą ostatniej aktualizacji.
