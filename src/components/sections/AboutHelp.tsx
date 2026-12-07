"use client";

import { useState } from "react";
import { content, type Locale } from "@/lib/content";

// Дві копії складають половину стрічки (вона має бути ширшою за екран), чотири дають безшовне коло.
const copies = [0, 1, 2, 3];

/**
 * Секція «З чим я допомагаю» (`#about-help`): акцентна стрічка з білим текстом на всю ширину екрана, що рухається по колу.
 * Копії списку приховані від скрінрідера.
 * Дотик або клік по стрічці зупиняє й відновлює рух, наведення мишею теж зупиняє. Для цього поверх стрічки лежить
 * прозора кнопка-перемикач (`aria-pressed`), доступна з клавіатури; це не `Button`, бо видимого вигляду в неї немає.
 * Зі «зменшити рух» стрічка стоїть, пункти переносяться в рядки, кнопки немає.
 */
export function AboutHelp({ locale = "uk" }: { locale?: Locale }) {
  const text = content[locale].aboutPage.help;
  const [paused, setPaused] = useState(false);
  const motion = paused
    ? "motion-safe:animate-marquee-paused"
    : "motion-safe:animate-marquee motion-safe:group-hover:animate-marquee-paused";

  return (
    <section id="about-help" className="scroll-mt-section">
      <h2 className="sr-only">{text.title}</h2>
      <div className="group relative">
        <div className="w-full overflow-hidden bg-accent py-4 text-surface">
          <div className={`flex w-max motion-reduce:w-full ${motion}`}>
            {copies.map((copy) => (
              <ul
                key={copy}
                aria-hidden={copy > 0 || undefined}
                className={`flex text-title motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:px-4 ${copy > 0 ? "motion-reduce:hidden" : ""}`}
              >
                {text.items.map((item, index) => (
                  <li key={item} className="flex items-center gap-4 pr-4 motion-safe:whitespace-nowrap">
                    {item}
                    <span aria-hidden="true" className={index === text.items.length - 1 ? "motion-reduce:hidden" : undefined}>
                      ·
                    </span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
        <button
          type="button"
          aria-pressed={paused}
          onClick={() => setPaused((value) => !value)}
          className="absolute inset-0 w-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink motion-reduce:hidden"
        >
          <span className="sr-only">{text.pause}</span>
        </button>
      </div>
    </section>
  );
}
