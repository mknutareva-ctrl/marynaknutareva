import type { MouseEvent } from "react";

/**
 * Повторний клік по посиланню-якорю, коли адреса вже закінчується на той самий `#…`:
 * Next.js прокручує лише при зміні якоря, тому тут прокручуємо самі.
 * Клік із клавішею-модифікатором (нова вкладка чи вікно) не чіпаємо.
 */
export function scrollToCurrentHash(event: MouseEvent<HTMLAnchorElement>) {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const { href, hash } = event.currentTarget;
  if (!hash || href !== window.location.href) return;
  document.getElementById(hash.slice(1))?.scrollIntoView();
}
