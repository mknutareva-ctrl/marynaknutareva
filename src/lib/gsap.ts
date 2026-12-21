/**
 * Єдине місце налаштування GSAP: тут реєструються плагіни.
 * Анімаційні компоненти імпортують `gsap`, `ScrollTrigger` і `useGSAP` звідси, а не з пакетів.
 */
"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export { gsap, ScrollTrigger, useGSAP };
