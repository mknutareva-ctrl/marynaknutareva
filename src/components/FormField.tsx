import { useId, type ComponentProps } from "react";

type FormFieldCommon = {
  /** Підпис над полем. Обов'язковий: кожне поле має назву. */
  label: string;
  /** Текст помилки. Якщо він є, поле переходить у стан помилки: межа danger, іконка й текст під полем. Перед текстом є прихований префікс «Помилка:» для скрінрідера. */
  error?: string;
  /** Прихований префікс перед текстом помилки для скрінрідера. За замовчуванням «Помилка:». */
  errorPrefix?: string;
  /** Власний id поля (наприклад, для посилань зі зведення помилок); без нього генерується автоматично. Id помилки це `<id>-error`. */
  id?: string;
};

/** Однорядкове поле. Усі атрибути `<input>` проходять як є, зокрема `autoComplete`. */
type FormFieldInputProps = FormFieldCommon &
  Omit<ComponentProps<"input">, "id"> & {
    /** `true` дає багаторядкове поле (`<textarea>`) для повідомлення. */
    multiline?: false;
  };

/** Багаторядкове поле. Усі атрибути `<textarea>` проходять як є, зокрема `rows` і `autoComplete`. */
type FormFieldTextareaProps = FormFieldCommon &
  Omit<ComponentProps<"textarea">, "id"> & {
    /** `true` дає багаторядкове поле (`<textarea>`) для повідомлення. */
    multiline: true;
  };

export type FormFieldProps = FormFieldInputProps | FormFieldTextareaProps;

const input =
  "w-full rounded-control border bg-surface px-4 py-3 font-sans text-body text-ink " +
  "placeholder:text-ink-muted transition-colors duration-200 ease-out motion-reduce:transition-none " +
  "border-border-field aria-invalid:border-danger " +
  "enabled:not-aria-invalid:hover:border-ink enabled:not-aria-invalid:focus:border-ink " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink " +
  "disabled:cursor-not-allowed disabled:opacity-50";

/**
 * Текстове поле форми з підписом над ним і станом помилки.
 * Помилка зв'язана з полем через `aria-describedby`, а не лише кольором: є іконка й текст.
 */
export function FormField(props: FormFieldProps) {
  const { label, error, errorPrefix = "Помилка:", id, className, multiline, ...rest } = props;
  const autoId = useId();
  const fieldId = id ?? autoId;
  const errorId = `${fieldId}-error`;

  return (
    <div className="flex w-full flex-col gap-2 font-sans">
      <label htmlFor={fieldId} className="text-body text-ink">
        {label}
      </label>
      {multiline ? (
        <textarea
          rows={4}
          {...(rest as ComponentProps<"textarea">)}
          id={fieldId}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : rest["aria-describedby"]}
          className={[input, "resize-y", className].filter(Boolean).join(" ")}
        />
      ) : (
        <input
          {...(rest as ComponentProps<"input">)}
          id={fieldId}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : rest["aria-describedby"]}
          className={[input, className].filter(Boolean).join(" ")}
        />
      )}
      {error && (
        <p id={errorId} className="flex items-start gap-2 text-caption text-danger">
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            className="size-4 shrink-0"
          >
            <circle cx="8" cy="8" r="6.5" />
            <path d="M8 4.5v4" />
            <path d="M8 11.25h.01" />
          </svg>
          <span>
            <span className="sr-only">{errorPrefix} </span>
            {error}
          </span>
        </p>
      )}
    </div>
  );
}
