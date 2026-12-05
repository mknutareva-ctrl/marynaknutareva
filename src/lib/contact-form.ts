import type { Locale } from "@/lib/content";

type ContactTexts = {
  nameLabel: string;
  emailLabel: string;
  messageLabel: string;
  namePlaceholder: string;
  emailPlaceholder: string;
  messagePlaceholder: string;
  messageHint: string;
  submit: string;
  submitPending: string;
  responseTime: string;
  summaryTitle: string;
  success: string;
  sendFailure: string;
  honeypotLabel: string;
  errorPrefix: string;
  errors: {
    nameEmpty: string;
    emailEmpty: string;
    emailFormat: string;
    messageEmpty: string;
    messageTooLong: string;
  };
};

/** UA: дослівно з таблиці «Таблиця форми.docx», плюс підказка й заголовок зведення, які підтвердила Марина. */
const uk: ContactTexts = {
  nameLabel: "Ім’я",
  emailLabel: "Електронна пошта",
  messageLabel: "Повідомлення",
  namePlaceholder: "Ваше ім’я",
  emailPlaceholder: "name@example.com",
  messagePlaceholder: "Ваше повідомлення",
  messageHint: "До 1000 символів",
  submit: "Надіслати повідомлення",
  submitPending: "Надсилання повідомлення…",
  responseTime: "Відповім протягом 1 робочого дня",
  summaryTitle: "Перевірте форму",
  success: "Повідомлення надіслано. Відповім на вашу електронну пошту протягом 1 робочого дня.",
  sendFailure:
    "Повідомлення не надіслано через збій. Спробуйте ще раз або напишіть на m.knutareva@gmail.com",
  honeypotLabel: "Не заповнюйте це поле",
  errorPrefix: "Помилка:",
  errors: {
    nameEmpty: "Введіть ім’я",
    emailEmpty: "Введіть електронну пошту",
    emailFormat: "Електронна пошта має бути у форматі name@example.com",
    messageEmpty: "Введіть повідомлення",
    messageTooLong: "Повідомлення має містити не більше 1000 символів",
  },
};

/** EN: чернетка, яку Марина погодила (в описі англійських текстів форми немає). */
const en: ContactTexts = {
  nameLabel: "Name",
  emailLabel: "Email",
  messageLabel: "Message",
  namePlaceholder: "Your name",
  emailPlaceholder: "name@example.com",
  messagePlaceholder: "Your message",
  messageHint: "Up to 1000 characters",
  submit: "Send message",
  submitPending: "Sending message…",
  responseTime: "I'll reply within 1 business day",
  summaryTitle: "Check the form",
  success: "Message sent. I'll reply to your email within 1 business day.",
  // Запасна пошта — останнє слово UA-тексту: адреса лишається в одному місці.
  sendFailure: `The message was not sent because of an error. Try again or write to ${uk.sendFailure.split(" ").pop()}`,
  honeypotLabel: "Do not fill in this field",
  errorPrefix: "Error:",
  errors: {
    nameEmpty: "Enter your name",
    emailEmpty: "Enter your email",
    emailFormat: "Email must be in the format name@example.com",
    messageEmpty: "Enter your message",
    messageTooLong: "The message must be no longer than 1000 characters",
  },
};

export const contactTexts: Record<Locale, ContactTexts> = { uk, en };

export const MESSAGE_MAX_LENGTH = 1000;

/** Назва прихованого поля з мовою сторінки, з якої надіслано форму. */
export const LOCALE_FIELD = "locale";

/** Нейтральна назва поля-пастки: не схожа на поля контактів, тож автозаповнення її не чіпає. */
export const HONEYPOT_NAME = "topic_ref";

export type ContactValues = { name: string; email: string; message: string };
export type ContactErrors = Partial<Record<keyof ContactValues, string>>;

export type ContactState = {
  /** `failed`: поля пройшли перевірку, але лист не надіслано (збій Resend, немає ключа). */
  status: "idle" | "error" | "failed" | "success";
  errors: ContactErrors;
  /** Введене користувачем: повертається з сервера, щоб React 19 не стирав поля після дії. */
  values: ContactValues;
};

export const initialContactState: ContactState = {
  status: "idle",
  errors: {},
  values: { name: "", email: "", message: "" },
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Перевіряє поля; пробіли на початку й у кінці ігноруються. Порожній обʼєкт означає, що помилок немає. */
export function validateContact(values: ContactValues, locale: Locale = "uk"): ContactErrors {
  const texts = contactTexts[locale];
  const errors: ContactErrors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  // Браузер надсилає переноси рядків як \r\n: рахуємо їх за один символ.
  const message = values.message.trim().replace(/\r\n/g, "\n");

  if (!name) errors.name = texts.errors.nameEmpty;

  if (!email) errors.email = texts.errors.emailEmpty;
  else if (!EMAIL_PATTERN.test(email)) errors.email = texts.errors.emailFormat;

  if (!message) errors.message = texts.errors.messageEmpty;
  else if (Array.from(message).length > MESSAGE_MAX_LENGTH) {
    errors.message = texts.errors.messageTooLong;
  }

  return errors;
}
