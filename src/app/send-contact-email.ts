import { createHash } from "node:crypto";
import { Resend } from "resend";
import { TEXT, type Values } from "./contact-form";

/** Тестовий відправник Resend: надсилає лише на адресу власника акаунта. */
const TEST_SENDER = "onboarding@resend.dev";

/**
 * Надсилає заявку листом через Resend. Лише для сервера (викликає actions.ts).
 * Повертає `true`, тільки коли Resend прийняв лист. У лог ідуть назви помилок і змінних,
 * без ключа й без жодних даних із заявки.
 */
export async function sendContactEmail(values: Values): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_EMAIL_TO;
  if (!apiKey || !to) {
    console.error(`Formularz: немає змінної ${apiKey ? "CONTACT_EMAIL_TO" : "RESEND_API_KEY"}`);
    return false;
  }

  const name = values.name.trim();
  const email = values.email.trim();
  const message = values.message.trim();

  try {
    const { error } = await new Resend(apiKey).emails.send(
      {
        from: process.env.CONTACT_EMAIL_FROM || TEST_SENDER,
        to,
        replyTo: email,
        subject: `Nowa wiadomość z formularza: ${name.replace(/\s+/g, " ")}`,
        text: [
          `${TEXT.labels.name}: ${name}`,
          `${TEXT.labels.email}: ${email}`,
          "",
          `${TEXT.labels.message}:`,
          message,
        ].join("\n"),
      },
      // Відповідь загубилася, і людина надіслала те саме ще раз: Resend не створить другого листа.
      {
        idempotencyKey: createHash("sha256")
          .update(JSON.stringify([name, email, message]))
          .digest("hex"),
      },
    );
    if (error) console.error(`Formularz: Resend відхилив лист (${error.name})`);
    return !error;
  } catch (error) {
    console.error(`Formularz: збій надсилання (${error instanceof Error ? error.name : "unknown"})`);
    return false;
  }
}
