import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Адреси *.vercel.app закриті від Google (рішення 27.12.2026). На власному домені
  // умова не спрацьовує, тож після його підключення нічого знімати не треба.
  async headers() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "(?:.*)\\.vercel\\.app" }],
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
