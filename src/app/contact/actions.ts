"use server";

import {
  HONEYPOT_NAME,
  initialContactState,
  validateContact,
  type ContactState,
  type ContactValues,
} from "@/lib/contact-form";

function text(value: FormDataEntryValue | null): string {
  return typeof value === "string" ? value : "";
}

/**
 * Server Action форми «Напишіть мені»: лише перевіряє поля. Лист поки не надсилається.
 * Повертає введені значення разом із помилками, щоб React 19 не стер поля після дії.
 */
export async function submitContact(
  _previous: ContactState,
  formData: FormData,
): Promise<ContactState> {
  // Пастка для ботів: якщо заповнена, відповідаємо як на успіх і нічого не робимо.
  if (text(formData.get(HONEYPOT_NAME)) !== "") {
    return { ...initialContactState, status: "success" };
  }

  const values: ContactValues = {
    name: text(formData.get("name")),
    email: text(formData.get("email")),
    message: text(formData.get("message")),
  };

  const errors = validateContact(values);
  if (Object.keys(errors).length > 0) {
    return { status: "error", errors, values };
  }

  // Тут буде надсилання листа (наступний крок).
  return { ...initialContactState, status: "success" };
}
