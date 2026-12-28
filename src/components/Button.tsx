"use client";

import Link from "next/link";
import { useId, type ComponentProps, type MouseEvent } from "react";
import { scrollToCurrentHash } from "@/lib/same-hash";

const base =
  "inline-flex items-center justify-center rounded-control font-sans transition duration-200 ease-out motion-reduce:transition-none " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink " +
  "not-aria-disabled:active:translate-y-px motion-reduce:active:translate-y-0 not-aria-disabled:active:shadow-none " +
  "aria-disabled:cursor-not-allowed aria-disabled:opacity-50";

const variants = {
  primary: "border border-accent bg-accent text-surface shadow-control not-aria-disabled:hover:bg-ink not-aria-disabled:active:bg-ink",
  secondary: "border border-line bg-surface text-ink shadow-control not-aria-disabled:hover:bg-line not-aria-disabled:active:bg-line",
  // Текстове посилання без заливки, межі й тіні: підкреслюється при hover.
  link: "text-accent underline-offset-4 not-aria-disabled:hover:underline",
} as const;

const sizes = {
  md: "text-nav",
  lg: "text-button",
} as const;

// Заливні варіанти мають внутрішні відступи, `link` — ні.
const paddings = {
  md: "px-6 py-3",
  lg: "px-8 py-4",
} as const;

function buttonClasses(
  variant: keyof typeof variants,
  size: keyof typeof sizes,
  className?: string,
) {
  return [base, variants[variant], variant === "link" ? "" : paddings[size], sizes[size], className]
    .filter(Boolean)
    .join(" ");
}

type Appearance = {
  /** Вигляд кнопки: `primary` — на кольорі accent, `secondary` — із заливкою surface і межею line, `link` — текст без заливки. */
  variant?: keyof typeof variants;
  /** Розмір: `md` — звичайний, `lg` — великий. */
  size?: keyof typeof sizes;
};

type ButtonAsButton = Omit<ComponentProps<"button">, "disabled"> &
  Appearance & {
    /** Вимикає кнопку через `aria-disabled`: вона лишається у фокусі, але не спрацьовує. */
    disabled?: boolean;
    /** Пояснення під вимкненою кнопкою; зв'язується з нею через `aria-describedby`. */
    disabledReason?: string;
    href?: undefined;
  };

type ButtonAsLink = Appearance &
  Pick<ComponentProps<"a">, "className" | "children" | "aria-label"> & {
    /** Якщо задано, замість `<button>` рендериться посилання (`<a>`): для переходів на сторінку чи якір. */
    href: string;
    /** Відкриває посилання в новій вкладці (`target="_blank"`, `rel="noopener noreferrer"`): для зовнішніх адрес. */
    newTab?: boolean;
    // Посилання не має стану «вимкнено» і не приймає обробників кнопки: TypeScript це забороняє.
    disabled?: never;
    disabledReason?: never;
    onClick?: never;
    type?: never;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

/**
 * Кнопка дизайн-системи: основна і другорядна, два розміри.
 * Вимкнена кнопка лишається доступною з клавіатури (`aria-disabled`), а причину читає скрінрідер.
 * З `href` це посилання з тим самим виглядом; `disabled`, `onClick` і `type` для нього не приймаються.
 */
export function Button(props: ButtonProps) {
  if (props.href !== undefined) return <ButtonLink {...props} />;
  return <ButtonElement {...props} />;
}

function ButtonLink({
  variant = "primary",
  size = "md",
  className,
  href,
  newTab = false,
  children,
  ...rest
}: ButtonAsLink) {
  const classes = buttonClasses(variant, size, className);
  return (
    <Link
      href={href}
      aria-label={rest["aria-label"]}
      className={classes}
      onClick={scrollToCurrentHash}
      {...(newTab && { target: "_blank", rel: "noopener noreferrer" })}
    >
      {children}
    </Link>
  );
}

function ButtonElement({
  variant = "primary",
  size = "md",
  disabled = false,
  disabledReason,
  className,
  onClick,
  type = "button",
  children,
  ...rest
}: ButtonAsButton) {
  const reasonId = useId();
  const showReason = disabled && Boolean(disabledReason);
  const classes = buttonClasses(variant, size, className);

  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    if (disabled) {
      event.preventDefault();
      return;
    }
    onClick?.(event);
  }

  return (
    <div className="inline-flex flex-col items-start gap-2">
      <button
        {...rest}
        type={type}
        aria-disabled={disabled || undefined}
        aria-describedby={showReason ? reasonId : rest["aria-describedby"]}
        onClick={handleClick}
        className={classes}
      >
        {children}
      </button>
      {showReason && (
        <p id={reasonId} className="text-caption text-ink-muted">
          {disabledReason}
        </p>
      )}
    </div>
  );
}
