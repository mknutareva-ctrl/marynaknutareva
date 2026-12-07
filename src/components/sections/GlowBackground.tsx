import type { ReactNode } from "react";

// Місця кіл світіння: розкидані по висоті сторінки, але сталі (однакові на сервері й у браузері).
// До 1024 видно лише п'ять, щоб між колами лишався фон.
const glows = [
  "-top-16 -left-20",
  "top-16 right-0 hidden lg:block",
  "top-1/4 left-1/3",
  "top-1/3 -left-20 hidden lg:block",
  "top-1/2 right-0",
  "top-2/3 left-1/3 hidden lg:block",
  "top-3/4 -left-20",
  "bottom-16 right-0",
];

/**
 * Обгортка сторінки з декоративними колами світіння на фоні, як у hero на головній; секції лежать поверх них.
 * Спільна для «Про мене» і «Контактів». До 1024 п'ять кіл (на 375 половина ширини, на 768 третина),
 * від 1024 вісім кіл розміру `size-glow`.
 */
export function GlowBackground({ children }: { children: ReactNode }) {
  return (
    <div className="relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {glows.map((position) => (
          <div key={position} className={`absolute aspect-square w-1/2 rounded-full bg-glow blur-glow-wide md:w-1/3 lg:size-glow lg:blur-glow ${position}`} />
        ))}
      </div>
      <div className="relative flex flex-col gap-section">{children}</div>
    </div>
  );
}
