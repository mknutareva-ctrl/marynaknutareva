/**
 * Приховування першого екрана до старту анімації. Скрипт виконується в `<head>` до першого
 * малювання; CSS у `globals.css` ховає `[data-intro]`, поки на `<html>` є `data-intro-pending`.
 * Без JavaScript чи з вимкненим рухом атрибута немає, і вміст видно одразу. Якщо анімація
 * не стартувала за 3 с, вміст показується без неї.
 */
export const INTRO_PENDING = "data-intro-pending";
export const INTRO_SKIP = "data-intro-skip";

export const introGateScript = `(function(){if(!window.matchMedia("(prefers-reduced-motion: no-preference)").matches)return;var h=document.documentElement;h.setAttribute("${INTRO_PENDING}","");setTimeout(function(){if(h.hasAttribute("${INTRO_PENDING}")){h.removeAttribute("${INTRO_PENDING}");h.setAttribute("${INTRO_SKIP}","")}},3000)})()`;
