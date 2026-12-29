import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Лише для npm run dev: Keystatic переводить вхід через GitHub на 127.0.0.1, а Next без дозволу його блокує. */
  allowedDevOrigins: ["127.0.0.1"],
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Кореневих layout два (сайт і адмінка), тому загальна 404 лежить у src/app/global-not-found.tsx.
  experimental: { globalNotFound: true },
  // Записи кейсів читаємо з диска й під час роботи сайту: без цього Vercel не покладе їх на сервер.
  outputFileTracingIncludes: { "/**": ["./src/content/work/**/*"] },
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
      // Адмінка й прев'ю кейсів закриті від Google на будь-якому домені.
      {
        source: "/:area(keystatic|preview)/:path*",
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
