import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Сторінки кейсів читають файли з диска (src/lib/work.ts) і під час запиту, тож файли
  // мають потрапити у функцію на Vercel. Ключі це шаблони picomatch, тому дужки екрановані:
  // без цього файли не потрапляють, і боти месенджерів (для них сторінка рендериться під час запиту) отримують 404.
  outputFileTracingIncludes: {
    "/work/\\[slug\\]": ["./content/work/**/*", "./public/images/work/**/*"],
    "/en/work/\\[slug\\]": ["./content/work/**/*", "./public/images/work/**/*"],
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
      // Keystatic у локальному режимі не має входу, тому в продакшн-збірці адмінку
      // та її API закрито (404). Працює лише в `npm run dev`. Прибрати, коли
      // сховище перейде на GitHub.
      beforeFiles:
        process.env.NODE_ENV === "production"
          ? [
              { source: "/keystatic/:path*", destination: "/_closed" },
              { source: "/api/keystatic/:path*", destination: "/_closed" },
            ]
          : [],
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
