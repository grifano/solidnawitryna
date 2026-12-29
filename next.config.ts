import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Storybook збирається в public/storybook. Next не віддає index.html для теки,
  // тому /storybook перенаправляємо на файл. Саме redirect, а не rewrite:
  // Storybook підключає файли відносними шляхами, їм потрібна адреса з /index.html.
  async redirects() {
    return [
      {
        source: "/storybook",
        destination: "/storybook/index.html",
        permanent: false,
      },
    ];
  },
  // Адреси *.vercel.app закриті від Google (рішення 27.12.2026). На власному домені
  // умова не спрацьовує, тож після його підключення нічого знімати не треба.
  async headers() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "(?:.*)\\.vercel\\.app" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
      // Storybook закритий від Google на будь-якому домені.
      {
        source: "/storybook/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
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
