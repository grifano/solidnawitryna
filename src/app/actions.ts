"use server";

import {
  INITIAL_STATE,
  readValues,
  TRAP_NAME,
  validate,
  type FormState,
} from "./contact-form";

/** Приймає форму заявки. Поки лише перевіряє поля: надсилання листа — наступний крок. */
export async function submitContactForm(data: FormData): Promise<FormState> {
  // Пастку заповнив бот: відповідаємо як на успіх і нічого не робимо.
  if (data.get(TRAP_NAME)) return { ...INITIAL_STATE, status: "success" };

  const values = readValues(data);
  const errors = validate(values);
  if (Object.keys(errors).length > 0) return { status: "invalid", values, errors };

  // Тут буде надсилання листа.
  return { ...INITIAL_STATE, status: "success" };
}
