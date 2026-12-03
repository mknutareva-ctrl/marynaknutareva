import type { ReactNode } from "react";

export type ProcessNoteProps = {
  /** Короткий текст про початок роботи й терміни відповіді: одне-два речення. */
  children: ReactNode;
};

/**
 * Акцентна картка під блоком послуг: короткий текст у рамці з кольоровими плямами.
 * Не інтерактивна. Ширину задає контейнер, у якому лежить картка.
 */
export function ProcessNote({ children }: ProcessNoteProps) {
  return (
    <div className="relative overflow-hidden rounded-card border border-line bg-surface p-6 font-sans md:p-8">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-8 -right-8 size-glow-sm rounded-full bg-glow blur-glow" />
        <div className="absolute -top-8 right-8 size-glow-sm rounded-full bg-glow opacity-50 blur-glow" />
      </div>
      <p className="relative text-body text-ink">{children}</p>
    </div>
  );
}
