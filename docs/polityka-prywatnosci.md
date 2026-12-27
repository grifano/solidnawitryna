# Polityka prywatności — чернетка v5

Dec 27, 2026 · статус: **текст погодив Сергій 27.12.2026; перед офіційним запуском — перегляд юриста й дані фірми з CEIDG**

Текст сторінки `/polityka-prywatnosci` польською. Це юридичний документ, тому він написаний звичайною офіційною мовою польських політик конфіденційності, у третій особі («Administrator», «Użytkownik»), а не голосом марки з `docs/brand-voice.md`. Посилання на неї стоїть під кнопкою форми і у футері. Сторінка: `src/app/polityka-prywatnosci/page.tsx`; після зміни тексту тут онови його й там. Пошта — у `src/app/company.ts`.

## Що перевірити перед затвердженням

Я не юрист. Текст спирається на статті 13 і 15–21 RODO, на art. 399 Prawa komunikacji elektronicznej і на те, що сайт збиратиме за задумом Сергія: форму й статистику у Vercel Web Analytics. Перед публікацією варто, щоб його переглянула людина, яка знається на RODO.

- [ ] **Дані JDG** — заглушки прибрано (рішення Сергія 27.12.2026). Перед офіційним запуском додати в 2.1 і у футер повну назву фірми, адресу й NIP дослівно як у CEIDG.
- [x] **Пошта** — `sorlenk@gmail.com` (27.12.2026); скринька в Gmail, тож у 6.2 стоїть Google Ireland Limited.
- [x] **Сервіс для листів із форми** — Resend (юридично Plus Five Five, Inc., США; рішення 27.12.2026). Тексти листів зберігає у США, навіть якщо для надсилання вибрати регіон ЄС ([resend.com/security/gdpr](https://resend.com/security/gdpr)). Термін 30 днів — за [тарифами](https://resend.com/pricing) на 27.12.2026.
- [ ] **Resend: договір** — перевірити, що DPA прийнято разом з умовами сервісу, і зберегти копію (Documents в акаунті).
- [x] **Захист від спаму** — у коді приховане поле-пастка, сторонніх сервісів немає. Пункти про Cloudflare Turnstile прибрано.
- [ ] **Передача до США** — перевірити на dataprivacyframework.gov, чи Vercel і Resend є в списку EU-US Data Privacy Framework (Resend пише, що є). Якщо ні, підставою лишаються стандартні договірні клаузули, і речення треба поправити.
- [ ] **Термін зберігання листів** — пропоную 12 місяців від останнього листа, якщо до договору не дійшло. Це моя пропозиція, не вимога закону.
- [x] **Логи хостингу** — на Pro логи доступні 1 день, на Hobby 1 годину ([документація](https://vercel.com/docs/logs/runtime)). У 5.3 стоїть 1 день, бо перед запуском переходимо на Pro.
- [x] **Аналітика: рішення** — Vercel Web Analytics і Google Search Console, без банера cookies (рішення 27.12.2026). Search Console нічого не ставить на сайт і не збирає даних його відвідувачів через сайт, тож у тексті її немає. Hotjar або подібне можна додати пізніше: тоді спершу банер згоди й нова версія політики.
- [ ] **Vercel Web Analytics: увімкнути** — у коді компонент уже є (`src/app/layout.tsx`), дані підуть після ввімкнення в проєкті на Vercel і наступної публікації.
- [ ] **Vercel Web Analytics: термін** — на Pro історія 12 місяців, на Hobby 1 місяць; довше Vercel може зберігати сам ([тарифи](https://vercel.com/docs/analytics/limits-and-pricing)). У 5.5 стоїть 12, бо перед запуском переходимо на Pro.
- [ ] **Vercel Web Analytics без банера: питання до юриста** — cookies немає, відвідувача розпізнають за хешем запиту, який діє добу. Але скрипт читає дані браузера й перевіряє в localStorage ключ `__va_attribution` (ми туди нічого не пишемо). Чи не потребує це згоди за art. 399 PKE і чи досить art. 6 ust. 1 lit. f RODO?
- [ ] **sessionStorage заставки** — юристу: чи вважати цей запис необхідним за art. 399 ust. 3 PKE, чи краще обійтися без нього.
- [x] **Дата** — 27.12.2026; оновлювати з кожною зміною тексту.

Що сайт зберігає в браузері, я перевірив у коді: лише `sessionStorage` з ключем `sw-splash-seen` (заставку вже показано). Cookies сайт зараз не ставить, шрифт DM Sans лежить на нашому сервері (`next/font`), до Google браузер не звертається.

---

## Polityka prywatności serwisu solidnawitryna.pl

Data ostatniej aktualizacji: 27 grudnia 2026 r.

### 1. Postanowienia ogólne

1. Niniejsza polityka prywatności określa zasady przetwarzania danych osobowych Użytkowników serwisu internetowego dostępnego pod adresem solidnawitryna.pl (dalej: „Serwis”).
2. Dane osobowe są przetwarzane zgodnie z Rozporządzeniem Parlamentu Europejskiego i Rady (UE) 2016/679 z dnia 27 kwietnia 2016 r. (dalej: „RODO”) oraz ustawą z dnia 10 maja 2018 r. o ochronie danych osobowych.

### 2. Administrator danych

1. Administratorem danych osobowych jest Serhii Orlenko (dalej: „Administrator”).
2. W sprawach dotyczących danych osobowych można kontaktować się z Administratorem pod adresem e-mail: sorlenk@gmail.com.

### 3. Zakres przetwarzanych danych

1. W przypadku przesłania wiadomości za pomocą formularza kontaktowego Administrator przetwarza: imię, adres e-mail oraz treść wiadomości, w tym inne dane, które Użytkownik zamieści w wiadomości z własnej inicjatywy.
2. Podczas korzystania z Serwisu dostawca hostingu automatycznie rejestruje dane techniczne, w szczególności adres IP, typ przeglądarki, datę i godzinę żądania oraz adres odwiedzanej podstrony.
3. W celu prowadzenia statystyk odwiedzin Administrator korzysta z usługi Vercel Web Analytics, która rejestruje: datę i godzinę odwiedzin, adres odwiedzanej podstrony, źródło wejścia, rodzaj przeglądarki, systemu operacyjnego i urządzenia oraz przybliżoną lokalizację. Odwiedziny są odróżniane za pomocą skrótu (hash) utworzonego na podstawie żądania przeglądarki, który traci ważność po 24 godzinach.
4. Podanie danych w formularzu jest dobrowolne, lecz niezbędne do udzielenia odpowiedzi na wiadomość.

### 4. Cele i podstawy prawne przetwarzania

Dane osobowe są przetwarzane w następujących celach:

1. udzielenie odpowiedzi na wiadomość oraz podjęcie działań na żądanie Użytkownika przed zawarciem umowy, w tym przygotowanie oferty — na podstawie art. 6 ust. 1 lit. b RODO;
2. prowadzenie korespondencji w sprawach niezwiązanych z zawarciem umowy — na podstawie art. 6 ust. 1 lit. f RODO, przy czym prawnie uzasadnionym interesem Administratora jest odpowiadanie na kierowane do niego zapytania;
3. zapewnienie prawidłowego działania i bezpieczeństwa Serwisu, w tym ochrony formularza przed spamem — na podstawie art. 6 ust. 1 lit. f RODO, przy czym prawnie uzasadnionym interesem Administratora jest bezpieczeństwo Serwisu;
4. prowadzenie statystyk odwiedzin Serwisu — na podstawie art. 6 ust. 1 lit. f RODO, przy czym prawnie uzasadnionym interesem Administratora jest poznanie sposobu korzystania z Serwisu i jego ulepszanie.

Administrator nie wykorzystuje danych do celów marketingowych i nie podejmuje wobec Użytkownika decyzji opartych wyłącznie na zautomatyzowanym przetwarzaniu, w tym profilowaniu, o których mowa w art. 22 RODO.

### 5. Okres przechowywania danych

1. Dane przekazane za pomocą formularza są przechowywane przez czas prowadzenia korespondencji, a w przypadku niezawarcia umowy — przez 12 miesięcy od dnia ostatniej wiadomości, chyba że Użytkownik wcześniej zażąda ich usunięcia lub wniesie skuteczny sprzeciw.
2. W przypadku zawarcia umowy okres przechowywania danych określa umowa oraz przepisy prawa, w szczególności przepisy podatkowe i rachunkowe.
3. Dane techniczne, o których mowa w pkt 3.2, są dostępne dla Administratora przez 1 dzień. Dostawca hostingu może przechowywać je dłużej, zgodnie ze swoimi zasadami.
4. Kopie wiadomości z formularza w usłudze Resend są przechowywane przez 30 dni.
5. Dane statystyczne w usłudze Vercel Web Analytics są dostępne dla Administratora przez 12 miesięcy. Dostawca usługi może przechowywać je dłużej.

### 6. Odbiorcy danych

1. Administrator nie sprzedaje danych osobowych i nie udostępnia ich podmiotom trzecim w celach marketingowych.
2. Dane mogą być przekazywane podmiotom przetwarzającym je na zlecenie Administratora wyłącznie w zakresie niezbędnym do realizacji celów wskazanych w pkt 4:
   - Vercel Inc. (USA) — hosting Serwisu i statystyki odwiedzin (Vercel Web Analytics);
   - Plus Five Five, Inc. (USA) — przekazywanie wiadomości z formularza kontaktowego (usługa Resend);
   - Google Ireland Limited (Irlandia) — obsługa skrzynki pocztowej Administratora.

### 7. Przekazywanie danych poza Europejski Obszar Gospodarczy

W związku z korzystaniem z usług podmiotów, które mają siedzibę w Stanach Zjednoczonych lub korzystają z podwykonawców w tym państwie, dane mogą być przekazywane poza Europejski Obszar Gospodarczy. Przekazanie odbywa się na podstawie decyzji wykonawczej Komisji Europejskiej stwierdzającej odpowiedni stopień ochrony danych (EU-US Data Privacy Framework) lub standardowych klauzul umownych przyjętych przez Komisję Europejską (art. 46 ust. 2 lit. c RODO).

W szczególności dane przekazane za pomocą formularza kontaktowego, w tym treść wiadomości, są przechowywane przez dostawcę usługi Resend na serwerach w Stanach Zjednoczonych. Użytkownik może uzyskać kopię stosowanych zabezpieczeń, kontaktując się z Administratorem pod adresem e-mail wskazanym w pkt 2.2.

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

1. Serwis nie zapisuje plików cookies w urządzeniu Użytkownika.
2. Usługa Vercel Web Analytics, o której mowa w pkt 3.3, działa bez plików cookies i nie służy do śledzenia Użytkownika w innych serwisach internetowych.
3. Skrypt usługi Vercel Web Analytics sprawdza w pamięci przeglądarki (localStorage), czy zapisano w niej ustawienia tej usługi. Serwis nie zapisuje tam żadnych danych.
4. Serwis zapisuje w pamięci sesji przeglądarki (sessionStorage) informację o tym, że animacja powitalna została już wyświetlona. Informacja ta nie służy do identyfikacji Użytkownika i jest usuwana po zamknięciu karty przeglądarki.

### 10. Zmiany polityki prywatności

Administrator może aktualizować niniejszą politykę prywatności, w szczególności w przypadku zmiany sposobu przetwarzania danych lub przepisów prawa. Aktualna wersja jest zawsze dostępna w Serwisie wraz z datą ostatniej aktualizacji.
