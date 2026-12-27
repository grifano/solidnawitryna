/*
 * Форма заявки: тексти, поля й перевірки. Спільне для браузера (ContactForm.tsx) і сервера (actions.ts),
 * щоб обидва перевіряли однаково. Тексти дослівно з docs/teksty-glowna.md, розділ 9.
 */

export const FIELDS = ["name", "email", "message"] as const;
export type Field = (typeof FIELDS)[number];
export type Values = Record<Field, string>;
export type Errors = Partial<Record<Field, string>>;

export const MESSAGE_LIMIT = 1000;

/* Поле-пастка для ботів. Назва нейтральна, щоб браузер не підставив туди контактних даних. */
export const TRAP_NAME = "extra";

export const TEXT = {
  labels: { name: "Imię", email: "Adres e-mail", message: "Wiadomość" },
  submit: "Wyślij wiadomość do Serhiiego",
  submitting: "Wysyłanie…",
  underSubmit: "Odezwę się w ciągu doby.",
  success: "Dziękuję za wiadomość. Odezwę się na podany adres e-mail w ciągu doby.",
  /* У дужках [ ] заглушки: цих двох текстів ще немає, їх дає Сергій. */
  messageHint: "[podpowiedź o limicie znaków]",
  summaryTitle: "[nagłówek podsumowania błędów]",
  trap: "Не заповнюйте це поле",
};

export interface FormState {
  status: "idle" | "invalid" | "failed" | "success";
  /** Введене без змін: React після action скидає поля до defaultValue, тож повертаємо його назад. */
  values: Values;
  errors: Errors;
}

export const INITIAL_STATE: FormState = {
  status: "idle",
  values: { name: "", email: "", message: "" },
  errors: {},
};

export function readValues(data: FormData): Values {
  const read = (field: Field) => {
    const value = data.get(field);
    // FormData передає новий рядок як \r\n: без заміни він рахувався б за два знаки.
    return typeof value === "string" ? value.replace(/\r\n/g, "\n") : "";
  };
  return { name: read("name"), email: read("email"), message: read("message") };
}

const EMAIL_FORMAT = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/;

/** Текст помилки одного поля або `undefined`. Пробіли на початку й у кінці не рахуються. */
export function validateField(field: Field, raw: string): string | undefined {
  const value = raw.trim();
  switch (field) {
    case "name":
      return value ? undefined : "Wpisz imię.";
    case "email":
      if (!value) return "Wpisz adres e-mail.";
      return EMAIL_FORMAT.test(value)
        ? undefined
        : "Adres e-mail powinien zawierać znak @ i domenę, np. anna@firma.pl.";
    case "message": {
      if (!value) return "Napisz wiadomość.";
      // Емодзі рахуємо за один знак.
      const length = [...value].length;
      return length > MESSAGE_LIMIT
        ? `Wiadomość może mieć do ${MESSAGE_LIMIT} znaków. Teraz ma ${length}.`
        : undefined;
    }
  }
}

/** Помилки всіх полів. Порожній об'єкт — усе гаразд. */
export function validate(values: Values): Errors {
  const errors: Errors = {};
  for (const field of FIELDS) {
    const error = validateField(field, values[field]);
    if (error) errors[field] = error;
  }
  return errors;
}
