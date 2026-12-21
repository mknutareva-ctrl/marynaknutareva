/**
 * Єдине місце налаштування GSAP: тут реєструються плагіни.
 * Анімаційні компоненти імпортують `gsap`, `ScrollTrigger` і `useGSAP` звідси, а не з пакетів.
 */
"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

export { gsap, ScrollTrigger, SplitText, useGSAP };
