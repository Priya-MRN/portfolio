import type { NextConfig } from "next";

/**
 * Static export: `npm run build` writes a plain HTML/CSS/JS site to `out/`,
 * so it can be hosted anywhere (GitHub Pages, Cloudflare Pages, any CDN).
 *
 * NEXT_PUBLIC_BASE_PATH — set to "/portfolio" when serving from
 * priya-mrn.github.io/portfolio; leave empty for a root domain.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  // The default image loader needs a server; images are pre-sized in /public instead.
  images: { unoptimized: true },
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
