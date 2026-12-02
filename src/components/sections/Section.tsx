import type { ReactNode } from "react";

type SectionProps = {
  /** Якір секції (`#id` у посиланнях меню й кнопок). */
  id: string;
  /** Заголовок секції (`h2`). */
  title: string;
  children?: ReactNode;
};

/**
 * Обгортка секції сторінки: якір, бічні поля, ширина контенту й заголовок.
 * Лише для сторінок, не компонент системи. `scroll-mt-section` лишає місце під липку шапку.
 */
export function Section({ id, title, children }: SectionProps) {
  return (
    <section id={id} className="scroll-mt-section px-4 md:px-8 xl:px-page-x">
      <div className="mx-auto flex max-w-page flex-col gap-8">
        <h2 className="text-heading">{title}</h2>
        {children}
      </div>
    </section>
  );
}
