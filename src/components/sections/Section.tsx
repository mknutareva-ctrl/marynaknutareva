import type { ReactNode } from "react";
import { RoleChip } from "@/components/RoleChip";

type SectionProps = {
  /** Якір секції (`#id` у посиланнях меню й кнопок). */
  id: string;
  /** Заголовок секції (`h2`). */
  title: string;
  /** Необов'язковий чіп над заголовком (`RoleChip`). */
  chip?: string;
  children?: ReactNode;
};

/**
 * Обгортка секції сторінки: якір, бічні поля, ширина контенту й заголовок.
 * Лише для сторінок, не компонент системи. `scroll-mt-section` лишає місце під липку шапку.
 */
export function Section({ id, title, chip, children }: SectionProps) {
  return (
    <section id={id} className="scroll-mt-section px-4 md:px-8 lg:px-page-x">
      <div className="mx-auto flex max-w-page flex-col gap-8">
        {chip ? (
          <div className="flex flex-col items-start gap-4">
            <RoleChip>{chip}</RoleChip>
            <h2 className="text-heading">{title}</h2>
          </div>
        ) : (
          <h2 className="text-heading">{title}</h2>
        )}
        {children}
      </div>
    </section>
  );
}
