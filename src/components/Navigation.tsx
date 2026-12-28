"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { scrollToCurrentHash } from "@/lib/same-hash";
import { Button } from "./Button";

export type NavigationItem = {
  /** Текст пункту меню. */
  label: string;
  /** Куди веде пункт. */
  href: string;
};

export type NavigationProps = {
  /** Пункти меню в порядку показу. */
  items: NavigationItem[];
  /** Назва навігації для скрінрідерів. */
  label?: string;
  /** Назва кнопки меню для скрінрідерів (сама кнопка показує лише іконку). */
  menuLabel?: string;
};

const link =
  "block rounded-control px-3 py-3 lg:py-2 text-nav transition-colors hover:underline hover:underline-offset-4 " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";
const linkDefault = "text-ink";
// Активний пункт: колір accent і підкреслення, щоб позначка не трималась лише на кольорі.
const linkActive = "text-accent underline underline-offset-4";

// Вузький екран: список лежить поверх контенту (absolute) і не зсуває сторінку.
// Від lg (1024): звичайний ряд пунктів, кнопка меню прихована.
const listClosed = "hidden lg:flex";
const listOpen = "flex";
const listBase =
  "absolute inset-x-0 top-full z-10 flex-col gap-2 border-b border-line bg-surface-header p-4 " +
  "lg:static lg:flex-row lg:gap-2 lg:border-0 lg:bg-transparent lg:p-0 xl:gap-6";

const icon = {
  "aria-hidden": true,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
} as const;

/** Посилання на головну (ім'я-логотип у шапці): на самій головній отримує `aria-current="page"`. */
export function NavigationHomeLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: ReactNode;
}) {
  const pathname = usePathname();
  return (
    <Link href={href} aria-current={pathname === href ? "page" : undefined} className={className}>
      {children}
    </Link>
  );
}

/**
 * Навігація сайту: пункти меню в ряд, а на вузькому екрані меню згортається в кнопку (патерн disclosure).
 * Активний пункт визначається за поточною адресою (`usePathname`).
 * Відкрите меню лежить поверх контенту. Закривається клавішею Escape, вибором пункту і зміною адреси.
 * Панель меню прив’язується до найближчого предка з `position: relative` (у шапці це сама шапка).
 */
export function Navigation({
  items,
  label = "Головне меню",
  menuLabel = "Меню",
}: NavigationProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [openPath, setOpenPath] = useState(pathname);
  // Адреса змінилась: закриваємо меню під час рендеру, без зайвого кадру з відкритим меню.
  if (pathname !== openPath) {
    setOpenPath(pathname);
    setOpen(false);
  }
  const listId = useId();
  const buttonWrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      buttonWrap.current?.querySelector("button")?.focus();
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <nav aria-label={label} className="font-sans">
      <div ref={buttonWrap} className="lg:hidden">
        <Button
          variant="secondary"
          className="group"
          aria-label={menuLabel}
          aria-expanded={open}
          aria-controls={listId}
          onClick={() => setOpen((value) => !value)}
        >
          <svg {...icon} className="size-6 group-aria-expanded:hidden">
            <path d="M4 6h16M4 12h16M4 18h16" />
          </svg>
          <svg {...icon} className="hidden size-6 group-aria-expanded:block">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </Button>
      </div>
      <ul id={listId} className={`${listBase} ${open ? listOpen : listClosed}`}>
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={item.href === pathname ? "page" : undefined}
              onClick={(event) => {
                setOpen(false);
                scrollToCurrentHash(event);
              }}
              className={`${link} ${item.href === pathname ? linkActive : linkDefault}`}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
