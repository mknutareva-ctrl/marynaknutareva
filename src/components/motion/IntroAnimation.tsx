"use client";

import { useRef, type ReactNode } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { INTRO_PENDING, INTRO_SKIP } from "./intro-gate";

/**
 * Вихід першого екрана: чіп, заголовок по словах, текст і кнопки, фото згори вниз.
 * Елементи позначаються атрибутом `data-intro`: `eyebrow` (над заголовком), `title`, `item`
 * (по черзі в порядку коду), `media`. Увесь вихід триває близько 1,4 с.
 * До старту позначені елементи ховає `intro-gate.ts`, щоб екран не блимав.
 */
export function IntroAnimation({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = document.documentElement;
      // Скрипт завантажувався задовго, і вміст уже показано: ховати його знову не треба.
      if (root.hasAttribute(INTRO_SKIP)) {
        // Прибираємо трохи згодом: ScrollReveal має ще встигнути прочитати атрибут.
        setTimeout(() => root.removeAttribute(INTRO_SKIP));
        return;
      }

      const element = scope.current;
      // Після повернення на сторінку вихід не повторюється.
      if (element?.dataset.revealed !== undefined) {
        root.removeAttribute(INTRO_PENDING);
        return;
      }

      const media = gsap.matchMedia();
      // Без звичайного руху (calm): лише плавне проявлення, без зсувів і розкриття фото.
      media.add({ full: "(prefers-reduced-motion: no-preference)", calm: "(prefers-reduced-motion: reduce)" }, (context) => {
        const calm = Boolean(context.conditions?.calm);
        const select = (kind: string) => gsap.utils.toArray<HTMLElement>(`[data-intro="${kind}"]`, scope.current);
        const eyebrows = select("eyebrow");
        const titles = select("title");
        const items = select("item");
        const pictures = select("media");

        const split = titles.length ? SplitText.create(titles, { type: "words" }) : null;
        const rise = calm ? { autoAlpha: 0 } : { autoAlpha: 0, y: 24 };

        const timeline = gsap.timeline({
          defaults: { duration: 0.5, ease: "power2.out" },
          onComplete: () => {
            // Після виходу повертаємо звичайний текст і прибираємо вбудовані стилі.
            if (element) element.dataset.revealed = "";
            split?.revert();
            gsap.set([...eyebrows, ...titles, ...items, ...pictures], {
              clearProps: "opacity,visibility,transform,clipPath",
            });
          },
        });
        if (eyebrows.length) timeline.from(eyebrows, rise, 0);
        if (split) timeline.from(split.words, { ...rise, stagger: { amount: 0.35 } }, 0.1);
        if (items.length) timeline.from(items, { ...rise, stagger: { amount: 0.35 } }, 0.5);
        if (pictures.length && calm) {
          timeline.from(pictures, { autoAlpha: 0, duration: 0.8 }, 0.6);
        } else if (pictures.length) {
          // Від’ємні відступи лишають місце для тіні картки.
          timeline.fromTo(
            pictures,
            { clipPath: "inset(-5% -5% 105% -5%)" },
            { clipPath: "inset(-5% -5% -5% -5%)", duration: 0.8, ease: "power2.inOut" },
            0.6,
          );
        }
      });

      // Початковий стан уже задано, тож запобіжне приховування більше не потрібне.
      root.removeAttribute(INTRO_PENDING);
    },
    { scope },
  );

  return (
    // Без `display: contents`: Next після переходу прокручує нагору лише за елементом із рамкою.
    <div ref={scope}>
      {children}
    </div>
  );
}
