import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";

const nextConfig: NextConfig = {
  output: "export",
  // Solo en producción (GitHub Pages); en local la web se sirve en la raíz
  basePath: isProd ? "/YourNight-Web" : "",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
