import { COMPANY_ADDRESS, COMPANY_NAME, COMPANY_NIP, EMAIL_LABEL } from "../company";

/*
 * Текст політики приватності дослівно з docs/polityka-prywatnosci.md (офіційна польська, без голосу марки).
 * Номери розділів і пунктів ставить сторінка за порядком: на них є посилання в тексті («pkt 3.2»),
 * тому пункти не переставляй.
 */

/** Пункт нумерованого списку, за потреби з підпунктами. */
export interface PolicyPoint {
  text: string;
  items?: string[];
}

export interface PolicySection {
  title: string;
  /** Рядок — абзац, масив — нумерований список. */
  blocks: (string | PolicyPoint[])[];
}

/** Дата публікації, ставимо в день запуску. */
export const UPDATED_AT = "[data publikacji]";

export const sections: PolicySection[] = [
  {
    title: "Postanowienia ogólne",
    blocks: [
      [
        { text: "Niniejsza polityka prywatności określa zasady przetwarzania danych osobowych Użytkowników serwisu internetowego dostępnego pod adresem solidnawitryna.pl (dalej: „Serwis”)." },
        { text: "Dane osobowe są przetwarzane zgodnie z Rozporządzeniem Parlamentu Europejskiego i Rady (UE) 2016/679 z dnia 27 kwietnia 2016 r. (dalej: „RODO”) oraz ustawą z dnia 10 maja 2018 r. o ochronie danych osobowych." },
      ],
    ],
  },
  {
    title: "Administrator danych",
    blocks: [
      [
        { text: `Administratorem danych osobowych jest Serhii Orlenko, prowadzący działalność gospodarczą pod firmą ${COMPANY_NAME}, z siedzibą pod adresem ${COMPANY_ADDRESS}, NIP ${COMPANY_NIP} (dalej: „Administrator”).` },
        { text: `W sprawach dotyczących danych osobowych można kontaktować się z Administratorem pod adresem e-mail: ${EMAIL_LABEL}.` },
      ],
    ],
  },
  {
    title: "Zakres przetwarzanych danych",
    blocks: [
      [
        { text: "W przypadku przesłania wiadomości za pomocą formularza kontaktowego Administrator przetwarza: imię, adres e-mail oraz treść wiadomości, w tym inne dane, które Użytkownik zamieści w wiadomości z własnej inicjatywy." },
        { text: "Podczas korzystania z Serwisu dostawca hostingu automatycznie rejestruje dane techniczne, w szczególności adres IP, typ przeglądarki, datę i godzinę żądania oraz adres odwiedzanej podstrony." },
        { text: "W celu prowadzenia statystyk odwiedzin Administrator korzysta z usługi Vercel Web Analytics, która rejestruje: datę i godzinę odwiedzin, adres odwiedzanej podstrony, źródło wejścia, rodzaj przeglądarki, systemu operacyjnego i urządzenia oraz przybliżoną lokalizację. Odwiedziny są odróżniane za pomocą skrótu (hash) utworzonego na podstawie żądania przeglądarki, który traci ważność po 24 godzinach." },
        { text: "Podanie danych w formularzu jest dobrowolne, lecz niezbędne do udzielenia odpowiedzi na wiadomość." },
      ],
    ],
  },
  {
    title: "Cele i podstawy prawne przetwarzania",
    blocks: [
      "Dane osobowe są przetwarzane w następujących celach:",
      [
        { text: "udzielenie odpowiedzi na wiadomość oraz podjęcie działań na żądanie Użytkownika przed zawarciem umowy, w tym przygotowanie oferty — na podstawie art. 6 ust. 1 lit. b RODO;" },
        { text: "prowadzenie korespondencji w sprawach niezwiązanych z zawarciem umowy — na podstawie art. 6 ust. 1 lit. f RODO, przy czym prawnie uzasadnionym interesem Administratora jest odpowiadanie na kierowane do niego zapytania;" },
        { text: "zapewnienie prawidłowego działania i bezpieczeństwa Serwisu, w tym ochrony formularza przed spamem — na podstawie art. 6 ust. 1 lit. f RODO, przy czym prawnie uzasadnionym interesem Administratora jest bezpieczeństwo Serwisu;" },
        { text: "prowadzenie statystyk odwiedzin Serwisu — na podstawie art. 6 ust. 1 lit. f RODO, przy czym prawnie uzasadnionym interesem Administratora jest poznanie sposobu korzystania z Serwisu i jego ulepszanie." },
      ],
      "Administrator nie wykorzystuje danych do celów marketingowych i nie podejmuje wobec Użytkownika decyzji opartych wyłącznie na zautomatyzowanym przetwarzaniu, w tym profilowaniu, o których mowa w art. 22 RODO.",
    ],
  },
  {
    title: "Okres przechowywania danych",
    blocks: [
      [
        { text: "Dane przekazane za pomocą formularza są przechowywane przez czas prowadzenia korespondencji, a w przypadku niezawarcia umowy — przez 12 miesięcy od dnia ostatniej wiadomości, chyba że Użytkownik wcześniej zażąda ich usunięcia lub wniesie skuteczny sprzeciw." },
        { text: "W przypadku zawarcia umowy okres przechowywania danych określa umowa oraz przepisy prawa, w szczególności przepisy podatkowe i rachunkowe." },
        { text: "Dane techniczne, o których mowa w pkt 3.2, są dostępne dla Administratora przez 1 dzień. Dostawca hostingu może przechowywać je dłużej, zgodnie ze swoimi zasadami." },
        { text: "Kopie wiadomości z formularza w usłudze Resend są przechowywane przez 30 dni." },
        { text: "Dane statystyczne w usłudze Vercel Web Analytics są dostępne dla Administratora przez 12 miesięcy. Dostawca usługi może przechowywać je dłużej." },
      ],
    ],
  },
  {
    title: "Odbiorcy danych",
    blocks: [
      [
        { text: "Administrator nie sprzedaje danych osobowych i nie udostępnia ich podmiotom trzecim w celach marketingowych." },
        {
          text: "Dane mogą być przekazywane podmiotom przetwarzającym je na zlecenie Administratora wyłącznie w zakresie niezbędnym do realizacji celów wskazanych w pkt 4:",
          items: [
            "Vercel Inc. (USA) — hosting Serwisu i statystyki odwiedzin (Vercel Web Analytics);",
            "Plus Five Five, Inc. (USA) — przekazywanie wiadomości z formularza kontaktowego (usługa Resend);",
            "[dostawca poczty e-mail] — obsługa skrzynki pocztowej Administratora.",
          ],
        },
      ],
    ],
  },
  {
    title: "Przekazywanie danych poza Europejski Obszar Gospodarczy",
    blocks: [
      "W związku z korzystaniem z usług podmiotów, które mają siedzibę w Stanach Zjednoczonych lub korzystają z podwykonawców w tym państwie, dane mogą być przekazywane poza Europejski Obszar Gospodarczy. Przekazanie odbywa się na podstawie decyzji wykonawczej Komisji Europejskiej stwierdzającej odpowiedni stopień ochrony danych (EU-US Data Privacy Framework) lub standardowych klauzul umownych przyjętych przez Komisję Europejską (art. 46 ust. 2 lit. c RODO).",
      "W szczególności dane przekazane za pomocą formularza kontaktowego, w tym treść wiadomości, są przechowywane przez dostawcę usługi Resend na serwerach w Stanach Zjednoczonych. Użytkownik może uzyskać kopię stosowanych zabezpieczeń, kontaktując się z Administratorem pod adresem e-mail wskazanym w pkt 2.2.",
    ],
  },
  {
    title: "Prawa Użytkownika",
    blocks: [
      [
        {
          text: "Użytkownikowi przysługuje prawo:",
          items: [
            "dostępu do swoich danych oraz otrzymania ich kopii (art. 15 RODO);",
            "sprostowania danych (art. 16 RODO);",
            "usunięcia danych (art. 17 RODO);",
            "ograniczenia przetwarzania (art. 18 RODO);",
            "przenoszenia danych (art. 20 RODO);",
            "wniesienia sprzeciwu wobec przetwarzania opartego na prawnie uzasadnionym interesie Administratora (art. 21 RODO).",
          ],
        },
        { text: "W celu skorzystania z powyższych praw należy skontaktować się z Administratorem pod adresem e-mail wskazanym w pkt 2.2. Administrator udziela odpowiedzi bez zbędnej zwłoki, nie później niż w terminie miesiąca od otrzymania żądania." },
        { text: "Użytkownikowi przysługuje również prawo wniesienia skargi do Prezesa Urzędu Ochrony Danych Osobowych (ul. Stawki 2, 00-193 Warszawa), jeżeli uzna, że przetwarzanie jego danych narusza przepisy RODO." },
      ],
    ],
  },
  {
    title: "Pliki cookies i pamięć przeglądarki",
    blocks: [
      [
        { text: "Serwis nie zapisuje plików cookies w urządzeniu Użytkownika." },
        { text: "Usługa Vercel Web Analytics, o której mowa w pkt 3.3, działa bez plików cookies i nie służy do śledzenia Użytkownika w innych serwisach internetowych." },
        { text: "Skrypt usługi Vercel Web Analytics sprawdza w pamięci przeglądarki (localStorage), czy zapisano w niej ustawienia tej usługi. Serwis nie zapisuje tam żadnych danych." },
        { text: "Serwis zapisuje w pamięci sesji przeglądarki (sessionStorage) informację o tym, że animacja powitalna została już wyświetlona. Informacja ta nie służy do identyfikacji Użytkownika i jest usuwana po zamknięciu karty przeglądarki." },
      ],
    ],
  },
  {
    title: "Zmiany polityki prywatności",
    blocks: [
      "Administrator może aktualizować niniejszą politykę prywatności, w szczególności w przypadku zmiany sposobu przetwarzania danych lub przepisów prawa. Aktualna wersja jest zawsze dostępna w Serwisie wraz z datą ostatniej aktualizacji.",
    ],
  },
];
