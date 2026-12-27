import { createHash } from "node:crypto";
import { Resend } from "resend";
import { TEXT, type Values } from "./contact-form";

/** Тестовий відправник Resend: надсилає лише на адресу власника акаунта. */
const TEST_SENDER = "SolidnaWitryna <onboarding@resend.dev>";

/** Опис помилки для логу: назва й повідомлення в один рядок, без адрес пошти й ключа. */
function describeError({ name, message }: { name: string; message: string }) {
  const safe = message
    .replace(/[^\s@<>"'`(),;:]+@[^\s@<>"'`(),;:]+/g, "[email]")
    .replace(/\bre_\w+/g, "[key]")
    .replace(/\s+/g, " ");
  return `${name}: ${safe}`;
}

/**
 * Надсилає заявку листом через Resend. Лише для сервера (викликає actions.ts).
 * Повертає `true`, тільки коли Resend прийняв лист. У лог ідуть помилки й назви змінних,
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
    const payload = {
      from: process.env.CONTACT_EMAIL_FROM || TEST_SENDER,
      to,
      replyTo: email,
      subject: `Заявка з сайту від ${name.replace(/\s+/g, " ")}`,
      text: [
        `${TEXT.labels.name}: ${name}`,
        `${TEXT.labels.email}: ${email}`,
        "",
        `${TEXT.labels.message}:`,
        message,
      ].join("\n"),
    };
    // Відповідь загубилася, і людина надіслала те саме ще раз: Resend не створить другого листа.
    // Ключ з усього листа: той самий ключ з іншим вмістом Resend відхиляє.
    const idempotencyKey = createHash("sha256").update(JSON.stringify(payload)).digest("hex");
    const { error } = await new Resend(apiKey).emails.send(payload, { idempotencyKey });
    if (error) console.error(`Formularz: Resend відхилив лист (${describeError(error)})`);
    return !error;
  } catch (error) {
    const reason = error instanceof Error ? describeError(error) : "unknown";
    console.error(`Formularz: збій надсилання (${reason})`);
    return false;
  }
}
