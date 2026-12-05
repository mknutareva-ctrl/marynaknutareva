"use server";

import { Resend } from "resend";
import {
  HONEYPOT_NAME,
  LOCALE_FIELD,
  initialContactState,
  validateContact,
  type ContactState,
  type ContactValues,
} from "@/lib/contact-form";
import type { Locale } from "@/lib/content";

function text(value: FormDataEntryValue | null): string {
  return typeof value === "string" ? value : "";
}

/**
 * Server Action форми «Напишіть мені»: перевіряє поля й надсилає лист через Resend.
 * Будь-який збій (немає ключа, виняток, `error` у відповіді) дає статус `failed`.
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

  // Мова з прихованого поля; будь-що, крім «en», це UA. Лист власниці лишається українською.
  const locale: Locale = text(formData.get(LOCALE_FIELD)) === "en" ? "en" : "uk";
  const errors = validateContact(values, locale);
  if (Object.keys(errors).length > 0) {
    return { status: "error", errors, values };
  }

  const name = values.name.trim();
  const email = values.email.trim();
  const message = values.message.trim();

  try {
    const apiKey = process.env.RESEND_API_KEY;
    const to = process.env.CONTACT_EMAIL;
    if (!apiKey) throw new Error("RESEND_API_KEY не задано");
    if (!to) throw new Error("CONTACT_EMAIL не задано");

    // Клієнт створюємо тут, а не на рівні файлу: без ключа збірка не падає.
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: "Портфоліо <onboarding@resend.dev>",
      to,
      replyTo: email,
      // Без переносів рядків у темі, щоб ім'я не могло підмінити заголовки листа.
      subject: `Заявка з сайту від ${name.replace(/\s+/g, " ")}`,
      text: `Ім'я: ${name}\nПошта: ${email}\n\nПовідомлення:\n${message}`,
    });
    if (error) throw new Error(`${error.name}: ${error.message}`);
  } catch (error) {
    // Лише повідомлення помилки: ключ у лог не потрапляє.
    console.error("Не вдалося надіслати заявку:", error instanceof Error ? error.message : error);
    return { status: "failed", errors: {}, values };
  }

  return { ...initialContactState, status: "success" };
}
