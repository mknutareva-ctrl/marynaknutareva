import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Вхід через GitHub локально повертає на 127.0.0.1, а не на localhost.
  allowedDevOrigins: ["127.0.0.1"],
  // Сторінки кейсів читають файли з диска (src/lib/work.ts) і під час запиту, тож файли
  // мають потрапити у функцію на Vercel. Ключі це шаблони picomatch, тому дужки екрановані:
  // без цього файли не потрапляють, і боти месенджерів (для них сторінка рендериться під час запиту) отримують 404.
  outputFileTracingIncludes: {
    // У превʼю всі сторінки рендеряться під час запиту, тож списки робіт теж читають файли. Ключ «/»
    // підходить кожному маршруту; тексти й обкладинки невеликі.
    "/": ["./content/work/**/*", "./public/images/work/**/*"],
    "/work/\\[slug\\]": ["./content/work/**/*", "./public/images/work/**/*", "./public/images/work-uk/**/*", "./public/images/work-en/**/*"],
    "/en/work/\\[slug\\]": ["./content/work/**/*", "./public/images/work/**/*", "./public/images/work-uk/**/*", "./public/images/work-en/**/*"],
  },
  // Стандартний набір ширин `next/image` не має значення між 640 і 750. На телефоні портрет на
  // всю ширину просить близько 665 px, і йому віддавали 750 (на 12 КіБ більше). Додана ширина 680
  // це виправляє; решта значень стандартні.
  images: {
    deviceSizes: [640, 680, 750, 828, 1080, 1200, 1920, 2048, 3840],
  },
  // `app/global-not-found.tsx`: 404 при окремих кореневих layout для UA й EN.
  experimental: {
    globalNotFound: true,
  },
  // Next знімає слеш у кінці адреси (/storybook/ → /storybook), і відносні
  // шляхи Storybook ламаються. Ведемо одразу на index.html усередині теки.
  async redirects() {
    return [
      {
        source: "/storybook",
        destination: "/storybook/index.html",
        permanent: false,
      },
    ];
  },
  // Неіснуючі адреси під /en отримують англійську 404 (src/app/en/page-not-found).
  // fallback спрацьовує лише тоді, коли не знайдено ні сторінки, ні файлу.
  async rewrites() {
    return {
      beforeFiles: [],
      afterFiles: [],
      fallback: [{ source: "/en/:path+", destination: "/en/page-not-found" }],
    };
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
