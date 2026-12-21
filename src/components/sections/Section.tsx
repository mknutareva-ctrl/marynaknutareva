import type { ReactNode } from "react";

type SectionProps = {
  /** Якір секції (`#id` у посиланнях меню й кнопок). */
  id: string;
  /** Заголовок секції (`h2`). */
  title: string;
  /** Необов'язковий підзаголовок над заголовком: дрібний жирний текст капсом кольору `accent`. */
  subtitle?: string;
  children?: ReactNode;
};

/**
 * Обгортка секції сторінки: якір, бічні поля, ширина контенту й заголовок.
 * Лише для сторінок, не компонент системи. `scroll-mt-section` лишає місце під липку шапку.
 */
export function Section({ id, title, subtitle, children }: SectionProps) {
  return (
    <section id={id} className="scroll-mt-section px-4 md:px-8 lg:px-page-x">
      <div className="mx-auto flex max-w-page flex-col gap-8">
        <div className="flex flex-col items-start gap-2">
          {subtitle && <p data-reveal="item" className="text-caption text-accent uppercase">{subtitle}</p>}
          <h2 data-reveal="title" className="text-heading">{title}</h2>
        </div>
        {children}
      </div>
    </section>
  );
}
