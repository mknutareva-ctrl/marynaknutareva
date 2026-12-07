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
