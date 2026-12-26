import type { NextConfig } from "next";

/** On GitHub Pages the site lives under /<repo>, so the build is told its base path. */
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const config: NextConfig = {
  poweredByHeader: false,
  // The whole site is static, so it can be uploaded anywhere: `npm run build` writes it to out/.
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
  basePath: base || undefined,
  assetPrefix: base || undefined,
};

export default config;
