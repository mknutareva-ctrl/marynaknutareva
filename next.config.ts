import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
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
