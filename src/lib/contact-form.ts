/** Тексти форми — дослівно з таблиці «Таблиця форми.docx» (UA), плюс підказка й заголовок зведення, які підтвердила Марина. */
export const contactTexts = {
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
  errors: {
    nameEmpty: "Введіть ім’я",
    emailEmpty: "Введіть електронну пошту",
    emailFormat: "Електронна пошта має бути у форматі name@example.com",
    messageEmpty: "Введіть повідомлення",
    messageTooLong: "Повідомлення має містити не більше 1000 символів",
  },
} as const;

export const MESSAGE_MAX_LENGTH = 1000;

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
export function validateContact(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  // Браузер надсилає переноси рядків як \r\n: рахуємо їх за один символ.
  const message = values.message.trim().replace(/\r\n/g, "\n");

  if (!name) errors.name = contactTexts.errors.nameEmpty;

  if (!email) errors.email = contactTexts.errors.emailEmpty;
  else if (!EMAIL_PATTERN.test(email)) errors.email = contactTexts.errors.emailFormat;

  if (!message) errors.message = contactTexts.errors.messageEmpty;
  else if (Array.from(message).length > MESSAGE_MAX_LENGTH) {
    errors.message = contactTexts.errors.messageTooLong;
  }

  return errors;
}
