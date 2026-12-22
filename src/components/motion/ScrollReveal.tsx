"use client";

import { useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger, SplitText, useGSAP } from "@/lib/gsap";
import { INTRO_SKIP } from "./intro-gate";

// Тривалості появи, с: кожна в межах 0,5–0,8.
const ITEM = 0.6;
const DRAW = 0.8;
const WORD = 0.5;
const WORDS_STAGGER = 0.25;
// Пауза до наступного елемента групи (картки йдуть повільніше, щоб кожну було видно) і найбільша
// затримка, щоб довга група не тяглася.
const STEP = 0.12;
const CARD_STEP = 0.25;
const MAX_WAIT = 1.1;
// Елементи першого екрана чекають на заголовок сторінки (див. IntroAnimation).
const INTRO_DELAY = 0.4;

const OPEN = "inset(-5% -5% -5% -5%)";
const CLOSED = "inset(-5% -5% 105% -5%)";

/**
 * Поява при скролі. Елементи всередині позначаються `data-reveal`: `title` (по словах),
 * `item` (знизу вгору), `card` (як `item`, але з довшою паузою між сусідніми картками), `line` (малюється зліва направо), `media` (розкривається згори вниз).
 * Елементи, що з'явилися на екрані разом, виходять по черзі в порядку коду. Кожен з'являється
 * один раз: показаний отримує `data-revealed` і після повернення на сторінку вже не ховається.
 * Картинка в рамці з `data-parallax` (рамка з `overflow-hidden`) трохи рухається за скролом.
 */
export function ScrollReveal({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      // Без звичайного руху (calm): лише плавне проявлення, без зсувів, масштабування й паралаксу.
      media.add({ full: "(prefers-reduced-motion: no-preference)", calm: "(prefers-reduced-motion: reduce)" }, (context) => {
        const calm = Boolean(context.conditions?.calm);
        const startedAt = performance.now();
        // Скрипти завантажувалися задовго: те, що вже на екрані, повторно не ховаємо.
        const late = document.documentElement.hasAttribute(INTRO_SKIP);
        const targets = gsap.utils
          .toArray<HTMLElement>("[data-reveal]:not([data-revealed])", scope.current)
          .filter((element) => !late || element.getBoundingClientRect().top >= window.innerHeight);

        // opacity, а не autoAlpha: ще не показане лишається доступним з клавіатури.
        targets.forEach((element) => {
          const kind = element.dataset.reveal;
          if (calm) gsap.set(element, { opacity: 0 });
          else if (kind === "line") gsap.set(element, { scaleX: 0, transformOrigin: "left center" });
          else if (kind === "media") gsap.set(element, { clipPath: CLOSED });
          else gsap.set(element, { opacity: 0, y: kind === "title" ? 0 : 40 });
        });

        const show = (element: Element, delay: number) => {
          const node = element as HTMLElement;
          const done = () => {
            node.dataset.revealed = "";
          };
          const common = { delay, ease: "power3.out", onComplete: done };

          if (calm) {
            gsap.to(node, { ...common, opacity: 1, duration: ITEM, ease: "power1.out", clearProps: "opacity" });
          } else if (node.dataset.reveal === "line") {
            gsap.to(node, { ...common, scaleX: 1, duration: DRAW, ease: "power2.inOut", clearProps: "transform" });
          } else if (node.dataset.reveal === "media") {
            gsap.to(node, { ...common, clipPath: OPEN, duration: DRAW, ease: "power2.inOut", clearProps: "clipPath" });
          } else if (node.dataset.reveal === "title") {
            const split = SplitText.create(node, { type: "words" });
            gsap.set(node, { opacity: 1 });
            gsap.from(split.words, {
              delay,
              opacity: 0,
              y: 32,
              duration: WORD,
              ease: "power3.out",
              stagger: { amount: WORDS_STAGGER },
              onComplete: () => {
                split.revert();
                gsap.set(node, { clearProps: "opacity,transform" });
                done();
              },
            });
          } else {
            gsap.to(node, { ...common, opacity: 1, y: 0, duration: ITEM, clearProps: "opacity,transform" });
          }
        };

        // Тригери створюємо через два кадри: під час переходу між сторінками Next прокручує
        // нагору вже після монтування, і старе положення скролу показало б елементи наосліп.
        let frame = requestAnimationFrame(() => {
          frame = requestAnimationFrame(() =>
            context.add(() => {
              ScrollTrigger.batch(targets, {
                // Коли верх елемента доходить до 88% висоти екрана. Для самого низу сторінки (футер)
                // такої точки немає, тож поява спрацьовує трохи раніше кінця прокрутки.
                start: (self: ScrollTrigger) => {
                  const top = self.trigger!.getBoundingClientRect().top + window.scrollY;
                  return Math.min(top - window.innerHeight * 0.88, ScrollTrigger.maxScroll(window) - 2);
                },
                end: "max",
                once: true,
                interval: 0.1,
                onEnter: (batch) => {
                  const wait = Math.max(0, INTRO_DELAY - (performance.now() - startedAt) / 1000);
                  let offset = 0;
                  batch.forEach((element) => {
                    show(element, wait + Math.min(offset, MAX_WAIT));
                    offset += (element as HTMLElement).dataset.reveal === "card" ? CARD_STEP : STEP;
                  });
                },
              });

              if (calm) return;
              gsap.utils.toArray<HTMLElement>("[data-parallax]", scope.current).forEach((box) => {
                gsap.fromTo(
                  box.querySelectorAll("img"),
                  { yPercent: -3.5, scale: 1.08 },
                  {
                    yPercent: 3.5,
                    scale: 1.08,
                    ease: "none",
                    scrollTrigger: { trigger: box, start: "top bottom", end: "bottom top", scrub: true },
                  },
                );
              });
            }),
          );
        });

        // Висота сторінки змінюється без зміни вікна (перехід, дозавантаження вмісту): тоді точки
        // появи треба перерахувати, інакше, наприклад, футер лишиться прихованим.
        const refresh = gsap.delayedCall(0.2, () => ScrollTrigger.refresh()).pause();
        const observer = new ResizeObserver(() => refresh.restart(true));
        observer.observe(document.body);

        return () => {
          cancelAnimationFrame(frame);
          observer.disconnect();
        };
      });
    },
    { scope },
  );

  return (
    // Обгортка мусить мати власну рамку, не `display: contents`: інакше Next після переходу не
    // знаходить початок сторінки й не прокручує нагору. Відступ між секціями повторює `<main>`.
    <div ref={scope} className="flex flex-col gap-section">
      {children}
    </div>
  );
}
