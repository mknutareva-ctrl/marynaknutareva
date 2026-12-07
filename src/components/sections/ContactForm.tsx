"use client";

import { useActionState, useEffect, useRef, type FormEvent, type MouseEvent } from "react";
import { submitContact } from "@/app/contact/actions";
import { Button } from "@/components/Button";
import { FormField } from "@/components/FormField";
import {
  HONEYPOT_NAME,
  LOCALE_FIELD,
  contactTexts,
  initialContactState,
  type ContactValues,
} from "@/lib/contact-form";
import type { Locale } from "@/lib/content";

const ids = {
  name: "contact-name",
  email: "contact-email",
  message: "contact-message",
} as const satisfies Record<keyof ContactValues, string>;

const fieldOrder = ["name", "email", "message"] as const;

/**
 * Форма заявки: без `required` і без валідації браузера, помилки лише після натискання кнопки.
 * Зведення помилок над формою отримує фокус; після успіху форма зникає, а текст іде в `role="status"`.
 */
export function ContactForm({ locale = "uk" }: { locale?: Locale }) {
  const texts = contactTexts[locale];
  const [state, formAction, pending] = useActionState(submitContact, initialContactState);
  const summaryRef = useRef<HTMLElement>(null);
  const failureRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (state.status === "error") summaryRef.current?.focus();
    if (state.status === "failed") failureRef.current?.focus();
  }, [state]);

  const errorFields = fieldOrder.filter((field) => state.errors[field]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    // Повторне натискання під час надсилання форму вдруге не відправляє.
    if (pending) event.preventDefault();
  }

  function focusField(event: MouseEvent<HTMLAnchorElement>, field: keyof ContactValues) {
    event.preventDefault();
    document.getElementById(ids[field])?.focus();
  }

  return (
    <div>
      <div role="status">
        {state.status === "success" && (
          <p className="text-body">
            {texts.success}
          </p>
        )}
      </div>
      {state.status !== "success" && (
        <form action={formAction} onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
          {state.status === "failed" && (
            <p
              ref={failureRef}
              role="alert"
              tabIndex={-1}
              className="rounded-card border border-danger bg-surface p-6 text-body text-danger focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              {texts.sendFailure}
            </p>
          )}

          {errorFields.length > 0 && (
            <section
              ref={summaryRef}
              tabIndex={-1}
              aria-labelledby="contact-summary-title"
              className="flex flex-col gap-2 rounded-card border border-danger bg-surface p-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              <h3 id="contact-summary-title" className="text-title text-danger">
                {texts.summaryTitle}
              </h3>
              <ul className="flex flex-col gap-2">
                {errorFields.map((field) => (
                  <li key={field}>
                    <a
                      href={`#${ids[field]}`}
                      onClick={(event) => focusField(event, field)}
                      className="text-body text-danger underline underline-offset-4 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                    >
                      {state.errors[field]}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <FormField
            id={ids.name}
            name="name"
            label={texts.nameLabel}
            autoComplete="name"
            placeholder={texts.namePlaceholder}
            defaultValue={state.values.name}
            error={state.errors.name}
            errorPrefix={texts.errorPrefix}
            className="scroll-mt-section"
          />
          <FormField
            id={ids.email}
            name="email"
            type="email"
            label={texts.emailLabel}
            autoComplete="email"
            placeholder={texts.emailPlaceholder}
            defaultValue={state.values.email}
            error={state.errors.email}
            errorPrefix={texts.errorPrefix}
            className="scroll-mt-section"
          />
          <div className="flex flex-col gap-2">
            <FormField
              multiline
              id={ids.message}
              name="message"
              label={texts.messageLabel}
              defaultValue={state.values.message}
              error={state.errors.message}
              errorPrefix={texts.errorPrefix}
              aria-describedby={`${ids.message}-hint`}
              placeholder={texts.messagePlaceholder}
              className="scroll-mt-section"
            />
            {!state.errors.message && (
              <p id={`${ids.message}-hint`} className="text-caption text-ink-muted">
                {texts.messageHint}
              </p>
            )}
          </div>

          {/* Мова сторінки: за нею Server Action вибирає мову помилок. */}
          <input type="hidden" name={LOCALE_FIELD} value={locale} />
          {/* Пастка для ботів: поза екраном, поза Tab, прихована від скрінрідерів. */}
          <div aria-hidden="true" className="sr-only">
            <label>
              {texts.honeypotLabel}
              <input type="text" name={HONEYPOT_NAME} tabIndex={-1} autoComplete="off" />
            </label>
          </div>

          <div className="flex flex-col gap-2">
            {/* До 768 менший текст і вужчі поля: у великому розмірі підпис не вміщується в один рядок на 375. */}
            <Button type="submit" size="lg" disabled={pending} className="w-full max-md:px-3 max-md:text-nav md:w-auto">
              {pending ? texts.submitPending : texts.submit}
            </Button>
            <p className="text-caption text-ink-muted">{texts.responseTime}</p>
          </div>
        </form>
      )}
    </div>
  );
}
