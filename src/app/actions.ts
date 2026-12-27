"use server";

import {
  INITIAL_STATE,
  readValues,
  TRAP_NAME,
  validate,
  type FormState,
} from "./contact-form";
import { sendContactEmail } from "./send-contact-email";

/** Приймає форму заявки: перевіряє поля й надсилає лист. Успіх — лише коли лист прийнято. */
export async function submitContactForm(data: FormData): Promise<FormState> {
  // Пастку заповнив бот: відповідаємо як на успіх і нічого не робимо.
  if (data.get(TRAP_NAME)) return { ...INITIAL_STATE, status: "success" };

  const values = readValues(data);
  const errors = validate(values);
  if (Object.keys(errors).length > 0) return { status: "invalid", values, errors };

  if (!(await sendContactEmail(values))) return { status: "failed", values, errors: {} };
  return { ...INITIAL_STATE, status: "success" };
}
