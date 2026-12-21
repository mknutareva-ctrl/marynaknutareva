"use client";

import { useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { INTRO_SKIP } from "./intro-gate";

// Скільки картки першого екрана чекають на заголовок сторінки, с.
const INTRO_DELAY = 0.4;

/**
 * Картки з'являються по черзі: видимі одразу услід за заголовком, решта під час скролу.
 * Картки позначаються `data-intro="card"`. Якщо вони на першому екрані (`/work`), компонент має
 * стояти всередині `IntroAnimation`: той знімає приховування `intro-gate.ts` уже після того,
 * як тут задано початковий стан. Нижче першого екрана (головна) обгортка не потрібна.
 */
export function CardsReveal({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (document.documentElement.hasAttribute(INTRO_SKIP)) return;

      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const cards = gsap.utils.toArray<HTMLElement>('[data-intro="card"]', scope.current);
        if (!cards.length) return;

        const startedAt = performance.now();
        // opacity, а не autoAlpha: ще не показана картка лишається доступною з клавіатури.
        gsap.set(cards, { opacity: 0, y: 32 });
        ScrollTrigger.batch(cards, {
          start: "top 90%",
          once: true,
          onEnter: (batch) => {
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              duration: 0.6,
              ease: "power2.out",
              delay: Math.max(0, INTRO_DELAY - (performance.now() - startedAt) / 1000),
              stagger: 0.15,
              clearProps: "opacity,transform",
            });
          },
        });
      });
    },
    { scope },
  );

  return (
    <div ref={scope} className="contents">
      {children}
    </div>
  );
}
