"use client";

import { useActionState, useEffect, useRef, type FormEvent, type MouseEvent } from "react";
import { submitContact } from "@/app/contact/actions";
import { Button } from "@/components/Button";
import { FormField } from "@/components/FormField";
import {
  HONEYPOT_NAME,
  contactTexts,
  initialContactState,
  type ContactValues,
} from "@/lib/contact-form";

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
export function ContactForm() {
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
            {contactTexts.success}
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
              {contactTexts.sendFailure}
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
                {contactTexts.summaryTitle}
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
            label={contactTexts.nameLabel}
            autoComplete="name"
            placeholder={contactTexts.namePlaceholder}
            defaultValue={state.values.name}
            error={state.errors.name}
            className="scroll-mt-section"
          />
          <FormField
            id={ids.email}
            name="email"
            type="email"
            label={contactTexts.emailLabel}
            autoComplete="email"
            placeholder={contactTexts.emailPlaceholder}
            defaultValue={state.values.email}
            error={state.errors.email}
            className="scroll-mt-section"
          />
          <div className="flex flex-col gap-2">
            <FormField
              multiline
              id={ids.message}
              name="message"
              label={contactTexts.messageLabel}
              defaultValue={state.values.message}
              error={state.errors.message}
              aria-describedby={`${ids.message}-hint`}
              placeholder={contactTexts.messagePlaceholder}
              className="scroll-mt-section"
            />
            {!state.errors.message && (
              <p id={`${ids.message}-hint`} className="text-caption text-ink-muted">
                {contactTexts.messageHint}
              </p>
            )}
          </div>

          {/* Пастка для ботів: поза екраном, поза Tab, прихована від скрінрідерів. */}
          <div aria-hidden="true" className="sr-only">
            <label>
              {contactTexts.honeypotLabel}
              <input type="text" name={HONEYPOT_NAME} tabIndex={-1} autoComplete="off" />
            </label>
          </div>

          <div className="flex flex-col gap-2">
            <Button type="submit" size="lg" disabled={pending} className="w-full md:w-auto">
              {pending ? contactTexts.submitPending : contactTexts.submit}
            </Button>
            <p className="text-caption text-ink-muted">{contactTexts.responseTime}</p>
          </div>
        </form>
      )}
    </div>
  );
}
