import type { NextConfig } from "next";

const config: NextConfig = {
  poweredByHeader: false,
  // The whole site is static, so it can be uploaded anywhere: `npm run build` writes it to out/.
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
};

export default config;
